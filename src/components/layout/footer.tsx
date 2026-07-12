"use client";

import { PERSONAL, SOCIAL_LINKS } from "@/lib/constants";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedInIcon, LeetCodeIcon } from "@/components/icons";
import { useToast } from "@/components/ui/toast";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedInIcon,
  code: LeetCodeIcon,
  mail: Mail,
};

export function Footer() {
  const { toast } = useToast();

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL.email);
    toast("Email copied to clipboard!");
  };

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          © {new Date().getFullYear()} {PERSONAL.name}. Built with Next.js.
        </p>
        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((link) => {
            const Icon = iconMap[link.icon];
            const isMail = link.icon === "mail";

            if (isMail) {
              return (
                <button
                  key={link.name}
                  onClick={handleCopyEmail}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] focus-ring"
                  aria-label={link.name}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                </button>
              );
            }

            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] focus-ring"
                aria-label={link.name}
              >
                {Icon && <Icon className="h-4 w-4" />}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
