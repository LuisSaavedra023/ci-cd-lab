export interface Client {
  id: string;
  name: string;
  email: string;
}

export type CreateClientInput = Pick<
  Client,
  "name" | "email"
>;