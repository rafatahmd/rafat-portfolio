import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL("https://rafat-portfolio-lac.vercel.app"),
  title: "Rafat Ahmed — Software Engineer",
  description:
    "Rafat Ahmed — Software Engineer building scalable, reliable full-stack products with React, Next.js, Node.js, TypeScript and Firebase.",
  openGraph: {
    title: "Rafat Ahmed — Software Engineer",
    description: "Full-stack engineer: React, Next.js, Node.js, TypeScript, Firebase. Currently at Resonian INC.",
    images: ["/assets/rafat-ahmed-portrait.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#07080a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
