import type { Metadata, Viewport } from "next";
import { Caveat, Space_Mono, DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const hand = Caveat({ variable: "--font-hand", subsets: ["latin"], weight: ["500", "700"] });
const mono = Space_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "700"] });
const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const serif = Fraunces({ variable: "--font-serif", subsets: ["latin"], weight: ["600", "900"] });

export const metadata: Metadata = {
  title: "Jasmine Kaur — social media, songs & sketches",
  description:
    "Portfolio of Jasmine Kaur, a New Delhi social media and marketing creative who also sings in cafés and draws.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#b3202a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${hand.variable} ${mono.variable} ${sans.variable} ${serif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
