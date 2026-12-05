import Image from "next/image";
import { FaGithub } from "react-icons/fa";

/**
 * Project screenshot, or — for repositories without one — a themed
 * code-style placeholder so every card keeps the same proportions.
 */
export function ProjectImage({
  src,
  name,
  technologies,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  name: string;
  technologies: string[];
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (src) {
    return (
      <Image src={src} alt={name} fill sizes={sizes} priority={priority} className={`object-cover object-top ${className}`} />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${name} — GitHub`}
      className={`absolute inset-0 flex flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_85%_100%,rgba(18,70,84,0.6),transparent_60%),radial-gradient(ellipse_at_0%_0%,rgba(255,255,255,0.04),transparent_55%),#0b0e13] p-5 ${className}`}
    >
      <div aria-hidden="true" className="pattern-lattice absolute inset-0 opacity-40" />
      <div className="relative flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 truncate font-mono text-[11px] text-gray-400">github.com/sanalashari03</span>
      </div>
      <div className="relative">
        <FaGithub className="h-8 w-8 text-white/80" aria-hidden="true" />
        <p className="dm-sans mt-3 text-xl font-bold leading-tight text-white md:text-2xl">{name}</p>
        <p className="mt-2 font-mono text-xs text-gray-400">
          {technologies.slice(0, 4).map((t) => `<${t.replace(/\s+/g, "")} />`).join(" ")}
        </p>
      </div>
    </div>
  );
}
