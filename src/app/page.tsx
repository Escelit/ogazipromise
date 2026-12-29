import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { OpenSource } from "@/components/OpenSource";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0f172a]">
      {/* Subtle technical grid & ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-tech-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/8 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-0 h-[360px] w-[480px] rounded-full bg-indigo-500/8 blur-[140px]"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Timeline />
          <Credentials />
          <OpenSource />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
