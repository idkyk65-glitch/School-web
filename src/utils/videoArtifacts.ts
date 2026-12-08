export interface HeroPlaybackInputs {
  isHoveringHero: boolean;
  isHoveringVideoControl: boolean;
  isPinnedCinema: boolean;
}

export interface HeroPlaybackState {
  isVideoPlaying: boolean;
  isLettersHidden: boolean;
}

/**
 * Validates that a film source points to a local static video artifact or uploaded Blob URL,
 * never an external streaming iframe URL.
 */
export function isLocalVideoPath(src: string): boolean {
  if (!src) return false;
  return (
    (src.startsWith('/videos/') && src.endsWith('.mp4')) ||
    src.startsWith('blob:')
  );
}

/**
 * Resolves the active film item by ID with safe fallback to the first item.
 */
export function resolveActiveFilm<T extends { id: string }>(
  films: readonly T[],
  activeId: string
): T {
  return films.find((film) => film.id === activeId) ?? films[0];
}

/**
 * Computes Hero video playback and overlay typography visibility from cursor/pin states.
 */
export function getHeroPlaybackState(
  inputs: HeroPlaybackInputs
): HeroPlaybackState {
  const isVideoPlaying =
    inputs.isHoveringHero || inputs.isHoveringVideoControl || inputs.isPinnedCinema;
  const isLettersHidden =
    inputs.isHoveringVideoControl || inputs.isPinnedCinema;
  return { isVideoPlaying, isLettersHidden };
}
