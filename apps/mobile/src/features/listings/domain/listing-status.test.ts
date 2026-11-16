import { describe, expect, it } from "vitest";
import { isVisibleInSearch } from "./listing-status";

describe("isVisibleInSearch", () => {
  it("shows an available listing", () => {
    expect(isVisibleInSearch("available")).toBe(true);
  });

  it("shows a listing with a request in progress", () => {
    expect(isVisibleInSearch("in_progress")).toBe(true);
  });

  it("hides a rented listing", () => {
    expect(isVisibleInSearch("rented")).toBe(false);
  });
});
