import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#FFFFFF",
        borderRadius: 14, // Membuat sudut kotak membulat (rounded)
      }}
    >
      <svg
        width="50" // Sedikit diperkecil agar ada ruang napas (padding) di dalam kotak putih
        height="50"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://w3.org"
      >
        {/* 3 Lingkaran Bagian Atas */}
        <circle cx="19" cy="27" r="11.5" stroke="#FF2400" strokeWidth="6.5" />
        <circle cx="50" cy="27" r="11.5" stroke="#FF2400" strokeWidth="6.5" />
        <circle cx="81" cy="27" r="11.5" stroke="#FF2400" strokeWidth="6.5" />

        {/* Garis Melengkung dengan Loop di Bawah */}
        <path
          d="M 11 54 C 11 86, 59 86, 59 61 C 59 47, 41 47, 41 61 C 41 86, 89 86, 89 54"
          stroke="#FF2400"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    { ...size },
  );
}
