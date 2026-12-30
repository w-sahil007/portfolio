import { about } from "../data/content.js";

export default function About() {
  return (
    <section id="about" className="py-12">
      <div className="rounded-3xl bg-band p-8 text-band-ink sm:p-12 md:flex md:gap-12">
        <div className="md:flex-1">
          <h2 className="text-3xl font-semibold sm:text-4xl">About</h2>
          <div className="mt-5 max-w-[56ch] space-y-3 text-lg">
            {about.map((paragraph, index) => (
              <p key={paragraph} className={index ? "text-band-muted" : ""}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <dl className="mt-8 border-t border-band-muted/50 pt-6 md:mt-0 md:w-60 md:flex-none md:self-center md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <dt className="font-display text-lg font-semibold">Education</dt>
          <dd className="mt-2 text-band-muted">BSc (Hons) Computer Systems Engineering, International School of Management and Technology (ISMT). Course duration completed; degree certificate awaited.</dd>
        </dl>
      </div>
    </section>
  );
}
