import { useTheme, useScrollSpy } from "./hooks/hooks.js";
import Sidebar from "./components/Sidebar.jsx";
import Intro from "./components/Intro.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";

export const SECTIONS = [
  { id: "top", label: "Hello" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
const IDS = SECTIONS.map((section) => section.id);

export default function App() {
  const { theme, toggle } = useTheme();
  const active = useScrollSpy(IDS);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
        <Sidebar sections={SECTIONS} active={active} theme={theme} onToggleTheme={toggle} />
        <main id="main" className="mx-auto w-full min-w-0 max-w-[62rem] px-5 pb-16 sm:px-8 lg:px-16">
          <Intro />
          <Projects />
          <Skills />
          <About />
          <Contact />
          <footer className="mt-24 border-t border-line pt-6 text-sm text-muted">
            Built with React, Tailwind CSS, Express and PostgreSQL. {new Date().getFullYear()} Sahil Gupta.
          </footer>
        </main>
      </div>
    </>
  );
}
