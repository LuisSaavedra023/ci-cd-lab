import type {
  Client,
  CreateClientInput
} from "./client.types";

export interface ClientRepository {
  findByEmail(email: string): Promise<Client | null>;

  create(input: CreateClientInput): Promise<Client>;
}