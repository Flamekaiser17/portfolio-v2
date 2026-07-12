import { track } from "@vercel/analytics";

// ─── Generic Event Tracker ─────────────────────────────────
const trackEvent = (name: string, data?: Record<string, string>) => {
  try {
    track(name, data);
  } catch {
    if (process.env.NODE_ENV === "development") {
      console.debug(`[Analytics] ${name}`, data);
    }
  }
};

// ─── Resume Events ─────────────────────────────────────────
export const trackResumeDownload = () =>
  trackEvent("resume_download");

export const trackResumePreview = () =>
  trackEvent("resume_preview");

// ─── Project Events ────────────────────────────────────────
export const trackGitHubClick = (project: string) =>
  trackEvent("github_click", { project });

export const trackLiveDemoClick = (project: string) =>
  trackEvent("live_demo_click", { project });

export const trackCaseStudyClick = (project: string) =>
  trackEvent("case_study_click", { project });

// ─── Social Events ─────────────────────────────────────────
export const trackLinkedInClick = () =>
  trackEvent("linkedin_click");

export const trackLeetCodeClick = () =>
  trackEvent("leetcode_click");

// ─── Contact Events ────────────────────────────────────────
export const trackEmailCopied = () =>
  trackEvent("email_copied");

export const trackGmailComposeOpened = () =>
  trackEvent("gmail_compose_opened");

// ─── UI Events ─────────────────────────────────────────────
export const trackThemeChanged = (theme: string) =>
  trackEvent("theme_changed", { theme });

export const trackCommandPaletteOpened = () =>
  trackEvent("command_palette_opened");
