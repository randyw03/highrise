import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://highrise.randyw03.chatgpt.site"),
  title: "HIGHRISE — Bid Your Way to the Top",
  description:
    "Claim your place on the internet's most visible skyscraper. Every dollar moves your brand closer to the Penthouse.",
  openGraph: {
    title: "HIGHRISE — Bid Your Way to the Top",
    description: "The higher you bid, the higher you rise.",
    type: "website",
    images: [{ url: "https://highrise.randyw03.chatgpt.site/og.png", width: 1200, height: 630, alt: "HIGHRISE — Bid Your Way to the Top" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HIGHRISE — Bid Your Way to the Top",
    description: "The higher you bid, the higher you rise.",
    images: ["https://highrise.randyw03.chatgpt.site/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
