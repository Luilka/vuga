export type ListingStatus = "available" | "in_progress" | "rented";

const SEARCHABLE_STATUSES: readonly ListingStatus[] = ["available", "in_progress"];

export function isVisibleInSearch(status: ListingStatus): boolean {
  return SEARCHABLE_STATUSES.includes(status);
}
