import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./premium-refresh.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ai-qa-with-vikas.netlify.app"),
  alternates: { canonical: "/" },
  title: "Vikas Bhat | Quality Engineering Architect",
  description:
    "Quality Engineering Architect with 11+ years building automation platforms, AI evaluation systems, agentic integrations, and cloud-native quality infrastructure.",
  keywords: [
    "Quality Engineering Architect",
    "QA Architect",
    "Senior QA Lead",
    "Staff SDET",
    "Playwright",
    "AI Testing",
    "Agentic AI",
    "LLM Evaluation",
    "Test Automation",
    "Kubernetes"
  ],
  authors: [{ name: "Vikas Bhat", url: "https://github.com/Vikas1024" }],
  openGraph: {
    title: "Vikas Bhat | Quality Engineering Architect",
    description:
      "Engineering trustworthy software through automation architecture, AI evaluation, agentic systems, and cloud-native quality engineering.",
    type: "website",
    url: "https://ai-qa-with-vikas.netlify.app",
    siteName: "Vikas Bhat — Engineering Portfolio",
    images: ["/og-image.svg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Vikas Bhat | Quality Engineering Architect",
    description:
      "Automation architecture, AI quality engineering, agentic systems, and cloud-native reliability.",
    images: ["/og-image.svg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Vikas Bhat",
    jobTitle: "Quality Engineering Architect",
    url: "https://ai-qa-with-vikas.netlify.app",
    sameAs: [
      "https://www.linkedin.com/in/vikas-bhat-727b2556/",
      "https://github.com/Vikas1024"
    ],
    knowsAbout: [
      "Quality Engineering",
      "Test Automation",
      "Playwright",
      "AI Evaluation",
      "Agentic AI",
      "Kubernetes"
    ]
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
