/** Flip to false to hide every "New" badge on the guide and notes. */
export const SHOW_NEW_LABELS = true;

/** Notes dated on or after this day get a New badge while labels are on. */
export const NEW_CONTENT_SINCE = "2026-10-07";

export function isNewNote(date: string): boolean {
  return SHOW_NEW_LABELS && date >= NEW_CONTENT_SINCE;
}
