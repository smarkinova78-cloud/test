import type { Metadata } from "next";
import { headers } from "next/headers";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samurai Cash",
  description: "Premium iGaming affiliate program.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = (await headers()).get("x-locale") === "ru" ? "ru" : "en";
  return (
    <html lang={locale}>
      <head>
        <meta property="og:title" content="Samurai Cash" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className="min-h-screen bg-obsidian font-sans text-paper antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
