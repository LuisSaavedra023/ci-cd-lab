import {describe, test, expect } from "@jest/globals";

describe("Jest Quality Gate", () => {
  test("detects an incorrect expected result", () => {
    expect(2 + 2).toBe(5);
  });
});