/** Slug ramah URL dari judul: huruf kecil, tanpa aksen, dipotong di batas kata. */
export function slugify(s: string, max = 70) {
  const base = s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (base.length <= max) return base || "thread";
  const cut = base.slice(0, max);
  const i = cut.lastIndexOf("-");
  return (i > 20 ? cut.slice(0, i) : cut) || "thread";
}

/** Bagian URL kanonis thread: "123-judul-thread" (nomor urut + slug). */
export const threadParam = (t: { seq: number | string; title: string }) =>
  `${t.seq}-${slugify(t.title)}`;

/** Tautan thread. Bila nomor urut/judul belum tersedia, jatuh ke UUID (halaman akan mengalihkan ke URL kanonis). */
export const threadHref = (t: {
  id: string;
  seq?: number | string | null;
  title?: string | null;
}) =>
  t.seq != null && t.title
    ? `/thread/${threadParam({ seq: t.seq, title: t.title })}`
    : `/thread/${t.id}`;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** Menerima UUID lama, "123", atau "123-judul..." dan menentukan kunci pencarian. */
export function parseThreadParam(
  p: string,
): { id: string } | { seq: number } | null {
  let v = p;
  try {
    v = decodeURIComponent(p);
  } catch {
    /* biarkan apa adanya */
  }
  if (UUID.test(v)) return { id: v };
  const m = v.match(/^(\d{1,15})(?:-|$)/);
  return m ? { seq: Number(m[1]) } : null;
}
