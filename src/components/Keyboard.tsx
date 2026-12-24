import { shortcuts } from "@/lib/site";
import SectionHeading from "./SectionHeading";

export default function Keyboard() {
  return (
    <section id="keyboard" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-[radial-gradient(40%_50%_at_50%_50%,rgba(56,189,248,0.08),transparent_70%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Keyboard-first"
            title="Never reach for the mouse"
          >
            Finder&apos;s shortcuts work the way your fingers expect - ⌘C/⌘V
            files, ⌘⌫ to trash, ⌘[ to go back. Start typing to filter, Space for
            Quick Look, ⇧-arrows to select. Most shortcuts can be remapped, and
            Settings warns you about conflicts.
          </SectionHeading>
          <p className="mt-6 text-sm text-white/45">
            Press <kbd className="keycap mx-1 !h-7 !min-w-7 text-xs">F1</kbd> in
            the app for the full, searchable list - it follows your custom
            bindings.
          </p>
        </div>

        <ul className="grid gap-2 sm:grid-cols-2">
          {shortcuts.map((s) => (
            <li
              key={s.action}
              className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 transition-colors hover:border-brand-400/25 hover:bg-white/[0.04]"
            >
              <span className="text-sm text-white/65">{s.action}</span>
              <span className="flex shrink-0 gap-1">
                {s.keys.map((k) => (
                  <kbd key={k} className="keycap">
                    {k}
                  </kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
