import { describe, expect, test } from "@jest/globals";

import { calculateSubtotal } from "../../src/utils/calculate-subtotal";

describe("calculateSubtotal", () => {
  test("should calculate the subtotal correctly", () => {
    // Arrange
    const unitPrice = 1500;
    const quantity = 3;

    // Act
    const result = calculateSubtotal(unitPrice, quantity);

    // Assert
    expect(result).toBe(4500);
  });

  test.each([
    { description: "zero unit price", price: 0 },
    { description: "negative unit price", price: -1500 },
    { description: "decimal unit price", price: 1500.5 },
  ])("should reject a $description", ({ price }) => {
    expect(() => calculateSubtotal(price, 3)).toThrow(RangeError);
  });

  test("should reject a non-numeric unit price", () => {
    const invalidPrice = "1500" as unknown as number;

    expect(() => calculateSubtotal(invalidPrice, 3)).toThrow(TypeError);
  });

  test("should reject NaN as unit price", () => {
    expect(() => calculateSubtotal(NaN, 3)).toThrow(TypeError);
  });

  test.each([
    { description: "zero quantity", quantity: 0 },
    { description: "negative quantity", quantity: -3 },
    { description: "decimal quantity", quantity: 1.5 },
  ])("should reject a $description", ({ quantity }) => {
    expect(() => calculateSubtotal(1500, quantity)).toThrow(RangeError);
  });

  test("should reject a non-numeric quantity", () => {
    const invalidQuantity = "3" as unknown as number;

    expect(() => calculateSubtotal(1500, invalidQuantity)).toThrow(TypeError);
  });

  test("should reject an unsafe subtotal", () => {
    expect(() => calculateSubtotal(Number.MAX_SAFE_INTEGER, 2)).toThrow(
      RangeError,
    );
  });
});
