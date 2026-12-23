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
      <body className="min-h-screen bg-obsidian font-sans text-paper antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
