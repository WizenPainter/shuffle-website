import {
  releases,
  releaseUrl,
  releasesPageUrl,
  formatReleaseDate,
} from "@/lib/releases";
import SectionHeading from "./SectionHeading";
import { ArrowIcon } from "./icons";

export default function WhatsNew() {
  return (
    <section id="whats-new" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="What's new" title="Shipping every few weeks">
          Nineteen releases since August, most of them shaped by issues and pull
          requests from the community. Here are the highlights.
        </SectionHeading>

        <ol className="relative mx-auto mt-16 max-w-4xl">
          {/* timeline rail */}
          <span
            aria-hidden
            className="absolute bottom-4 left-[7px] top-3 w-px bg-gradient-to-b from-brand-300/60 via-brand-400/20 to-transparent sm:left-[167px]"
          />
          {releases.map((r, i) => (
            <li
              key={r.version}
              className="relative grid gap-2 pb-10 pl-9 last:pb-0 sm:grid-cols-[140px_1fr] sm:gap-10 sm:pl-0"
            >
              <div className="sm:pt-1 sm:text-right">
                <a
                  href={releaseUrl(r.version)}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm font-semibold text-white/85 hover:text-brand-200"
                >
                  v{r.version}
                </a>
                <p className="text-xs text-white/35">{formatReleaseDate(r.date)}</p>
              </div>

              {/* node */}
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 sm:left-[160px] ${
                  i === 0
                    ? "border-cyan-glow bg-cyan-glow/30 shadow-[0_0_16px_rgba(56,189,248,0.8)]"
                    : r.major
                      ? "border-brand-300 bg-ink"
                      : "border-white/25 bg-ink"
                }`}
              />

              <div
                className={
                  r.major || i === 0
                    ? "card p-5 sm:ml-2 sm:p-6"
                    : "sm:ml-2 sm:px-6 sm:pt-0.5"
                }
              >
                <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold tracking-tight text-white">
                  {r.title}
                  {i === 0 && (
                    <span className="rounded-full border border-cyan-glow/40 bg-cyan-glow/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-glow">
                      Latest
                    </span>
                  )}
                  {r.major && (
                    <span className="rounded-full border border-brand-400/30 bg-brand-500/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-200">
                      Big one
                    </span>
                  )}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-white/60">
                  {r.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-brand-300/70" />
                      {h}
                    </li>
                  ))}
                </ul>
                {r.link && (
                  <a
                    href={r.link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm text-brand-300 underline-offset-4 hover:underline"
                  >
                    {r.link.label}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <a
            href={releasesPageUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-brand-300 hover:text-brand-100"
          >
            Full release notes on GitHub
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
