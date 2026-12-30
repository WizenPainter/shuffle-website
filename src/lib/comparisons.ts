/**
 * Data for the /vs/[slug] comparison pages. Each entry targets a high-intent
 * search like "shuffle vs <app>" / "<app> alternative" / "best <app>
 * replacement" and is rendered as an on-page comparison table plus FAQPage and
 * BreadcrumbList structured data (so search engines and AI assistants can cite
 * a clean, factual comparison).
 *
 * Keep the competitor facts honest and current - fair comparisons build trust
 * and age better than marketing spin. `shuffle`/`them` cells are either a short
 * string or a boolean (rendered as a check / dash).
 */

export type CompareCell = string | boolean;

export type CompareRow = {
  feature: string;
  shuffle: CompareCell;
  them: CompareCell;
};

export type Comparison = {
  slug: string;
  /** Full competitor name, e.g. "Path Finder". */
  competitor: string;
  /** Their platform/home link, shown as a courtesy reference. */
  competitorUrl?: string;
  /** Meta title (kept under ~60 chars where possible). */
  title: string;
  /** Meta description / social summary. */
  description: string;
  /** One or two sentences under the H1. */
  intro: string;
  /**
   * A crisp, self-contained TL;DR that directly answers "which should I use?".
   * Written to be quotable by AI assistants with no surrounding context.
   */
  quickAnswer: string;
  /** Short "who it's really for" framing shown near the top. */
  bestFor: { shuffle: string; them: string };
  rows: CompareRow[];
  /** Honest closing take. */
  verdict: string;
  faqs: { q: string; a: string }[];
  /** Pages the competitor facts were checked on, as of `updated`. */
  sources?: { label: string; url: string }[];
  /** Sitemap freshness. */
  updated: string;
};

const UPDATED = "2026-12-08";

export const comparisons: Comparison[] = [
  {
    slug: "finder",
    competitor: "Finder",
    title: "Shuffle vs Finder: a faster macOS file manager",
    description:
      "Shuffle vs the built-in macOS Finder - dual panes, tabs, a millisecond command palette, and GPU speed in large folders, versus the default that ships with your Mac.",
    intro:
      "Finder is the file manager built into macOS. Shuffle is a free, open source alternative that keeps Finder's simplicity but adds real power-user tools and stays instant in folders Finder starts to lag in.",
    quickAnswer:
      "Shuffle is a free, open source, GPU-rendered file manager for macOS that serves as a faster, more capable alternative to the built-in Finder. Choose Shuffle over Finder if you work in large folders or want dual panes, tabs, and a command palette; stick with Finder if you only browse small folders and want zero setup. Both are free, and Shuffle can run alongside Finder.",
    bestFor: {
      shuffle:
        "Power users who hit Finder's limits - big directories, dual-pane workflows, keyboard-first navigation.",
      them: "People who want zero setup and only ever browse small folders.",
    },
    rows: [
      { feature: "Price", shuffle: "Free (open source)", them: "Free (built in)" },
      { feature: "Open source", shuffle: true, them: false },
      { feature: "GPU-rendered (Metal)", shuffle: true, them: "Partly" },
      { feature: "Stays smooth at 100k+ items", shuffle: true, them: false },
      { feature: "True dual-pane / split view", shuffle: true, them: false },
      { feature: "Tabs", shuffle: true, them: true },
      { feature: "Fuzzy command palette", shuffle: "⌘P, millisecond", them: false },
      { feature: "In-place typo-tolerant filter", shuffle: true, them: "Basic search" },
      { feature: "Preview pane (code, Markdown, CSV, PDF, video)", shuffle: true, them: "Quick Look / basic" },
      { feature: "Undo for file operations", shuffle: "Move, copy, rename, trash, symlink", them: "Partial" },
      { feature: "Built-in SFTP", shuffle: "Saved servers", them: false },
      { feature: "Optional terminal / shell mode", shuffle: true, them: false },
      { feature: "Deep theming (color presets)", shuffle: true, them: false },
      { feature: "Cloud drives auto-detected", shuffle: true, them: true },
      { feature: "Can open folders instead of Finder", shuffle: "Optional", them: "Default" },
      { feature: "Apple Silicon native", shuffle: true, them: true },
    ],
    verdict:
      "Finder is fine for light use and needs no install. If you work in large directories, want dual panes and tabs that split, or live on the keyboard, Shuffle does all of that natively and for free - without replacing Finder if you don't want it to.",
    faqs: [
      {
        q: "Can Shuffle replace Finder on macOS?",
        a: "Shuffle runs alongside Finder as a separate app, using the same shortcuts and copy/paste that works with Finder. Turn on 'Open folders in Shuffle' in Settings and it becomes the default app for folders, so 'open .' in Terminal and folders opened from other apps land in Shuffle. Finder stays installed, so you can switch back anytime.",
      },
      {
        q: "Is Shuffle faster than Finder?",
        a: "In large directories, yes. Shuffle is GPU-rendered with Metal and built to stay smooth even with 100,000+ items, where Finder can stutter while it loads thumbnails and metadata.",
      },
      {
        q: "Does Shuffle cost anything compared to Finder?",
        a: "Both are free. Finder ships with macOS; Shuffle is free and open source under the MIT license.",
      },
    ],
    updated: UPDATED,
  },
  {
    slug: "path-finder",
    competitor: "Path Finder",
    competitorUrl: "https://www.cocoatech.io",
    title: "Shuffle vs Path Finder: free, fast Finder alternative",
    description:
      "Shuffle vs Cocoatech Path Finder - a free, open source, GPU-rendered file manager versus the long-running paid power-user Finder replacement for macOS.",
    intro:
      "Path Finder is one of the oldest and most feature-packed Finder replacements for the Mac. Shuffle is a newer, free and open source take that focuses on speed and a clean core rather than covering every possible feature.",
    quickAnswer:
      "Shuffle is a free, open source alternative to the paid Path Finder. Choose Shuffle if you want a fast, modern, GPU-rendered file manager with dual panes, tabs, and a command palette at no cost; choose Path Finder if you need its deep, mature toolbox like the drop stack, modules, and built-in terminal and don't mind paying, either by subscription or with a one-time license.",
    bestFor: {
      shuffle:
        "People who want a fast, modern, free file manager and value speed and keyboard flow over an exhaustive feature list.",
      them: "Users who want a deep, mature toolbox (dual browsers, drop stack, modules) and don't mind paying.",
    },
    rows: [
      { feature: "Price", shuffle: "Free", them: "Paid ($29.95/year, or one-time from $32.95)" },
      { feature: "Open source", shuffle: true, them: false },
      { feature: "GPU-rendered (Metal)", shuffle: true, them: false },
      { feature: "Built with", shuffle: "Rust + GPUI", them: "Objective-C / Cocoa" },
      { feature: "Dual-pane view", shuffle: true, them: true },
      { feature: "Tabs", shuffle: true, them: true },
      { feature: "Fuzzy command palette", shuffle: "⌘P", them: false },
      { feature: "Drop stack / shelf", shuffle: false, them: true },
      { feature: "Batch rename", shuffle: true, them: true },
      { feature: "Preview pane", shuffle: "Code, Markdown, CSV, PDF, media", them: true },
      { feature: "Undo for file operations", shuffle: true, them: true },
      { feature: "Deep theming", shuffle: true, them: "Limited" },
      { feature: "Terminal mode", shuffle: true, them: "Built-in terminal" },
      { feature: "Footprint", shuffle: "Small, native", them: "Heavier" },
      { feature: "Apple Silicon native", shuffle: true, them: true },
    ],
    verdict:
      "Path Finder is the more feature-complete tool after decades of development, and its drop stack and modules are genuinely useful. If you don't need all of that and want something free, open source, and noticeably lighter and faster, Shuffle covers the core power-user workflow without a license.",
    faqs: [
      {
        q: "Is Shuffle a free alternative to Path Finder?",
        a: "Yes. Shuffle is free and open source under the MIT license, while Path Finder is a paid app. Shuffle covers the most-used power-user features - dual panes, tabs, fast search, theming - without a purchase.",
      },
      {
        q: "What does Path Finder do that Shuffle doesn't?",
        a: "Path Finder has years of accumulated features like the drop stack, modules, and a built-in terminal panel. Shuffle deliberately keeps a smaller, faster core and adds a command palette and GPU rendering instead.",
      },
    ],
    updated: "2026-12-24",
  },
  {
    slug: "forklift",
    competitor: "ForkLift",
    competitorUrl: "https://binarynights.com",
    title: "Shuffle vs ForkLift: file manager comparison for Mac",
    description:
      "Shuffle vs ForkLift - a free, open source, GPU-rendered macOS file manager versus the popular paid dual-pane manager known for remote connections and sync.",
    intro:
      "ForkLift is a well-loved paid dual-pane file manager famous for its remote connections (SFTP, S3, WebDAV) and sync. Shuffle is a free, open source alternative focused on speed and a fast keyboard-driven core, with built-in SFTP and cloud-drive support.",
    quickAnswer:
      "Shuffle is a free, open source alternative to the paid ForkLift. Choose Shuffle if you want the fastest, cleanest GPU-rendered browsing with a command palette, a preview pane and SFTP at no cost; choose ForkLift if you need S3, FTP and other protocols built in, or folder sync, which are ForkLift's core strengths.",
    bestFor: {
      shuffle:
        "People who mainly manage local files and want maximum speed, a command palette, and no license fee.",
      them: "People who constantly connect to servers and cloud storage and want built-in sync between them.",
    },
    rows: [
      { feature: "Price", shuffle: "Free", them: "Paid (one-time license)" },
      { feature: "Open source", shuffle: true, them: false },
      { feature: "GPU-rendered (Metal)", shuffle: true, them: false },
      { feature: "Dual-pane view", shuffle: true, them: true },
      { feature: "Tabs", shuffle: true, them: true },
      { feature: "Fuzzy command palette", shuffle: "⌘P", them: false },
      { feature: "SFTP", shuffle: "Saved servers, remote previews", them: true },
      { feature: "S3 / WebDAV / FTP", shuffle: "WebDAV via Connect to Server; others via mounted volumes", them: "Built in" },
      { feature: "Folder sync", shuffle: false, them: true },
      { feature: "Deep theming", shuffle: true, them: "Limited" },
      { feature: "Large-directory performance", shuffle: "GPU-smooth", them: "Good" },
      { feature: "Apple Silicon native", shuffle: true, them: true },
    ],
    verdict:
      "If S3, WebDAV and folder sync are central to your day, ForkLift is purpose-built for that and worth its price. If you mostly work locally, over SFTP, or in cloud-drive folders and want the fastest, cleanest browsing experience for free, Shuffle is the better fit.",
    faqs: [
      {
        q: "Is Shuffle a free alternative to ForkLift?",
        a: "Yes. Shuffle is free and open source, while ForkLift is a paid app. Shuffle matches most of the daily workflow, including SFTP; ForkLift still leads on S3/WebDAV support and folder sync.",
      },
      {
        q: "Does Shuffle support SFTP and cloud servers like ForkLift?",
        a: "Shuffle has built-in SFTP on its own SSH engine, with saved servers, remote previews and resumable transfers. It can also mount WebDAV shares from Connect to Server. Dropbox, Google Drive, OneDrive and iCloud appear automatically with sync badges, download-on-demand and Free Up Space. ForkLift still covers more protocols (S3, WebDAV, FTP) natively and has a folder-sync engine, which Shuffle does not.",
      },
    ],
    updated: "2026-12-23",
  },
  {
    slug: "marta",
    competitor: "Marta",
    competitorUrl: "https://marta.sh",
    title: "Shuffle vs Marta: two fast dual-pane Mac file managers",
    description:
      "Shuffle vs Marta - two fast, keyboard-first dual-pane file managers for macOS compared on speed, features, theming, and workflow.",
    intro:
      "Marta is a fast, keyboard-driven dual-pane file manager beloved by terminal users. Shuffle shares that speed-and-keyboard philosophy but adds GPU rendering, a fuzzy command palette, and a more visual, themeable interface.",
    quickAnswer:
      "Shuffle and Marta are both free, fast, keyboard-first dual-pane file managers for macOS. Choose Shuffle if you want GPU rendering, a visual fuzzy command palette, richer built-in theming, and fully open source code; choose Marta if you prefer a minimal, config-file-driven Norton Commander-style workflow. Both are free, so trying each is low-risk.",
    bestFor: {
      shuffle:
        "People who want keyboard speed plus a polished, GPU-rendered, themeable UI and a command palette.",
      them: "Minimalists who love a config-file-driven, Norton Commander-style keyboard workflow.",
    },
    rows: [
      { feature: "Price", shuffle: "Free", them: "Free" },
      { feature: "Open source", shuffle: true, them: "Closed (free)" },
      { feature: "GPU-rendered (Metal)", shuffle: true, them: false },
      { feature: "Built with", shuffle: "Rust + GPUI", them: "Swift" },
      { feature: "Dual-pane view", shuffle: true, them: true },
      { feature: "Tabs", shuffle: true, them: true },
      { feature: "Fuzzy command palette", shuffle: "⌘P", them: "Command-driven" },
      { feature: "Keyboard-first navigation", shuffle: true, them: true },
      { feature: "Theming", shuffle: "Presets + per-color", them: "Config-file themes" },
      { feature: "Large-directory performance", shuffle: "GPU-smooth", them: "Fast" },
      { feature: "Apple Silicon native", shuffle: true, them: true },
    ],
    verdict:
      "Marta and Shuffle are close in spirit - both are fast and keyboard-friendly. Marta leans minimal and config-driven; Shuffle adds GPU rendering, a visual command palette, and richer built-in theming while staying open source. Try both - they're both free.",
    faqs: [
      {
        q: "Is Shuffle like Marta?",
        a: "They share a philosophy: fast, dual-pane, keyboard-first. Shuffle differs by being GPU-rendered, fully open source, and more visually themeable, with a fuzzy command palette (⌘P) as the primary way to move around.",
      },
      {
        q: "Which is faster, Shuffle or Marta?",
        a: "Both are fast and far ahead of Finder. Shuffle renders its whole UI on the GPU with Metal, which keeps scrolling and redraws smooth even in very large directories.",
      },
    ],
    updated: UPDATED,
  },
  {
    slug: "commander-one",
    competitor: "Commander One",
    competitorUrl: "https://mac.eltima.com/file-manager.html",
    title: "Shuffle vs Commander One: dual-pane Mac file manager",
    description:
      "Shuffle vs Commander One - a free, open source, GPU-rendered file manager versus the freemium Norton Commander-style dual-pane manager for macOS.",
    intro:
      "Commander One is a freemium, Norton Commander-style dual-pane file manager with FTP and cloud features gated behind a Pro upgrade. Shuffle is fully free and open source, focused on native GPU speed and a clean core.",
    quickAnswer:
      "Shuffle is a completely free, open source alternative to Commander One, whose FTP, cloud mounting, and archive features are reserved for a paid Pro tier. Choose Shuffle if you want a fast, good-looking, GPU-rendered dual-pane manager - SFTP and cloud drives included - with nothing gated; choose Commander One Pro if you specifically need FTP, cloud mounting, and full archive editing in one paid app.",
    bestFor: {
      shuffle:
        "People who want a completely free, fast, open source dual-pane manager with a modern UI.",
      them: "People who want FTP/cloud mounting and archive tools bundled in one app and will pay for Pro.",
    },
    rows: [
      { feature: "Price", shuffle: "Free", them: "Freemium (Pro is paid)" },
      { feature: "Open source", shuffle: true, them: false },
      { feature: "GPU-rendered (Metal)", shuffle: true, them: false },
      { feature: "Dual-pane view", shuffle: true, them: true },
      { feature: "Tabs", shuffle: true, them: true },
      { feature: "Fuzzy command palette", shuffle: "⌘P", them: false },
      { feature: "SFTP & cloud drives", shuffle: "Free, built in", them: "Pro feature" },
      { feature: "Archive contents", shuffle: "Zip/tar listings in preview", them: true },
      { feature: "Deep theming", shuffle: true, them: "Limited" },
      { feature: "Footprint", shuffle: "Small, native", them: "Heavier" },
      { feature: "Apple Silicon native", shuffle: true, them: true },
    ],
    verdict:
      "Commander One packs FTP, cloud mounting, and archive tools into one app, but the useful parts sit behind a paid Pro tier. If you mainly want a fast, free, good-looking dual-pane manager for local work, Shuffle gives you that with nothing gated.",
    faqs: [
      {
        q: "Is Shuffle a free alternative to Commander One?",
        a: "Yes. Shuffle is entirely free and open source, whereas Commander One reserves features like FTP and cloud mounting for its paid Pro tier.",
      },
      {
        q: "Does Shuffle have a two-pane view like Commander One?",
        a: "Yes. Drag a tab to the edge of the window and Shuffle splits into two independent panes, each with its own tabs, history, and filter.",
      },
    ],
    updated: UPDATED,
  },
  {
    slug: "file-pilot",
    competitor: "File Pilot",
    competitorUrl: "https://filepilot.tech",
    title: "File Pilot for Mac? Shuffle is the closest thing",
    description:
      "Looking for File Pilot on macOS? File Pilot is Windows-only. Shuffle brings the same GPU-rendered, blazing-fast, power-user file manager idea to the Mac.",
    intro:
      "File Pilot is a famously fast, GPU-rendered file manager for Windows - and it's Windows-only. Shuffle is the macOS answer to the same idea: native, GPU-rendered, instant even in huge folders, built for power users.",
    quickAnswer:
      "There is no official File Pilot for Mac - File Pilot is Windows-only. Shuffle is the closest macOS equivalent: a free, open source, GPU-rendered file manager directly inspired by File Pilot's speed and power-user focus, with dual panes, tabs, a command palette, and deep theming. If you want the File Pilot experience on macOS, Shuffle is the app to try.",
    bestFor: {
      shuffle: "Mac users who want the File Pilot experience - raw speed and power-user tools - on macOS.",
      them: "Windows users (File Pilot does not run on macOS).",
    },
    rows: [
      { feature: "Platform", shuffle: "macOS 12+", them: "Windows only" },
      { feature: "Price", shuffle: "Free (open source)", them: "Paid" },
      { feature: "Open source", shuffle: true, them: false },
      { feature: "GPU-rendered", shuffle: "Metal", them: "Direct3D" },
      { feature: "Instant in huge folders", shuffle: true, them: true },
      { feature: "Dual-pane / split view", shuffle: true, them: true },
      { feature: "Tabs", shuffle: true, them: true },
      { feature: "Fuzzy command palette", shuffle: "⌘P", them: true },
      { feature: "Preview pane", shuffle: true, them: true },
      { feature: "Deep theming", shuffle: true, them: true },
      { feature: "Apple Silicon & Intel", shuffle: "Universal binary", them: "N/A" },
    ],
    verdict:
      "File Pilot is excellent - but it's Windows-only, so there's no version to install on a Mac. Shuffle was directly inspired by it and brings the same GPU-rendered, power-user-first approach to macOS, for free and open source.",
    faqs: [
      {
        q: "Is there a File Pilot for Mac?",
        a: "Not officially - File Pilot is Windows-only. Shuffle is the closest macOS equivalent: a free, open source, GPU-rendered file manager built for the same speed and power-user workflow.",
      },
      {
        q: "Is Shuffle based on File Pilot?",
        a: "Shuffle is inspired by File Pilot's philosophy - native speed, GPU rendering, and real tools for power users - but it is an independent, open source project written in Rust with GPUI for macOS.",
      },
    ],
    updated: UPDATED,
  },
  {
    slug: "nimble-commander",
    competitor: "Nimble Commander",
    competitorUrl: "https://magnumbytes.com",
    title: "Nimble Commander alternative: Shuffle compared",
    description:
      "Nimble Commander is no longer actively maintained as of November 2026. What that means for you, and how the free, open source Shuffle compares.",
    intro:
      "Nimble Commander is a free, open source dual-pane file manager that Mac power users relied on for 13 years. In November 2026 its author stopped maintaining it. Shuffle is also free and open source, and is being actively developed, but it is not a copy: some Nimble Commander tools have no equivalent in it.",
    quickAnswer:
      "Nimble Commander is no longer actively maintained: on November 1, 2026 its author said version 1.9.0 will likely be the last. Shuffle is a free, open source (MIT) alternative for macOS 12 and later that is in active development, with two panes, tabs, a command palette, undo and SFTP. Keep Nimble Commander for now if you depend on its built-in terminal, admin mode or browsing inside archives, because Shuffle has none of those.",
    bestFor: {
      shuffle:
        "People who want a maintained, free two-pane file manager with a preview pane, undo and a more Mac-like set of shortcuts.",
      them: "People who depend on its terminal emulator, admin mode, FTP or archive browsing, and accept that fixes for future macOS versions may not come.",
    },
    rows: [
      { feature: "Maintained", shuffle: "Yes, 0.6.1 in December 2026", them: "No, 1.9.0 (November 1, 2026) is likely the last" },
      { feature: "Price", shuffle: "Free", them: "Free" },
      { feature: "License", shuffle: "MIT", them: "GPL-3.0" },
      { feature: "Needs", shuffle: "macOS 12+", them: "macOS 12+" },
      { feature: "Apple Silicon and Intel", shuffle: true, them: true },
      { feature: "Dual-pane view", shuffle: "Optional split", them: "Always" },
      { feature: "Tabs", shuffle: true, them: true },
      { feature: "Undo for file operations", shuffle: "Move, copy, rename, trash, symlink", them: "Not listed" },
      { feature: "Preview", shuffle: "Pane: code, Markdown, CSV, PDF, media", them: "Viewer: text, hex, Quick Look" },
      { feature: "SFTP", shuffle: true, them: true },
      { feature: "WebDAV", shuffle: "Mounted through macOS", them: "Built in" },
      { feature: "FTP", shuffle: "Read-only, through macOS", them: true },
      { feature: "Browse archives like folders", shuffle: "Lists zip and tar contents", them: true },
      { feature: "Terminal", shuffle: "Command bar (cd, Tab completion)", them: "Full emulator, not in the App Store version" },
      { feature: "Admin mode", shuffle: false, them: "Yes, not in the App Store version" },
      { feature: "Batch rename", shuffle: "Replace, add text, number", them: "Patterns, counters, regex" },
    ],
    verdict:
      "Nothing breaks today: version 1.9.0 was updated for macOS 27 (Golden Gate) and you can still download it. The question is what happens after the next macOS release. If you mostly use two panes, tabs, search and SFTP, Shuffle covers that and is still being fixed. If the terminal, admin mode or FTP are why you chose Nimble Commander, look at Double Commander or paid ForkLift first, or follow the forks that its author lists in the announcement.",
    faqs: [
      {
        q: "Is Nimble Commander discontinued?",
        a: "Its author, Michael Kazakov, announced on November 1, 2026 that active development and maintenance are over and that version 1.9.0 will likely be the last one. The source code stays public under GPL-3.0, the app can still be downloaded, and the announcement links to several forks started by other people.",
      },
      {
        q: "What is a good free replacement for Nimble Commander?",
        a: "Shuffle and Double Commander are both free, open source and in active development. Shuffle is made for the Mac, signed and notarized, and has two panes, a command palette and SFTP. Double Commander is closer to the classic layout, with F-key commands, FTP and archives that open like folders, but macOS may warn you the first time you open it.",
      },
      {
        q: "Does Shuffle use the same F-key shortcuts as Nimble Commander?",
        a: "No. Shuffle follows Finder's shortcuts, such as Command-C and Command-V to copy files and Command-Delete to move them to the Trash. In a split window you can also right-click files to copy or move them to the other pane. Most shortcuts can be changed in Settings.",
      },
    ],
    sources: [
      { label: "maintenance announcement", url: "https://github.com/mikekazakov/nimble-commander/discussions/756" },
      { label: "magnumbytes.com", url: "https://magnumbytes.com/" },
      { label: "Nimble Commander help", url: "https://github.com/mikekazakov/nimble-commander/blob/main/Docs/Help.md" },
    ],
    updated: "2026-12-29",
  },
];

export function getComparison(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}
