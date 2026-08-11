import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHIFFRA AI",
  description: "Decode Your Numbers, Grow Your Revenue",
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