import Image from "next/image";
import { site, clips } from "@/lib/site";
import { releases } from "@/lib/releases";
import VideoFrame from "./VideoFrame";
import DownloadButton from "./DownloadButton";
import BrewCommand from "./BrewCommand";
import { ArrowIcon, GitHubIcon } from "./icons";

export default function Hero() {
  const latest = releases[0];

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
      <div className="aurora pointer-events-none absolute inset-0 -z-10" />
      <div className="grid-texture pointer-events-none absolute inset-0 -z-10 h-[80vh]" />

      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <a
            href="#whats-new"
            className="animate-rise shimmer-border group mb-7 inline-flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3.5 text-sm text-white/75 transition-colors hover:text-white"
          >
            <span className="rounded-full bg-brand-500/25 px-2.5 py-0.5 text-xs font-semibold text-brand-100">
              v{latest.version}
            </span>
            <span className="truncate">
              {latest.title}
              <span className="hidden text-white/45 sm:inline"> · see what&apos;s new</span>
            </span>
            <ArrowIcon className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1
            className="animate-rise text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="text-gradient">The Finder alternative</span>
            <br />
            <span className="brand-gradient">built for speed.</span>
          </h1>

          <p
            className="animate-rise mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-white/60"
            style={{ animationDelay: "0.12s" }}
          >
            A native, GPU-rendered file manager for macOS that stays instant in
            folders of any size. Dual panes, a millisecond command palette, a
            real preview pane, undo for every file operation, SFTP and cloud
            drives. No Electron, no jank, no price tag.
          </p>

          <div
            className="animate-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "0.2s" }}
          >
            <DownloadButton label="Download for macOS" className="w-full sm:w-auto" />
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-base font-semibold text-white/90 backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              <GitHubIcon className="h-5 w-5" />
              Star on GitHub
            </a>
          </div>

          <div
            className="animate-rise mx-auto mt-4 flex max-w-md justify-center"
            style={{ animationDelay: "0.24s" }}
          >
            <BrewCommand className="w-full" />
          </div>

          <p
            className="animate-rise mt-5 text-sm text-white/40"
            style={{ animationDelay: "0.28s" }}
          >
            Free & open source · {site.minMacOS} · Universal (Apple Silicon &
            Intel) · Notarized by Apple
          </p>
        </div>

        {/* Primary demo window */}
        <div
          className="animate-rise relative mx-auto mt-16 max-w-5xl"
          style={{ animationDelay: "0.34s" }}
        >
          <div className="pointer-events-none absolute -inset-x-16 -top-16 bottom-0 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(37,99,235,0.3),transparent_70%)] blur-2xl" />

          <div className="relative rounded-[1.35rem] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.01] p-2 shadow-[0_50px_140px_-40px_rgba(37,99,235,0.65)] backdrop-blur">
            <VideoFrame
              label="Shuffle in action"
              aspect="16 / 10"
              src={clips.hero.src}
              poster={clips.hero.poster}
            />
          </div>

          <Image
            src="/logo.png"
            alt=""
            width={120}
            height={120}
            aria-hidden
            className="animate-float pointer-events-none absolute -left-8 -top-10 hidden h-24 w-24 drop-shadow-[0_10px_40px_rgba(56,189,248,0.6)] sm:block"
          />
        </div>

        {/* proof strip */}
        <div
          className="animate-rise mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-4"
          style={{ animationDelay: "0.42s" }}
        >
          {[
            ["100k+", "items, still smooth"],
            ["Metal", "GPU rendered, Rust + GPUI"],
            ["Universal", "Apple Silicon & Intel"],
            ["MIT", "free & open source"],
          ].map(([stat, label]) => (
            <div key={label} className="bg-ink px-4 py-5 text-center">
              <div className="brand-gradient text-2xl font-bold tracking-tight">
                {stat}
              </div>
              <div className="mt-1 text-xs text-white/45">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
