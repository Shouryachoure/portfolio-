import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";
import { CommandPalette } from "@/components/CommandPalette";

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
  themeColor: "#040407",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Shourya Choure | AI & Machine Learning Engineer | Full-Stack Developer",
  description:
    "Personal portfolio of Shourya Choure — B.Tech Artificial Intelligence & Machine Learning student, full-stack engineer, and AI product builder. Explore featured projects, 3D interactive core, technical skills, and experience.",
  keywords: [
    "Shourya Choure",
    "AI Engineer",
    "Machine Learning",
    "Full-Stack Developer",
    "Next.js Developer",
    "Three.js Portfolio",
    "Nagpur AI Engineer",
    "Python FastAPI",
    "Midnight Builds",
    "LifeLink",
    "Cypher OS",
    "Software Engineering Intern",
  ],
  authors: [{ name: "Shourya Choure", url: "https://github.com/shouryachoure" }],
  creator: "Shourya Choure",
  publisher: "Shourya Choure",
  metadataBase: new URL("https://shouryachoure.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Shourya Choure | AI & Machine Learning Engineer | Full-Stack Developer",
    description:
      "Engineering the future, one idea at a time. AI & Machine Learning Engineer, Full-Stack Developer, and AI Product Builder.",
    url: "https://shouryachoure.dev",
    siteName: "Shourya Choure Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Shourya Choure — Futuristic Developer Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shourya Choure | AI & Machine Learning Engineer",
    description:
      "Engineering the future, one idea at a time. Explore featured AI/ML systems and full-stack software products.",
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
    jobTitle: "AI & Machine Learning Engineer | Full-Stack Developer",
    worksFor: {
      "@type": "Organization",
      name: "Midnight Builds",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "SB Jain Institute of Technology, Management & Research, Nagpur",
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
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} dark scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#040407] text-slate-100 antialiased selection:bg-violet-500/30 selection:text-white">
        <CustomCursor />
        <CommandPalette />
        {children}
      </body>
    </html>
  );
}
