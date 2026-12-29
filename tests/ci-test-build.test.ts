import { describe, expect, test } from "@jest/globals";

describe("test-build", () => {
    test("controlled CI failure", () => {
  expect(2 + 2).toBe(4);
});
})
