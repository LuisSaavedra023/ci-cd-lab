import { beforeEach, describe, expect, jest, test } from "@jest/globals";

import type {
  Client,
  CreateClientInput,
} from "../../src/modules/clients/client.types";

// import type { ClientRepository } from "../../src/modules/clients/client.repository";

import { ClientService } from "../../src/modules/clients/client.service";

import { ClientAlreadyExistsError } from "../../src/modules/clients/client.errors";

const mockClient: Client = {
  id: "client-001",
  name: "Carlos Pérez",
  email: "carlos@example.com",
};

const mockClientInput: CreateClientInput = {
  name: "Carlos Pérez",
  email: "carlos@example.com",
};

const createRepositoryMock = () => {
  const findByEmail = jest.fn(
    async (_email: string): Promise<Client | null> => {
      console.log(_email);
      return null
    },
  );

  const create = jest.fn(
    async (input: CreateClientInput): Promise<Client> => ({
      id: "client-001",
      ...input,
    }),
  );

  return {
    findByEmail,
    create,
  };
};

describe("ClientService", () => {
  let repository: ReturnType<typeof createRepositoryMock>;
  let clientService: ClientService;

  beforeEach(() => {
    repository = createRepositoryMock();

    clientService = new ClientService(repository);
  });

  test("should create a client successfully", async () => {
    // Arrange
    repository.findByEmail.mockResolvedValue(null);

    repository.create.mockResolvedValue(mockClient);

    // Act
    const result = await clientService.create(mockClientInput);

    // Assert
    expect(result).toEqual(mockClient);

    expect(repository.findByEmail).toHaveBeenCalledTimes(1);

    expect(repository.findByEmail).toHaveBeenCalledWith(mockClientInput.email);

    expect(repository.create).toHaveBeenCalledTimes(1);

    expect(repository.create).toHaveBeenCalledWith(mockClientInput);
  });

  test("should reject an existing client", async () => {
    // Arrange
    repository.findByEmail.mockResolvedValue(mockClient);

    // Act & Assert
    await expect(clientService.create(mockClientInput)).rejects.toThrow(
      ClientAlreadyExistsError,
    );

    expect(repository.findByEmail).toHaveBeenCalledTimes(1);

    expect(repository.create).not.toHaveBeenCalled();
  });

  test("should propagate repository errors", async () => {
    // Arrange
    const databaseError = new Error("Database connection failed");

    repository.findByEmail.mockRejectedValue(databaseError);

    // Act & Assert
    await expect(clientService.create(mockClientInput)).rejects.toBe(
      databaseError,
    );

    // Verify
    expect(repository.findByEmail).toHaveBeenCalledTimes(1);

    expect(repository.create).not.toHaveBeenCalled();
  });
});
