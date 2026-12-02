import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#F5F3EF] text-[#111111] flex flex-col overflow-x-clip selection:bg-[#ED252D] selection:text-[#F5F3EF]">
      {/* Sticky Swiss Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 w-full flex flex-col">
        {/* Waving Poster Hero & Identity Strip */}
        <Hero />

        {/* Editorial About & Architecture Diagram */}
        <About />

        {/* Selected Projects Showcase */}
        <Projects />

        {/* Verified Technical Stack & Ticker */}
        <Skills />

        {/* Animated Journey & Academics Timeline */}
        <Experience />

        {/* Contact Channels & Direct Dispatch Form */}
        <Contact />
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
}
