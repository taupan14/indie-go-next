// import { loadThread } from "./data";
// import { ogCard } from "@/lib/og";

// export const alt = "Thread di Indie GO";
// export const size = { width: 1200, height: 630 };
// export const contentType = "image/png";

// /** Gambar pratinjau per thread: memakai foto pertama thread (JPG/PNG) sebagai latar bila ada, kalau tidak kartu merek. */
// export default async function Image({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await params;
//   const th = await loadThread(id);
//   const img = (th?.media ?? []).find(
//     (m: any) => m.type === "image" && /\.(jpe?g|png)(\?|$)/i.test(m.url),
//   )?.url;
//   return ogCard({
//     title: th?.title ?? "Indie GO",
//     subtitle: th
//       ? [th.categories?.name, th.communities?.name].filter(Boolean).join(" · ")
//       : "Forum diskusi komunitas",
//     bg: img,
//   });
// }

export { default, alt, size, contentType } from "./opengraph-image";
