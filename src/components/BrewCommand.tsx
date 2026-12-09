"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { CheckIcon, CopyIcon } from "./icons";

/** One-line Homebrew install command with a copy button. */
export default function BrewCommand({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.brewCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked - the command is still selectable */
    }
  };

  return (
    <div
      className={`group flex max-w-full items-center gap-3 rounded-xl border border-white/10 bg-ink-soft/80 py-1.5 pl-4 pr-1.5 font-mono text-[13px] text-white/75 backdrop-blur ${className}`}
    >
      <span className="select-none text-brand-300">$</span>
      <code className="min-w-0 flex-1 truncate">{site.brewCommand}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy Homebrew command"}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/50 transition-colors hover:bg-white/10 hover:text-white"
      >
        {copied ? (
          <CheckIcon className="h-4 w-4 text-emerald-300" />
        ) : (
          <CopyIcon className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
