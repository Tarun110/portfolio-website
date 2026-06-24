import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Experience } from "./components/sections/Experience";
import { Projects } from "./components/sections/Projects";
import { Dashboards } from "./components/sections/Dashboards";
import { Education } from "./components/sections/Education";
import { Toolkit } from "./components/sections/Toolkit";
import { Profiles } from "./components/sections/Profiles";
import { Contact } from "./components/sections/Contact";

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-zinc-300">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Dashboards />
        <Education />
        <Toolkit />
        <Profiles />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
