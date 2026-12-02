import { cache } from "react";
import { supabaseServer } from "@/lib/supabase/server";
import { parseThreadParam } from "@/lib/slug";

/** Satu kali ambil per permintaan (dipakai halaman, metadata, dan gambar OG). RLS tetap berlaku. */
export const loadThread = cache(async (param: string) => {
  const key = parseThreadParam(param);
  if (!key) return null;
  const sb = await supabaseServer();
  const q = sb
    .from("threads")
    .select(
      "*,categories(name,color),communities(id,name,slug,description,member_count,admin_id,visibility)",
    );
  const { data } = await (
    "id" in key ? q.eq("id", key.id) : q.eq("seq", key.seq)
  ).maybeSingle();
  return data;
});
