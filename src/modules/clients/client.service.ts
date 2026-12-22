import type { ClientRepository } from "./client.repository";

import type { Client, CreateClientInput } from "./client.types";

import { ClientAlreadyExistsError } from "./client.errors";

export class ClientService {
  constructor(
    private readonly clientRepository: ClientRepository
  ) {}

  async create(input: CreateClientInput): Promise<Client> {

    const existingClient =
      await this.clientRepository.findByEmail(input.email);

    if (existingClient) {
      throw new ClientAlreadyExistsError(input.email);
    }

    return this.clientRepository.create(input);
  }
}