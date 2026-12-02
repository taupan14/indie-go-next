import { ogCard } from "@/lib/og";

export const alt = "Indie GO — Forum diskusi komunitas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    title: "Tempat ide dan jawaban bertemu",
    subtitle: "Forum diskusi komunitas",
  });
}
