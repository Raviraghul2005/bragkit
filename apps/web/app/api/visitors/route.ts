import { createHash } from "node:crypto";

/**
 * The site's visitor count, kept in Upstash Redis (added to the Vercel project from the
 * Marketplace, which sets KV_REST_API_URL and KV_REST_API_TOKEN).
 *
 * GET  returns the count.
 * POST counts this visitor once, ever, then returns the count. A visitor is a hash of their
 *      address and browser; the raw address is never stored. Bots are not counted, nor are posts
 *      from other sites, and one address can add at most a few visitors a day, so the number
 *      cannot be pushed up by changing the browser name over and over.
 *
 * With no store connected (local development before setup) both return { count: null } and the
 * site shows nothing, rather than a made-up number.
 */

export const dynamic = "force-dynamic";

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = "bragkit:visitors";

async function redis(command: Array<string | number>): Promise<unknown> {
  const res = await fetch(url!, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Upstash ${res.status}`);
  return ((await res.json()) as { result: unknown }).result;
}

function reply(count: number | null, maxAge = 0) {
  return Response.json(
    { count },
    { headers: { "Cache-Control": maxAge ? `public, s-maxage=${maxAge}, stale-while-revalidate=300` : "no-store" } },
  );
}

const BOT = /bot|crawl|spider|slurp|preview|fetch|monitor|lighthouse|headless|curl|wget|python|axios|node/i;

/** New visitors one address may add per day (a family or an office shares one address). */
const PER_ADDRESS_PER_DAY = 5;

/** True when the post comes from a page on this site: browsers send these headers and pages cannot fake them. */
function fromThisSite(req: Request) {
  const site = req.headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  return Boolean(origin && host && new URL(origin).host === host);
}

export async function GET() {
  if (!url || !token) return reply(null);
  try {
    return reply(Number((await redis(["GET", KEY])) ?? 0), 30);
  } catch {
    return reply(null);
  }
}

export async function POST(req: Request) {
  if (!url || !token) return reply(null);
  try {
    // Only the live site counts. Local development and preview builds share the same store, so
    // they only read the number; otherwise every test would add a visitor.
    const ua = req.headers.get("user-agent") ?? "";
    if (process.env.VERCEL_ENV !== "production" || !ua || BOT.test(ua) || !fromThisSite(req)) {
      return reply(Number((await redis(["GET", KEY])) ?? 0));
    }

    // Vercel sets these itself; a client cannot choose them.
    const ip =
      req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
    if (!ip) return reply(Number((await redis(["GET", KEY])) ?? 0));
    const hash = (text: string) => createHash("sha256").update(text).digest("hex").slice(0, 32);
    const id = hash(`${ip}|${ua}`);

    // A cap per address per day: past it, this address only reads the number.
    const daily = `${KEY}:day:${new Date().toISOString().slice(0, 10)}:${hash(ip)}`;
    const posts = Number(await redis(["INCR", daily]));
    if (posts === 1) await redis(["EXPIRE", daily, 86400]);
    if (posts > PER_ADDRESS_PER_DAY) return reply(Number((await redis(["GET", KEY])) ?? 0));

    // SET NX succeeds only the first time this visitor is seen; only then does the count go up.
    const first = await redis(["SET", `${KEY}:seen:${id}`, 1, "NX"]);
    const count = first === "OK" ? await redis(["INCR", KEY]) : await redis(["GET", KEY]);
    return reply(Number(count ?? 0));
  } catch {
    return reply(null);
  }
}
