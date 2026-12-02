export const siteBase = () =>
  (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/+$/,
    "",
  );

/** Deskripsi meta: teks dirapatkan dan dipotong di batas kata (maks. ~155 karakter). */
export function describe(text: string, max = 155) {
  const s = (text ?? "").replace(/\s+/g, " ").trim();
  return s.length <= max ? s : s.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

/** JSON-LD aman untuk disisipkan ke <script>: "<" di-escape agar tidak bisa menutup tag. */
export const jsonLd = (o: unknown) =>
  JSON.stringify(o).replace(/</g, "\\u003c");
