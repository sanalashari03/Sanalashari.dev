import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";
import { Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function SocialLinks({ centeredOnMobile = true }: { centeredOnMobile?: boolean }) {
  const alignment = centeredOnMobile ? "justify-center md:justify-start" : "justify-start";

  return (
    <div className={`flex w-full gap-3 ${alignment}`}>
      <a
        href={PROFILE.links.github}
        target="_blank"
        rel="noopener noreferrer me"
        aria-label="GitHub profile"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <FaGithub
          className="h-[22px] w-[22px] text-white transition duration-300 hover:-translate-y-1 hover:scale-125"
          aria-hidden="true"
        />
      </a>
      <a
        href={PROFILE.links.linkedin}
        target="_blank"
        rel="noopener noreferrer me"
        aria-label="LinkedIn profile"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <FaLinkedinIn
          className="h-[22px] w-[22px] text-white transition duration-300 hover:-translate-y-1 hover:scale-125"
          aria-hidden="true"
        />
      </a>
      <a
        href={PROFILE.links.upwork}
        target="_blank"
        rel="noopener noreferrer me"
        aria-label="Upwork profile"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <SiUpwork
          className="h-[22px] w-[22px] text-white transition duration-300 hover:-translate-y-1 hover:scale-125"
          aria-hidden="true"
        />
      </a>
      <Link
        href={`mailto:${PROFILE.email}`}
        aria-label="Email Sana Lashari"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Mail
          className="h-[22px] w-[22px] text-white transition duration-300 hover:-translate-y-1 hover:scale-125"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
