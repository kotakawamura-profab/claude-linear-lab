import { describe, it, expect } from "vitest";
import { add, subtract, multiply } from "./math.js";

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

describe("multiply", () => {
  it("multiplies two positive numbers", () => {
    expect(multiply(3, 4)).toBe(12);
  });

  it("handles negative numbers", () => {
    expect(multiply(-2, 3)).toBe(-6);
  });

  it("handles two negative numbers", () => {
    expect(multiply(-3, -4)).toBe(12);
  });

  it("handles zero", () => {
    expect(multiply(5, 0)).toBe(0);
  });
});
