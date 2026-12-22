export const PROJECT_IMAGE_DIMS: Readonly<Record<string, readonly [number, number]>> = {
  "/images/projects/arzhiva-desktop-files.webp": [1280, 800],
  "/images/projects/arzhiva-desktop-nearby.webp": [1024, 621],
  "/images/projects/arzhiva-desktop-vault.webp": [1280, 800],
  "/images/projects/arzhiva-desktop-webdav.webp": [1100, 1150],
  "/images/projects/arzhiva-icon-sm.webp": [128, 128],
  "/images/projects/arzhiva-mobile-nearby.webp": [840, 1820],
  "/images/projects/arzhiva-mobile-vault.webp": [412, 915],
  "/images/projects/arzhiva-ui-1.webp": [840, 1776],
  "/images/projects/arzhiva-ui-2.webp": [840, 1776],
  "/images/projects/arzhiva-ui-3.webp": [840, 1776],
  "/images/projects/babrikhan-logo-sm.webp": [128, 128],
  "/images/projects/babrikhan-v13-bundles-offline.webp": [720, 1280],
  "/images/projects/babrikhan-v13-gameplay.webp": [1280, 720],
  "/images/projects/babrikhan-v13-hero.webp": [1280, 720],
  "/images/projects/babrikhan-v13-home-decks.webp": [720, 1280],
  "/images/projects/babrikhan-v13-mix-mode.webp": [720, 1280],
  "/images/projects/babrikhan-v13-results-edit.webp": [720, 1280],
  "/images/projects/babrikhan-v13-rule-modes.webp": [720, 1280],
  "/images/projects/rata-fa-home.webp": [615, 1280],
  "/images/projects/rata-fa-pomodoro.webp": [614, 1280],
  "/images/projects/rata-fa-writer.webp": [612, 1280],
  "/images/projects/rata-live-1.webp": [780, 1688],
  "/images/projects/rata-live-2.webp": [780, 1688],
  "/images/projects/rata-live-editor.webp": [780, 1688],
  "/images/projects/rata-live-pomodoro.webp": [780, 1688],
  "/images/projects/rata-logo-sm.webp": [128, 128],
  "/images/projects/serptect-en-architecture.webp": [1600, 1000],
  "/images/projects/serptect-en-architecture-sm.webp": [800, 500],
  "/images/projects/serptect-en-gsc.webp": [1600, 1000],
  "/images/projects/serptect-en-gsc-sm.webp": [800, 500],
  "/images/projects/serptect-en-overview.webp": [1600, 1000],
  "/images/projects/serptect-en-overview-sm.webp": [800, 500],
  "/images/projects/serptect-en-toolkit.webp": [1600, 1000],
  "/images/projects/serptect-en-toolkit-sm.webp": [800, 500],
  "/images/projects/serptect-fa-architecture.webp": [1600, 1000],
  "/images/projects/serptect-fa-architecture-sm.webp": [800, 500],
  "/images/projects/serptect-fa-gsc.webp": [1600, 1000],
  "/images/projects/serptect-fa-gsc-sm.webp": [800, 500],
  "/images/projects/serptect-fa-overview.webp": [1600, 1000],
  "/images/projects/serptect-fa-overview-sm.webp": [800, 500],
  "/images/projects/serptect-fa-toolkit.webp": [1600, 1000],
  "/images/projects/serptect-fa-toolkit-sm.webp": [800, 500],
};

const RESPONSIVE_WEBP_SM: Readonly<Record<string, string>> = {
  "/images/projects/serptect-en-overview.webp": "/images/projects/serptect-en-overview-sm.webp",
  "/images/projects/serptect-en-architecture.webp": "/images/projects/serptect-en-architecture-sm.webp",
  "/images/projects/serptect-en-gsc.webp": "/images/projects/serptect-en-gsc-sm.webp",
  "/images/projects/serptect-en-toolkit.webp": "/images/projects/serptect-en-toolkit-sm.webp",
  "/images/projects/serptect-fa-overview.webp": "/images/projects/serptect-fa-overview-sm.webp",
  "/images/projects/serptect-fa-architecture.webp": "/images/projects/serptect-fa-architecture-sm.webp",
  "/images/projects/serptect-fa-gsc.webp": "/images/projects/serptect-fa-gsc-sm.webp",
  "/images/projects/serptect-fa-toolkit.webp": "/images/projects/serptect-fa-toolkit-sm.webp",
};

export function getImageSize(src: string): { width?: number; height?: number } {
  const dims = PROJECT_IMAGE_DIMS[src];
  return dims ? { width: dims[0], height: dims[1] } : {};
}

export function getResponsiveImageAttrs(
  src: string,
  sizes = "(max-width:767px) 100vw, 680px"
): { width?: number; height?: number; srcset?: string; sizes?: string } {
  const size = getImageSize(src);
  const sm = RESPONSIVE_WEBP_SM[src];
  if (!sm) return size;
  return {
    ...size,
    srcset: `${sm} 800w, ${src} 1600w`,
    sizes,
  };
}
