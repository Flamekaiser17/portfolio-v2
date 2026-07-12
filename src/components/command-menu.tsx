"use client";

import { useEffect, useState, useCallback } from "react";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import {
  User,
  Layers,
  FolderOpen,
  Cpu,
  Briefcase,
  Clock,
  Mail,
  Sun,
  Moon,
  Code,
  FileText,
  ArrowUp,
  Link,
  Loader2,
} from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { useToast } from "@/components/ui/toast";
import {
  trackCommandPaletteOpened,
  trackThemeChanged,
  trackResumeDownload,
  trackEmailCopied,
  trackGmailComposeOpened,
  trackLinkedInClick,
  trackLeetCodeClick,
} from "@/lib/analytics";

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL.email}`;

const sections = [
  { name: "About", href: "#about", icon: User },
  { name: "Tech Stack", href: "#stack", icon: Layers },
  { name: "Projects", href: "#projects", icon: FolderOpen },
  { name: "Engineering", href: "#engineering", icon: Cpu },
  { name: "Experience", href: "#experience", icon: Briefcase },
  { name: "Timeline", href: "#timeline", icon: Clock },
  { name: "Contact", href: "#contact", icon: Mail },
];

const links = [
  { name: "GitHub", url: PERSONAL.github, icon: Code },
  { name: "LinkedIn", url: PERSONAL.linkedin, icon: Link },
  { name: "LeetCode", url: PERSONAL.leetcode, icon: Code },
  { name: "Email", url: PERSONAL.email, icon: Mail },
];

const socialTrackMap: Record<string, (() => void) | undefined> = {
  LinkedIn: trackLinkedInClick,
  LeetCode: trackLeetCodeClick,
};

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [resumeLoading, setResumeLoading] = useState(false);
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) trackCommandPaletteOpened();
          return !prev;
        });
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const navigate = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openLink = (url: string, name: string) => {
    setOpen(false);
    socialTrackMap[name]?.();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleResumeDownload = useCallback(async () => {
    if (resumeLoading) return;
    setResumeLoading(true);
    setOpen(false);
    try {
      const res = await fetch(PERSONAL.resume, { method: "HEAD" });
      if (!res.ok) throw new Error("Resume not found");
      trackResumeDownload();
      window.open(PERSONAL.resume, "_blank");
    } catch {
      toast("Resume is currently unavailable. Please try again later.", "error");
    } finally {
      setResumeLoading(false);
    }
  }, [resumeLoading, toast]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Command Menu"
        className="fixed left-1/2 top-[20%] z-[80] w-[90vw] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border bg-[hsl(var(--card))] shadow-2xl"
      >
        <Command.Input
          placeholder="Type a command or search..."
          className="w-full border-b bg-transparent px-4 py-3 text-sm outline-none placeholder:text-[hsl(var(--muted-foreground))]"
        />
        <Command.List className="max-h-72 overflow-y-auto p-2">
          <Command.Empty className="px-4 py-8 text-center text-sm text-[hsl(var(--muted-foreground))]">
            No results found.
          </Command.Empty>

          <Command.Group
            heading="Navigation"
            className="px-2 py-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))]"
          >
            {sections.map((section) => (
              <Command.Item
                key={section.href}
                value={section.name}
                onSelect={() => navigate(section.href)}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-[hsl(var(--accent))] data-[selected=true]:bg-[hsl(var(--accent))]"
              >
                <section.icon className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                {section.name}
              </Command.Item>
            ))}
            <Command.Item
              value="Back to top"
              onSelect={() => {
                setOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-[hsl(var(--accent))] data-[selected=true]:bg-[hsl(var(--accent))]"
            >
              <ArrowUp className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
              Back to Top
            </Command.Item>
          </Command.Group>

          <Command.Separator className="my-1 h-px bg-[hsl(var(--border))]" />

          <Command.Group
            heading="Links"
            className="px-2 py-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))]"
          >
            {links.map((link) => (
              <Command.Item
                key={link.name}
                value={link.name}
                onSelect={() => {
                  if (link.name === "Email") {
                    setOpen(false);
                    navigator.clipboard.writeText(PERSONAL.email);
                    trackEmailCopied();
                    toast("Email copied to clipboard!", "success", {
                      label: "Open Gmail",
                      onClick: () => {
                        trackGmailComposeOpened();
                        window.open(GMAIL_COMPOSE_URL, "_blank", "noopener,noreferrer");
                      },
                    });
                  } else {
                    openLink(link.url, link.name);
                  }
                }}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-[hsl(var(--accent))] data-[selected=true]:bg-[hsl(var(--accent))]"
              >
                <link.icon className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                {link.name}
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Separator className="my-1 h-px bg-[hsl(var(--border))]" />

          <Command.Group
            heading="Actions"
            className="px-2 py-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))]"
          >
            <Command.Item
              value="Toggle theme"
              onSelect={() => {
                const next = theme === "dark" ? "light" : "dark";
                setTheme(next);
                trackThemeChanged(next);
                setOpen(false);
              }}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-[hsl(var(--accent))] data-[selected=true]:bg-[hsl(var(--accent))]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
              ) : (
                <Moon className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
              )}
              Toggle Theme
            </Command.Item>
            <Command.Item
              value="Download resume"
              onSelect={handleResumeDownload}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-[hsl(var(--accent))] data-[selected=true]:bg-[hsl(var(--accent))]"
            >
              {resumeLoading ? (
                <Loader2 className="h-4 w-4 text-[hsl(var(--muted-foreground))] animate-spin" />
              ) : (
                <FileText className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
              )}
              Download Resume
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}
