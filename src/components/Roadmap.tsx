"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

type RoadmapItem = {
  title: string;
  note?: string;
  done: boolean;
  voteUrl?: string;
};
type RoadmapSection = { heading: string; items: RoadmapItem[] };

const ROADMAP_RAW_URL = `https://raw.githubusercontent.com/${site.githubRepo}/master/ROADMAP.md`;
const ROADMAP_FILE_URL = `${site.githubUrl}/blob/master/ROADMAP.md`;

/**
 * Shown until ROADMAP.md exists in the GitHub repo (and whenever the fetch
 * fails). Keep it a rough mirror of the real file.
 */
const VOTE = `${site.githubUrl}/discussions`;
const FALLBACK: RoadmapSection[] = [
  {
    heading: "Now",
    items: [
      { title: "Signed and notarized releases", done: true },
      { title: "In-app self-updater", note: "updates now keep your permissions", done: true },
      { title: "Tabs and split panes with precise drag & drop", done: true },
      { title: "Live folder refresh", note: "new downloads appear instantly", done: true },
      { title: "Search upgrades", note: "content search + kind/ext/size/date filters", done: true },
      { title: "Script actions", note: "run your own shell scripts from the right-click menu", done: true },
      { title: "Smoother, more premium feel everywhere", done: false, voteUrl: `${VOTE}/1` },
    ],
  },
  {
    heading: "Next",
    items: [
      { title: "First-class SFTP connections", note: "saved servers, remote previews, sidebar", done: true },
      { title: "Better cloud drive integration", note: "sync badges, download-on-demand, free up space", done: true },
      { title: "More Quick Actions per file type", note: "batch rename, convert, PDF tools", done: false, voteUrl: `${VOTE}/2` },
      { title: "Restore tabs & split layout on launch", done: true },
    ],
  },
  {
    heading: "Later",
    items: [
      { title: "Discover Macs & servers on the local network", note: "Bonjour/SMB", done: false, voteUrl: `${VOTE}/5` },
      { title: "Preview more file types & archive browsing", note: "code, Markdown, CSV, PDF, video, audio, archives", done: true },
      { title: "Richer plugin runtime", note: "embedded Lua or WASM", done: false },
      { title: "Localization", done: false },
      { title: "Maybe: a one-time Pro purchase", note: "never a subscription", done: false },
    ],
  },
];

/**
 * Parses the constrained ROADMAP.md format:
 *   ## Section
 *   - [ ] Item title - optional note
 *   - [x] Done item
 * Unchecked/plain "- item" lines count as not done.
 */
function parseRoadmap(md: string): RoadmapSection[] {
  const sections: RoadmapSection[] = [];
  let current: RoadmapSection | null = null;

  for (const raw of md.split("\n")) {
    const line = raw.trim();
    const heading = line.match(/^##\s+(.+)$/);
    if (heading) {
      current = { heading: heading[1].trim(), items: [] };
      sections.push(current);
      continue;
    }
    const item = line.match(/^-\s*(?:\[( |x|X)\]\s*)?(.+)$/);
    if (item && current && item[2]) {
      const done = (item[1] || "").toLowerCase() === "x";
      // A trailing "- vote: <url>" becomes an upvote link, not note text.
      let rest = item[2];
      let voteUrl: string | undefined;
      const vote = rest.match(/\s*[-–]?\s*vote:\s*(\S+)\s*$/i);
      if (vote) {
        voteUrl = vote[1].startsWith("http") ? vote[1] : `https://${vote[1]}`;
        rest = rest.slice(0, vote.index).trim();
      }
      const [title, ...noteParts] = rest.split(" - ");
      current.items.push({
        title: title.trim(),
        note: noteParts.length ? noteParts.join(" - ").trim() : undefined,
        done,
        voteUrl,
      });
    }
  }
  return sections.filter((s) => s.items.length > 0).slice(0, 4);
}

const BADGE_STYLES: Record<string, string> = {
  now: "border-cyan-glow/40 bg-cyan-glow/10 text-cyan-glow",
  next: "border-brand-400/40 bg-brand-500/10 text-brand-200",
  later: "border-white/20 bg-white/5 text-white/60",
};

export default function Roadmap() {
  const [sections, setSections] = useState<RoadmapSection[]>(FALLBACK);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(ROADMAP_RAW_URL)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`${r.status}`))))
      .then((md) => {
        const parsed = parseRoadmap(md);
        if (!cancelled && parsed.length > 0) {
          setSections(parsed);
          setLive(true);
        }
      })
      .catch(() => {
        /* keep fallback */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="roadmap" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <SectionHeading align="left" eyebrow="Roadmap" title="You pick what's next" />
          <p className="mt-5 text-lg leading-relaxed text-white/60">
            Built in the open. This board reads straight from{" "}
            <a
              href={ROADMAP_FILE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-brand-300 underline-offset-4 hover:underline"
            >
              ROADMAP.md
            </a>{" "}
            in the GitHub repo{live ? "" : " (snapshot shown)"}, and the
            order follows community votes - hit Vote on anything you want
            sooner.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {sections.map((section) => {
            const badge =
              BADGE_STYLES[section.heading.toLowerCase()] ?? BADGE_STYLES.later;
            return (
              <div key={section.heading} className="card p-6">
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${badge}`}
                >
                  {section.heading}
                </span>
                <ul className="mt-5 space-y-3.5">
                  {section.items.map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5">
                      <span
                        aria-hidden
                        className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-[10px] ${
                          item.done
                            ? "border-brand-400/40 bg-brand-500/20 text-brand-200"
                            : "border-white/15 bg-white/[0.03] text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span
                        className={`text-sm leading-snug ${
                          item.done ? "text-white/45 line-through" : "text-white/80"
                        }`}
                      >
                        {item.title}
                        {item.note && (
                          <span className="block text-xs text-white/40">
                            {item.note}
                          </span>
                        )}
                        {item.voteUrl && (
                          <a
                            href={item.voteUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 inline-flex items-center gap-1 rounded-full border border-brand-400/25 bg-brand-500/10 px-2 py-0.5 text-[11px] font-medium text-brand-200 transition-colors hover:border-brand-400/50 hover:text-white"
                          >
                            &uarr; Vote
                          </a>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-sm text-white/45">
          Want something on this list?{" "}
          <a
            href={`${site.githubUrl}/discussions/categories/ideas`}
            target="_blank"
            rel="noreferrer"
            className="text-brand-300 underline-offset-4 hover:underline"
          >
            Propose it in GitHub Ideas
          </a>{" "}
          - requests genuinely steer priorities.
        </p>
      </div>
    </section>
  );
}
