import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Governance Programme | Michalsons",
  description: "Complete your AI governance programme with Michalsons.",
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
