import Image from "next/image";
import { site } from "@/lib/site";
import DownloadButton from "./DownloadButton";
import BrewCommand from "./BrewCommand";
import { CheckIcon } from "./icons";

const steps = [
  {
    title: "Download",
    body: "One universal disk image for Apple Silicon and Intel.",
  },
  {
    title: "Drag to Applications",
    body: "Signed and notarized by Apple - it opens without warnings.",
  },
  {
    title: "Stay current",
    body: "Shuffle updates itself from inside the app and keeps your permissions.",
  },
];

export default function Download() {
  return (
    <section id="download" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(80%_120%_at_0%_0%,rgba(37,99,235,0.22),transparent_60%),radial-gradient(60%_100%_at_100%_100%,rgba(56,189,248,0.14),transparent_60%)] px-6 py-14 sm:px-14 sm:py-16">
          <div className="grid-texture pointer-events-none absolute inset-0 opacity-60" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            {/* min-w-0 lets the long Homebrew command truncate on phones */}
            <div className="min-w-0">
              <Image
                src="/logo.png"
                alt=""
                width={64}
                height={64}
                aria-hidden
                className="drop-shadow-[0_8px_30px_rgba(56,189,248,0.55)]"
              />
              <h2 className="text-gradient mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Get Shuffle - it&apos;s free
              </h2>
              <p className="mt-4 max-w-md text-lg text-white/60">
                {site.minMacOS}, Apple Silicon or Intel. No account, no
                subscription, nothing locked.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <DownloadButton label="Download .dmg" />
                <a
                  href={site.latestReleaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-xl px-4 py-3.5 text-sm font-semibold text-white/70 transition-colors hover:text-white"
                >
                  Release notes →
                </a>
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
                Or with Homebrew
              </p>
              <BrewCommand className="mt-3 max-w-md" />
            </div>

            <ol className="min-w-0 space-y-3">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="flex gap-4 rounded-2xl border border-white/[0.08] bg-ink/60 p-5 backdrop-blur"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-400/30 bg-brand-500/15 font-mono text-sm text-brand-200">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{s.title}</p>
                    <p className="mt-0.5 text-sm text-white/55">{s.body}</p>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-3 px-2 pt-2 text-xs leading-relaxed text-white/40">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span>
                  Every release carries a build-provenance attestation:{" "}
                  <code className="break-all font-mono text-white/55">
                    gh attestation verify Shuffle.dmg -R {site.githubRepo}
                  </code>
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
