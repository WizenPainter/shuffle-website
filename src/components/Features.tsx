import { features, moreFeatures } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import { CheckIcon, FeatureGlyph } from "./icons";

// Bento layout for the six headline cards (lg: 6-column grid).
const SPANS = [
  "lg:col-span-4", // preview
  "lg:col-span-2", // split
  "lg:col-span-2", // palette
  "lg:col-span-4", // undo
  "lg:col-span-3", // keyboard
  "lg:col-span-3", // cloud
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Power-user tools" title="Everything Finder should have been">
          The conventions you already know, plus the tools Finder never got -
          all rendered on the GPU so nothing ever waits.
        </SectionHeading>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {features.map((f, i) => (
            <article
              key={f.key}
              className={`card group flex flex-col overflow-hidden p-7 hover:-translate-y-1 ${SPANS[i] ?? "lg:col-span-2"}`}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-500/15 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="icon-tile h-11 w-11">
                  <FeatureGlyph name={f.icon} className="h-[22px] w-[22px]" />
                </span>
                {f.shortcut && <kbd className="keycap">{f.shortcut}</kbd>}
              </div>
              <h3 className="relative mt-6 text-xl font-semibold tracking-tight text-white">
                {f.title}
              </h3>
              <p className="relative mt-2 leading-relaxed text-white/55">
                {f.description}
              </p>
              {f.points && (
                <ul
                  className={`relative mt-5 grid gap-x-6 gap-y-2.5 text-sm text-white/70 ${
                    SPANS[i]?.includes("col-span-4") ? "sm:grid-cols-2" : ""
                  }`}
                >
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
              {f.tags && (
                <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-7">
                  {f.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-white/55 transition-colors group-hover:border-brand-400/25 group-hover:text-brand-100"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {/* Everything else */}
        <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-[1.25rem] border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {moreFeatures.map((f) => (
            <div
              key={f.key}
              className="group bg-ink p-6 transition-colors hover:bg-ink-soft"
            >
              <div className="flex items-center justify-between">
                <FeatureGlyph
                  name={f.icon}
                  className="h-5 w-5 text-brand-300 transition-colors group-hover:text-cyan-glow"
                />
                {f.shortcut && (
                  <kbd className="font-mono text-[11px] text-white/40">{f.shortcut}</kbd>
                )}
              </div>
              <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/50">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
