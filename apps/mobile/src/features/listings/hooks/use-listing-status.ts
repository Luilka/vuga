import type { ListingStatus } from "../domain/listing-status";
import { STATUS_PRESENTATION, type StatusPresentation } from "./listing-status-presentation";

export function useListingStatus(status: ListingStatus): StatusPresentation {
  return STATUS_PRESENTATION[status];
}
