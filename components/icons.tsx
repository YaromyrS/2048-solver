import type { ReactNode } from 'react';

/**
 * Line icons drawn on a 24×24 grid and centred on it. Text glyphs (↶ ⌂ ↻) sit
 * at different heights in every platform font, so they never looked centred
 * in the buttons; SVG renders the same everywhere.
 *
 * Decorative: the button around an icon carries the accessible name.
 */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function UndoIcon() {
  return (
    <Icon>
      <path d="M8.5 4.5 4 9l4.5 4.5" />
      <path d="M4 9h10.5a5.25 5.25 0 0 1 0 10.5H10" />
    </Icon>
  );
}

export function HomeIcon() {
  return (
    <Icon>
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M6 9.5V20h12V9.5" />
    </Icon>
  );
}

export function RestartIcon() {
  return (
    <Icon>
      <path d="M19.5 12a7.5 7.5 0 1 1-7.5-7.5c2.1 0 4.1.83 5.6 2.28L19.5 9" />
      <path d="M19.5 4.5V9H15" />
    </Icon>
  );
}

export function PauseIcon() {
  return (
    <Icon>
      <path d="M9 6v12M15 6v12" />
    </Icon>
  );
}

export function GlobeIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5s1.2-6.1 3.5-8.5z" />
    </Icon>
  );
}

export function PlayIcon() {
  return (
    <Icon>
      <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
    </Icon>
  );
}

/**
 * A filled heart for the donation link, drawn to match the weight of the
 * GitHub mark beside it. Decorative: the link carries the accessible name.
 */
export function HeartIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 20.6C11.6 20.3 2.5 14.4 2.5 8.6 2.5 5.6 4.8 3.5 7.4 3.5c1.9 0 3.7 1.1 4.6 2.8.9-1.7 2.7-2.8 4.6-2.8 2.6 0 4.9 2.1 4.9 5.1 0 5.8-9.1 11.7-9.5 12z" />
    </svg>
  );
}

/**
 * GitHub's mark (filled, unlike the line icons above), for the link to the
 * source code. Decorative: the link carries the accessible name.
 */
export function GitHubIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 16 16"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
