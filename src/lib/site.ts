const ONE_LINER =
  "Shuffle is a free, open source, GPU-rendered file manager for macOS - a fast, native Finder alternative built in Rust.";

export const site = {
  name: "Shuffle",
  tagline: "A modern file explorer for macOS, built for speed.",
  // Canonical production URL - used for metadata, sitemap, robots, JSON-LD and
  // llms.txt. Uses www because Vercel serves the site there (the bare domain
  // 308-redirects to www, and link-preview crawlers like WhatsApp's won't
  // follow image redirects). If the primary domain in Vercel ever flips to
  // the bare domain, change this ONE value to match.
  url: "https://www.shuffleapp.co",
  // The one sentence that describes Shuffle. `description`, the FAQ, the
  // structured data and public/llms.txt all open with it word for word; use the
  // same sentence on GitHub, AlternativeTo and other listings.
  oneLiner: ONE_LINER,
  // The sentence plus the main features, reused across metadata and structured
  // data so search engines and AI assistants get a single description.
  description: `${ONE_LINER} It has dual panes, tabs, a millisecond command palette, a full preview pane, undoable file operations, SFTP and cloud drives, and deep theming, and runs on Apple Silicon and Intel.`,
  // GitHub repo, in "owner/name" form - the single source for every GitHub URL.
  githubRepo: "WizenPainter/shuffle",
  githubUrl: "https://github.com/WizenPainter/shuffle",
  alternativeToUrl:
    "https://alternativeto.net/software/shuffle-file-explorer/about/",
  // How to correct a translation or add a language.
  translateUrl:
    "https://github.com/WizenPainter/shuffle/blob/master/lang/README.md",
  // The DMG asset filename attached to each GitHub Release. It MUST be named
  // this exactly on every release, so the stable "latest" link below always
  // resolves. (Your build script produces Shuffle-<version>.dmg - upload a copy
  // named Shuffle.dmg too, or rename the asset. See README.)
  dmgName: "Shuffle.dmg",
  // Always points at the newest published release's Shuffle.dmg - GitHub
  // redirects /releases/latest/download/<name> to the current release's asset,
  // so the site never bundles or pins a version.
  dmgUrl: "https://github.com/WizenPainter/shuffle/releases/latest/download/Shuffle.dmg",
  // Human-facing "latest release" page and the API used to read the version.
  latestReleaseUrl: "https://github.com/WizenPainter/shuffle/releases/latest",
  releasesApiUrl:
    "https://api.github.com/repos/WizenPainter/shuffle/releases/latest",
  minMacOS: "macOS 12+",
  // Latest shipped version, used for structured data and static copy. The
  // download buttons read the live version from the GitHub API, so this only
  // needs bumping when the site content is refreshed for a new release.
  version: "0.6.1",
  // Homebrew cask (community-maintained tap).
  brewCommand: "brew install --cask ConfusedG33K/tap/shuffle",
  price: 0,
  license: "MIT",
  language: "Rust",
  framework: "GPUI",
  author: "Jaime Guzman",
  // Search-engine ownership verification. Paste the codes here after creating
  // the properties, then redeploy - they render as <meta> tags in <head>.
  //   Google Search Console: https://search.google.com/search-console
  //     -> Add property (URL prefix) https://www.shuffleapp.co
  //     -> "HTML tag" method -> copy the content="..." value into `google`.
  //   Bing Webmaster Tools: https://www.bing.com/webmasters
  //     -> Add site -> "Meta tag" -> copy the content="..." value into `bing`.
  // Leave a value empty ("") to omit that tag. Once verified, submit
  // https://www.shuffleapp.co/sitemap.xml in each tool.
  verification: {
    google: "",
    bing: "",
  },
};

/** Social preview image. A page that sets its own `openGraph` must pass this
 * again: Next.js replaces the layout's object instead of merging it. */
export const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Shuffle - a fast, native file manager for macOS",
};

export type Faq = { q: string; a: string };

/** Q&A used both for the on-page FAQ and FAQPage JSON-LD (SEO + AI answers). */
export const faqs: Faq[] = [
  {
    q: "What is Shuffle?",
    a: `${ONE_LINER} It draws its window with Metal, so it stays instant even in folders with 100,000+ items, and adds power-user tools like dual panes, tabs, a command palette, a full preview pane, undo for file operations, SFTP, and deep theming.`,
  },
  {
    q: "Is Shuffle free?",
    a: "Yes. The full Shuffle app is completely free and open source under the MIT license. A one-time purchase for extra power-user features may be added someday, but there will never be subscriptions.",
  },
  {
    q: "Is Shuffle a good Finder alternative?",
    a: "Shuffle is designed as a Finder alternative for power users. It keeps Finder's conventions (the same shortcuts, Get Info, Share, Quick Look, copy and paste that works with Finder) and adds dual-pane split views, tabs that restore on launch, a millisecond fuzzy command palette, a preview pane for code, Markdown, CSV, PDFs, video and archives, undo for file operations, SFTP servers, cloud-drive sync controls, and dozens of themes - all with native, GPU-rendered speed.",
  },
  {
    q: "Does Shuffle run on Intel Macs?",
    a: "Yes. Shuffle ships as a universal binary, so the same download runs natively on Apple Silicon (M-series) and Intel Macs. It requires macOS 12 or later.",
  },
  {
    q: "How do I install Shuffle?",
    a: "Download Shuffle.dmg from the website, open it, and drag Shuffle into your Applications folder. It is signed and notarized by Apple and updates itself from inside the app. You can also install it with Homebrew: brew install --cask ConfusedG33K/tap/shuffle.",
  },
  {
    q: "Can Shuffle open folders instead of Finder?",
    a: "Yes. Turn on 'Open folders in Shuffle' in Settings > General and Shuffle becomes the default app for folders, so running 'open .' in Terminal or opening a folder from another app opens it in a new Shuffle tab. Turn it off to hand folders back to Finder.",
  },
  {
    q: "Does Shuffle support SFTP and cloud drives?",
    a: "Yes. Shuffle has a built-in SSH engine for SFTP: it reads your ~/.ssh/config, keeps one connection per server, and shows saved servers in the sidebar with remote previews and pausable, resumable transfers. Dropbox, Google Drive, OneDrive and iCloud Drive appear automatically with sync badges, download-on-demand, Free Up Space and Sync Now, and the command palette searches them too.",
  },
  {
    q: "What languages does Shuffle support?",
    a: "English, plus six languages in beta: Simplified Chinese, Spanish, French, German, Japanese and Brazilian Portuguese. Shuffle follows your Mac's language, and you can change it in Settings > General. The beta translations were made with AI and haven't been checked by native speakers yet, so some texts may be wrong. Anyone can help improve them or propose a new language on GitHub, and no programming is needed.",
  },
  {
    q: "Is Shuffle open source?",
    a: "Yes. Shuffle is fully open source under the MIT license, written in Rust with the GPUI framework (the GPU UI toolkit behind the Zed editor). The complete source code is on GitHub at github.com/WizenPainter/shuffle, and every release ships with build-provenance attestations you can verify.",
  },
];

export type Clip = {
  src: string;
  poster: string;
};

/** Web-optimized demo clips (see public/videos). */
export const clips: Record<string, Clip> = {
  hero: { src: "/videos/hero.mp4", poster: "/videos/hero-poster.jpg" },
  split: { src: "/videos/split.mp4", poster: "/videos/split-poster.jpg" },
  search: { src: "/videos/search.mp4", poster: "/videos/search-poster.jpg" },
  customization: {
    src: "/videos/customization.mp4",
    poster: "/videos/customization-poster.jpg",
  },
};

export type FeatureIcon =
  | "split"
  | "preview"
  | "palette"
  | "keyboard"
  | "undo"
  | "cloud"
  | "tabs"
  | "refresh"
  | "tools"
  | "script"
  | "theme"
  | "terminal"
  | "shield"
  | "folder";

export type Feature = {
  key: string;
  icon: FeatureIcon;
  title: string;
  description: string;
  shortcut?: string;
  /** Short bullet points shown on the large cards. */
  points?: string[];
  /** Small chips pinned to the bottom of a large card. */
  tags?: string[];
};

/** The headline capabilities, shown as large cards. */
export const features: Feature[] = [
  {
    key: "preview",
    icon: "preview",
    title: "A real preview pane",
    description:
      "Press ⇧Space and see what's inside without opening anything - generated in-process, cached, and never stale. Space opens Quick Look, like Finder.",
    shortcut: "⇧Space",
    points: [
      "Code with syntax highlighting, rendered Markdown, CSV tables",
      "PDFs in one continuous scroll with zoom",
      "Video and audio play right in the pane",
      "Zip and tar archive listings, folder contents",
    ],
    tags: [".rs", ".md", ".csv", ".pdf", ".mp4", ".mp3", ".zip", ".docx", ".key"],
  },
  {
    key: "split",
    icon: "split",
    title: "Dual panes / split view",
    description:
      "Drag a tab to the edge to split the window. Each pane keeps its own tabs, history, filter and column widths.",
    shortcut: "⌥Tab",
    points: [
      "Copy to / Move to the other pane in one click",
      "Make Symlink drops the link in the other pane",
      "Your tabs and split come back on launch",
    ],
  },
  {
    key: "palette",
    icon: "palette",
    title: "Command palette",
    description:
      "Millisecond fuzzy search across your home folder and cloud drives, with the files you visit most ranked first.",
    shortcut: "⌘P",
    points: [
      "Several words in any order: project main",
      "Operators: !exclude, ^start, end$, kind/ext/size/date",
      "Matched letters highlighted, accents folded (café)",
    ],
  },
  {
    key: "undo",
    icon: "undo",
    title: "File operations you can undo",
    description:
      "⌘Z reverses moves, copies, renames, trash, new folders and symlinks. Big copies run in the background with progress and cancel.",
    shortcut: "⌘Z",
    points: [
      "Name taken? Replace, Keep Both or Skip - replaced files go to the Trash",
      "Cross-drive moves verify before deleting originals",
      "Undo keeps copies you've edited since",
    ],
    tags: ["Move", "Copy", "Paste", "Duplicate", "Rename", "Trash", "New folder", "Symlink"],
  },
  {
    key: "keyboard",
    icon: "keyboard",
    title: "Keyboard-first, Finder-familiar",
    description:
      "The shortcuts you already know, plus type-to-filter, ⇧-arrow selection and a searchable F1 reference. Most shortcuts are yours to change.",
    shortcut: "F1",
  },
  {
    key: "cloud",
    icon: "cloud",
    title: "SFTP & cloud drives",
    description:
      "A built-in SSH engine for SFTP: your ~/.ssh/config hosts, remote previews, transfers you can pause and resume. Dropbox, Google Drive, OneDrive and iCloud with sync badges, download-on-demand, Free Up Space and Sync Now.",
  },
];

/** Everything else, shown as a compact grid under the headline cards. */
export const moreFeatures: Feature[] = [
  {
    key: "tabs",
    icon: "tabs",
    title: "Tabs that flow",
    description: "Drag to reorder, drag between panes, scroll when they don't fit, restored on launch.",
    shortcut: "⌘T",
  },
  {
    key: "tools",
    icon: "tools",
    title: "Finder-grade tools",
    description:
      "Get Info, Share (AirDrop, Messages, Mail), batch rename, compress, Group by Kind.",
    shortcut: "⇧⌘R",
  },
  {
    key: "refresh",
    icon: "refresh",
    title: "Always live",
    description:
      "Folders load in the background and update instantly - even while a download is still growing.",
  },
  {
    key: "script",
    icon: "script",
    title: "Script actions",
    description: "Run your own shell scripts on files from the right-click menu.",
  },
  {
    key: "folder",
    icon: "folder",
    title: "Your default folder app",
    description:
      "Optionally make Shuffle open folders, so 'open .' in Terminal lands in a new tab.",
  },
  {
    key: "terminal",
    icon: "terminal",
    title: "Terminal mode",
    description: "A command bar to move like a shell - cd navigates, Tab completes.",
  },
  {
    key: "theme",
    icon: "theme",
    title: "Deep theming",
    description:
      "Catppuccin, Dracula, Nord, Gruvbox, Tokyo Night and more, plus per-color tuning.",
  },
  {
    key: "shield",
    icon: "shield",
    title: "Notarized & self-updating",
    description:
      "Signed by Apple, universal binary, verifiable builds, updates from inside the app.",
  },
];

export type Shortcut = { keys: string[]; action: string };

/** Default bindings (most are rebindable in Settings > Keybinds; Space, ⇧Space, Return, Esc and
 * the arrow keys are fixed). */
export const shortcuts: Shortcut[] = [
  { keys: ["⌘", "P"], action: "Command palette" },
  { keys: ["⌘", "F"], action: "Open / close Search" },
  { keys: ["Space"], action: "Quick Look" },
  { keys: ["⇧", "Space"], action: "Toggle preview pane" },
  { keys: ["/"], action: "Filter this folder" },
  { keys: ["⌘", "T"], action: "New tab" },
  { keys: ["⌥", "Tab"], action: "Switch split pane" },
  { keys: ["⌘", "Z"], action: "Undo file operation" },
  { keys: ["⇧", "⌘", "R"], action: "Batch rename" },
  { keys: ["⌘", "I"], action: "Get Info" },
  { keys: ["⇧", "⌘", "G"], action: "Go to folder" },
  { keys: ["⇧", "⌘", "."], action: "Show hidden files" },
  { keys: ["⌘", "1–4"], action: "List · Icons · Columns · Gallery" },
  { keys: ["F1"], action: "Every shortcut, searchable" },
];
