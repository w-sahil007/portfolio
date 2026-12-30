import { useEffect, useState } from "react";
import { projects as localProjects } from "../data/content.js";

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard can be blocked, the text is still selectable */
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="rounded-md border border-line px-2.5 py-1 font-display text-sm transition-colors hover:border-accent hover:text-accent"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function DemoLogin({ demo }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-6">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="demo-login"
        onClick={() => setOpen(!open)}
        className="group inline-flex items-center gap-2 font-display font-semibold text-accent"
      >
        <span className={`inline-block transition-transform duration-300 ${open ? "rotate-90" : ""}`} aria-hidden="true">
          &#9656;
        </span>
        {open ? "Hide the demo admin login" : "Try the demo admin login"}
      </button>
      <div id="demo-login" className="expand" data-open={open}>
        <div>
          <div className="mt-3 max-w-[34rem] rounded-xl border border-line bg-paper p-4">
            <p className="text-sm text-muted">{demo.note}</p>
            <dl className="mt-3 space-y-2">
              {[
                ["Username", demo.username],
                ["Password", demo.password],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-3">
                  <div>
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="font-mono text-sm">{value}</dd>
                  </div>
                  <CopyButton text={value} label={label.toLowerCase()} />
                </div>
              ))}
            </dl>
            <a className="text-link mt-4 inline-block text-sm" href={demo.url} target="_blank" rel="noopener noreferrer">
              Open the admin login page
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [items, setItems] = useState(localProjects);

  // Ask the API for the list. If it is not reachable, the built-in copy stays.
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/projects", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => Array.isArray(data?.projects) && data.projects.length && setItems(data.projects))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <section id="projects" className="py-12">
      <h2 className="text-3xl font-semibold sm:text-4xl">Projects</h2>
      <p className="mt-3 max-w-[56ch] text-muted">A selection of academic projects that reflect my experience building applications and working with web technologies.</p>

      <div className="mt-10 space-y-7">
        {items.map((project) => (
          <article key={project.id} className="project rounded-3xl border border-line bg-surface p-7 sm:p-9">
            <h3 className="text-3xl font-semibold">{project.title}</h3>
            <p className="mt-2 max-w-[56ch] text-lg">{project.summary}</p>
            <p className="mt-3 max-w-[62ch] text-muted">{project.story}</p>

            <ul className="mt-5 max-w-[62ch] space-y-2">
              {project.highlights.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-[0.72em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
              {project.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link, index) => (
                <a
                  key={link.href}
                  className={`btn ${index === 0 ? "btn-primary" : "btn-quiet"}`}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {project.demo && <DemoLogin demo={project.demo} />}
          </article>
        ))}
      </div>
    </section>
  );
}
