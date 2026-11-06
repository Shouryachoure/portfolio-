import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#040407] text-slate-100 flex flex-col selection:bg-violet-500/30 selection:text-white">
      {/* Floating Glassmorphic Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        {/* Hero Section with 3D Centerpiece */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Technical Skills Section */}
        <Skills />

        {/* Featured Projects Section with Interactive Modals */}
        <Projects />

        {/* Experience Section */}
        <Experience />

        {/* Education Section */}
        <Education />

        {/* Achievements Section */}
        <Achievements />

        {/* Contact Section with Functional Submission */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
