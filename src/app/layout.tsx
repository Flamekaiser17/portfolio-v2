import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Shivansh Rajput — Backend Engineer & Full Stack Developer",
  description:
    "Backend engineer building scalable systems, distributed applications, and AI-powered software. Specializing in Node.js, Python, PostgreSQL, Redis, and cloud infrastructure. IIIT Nagpur.",
  keywords: [
    "Shivansh Rajput",
    "Backend Engineer",
    "Full Stack Developer",
    "Node.js",
    "Python",
    "TypeScript",
    "Express",
    "PostgreSQL",
    "Redis",
    "System Design",
    "Distributed Systems",
    "IIIT Nagpur",
  ],
  authors: [{ name: "Shivansh Rajput" }],
  creator: "Shivansh Rajput",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Shivansh Rajput — Backend Engineer & Full Stack Developer",
    description:
      "Building scalable backend systems, distributed applications, and AI-powered software.",
    siteName: "Shivansh Rajput",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivansh Rajput — Backend Engineer & Full Stack Developer",
    description:
      "Building scalable backend systems, distributed applications, and AI-powered software.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import { ToastProvider } from "@/components/ui/toast";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Shivansh Rajput",
  "jobTitle": "Backend Engineer & Full Stack Developer",
  "url": "https://shivanshrajput.dev",
  "sameAs": [
    "https://github.com/Flamekaiser17",
    "https://www.linkedin.com/in/shivansh-rajput-03b65928a/",
    "https://leetcode.com/u/rajshivansh/"
  ],
  "alumniOf": {
    "@type": "EducationalOrganization",
    "name": "Indian Institute of Information Technology, Nagpur (IIIT Nagpur)"
  },
  "knowsAbout": [
    "Backend Engineering",
    "Distributed Systems",
    "System Design",
    "AI Engineering",
    "Python",
    "TypeScript",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Kubernetes"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <a href="#about" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
