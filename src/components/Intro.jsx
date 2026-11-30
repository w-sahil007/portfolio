import { profile, layers } from "../data/content.js";

export default function Intro() {
  const words = profile.headline.split(" ");
  const after = words.length; // later items start once the headline has landed

  return (
    <section id="top" className="pt-12 pb-16 lg:pt-24 lg:pb-20">
      <h1 className="max-w-[16ch] text-[clamp(2.6rem,6.2vw,4.6rem)] font-semibold">
        {words.map((word, index) => (
          <span key={index}>
            <span className="rise inline-block" style={{ "--i": index }}>
              {word}
            </span>{" "}
          </span>
        ))}
      </h1>

      <div className="mt-8 max-w-[62ch] space-y-4 text-lg">
        {profile.intro.map((paragraph, index) => (
          <p key={index} className="rise" style={{ "--i": after + index }}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--i": after + 2 }}>
        <a className="btn btn-primary" href={profile.cv} download>
          Download my CV
        </a>
        <a className="btn btn-quiet" href={`mailto:${profile.email}`}>
          Email me
        </a>
        <a className="btn btn-quiet" href={profile.github} target="_blank" rel="noopener noreferrer">
          See my GitHub
        </a>
      </div>

      <p className="rise mt-8 flex items-center gap-2 text-sm text-muted" style={{ "--i": after + 3 }}>
        <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
        {profile.status}
      </p>

      <ul className="rise mt-12 grid gap-4 sm:grid-cols-3" style={{ "--i": after + 4 }}>
        {layers.map((layer) => (
          <li key={layer.name} className="rounded-2xl border border-line bg-surface px-5 py-4">
            <p className="font-display text-lg font-semibold">{layer.name}</p>
            <p className="text-sm text-muted">{layer.tech}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
