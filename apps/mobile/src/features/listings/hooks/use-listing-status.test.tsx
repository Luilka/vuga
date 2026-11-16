import { describe, expect, it } from "vitest";
import { renderHook } from "@testing-library/react-native";
import { useListingStatus } from "./use-listing-status";

describe("useListingStatus", () => {
  it("lets a seeker book an available listing", async () => {
    const { result } = await renderHook(() => useListingStatus("available"));

    expect(result.current).toEqual({ label: "Disponible", tone: "positive", canBook: true });
  });

  it("offers the waiting line when a request is in progress", async () => {
    const { result } = await renderHook(() => useListingStatus("in_progress"));

    expect(result.current).toEqual({ label: "En démarche", tone: "warning", canBook: false });
  });

  it("does not let a seeker book a rented listing", async () => {
    const { result } = await renderHook(() => useListingStatus("rented"));

    expect(result.current).toEqual({ label: "Loué", tone: "neutral", canBook: false });
  });
});
