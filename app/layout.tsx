import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Military Projects Command Center",
  description: "Searchable Projects Page by Christian G. Babatuan",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
