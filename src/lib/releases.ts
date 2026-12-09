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
};

export const releases: Release[] = [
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
