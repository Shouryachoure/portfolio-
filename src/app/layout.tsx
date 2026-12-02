import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";
import { CommandPalette } from "@/components/CommandPalette";
import { ScrollProgressBar } from "@/components/editorial/MotionPrimitives";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#F5F3EF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Shourya Choure | AI/ML Engineer & Full-Stack Developer",
  description:
    "Editorial developer portfolio of Shourya Choure — B.Tech Artificial Intelligence & Machine Learning student at SB Jain Institute of Technology, Management & Research, full-stack developer, and software engineer.",
  keywords: [
    "Shourya Choure",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "Python FastAPI",
    "Midnight Builds",
    "CYPHER OS",
    "LifeLink",
    "FITMATE",
  ],
  authors: [{ name: "Shourya Choure", url: "https://github.com/shouryachoure" }],
  creator: "Shourya Choure",
  publisher: "Shourya Choure",
  metadataBase: new URL("https://shouryachoure.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Shourya Choure | AI/ML Engineer & Full-Stack Developer",
    description:
      "AI/ML Engineer, Full-Stack Developer, and Software Engineer. Exploring intelligent systems, voice agents, and modern web architecture.",
    url: "https://shouryachoure.dev",
    siteName: "Shourya Choure Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Shourya Choure — Creative Developer Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shourya Choure | AI/ML Engineer & Full-Stack Developer",
    description:
      "AI/ML Engineer, Full-Stack Developer, and Software Engineer. Explore featured projects and engineering case studies.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shourya Choure",
    url: "https://shouryachoure.dev",
    sameAs: [
      "https://github.com/shouryachoure",
      "https://www.linkedin.com/in/shourya-choure",
    ],
    jobTitle: "AI/ML Engineer | Full-Stack Developer | Software Engineer",
    worksFor: {
      "@type": "Organization",
      name: "Midnight Builds",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "SB Jain Institute of Technology, Management & Research",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Full-Stack Web Development",
      "Next.js",
      "React",
      "Python",
      "FastAPI",
      "Supabase",
      "TypeScript",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nagpur",
      addressRegion: "Maharashtra",
      addressCountry: "India",
    },
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#F5F3EF] text-[#111111] antialiased selection:bg-[#ED252D] selection:text-[#F5F3EF]">
        <ScrollProgressBar />
        <CustomCursor />
        <CommandPalette />
        {children}
      </body>
    </html>
  );
}
