import type { ListingStatus } from "../domain/listing-status";

export type StatusTone = "positive" | "warning" | "neutral";

export type StatusPresentation = {
  label: string;
  tone: StatusTone;
  canBook: boolean;
};

export const STATUS_PRESENTATION: Record<ListingStatus, StatusPresentation> = {
  available: { label: "Disponible", tone: "positive", canBook: true },
  in_progress: { label: "En démarche", tone: "warning", canBook: false },
  rented: { label: "Loué", tone: "neutral", canBook: false },
};
