import { skills } from "../data/content.js";
import { useInView } from "../hooks/hooks.js";

export default function Skills() {
  const [ref, seen] = useInView(0.25);
  return (
    <section id="skills" className="py-12">
      <h2 className="text-3xl font-semibold sm:text-4xl">Skills</h2>
      <p className="mt-3 max-w-[56ch] text-muted">What I have used in my projects so far.</p>

      <dl ref={ref} className="mt-8 border-t border-line">
        {skills.map((row, index) => (
          <div
            key={row.group}
            data-in={seen}
            style={{ "--i": index }}
            className="skill-row grid gap-3 border-b border-line py-5 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-6"
          >
            <dt className="font-display text-lg font-semibold">{row.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {row.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
