import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { EMAIL, LINKEDIN, SUBSTACK, X } from "@/data/links";

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="footer-icon"
    >
      <svg viewBox="0 0 24 24" aria-hidden>
        {children}
      </svg>
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-28 flex items-center justify-between">
      <div className="flex gap-5">
        <IconLink href={SUBSTACK} label="Substack">
          <path d="M4 4H20M4 8.5H20M4 13V21L12 16.5L20 21V13Z" />
        </IconLink>
        <IconLink href={X} label="X">
          <path d="M4 4L20 20M20 4L4 20" />
        </IconLink>
        <IconLink href={LINKEDIN} label="LinkedIn">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11V17M8 7.5V7.6M12 17V11M12 13.5C12 10 16.5 10 16.5 13.5V17" />
        </IconLink>
        <ThemeToggle />
      </div>
      <a href={`mailto:${EMAIL}`} className="text-link small">
        Email
      </a>
    </footer>
  );
}
