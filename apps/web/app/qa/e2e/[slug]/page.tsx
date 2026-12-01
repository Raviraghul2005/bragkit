import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { E2EHarness } from "@/components/e2e-harness";
import { bySlug, demoProps } from "@/lib/exhibits";

// The test bench for end-to-end tests (e2e/*.spec.ts). Not linked from the site.
//   /qa/e2e/menu-board?p={"finish":"full"}&t=dark&bare=1   (bare: no example props; form=1: inside a plain form)
export const metadata: Metadata = { title: "Test bench — Bragkit", robots: { index: false } };

export default async function Bench({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ p?: string; t?: string; bare?: string; form?: string }> }) {
  const { slug } = await params;
  const meta = bySlug(slug);
  if (!meta) notFound();
  const q = await searchParams;
  let extra: Record<string, unknown> = {};
  try {
    const given = q.p && q.p.length < 8000 ? (JSON.parse(q.p) as unknown) : {};
    if (given && typeof given === "object" && !Array.isArray(given)) extra = given as Record<string, unknown>;
  } catch {}
  const handlers = Object.entries(meta.props)
    .filter(([name, spec]) => spec.type === "function" && /^on[A-Z]/.test(name))
    .map(([name]) => name);
  const theme = q.t === "dark" ? "dark" : "light";
  return (
    <div data-theme={theme} style={{ minHeight: "100vh", padding: 24, background: theme === "dark" ? "#09090b" : "#fff" }}>
      <E2EHarness form={q.form === "1"} component={meta.component} handlers={handlers} props={{ ...(q.bare ? {} : demoProps(meta)), ...extra, theme }} />
    </div>
  );
}
