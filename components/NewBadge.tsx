import { SHOW_NEW_LABELS } from "../lib/freshness";

export function NewBadge() {
  if (!SHOW_NEW_LABELS) {
    return null;
  }

  return <span className="new-badge">New</span>;
}
