interface SectionHeadingProps {
  eyebrow?: string;
  outlineText: string;
  solidText: string;
  description?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
  id?: string;
}

export function SectionHeading({
  eyebrow,
  outlineText,
  solidText,
  description,
  align = "center",
  as = "h2",
  id,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const Tag = as;

  return (
    <div className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left"}>
      {eyebrow && (
        <p
          className={`mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gray-400 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span aria-hidden="true" className="h-px w-6 bg-white/25" />
          {eyebrow}
          {isCenter && <span aria-hidden="true" className="h-px w-6 bg-white/25" />}
        </p>
      )}
      <Tag
        id={id}
        className={`dm-sans font-bold uppercase tracking-widest text-white ${
          as === "h1" ? "text-3xl md:text-4xl lg:text-5xl" : "text-2xl md:text-3xl"
        }`}
      >
        <span className="text-outline">{outlineText} </span>
        <span className="text-gradient">{solidText}</span>
      </Tag>
      {description && (
        <p
          className={`mt-4 text-sm leading-relaxed text-gray-400 md:text-base ${
            isCenter ? "mx-auto max-w-2xl" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
