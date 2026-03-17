import { describe, it, expect } from "vitest";
import { add, subtract, divide } from "./math.js";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("handles negative numbers", () => {
    expect(add(-1, -2)).toBe(-3);
  });

  it("handles zero", () => {
    expect(add(0, 5)).toBe(5);
  });
});

describe("subtract", () => {
  it("subtracts two numbers", () => {
    expect(subtract(10, 3)).toBe(7);
  });

  it("returns negative when second is larger", () => {
    expect(subtract(3, 10)).toBe(-7);
  });
});

describe("divide", () => {
  it("divides two positive numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  it("handles negative divisor", () => {
    expect(divide(10, -2)).toBe(-5);
  });

  it("returns decimal when not evenly divisible", () => {
    expect(divide(7, 2)).toBe(3.5);
  });

  it("throws error when dividing by zero", () => {
    expect(() => divide(5, 0)).toThrow("Cannot divide by zero");
  });
});
