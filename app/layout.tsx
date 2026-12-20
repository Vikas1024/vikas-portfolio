import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vikas Bhat | Quality Engineering Architect",
  description:
    "Vikas Bhat — Quality Engineering Architect focused on automation platforms, AI quality engineering, agentic systems, and cloud-native reliability.",
  metadataBase: new URL("https://github.com/Vikas1024"),
  openGraph: {
    title: "Vikas Bhat | Quality Engineering Architect",
    description:
      "Engineering trustworthy software through automation architecture, AI evaluation, and cloud-native quality systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
