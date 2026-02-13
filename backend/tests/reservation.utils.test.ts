import { describe, expect, it } from "vitest";
import { hasOverlap } from "../src/modules/reservations/reservation.utils.js";

describe("hasOverlap", () => {
  it("returns true when intervals overlap", () => {
    expect(hasOverlap(new Date("2026-01-01T10:00:00Z"), new Date("2026-01-01T12:00:00Z"), new Date("2026-01-01T11:00:00Z"), new Date("2026-01-01T13:00:00Z"))).toBe(true);
  });

  it("returns false when intervals are separate", () => {
    expect(hasOverlap(new Date("2026-01-01T10:00:00Z"), new Date("2026-01-01T12:00:00Z"), new Date("2026-01-01T12:00:00Z"), new Date("2026-01-01T13:00:00Z"))).toBe(false);
  });
});
