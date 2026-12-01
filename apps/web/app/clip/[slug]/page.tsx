import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExhibitView } from "@/components/exhibit-view";
import { bySlug, demoProps, registry } from "@/lib/exhibits";
import "./clip.css";

// One component, large and centred on a plain page, for recording launch clips
// (scripts/record-clips.mjs). Not linked from the site.
export const metadata: Metadata = { title: "Clip — Bragkit", robots: { index: false } };

export function generateStaticParams() {
  return registry.map((m) => ({ slug: m.slug }));
}

export default async function Clip({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ s?: string; f?: string }> }) {
  const { slug } = await params;
  const meta = bySlug(slug);
  if (!meta) notFound();
  const { s, f } = await searchParams;
  const scale = Math.min(3, Math.max(0.5, Number(s) || 1.6));
  return (
    <main className="clip-stage" data-slug={slug}>
      <ExhibitView slug={slug} scale={scale} props={{ ...demoProps(meta), ...(f === "full" ? { finish: "full" } : {}) }} />
    </main>
  );
}
