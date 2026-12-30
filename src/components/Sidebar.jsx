import { useLayoutEffect, useRef, useState } from "react";
import { profile } from "../data/content.js";

function ThemeButton({ theme, onToggle }) {
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative grid h-10 w-10 place-items-center rounded-full border border-side-line text-side-ink transition-colors hover:bg-side-ink hover:text-side"
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className={`absolute transition-all duration-500 ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className={`absolute transition-all duration-500 ${dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}

function DesktopNav({ sections, active }) {
  const listRef = useRef(null);
  const [marker, setMarker] = useState({ top: 0, height: 0, ready: false });

  useLayoutEffect(() => {
    const item = listRef.current?.querySelector(`[data-id="${active}"]`);
    if (item)
      setMarker({
        top: item.offsetTop,
        height: item.offsetHeight,
        ready: true,
      });
  }, [active]);

  return (
    <nav aria-label="Sections">
      <ul ref={listRef} className="relative border-l border-side-line">
        <li
          aria-hidden="true"
          className="absolute -left-px w-[3px] rounded bg-side-ink transition-all duration-300 ease-out"
          style={{
            top: marker.top,
            height: marker.height,
            opacity: marker.ready ? 1 : 0,
          }}
        />
        {sections.map(({ id, label }) => (
          <li key={id} data-id={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`block py-2 pl-5 font-display text-base transition-colors ${
                active === id
                  ? "text-side-ink"
                  : "text-side-muted hover:text-side-ink"
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Sidebar({ sections, active, theme, onToggleTheme }) {
  return (
    <>
      {/* Phones and tablets: a slim bar that stays at the top. */}
      <header className="sticky top-0 z-40 bg-side px-5 text-side-ink sm:px-8 lg:hidden">
        <div className="flex items-center justify-between py-3">
          <a href="#top" className="font-display text-lg font-semibold">
            {profile.name}
          </a>
          <ThemeButton theme={theme} onToggle={onToggleTheme} />
        </div>
        <nav
          aria-label="Sections"
          className="-mx-1 flex gap-1 overflow-x-auto pb-2"
        >
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`whitespace-nowrap rounded-full px-3 py-1 font-display text-sm transition-colors ${
                active === id ? "bg-side-ink text-side" : "text-side-muted"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* Desktop: a column that stays in view while the content scrolls. */}
      <aside className="hidden bg-side px-9 text-side-ink lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-16">
        <div>
          <a
            href="#top"
            className="block font-display text-2xl font-semibold leading-tight"
          >
            {profile.name}
          </a>
          <p className="mt-1 text-sm text-side-muted">
            Aspiring Frontend Developer
          </p>
          <div className="mt-10">
            <DesktopNav sections={sections} active={active} />
          </div>
        </div>
        <div className="space-y-5">
          <ul className="space-y-2 text-sm">
            <li>
              <a
                className="text-link text-side-muted hover:!text-side-ink"
                href={profile.cv}
                download
              >
                Download CV
              </a>
            </li>
            <li>
              <a
                className="text-link text-side-muted hover:!text-side-ink"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                className="text-link text-side-muted hover:!text-side-ink"
                href={`mailto:${profile.email}`}
              >
                Email
              </a>
            </li>
          </ul>
          <ThemeButton theme={theme} onToggle={onToggleTheme} />
        </div>
      </aside>
    </>
  );
}
