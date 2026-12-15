import { profile } from "@/content/profile";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: "./fonts/space-grotesk.woff2",
  variable: "--sans",
  weight: "300 700",
});
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--mono",
  weight: "100 800",
});

const portfolioUrl = "https://adrian-raposo.vercel.app";
const shareDescription =
  "Adrian Raposo has 13+ years in technical documentation and 4+ years leading teams. He builds AI tools for documentation teams.";
const preview = {
  url: "/adrian-raposo.png",
  width: 1200,
  height: 630,
  alt: "Adrian Raposo, Technical Documentation Leader and AI Builder. 13+ years in docs, 4+ years leading teams.",
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioUrl),
  title: profile.pageTitle,
  description: profile.description,
  openGraph: {
    title: profile.pageTitle,
    description: shareDescription,
    url: portfolioUrl,
    images: [preview],
    siteName: "Adrian Raposo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: profile.pageTitle,
    description: shareDescription,
    images: [preview],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={sans.variable + " " + mono.variable}>{children}</body>
    </html>
  );
}
