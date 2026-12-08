import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { localBusinessSchema } from "@/lib/seo";
import "./globals.css";

// Site font. Poppins is not a variable font, so each weight is a separate file.
const poppins = localFont({
  src: [
    { path: "../../public/fonts/poppins-400.woff2", weight: "400" },
    { path: "../../public/fonts/poppins-500.woff2", weight: "500" },
    { path: "../../public/fonts/poppins-600.woff2", weight: "600" },
    { path: "../../public/fonts/poppins-700.woff2", weight: "700" },
    { path: "../../public/fonts/poppins-800.woff2", weight: "800" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Home Cleaning in Woodbridge`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
  openGraph: { siteName: site.name, locale: "en_GB", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#142D3B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={poppins.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-(--radius) bg-forest px-4 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </MotionProvider>
        <JsonLd data={localBusinessSchema()} />
      </body>
    </html>
  );
}
