import { describe, expect, jest, test } from "@jest/globals";

import { messageBuilder } from "../../src/utils/message-builder";

describe("messageBuilder", () => {
  test("should build a welcome message", () => {
    // Arrange
    const spy = jest.spyOn(messageBuilder, "buildWelcomeMessage");

    // Act
    const result = messageBuilder.buildWelcomeMessage("Carlos");

    // Assert
    expect(result).toBe("Bienvenido, Carlos");

    expect(spy).toHaveBeenCalledTimes(1);

    expect(spy).toHaveBeenCalledWith("Carlos");
  });

  test("should replace the original implementation", () => {
    // Arrange
    const spy = jest
      .spyOn(messageBuilder, "buildWelcomeMessage")
      .mockReturnValue("Mensaje simulado");

    // Act
    const result = messageBuilder.buildWelcomeMessage("Carlos");

    // Assert
    expect(result).toBe("Mensaje simulado");

    expect(spy).toHaveBeenCalledTimes(1);

    expect(spy).toHaveBeenCalledWith("Carlos");
  });

  test("return the original message", () => {
    //Arrange
    const spy = jest.spyOn(messageBuilder,"buildWelcomeMessage");

    //Act
    const result = messageBuilder.buildWelcomeMessage("Luis");

    //Assert
    //Desafio A.
    expect(result).toBe("Bienvenido, Luis");

    expect(spy).toHaveBeenCalledTimes(1);

    expect(spy).toHaveBeenCalledWith("Luis");
    //Desafio C.
    expect(spy).toHaveReturnedWith("Bienvenido, Luis");
  })

  test("return a personality message", () => {
    //Arrange
    const spy = jest.spyOn(messageBuilder,"buildWelcomeMessage").mockReturnValue("Mensaje personalizado");

    // Act
    const result = messageBuilder.buildWelcomeMessage("Luis");

    // Assert
    expect(result).toBe("Mensaje personalizado");
    expect(spy).toHaveBeenCalledTimes(1);
  })
});
