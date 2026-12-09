type Props = {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  align?: "center" | "left";
  as?: "h2" | "h3";
};

/** Consistent eyebrow + title + lede used by every homepage section. */
export default function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
  as: Tag = "h2",
}: Props) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-300 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-6 bg-gradient-to-r from-transparent to-brand-300/70" />
        {eyebrow}
        {centered && (
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-brand-300/70" />
        )}
      </p>
      <Tag className="text-gradient mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </Tag>
      {children && (
        <p className="mt-5 text-balance text-lg leading-relaxed text-white/55">
          {children}
        </p>
      )}
    </div>
  );
}
