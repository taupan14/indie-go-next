import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { threadParam } from "@/lib/slug";
import { siteBase } from "@/lib/seo";

export const revalidate = 3600; // diperbarui tiap jam

/** Hanya konten yang memang publik: klien anon sehingga RLS menyaring thread komunitas privat. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteBase();
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    "",
    "/komunitas",
    "/tentang",
    "/faq",
    "/privasi",
    "/syarat",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: (p === "" ? "hourly" : "monthly") as "hourly" | "monthly",
    priority: p === "" ? 1 : 0.5,
  }));
  try {
    const sb = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false } },
    );
    const [{ data: threads }, { data: comms }] = await Promise.all([
      sb
        .from("threads")
        .select("seq,title,last_activity_at")
        .eq("status", "published")
        .order("last_activity_at", { ascending: false })
        .limit(5000),
      sb
        .from("communities")
        .select("slug,created_at")
        .eq("visibility", "public")
        .limit(1000),
    ]);
    return [
      ...pages,
      ...(comms ?? []).map((c: any) => ({
        url: `${base}/komunitas/${c.slug}`,
        lastModified: new Date(c.created_at),
        changeFrequency: "daily" as const,
        priority: 0.6,
      })),
      ...(threads ?? []).map((t: any) => ({
        url: `${base}/thread/${threadParam(t)}`,
        lastModified: new Date(t.last_activity_at),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    ];
  } catch {
    return pages;
  }
}
