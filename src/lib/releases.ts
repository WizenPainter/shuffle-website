import { site } from "./site";

/**
 * Release highlights for the "What's new" section and llms.txt. Newest first.
 * Summarized from the GitHub release notes - keep each line short, concrete
 * and user-facing. Full notes live on GitHub (see `releaseUrl`).
 */
export type Release = {
  version: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  title: string;
  highlights: string[];
  /** Mark the big feature releases so the timeline can emphasize them. */
  major?: boolean;
  /** Optional extra link, e.g. a security advisory. */
  link?: { label: string; url: string };
};

export const releases: Release[] = [
  {
    version: "0.6.1",
    date: "2026-12-29",
    title: "Security fixes, Finder tags & safer server edits",
    highlights: [
      "Five security fixes: Tab completion in the terminal bar, and how server passwords and private files are handled. Every version before 0.6.1 is affected, so please update",
      "Finder's coloured tags show next to your files, and you can set them in Shuffle",
      "Shuffle asks before replacing a server file that changed since you opened it",
      "One failed item no longer stops an upload, and cancelling keeps what had finished",
    ],
    link: {
      label: "Security advisories",
      url: `${site.githubUrl}/security/advisories`,
    },
  },
  {
    version: "0.6.0",
    date: "2026-12-25",
    title: "Shuffle in seven languages",
    highlights: [
      "New, in beta: Simplified Chinese, Spanish, French, German, Japanese and Brazilian Portuguese",
      "Shuffle follows your Mac's language; change it any time in Settings › General",
      "The beta translations were made with AI and need native speakers: anyone can help improve them, even by fixing a single word",
    ],
    link: {
      label: "Help translate Shuffle",
      url: site.translateUrl,
    },
  },
  {
    version: "0.5.11",
    date: "2026-12-25",
    title: "Security fixes, safer copies & servers",
    highlights: [
      "Three security fixes: Tab completion in the terminal bar, the download mark on files from servers and phones, and passwords in saved server addresses. Every version before 0.5.11 is affected, so please update",
      "Files dragged in from Finder and other apps are copied; ⌥ copies and ⌘ moves",
      "A dropped connection no longer leaves a cut file on the server, and edits are sent however late you save",
      "Trash and delete run in the background, and ⌘Q asks first if something is still running",
    ],
    link: {
      label: "Security advisories",
      url: `${site.githubUrl}/security/advisories`,
    },
  },
  {
    version: "0.5.10",
    date: "2026-12-21",
    title: "Space opens Quick Look",
    highlights: [
      "Space opens and closes Quick Look, like Finder; ⇧Space shows or hides the preview pane",
      "The sidebar lists your own Finder Favorites, in Finder's order",
      "Pasting to and from servers and phones works again",
      "New installs don't ask for access to every protected folder at once",
    ],
  },
  {
    version: "0.5.9",
    date: "2026-12-21",
    title: "Tabs that scroll",
    highlights: [
      "Swipe or use the mouse wheel to reach tabs that don't fit",
      "The + button stays visible, and each side of a split scrolls on its own",
    ],
  },
  {
    version: "0.5.8",
    date: "2026-12-15",
    title: "Security fix, Android phones & flat view",
    highlights: [
      "Security fix: a crafted file name could run commands when you used Make Alias, Set Tag or Set Desktop Picture on it. Every version before 0.5.8 is affected, so please update",
      "Browse and copy files on Android phones over USB",
      "Replace, Keep Both or Skip when a pasted or dropped name is taken",
      "Flat view of a folder and its subfolders, two-finger swipe to go back, interface size setting",
    ],
    link: {
      label: "Security advisory GHSA-6963-x8wg-55jc",
      url: `${site.githubUrl}/security/advisories/GHSA-6963-x8wg-55jc`,
    },
  },
  {
    version: "0.5.7",
    date: "2026-12-12",
    title: "Built-in SSH engine",
    highlights: [
      "SFTP runs on Shuffle's own SSH engine, with one shared connection per server",
      "Your ~/.ssh/config still applies: aliases, keys, agents and jump hosts",
      "Transfers show size and speed, with pause, resume, cancel and retry",
      "Fingerprint check before the first connection to a new server",
    ],
  },
  {
    version: "0.5.6",
    date: "2026-12-11",
    title: "Remote editing, WebDAV & saved searches",
    highlights: [
      "Hosts from your SSH config in the sidebar; edit remote files in place",
      "Mount WebDAV shares from Connect to Server",
      "Saved searches, search results in a tab, and ⌘F for Search",
      "Folder tree, resizable sidebar, and themes that follow macOS light and dark mode",
    ],
  },
  {
    version: "0.5.5",
    date: "2026-12-02",
    title: "Open folders in Shuffle",
    highlights: [
      "Make Shuffle the default app for folders - 'open .' opens a new Shuffle tab",
      "Optional: Return opens the selected item instead of renaming it",
      "Cloud downloads can no longer hang on a stalled provider",
      "Portrait videos preview whole, controls included",
    ],
  },
  {
    version: "0.5.3",
    date: "2026-11-17",
    title: "Group by Kind, symlinks & ejectable drives",
    highlights: [
      "Group by Kind in the List view",
      "Make Symlink from the right-click menu (undoable)",
      "Eject USB drives, disk images and shares from the sidebar",
      "Optional double-click to open folders",
    ],
  },
  {
    version: "0.5.2",
    date: "2026-10-24",
    title: "File-operation safety",
    highlights: [
      "Undo checks every file and keeps copies you've edited",
      "Partial cross-drive moves undo cleanly",
      "Hardened Compress and symlink-loop checks",
      "Reorder bookmarks, Settings as a tab (0.5.1)",
    ],
  },
  {
    version: "0.5.0",
    date: "2026-10-19",
    title: "Preview pane & keyboard-first",
    major: true,
    highlights: [
      "Preview pane: code, Markdown, CSV, archives, PDFs, video and audio",
      "Finder's full shortcut set, type-to-filter, F1 shortcut reference",
      "Palette: multi-word matching, highlights, frecency ranking",
      "Background folder loading, instant file events, natural sort",
      "A copy engine that never overwrites anything",
    ],
  },
  {
    version: "0.4.0",
    date: "2026-09-26",
    title: "Undo, Share & Get Info",
    major: true,
    highlights: [
      "⌘Z undo for move, copy, rename, trash and new folders",
      "Background copies and moves with progress and cancel",
      "Share (AirDrop, Messages, Mail), Get Info and batch rename",
      "Tabs and split layout restore on launch; Sync Now for cloud folders",
    ],
  },
  {
    version: "0.3.3",
    date: "2026-08-31",
    title: "Selection & menu bar",
    highlights: [
      "Box-select from anywhere with edge auto-scroll",
      "Native macOS menu bar, context menus on tabs and path bar",
      "Real folder sizes in the List view",
    ],
  },
  {
    version: "0.3.2",
    date: "2026-08-24",
    title: "Cloud drives, properly",
    highlights: [
      "Sync badges, download-on-demand and Free Up Space",
      "The palette finds files in Dropbox, iCloud Drive and OneDrive",
    ],
  },
  {
    version: "0.3.1",
    date: "2026-08-07",
    title: "SFTP & universal binary",
    major: true,
    highlights: [
      "First-class SFTP: saved servers, remote previews, sidebar",
      "One download for Apple Silicon and Intel",
    ],
  },
];

export const releasesPageUrl = `${site.githubUrl}/releases`;

export function releaseUrl(version: string) {
  return `${site.githubUrl}/releases/tag/v${version}`;
}

export function formatReleaseDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
