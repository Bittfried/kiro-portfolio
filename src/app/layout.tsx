import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Christian Adducul | Cyber Security & Full-Stack Developer",
  description:
    "Portfolio of Christian Shari G. Adducul, a cyber security and full-stack developer focused on secure, useful software.",
};

export const viewport: Viewport = {
  themeColor: "#160820",
  width: "device-width",
  initialScale: 1,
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
