import { ImageResponse } from "next/og";

async function toDataUrl(url?: string): Promise<string | undefined> {
  if (!url) return undefined;
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return undefined;
    const contentType = res.headers.get("content-type") || "image/jpeg";
    const buffer = await res.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");
    return `data:${contentType};base64,${base64}`;
  } catch {
    return undefined;
  }
}

/** Kartu gambar untuk pratinjau tautan (Open Graph / Twitter): 1200×630, merah merek, judul besar. */
export async function ogCard({
  title,
  subtitle,
  bg,
}: {
  title: string;
  subtitle?: string;
  bg?: string;
}) {
  const t = title.length > 110 ? title.slice(0, 107) + "..." : title;
  const bgDataUrl = await toDataUrl(bg);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#A80000",
        color: "#F4E6DA",
      }}
    >
      {bgDataUrl && (
        <img
          src={bgDataUrl}
          width={1200}
          height={630}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            objectFit: "cover",
          }}
        />
      )}
      {bgDataUrl && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(20,8,6,0.25), rgba(20,8,6,0.88))",
          }}
        />
      )}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          width: "100%",
          height: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 28,
              background: "#F4E6DA",
              color: "#A80000",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              marginRight: 16,
            }}
          >
            IG
          </div>
          <div style={{ display: "flex" }}>Indie GO</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: t.length > 70 ? 54 : 68,
              fontWeight: 700,
              lineHeight: 1.15,
            }}
          >
            {t}
          </div>
          {subtitle ? (
            <div
              style={{
                display: "flex",
                marginTop: 20,
                fontSize: 30,
                opacity: 0.85,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
