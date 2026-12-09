import VideoFrame from "./VideoFrame";
import SectionHeading from "./SectionHeading";
import { clips as media } from "@/lib/site";

const clips = [
  {
    label: "Split canvas",
    title: "Drag to split",
    body: "Send a tab to the edge and the window splits into two independent panes - each with its own tabs, history, filter and column widths. ⌥Tab hops between them; right-click to copy or move straight across.",
    media: media.split,
  },
  {
    label: "Command palette",
    title: "Find anything in milliseconds",
    body: "⌘P fuzzy-searches your home folder and cloud drives. Type several words in any order, narrow with !exclude, ^start or end$, and the folders you use most float to the top.",
    media: media.search,
  },
  {
    label: "Live theming",
    title: "Make it yours",
    body: "Catppuccin, Dracula, Nord, Gruvbox, Tokyo Night and more - or tune individual colors. Every change applies live, instantly.",
    media: media.customization,
  },
];

export default function Showcase() {
  return (
    <section id="showcase" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_50%_50%,rgba(37,99,235,0.1),transparent_70%)]" />
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="See it move" title="Buttery, native, GPU-rendered">
          Real captures, no mockups. A folder with 100,000 items scrolls as
          smoothly as one with 10.
        </SectionHeading>

        <div className="mt-20 space-y-24">
          {clips.map((c, i) => (
            <div
              key={c.label}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div
                className={`rounded-[1.1rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-1.5 shadow-[0_30px_90px_-40px_rgba(37,99,235,0.6)] ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <VideoFrame
                  label={c.label}
                  aspect="16 / 10"
                  src={c.media.src}
                  poster={c.media.poster}
                />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <p className="flex items-center gap-3 font-mono text-sm text-brand-300">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brand-400/30 bg-brand-500/10 text-xs">
                    {i + 1}
                  </span>
                  {c.label}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {c.title}
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/55">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
