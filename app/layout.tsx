import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Lin Yen Cheng — Developer Portfolio",
    template: "%s — Lin Yen Cheng",
  },
  description: "Engineering systems, developer tools, and precise digital experiences.",
  keywords: ["Lin Yen Cheng", "software developer", "systems architecture", "TypeScript", "Rust", "portfolio"],
  authors: [{ name: "Lin Yen Cheng" }],
  creator: "Lin Yen Cheng",
  metadataBase: new URL("https://ivanlin0402.github.io"),
  openGraph: {
    title: "Lin Yen Cheng — Developer Portfolio",
    description: "Engineering systems, developer tools, and precise digital experiences.",
    type: "website",
    siteName: "Lin Yen Cheng Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lin Yen Cheng — Developer Portfolio",
    description: "Engineering systems, developer tools, and precise digital experiences.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
