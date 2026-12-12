import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sankuli Parate | Educator - Creator",
  description: "Personal portfolio of Sankuli Parate (Hatgaonkar), Assistant Professor and aspiring vlogger.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
