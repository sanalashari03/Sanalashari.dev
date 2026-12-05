import { PROFILE } from "@/data/profile";

export function HeroAvatar() {
  return (
    <div className="relative order-first flex justify-center sm:order-last">
      {/* Soft theme-coloured glow behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(18,70,84,0.55),rgba(255,255,255,0.04)_50%,transparent_70%)] blur-2xl sm:h-[360px] sm:w-[360px]"
      />
      <div className="glass-pill-btn z-10 rounded-full p-3 shadow-lg">
        <div className="relative flex h-[200px] w-[200px] items-center justify-center overflow-hidden rounded-full border border-white/15 bg-gradient-to-br from-[#0e2030] via-[#09121b] to-[#05080d] sm:h-[260px] sm:w-[260px]">
          {PROFILE.avatarImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.avatarImage}
                alt={`${PROFILE.name} — ${PROFILE.role}`}
                className="h-full w-full rounded-full object-cover object-[50%_35%] saturate-[1.05]"
              />
              {/* Fades the photo's light background into the site's dark navy theme */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_42%,transparent_52%,rgba(9,20,26,0.5)_72%,rgba(7,9,13,0.92)_100%)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#0d2a33]/60 via-transparent to-transparent mix-blend-multiply"
              />
            </>
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center text-center">
              {/* Atmospheric glow rings inside portrait circle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(56,189,248,0.22),transparent_58%),radial-gradient(circle_at_70%_75%,rgba(16,185,129,0.14),transparent_55%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-8 rounded-full border border-dashed border-white/10"
              />

              <span className="dm-sans relative z-10 text-5xl font-bold tracking-tight text-white sm:text-6xl">
                <span className="text-outline">S</span>L
              </span>
              <span className="relative z-10 mt-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200/90 sm:text-xs">
                Full Stack &amp; AI
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
