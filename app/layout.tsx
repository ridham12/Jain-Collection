import type { Metadata } from "next";
import "swiper/css";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Jain Collections | Modern Maharaja Menswear",
    template: "%s | Jain Collections"
  },
  description:
    "A cinematic luxury menswear atelier for sherwanis, indo-westerns, tuxedos, bandhgalas, Jodhpuri sets, and wedding styling.",
  metadataBase: new URL("https://jaincollections.in"),
  openGraph: {
    title: "Jain Collections",
    description: "Crafted for the modern maharaja.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navigation />
          {children}
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
