import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Silene Systems",
  description: "Silene Systems - Medical Technology",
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
