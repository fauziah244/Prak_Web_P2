import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portal Praktikum Web Next.js",
  description: "Praktikum Modul 8 Next.js 16",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
