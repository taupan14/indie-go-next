import "./globals.css";
import { siteBase, jsonLd } from "@/lib/seo";
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { getLocale } from "@/i18n";
import Header from "@/components/Header";
import NavigationProgress from "@/components/NavigationProgress";
import Footer from "@/components/Footer";
import FooterGate from "@/components/FooterGate";

export const metadata: Metadata = {
  metadataBase: new URL(siteBase()),
  title: {
    default: "Indie GO — Forum diskusi komunitas",
    template: "%s | Indie GO",
  },
  description:
    "Indie GO adalah ruang diskusi komunitas untuk berbagi ide, bertanya, dan bertukar pengetahuan.",
  applicationName: "Indie GO",
  openGraph: { type: "website", siteName: "Indie GO", locale: "id_ID" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF5EE" },
    { media: "(prefers-color-scheme: dark)", color: "#1C1412" },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  name: "Indie GO",
                  url: siteBase(),
                  inLanguage: locale,
                  potentialAction: {
                    "@type": "SearchAction",
                    target: `${siteBase()}/?q={search_term_string}`,
                    "query-input": "required name=search_term_string",
                  },
                },
                { "@type": "Organization", name: "Indie GO", url: siteBase() },
              ],
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NavigationProgress />
          <Header />
          <div className="flex-1">{children}</div>
          <FooterGate>
            <Footer />
          </FooterGate>
        </ThemeProvider>
      </body>
    </html>
  );
}
