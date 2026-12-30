export type BlogPost = {
  slug: string;
  title: string;
  /** Meta description + index-card summary (~150 chars, factual). */
  description: string;
  /** ISO publish date - also used for sitemap lastModified and JSON-LD. */
  date: string;
  /** ISO date of the last content change, when later than `date`. */
  updated?: string;
  readingTime: string;
  tags: string[];
  /** Posts with hands-on client-side demos get a badge on the index. */
  interactive?: boolean;
};

/** Newest first. Each slug must have a matching component in src/content/blog. */
export const posts: BlogPost[] = [
  {
    slug: "open-source-file-managers-mac",
    title: "Open source file managers for Mac: 8 compared (2026)",
    description:
      "Shuffle, Strata Files and NotFinder are open source and made for the Mac. Double Commander, muCommander and fman also run on Windows and Linux.",
    date: "2026-12-29",
    readingTime: "5 min read",
    tags: ["Comparisons", "Open source"],
  },
  {
    slug: "sftp-in-a-mac-file-manager",
    title: "SFTP in a Mac file manager: what Finder can't do",
    description:
      "Finder cannot open SFTP servers. Shuffle, Strata Files and Double Commander can, for free. Eight Mac apps compared, plus how to connect.",
    date: "2026-12-29",
    readingTime: "5 min read",
    tags: ["Guides", "macOS"],
  },
  {
    slug: "finder-slow-network-drive",
    title: "Finder slow on a network drive or NAS? How to fix it",
    description:
      "Use list view sorted by name, turn off previews, and make Finder skip .DS_Store files on shares. One Terminal test shows if the network is to blame.",
    date: "2026-12-29",
    readingTime: "5 min read",
    tags: ["macOS", "Performance"],
  },
  {
    slug: "file-explorer-for-mac",
    title: "File Explorer for Mac: a guide for Windows switchers",
    description:
      "Finder is the Mac's version of Windows Explorer. How to cut and paste, type a path, open with the keyboard, and get a folder tree or split view.",
    date: "2026-12-24",
    updated: "2026-12-29",
    readingTime: "7 min read",
    tags: ["macOS", "Guides"],
  },
  {
    slug: "best-finder-alternatives-macos",
    title: "The best macOS Finder alternatives for 2027 (checked December 2026)",
    description:
      "Shuffle and Strata Files are free and open source, ForkLift suits servers, Path Finder has the most tools. Eleven apps compared in December 2026.",
    date: "2026-07-14",
    updated: "2026-12-29",
    readingTime: "11 min read",
    tags: ["Comparisons", "macOS"],
  },
  {
    slug: "why-is-finder-slow",
    title: "How to fix a slow Mac Finder, and why it happens",
    description:
      "Relaunch Finder, use list view, and turn off icon previews and Calculate all sizes. Fixes by symptom for big folders, network drives and cloud files.",
    date: "2026-07-07",
    updated: "2026-12-29",
    readingTime: "7 min read",
    tags: ["macOS", "Performance"],
  },
  {
    slug: "what-makes-a-file-manager-fast",
    title: "What makes a file manager fast?",
    description:
      "Virtualized lists, GPU rendering, async I/O and the 8 ms frame budget - the engineering behind file browsers that stay instant at 100,000 files.",
    date: "2026-06-29",
    readingTime: "10 min read",
    tags: ["Performance", "Engineering"],
    interactive: true,
  },
  {
    slug: "history-of-the-file-manager",
    title: "From DIRMAINT to Finder: a brief history of the file manager",
    description:
      "Six decades of file management - CP/M and DOS commands, Norton Commander, the Mac's spatial Finder, Windows Explorer, and today's GPU renaissance.",
    date: "2026-06-22",
    readingTime: "12 min read",
    tags: ["History"],
    interactive: true,
  },
  {
    slug: "file-manager-archetypes",
    title: "The four archetypes of file managers",
    description:
      "Orthodox dual-pane, navigational browser, spatial desktop, and Miller columns - where each design came from and which one fits how you work.",
    date: "2026-06-15",
    readingTime: "9 min read",
    tags: ["Design", "History"],
    interactive: true,
  },
  {
    slug: "how-the-dos-fat-file-system-worked",
    title: "8.3 filenames and cluster chains: how the DOS FAT file system worked",
    description:
      "A guided tour of FAT12 - boot sector, allocation table, directory entries, and why deleted files were recoverable - with an interactive disk map.",
    date: "2026-06-08",
    readingTime: "11 min read",
    tags: ["History", "File systems"],
    interactive: true,
  },
  {
    slug: "apfs-how-your-macs-file-system-works",
    title: "APFS explained: what your Mac's file system does under the hood",
    description:
      "Copy-on-write, instant clones, snapshots, space sharing and encryption - how Apple File System actually works and why it replaced HFS+.",
    date: "2026-06-01",
    readingTime: "10 min read",
    tags: ["macOS", "File systems"],
  },
  {
    slug: "how-fuzzy-search-works",
    title: "How fuzzy search works: typo-tolerant matching explained",
    description:
      "Subsequence matching, edit distance, and scoring heuristics behind command palettes - with a live demo you can type into.",
    date: "2026-05-25",
    readingTime: "8 min read",
    tags: ["Engineering", "Search"],
    interactive: true,
  },
  {
    slug: "dual-pane-file-managers",
    title: "Dual-pane file managers: why a 1986 layout still wins",
    description:
      "Finder has no dual-pane view, but Shuffle, Double Commander, ForkLift and others do. Which Mac apps have two panes, and why the 1986 layout still wins.",
    date: "2026-05-18",
    updated: "2026-12-29",
    readingTime: "8 min read",
    tags: ["Design", "History"],
  },
  {
    slug: "building-shuffle-rust-gpui",
    title: "Building a GPU-rendered file manager for macOS in Rust with GPUI",
    description:
      "Why we built a Finder alternative in Rust on GPUI - Metal rendering, virtualized lists, fuzzy search, and the lessons from Zed's UI framework.",
    date: "2026-05-11",
    readingTime: "12 min read",
    tags: ["Engineering", "Shuffle"],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}
