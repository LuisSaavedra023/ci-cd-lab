const assertPositiveSafeInteger = (value: number, fieldName: string): void => {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError(`${fieldName} must be a finite number`);
  }

  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`${fieldName} must be a safe integer`);
  }

  if (value <= 0) {
    throw new RangeError(`${fieldName} must be greater than zero`);
  }
};

export const calculateSubtotal = (
  unitPrice: number,
  quantity: number,
): number => {
  assertPositiveSafeInteger(unitPrice, "unitPrice");
  assertPositiveSafeInteger(quantity, "quantity");

  const subtotal = unitPrice * quantity;

  if (!Number.isSafeInteger(subtotal)) {
    throw new RangeError("subtotal exceeds the safe integer range");
  }

  return subtotal;
};
