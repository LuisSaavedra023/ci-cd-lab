import request from "supertest";
import { app } from "../../src/app";
import { describe, expect, test } from "@jest/globals";

describe("GET /health", () => {
  test("should return HTTP 200", async () => {
    const response = await request(app)
      .get("/health")
      .expect(200);

    expect(response.body).toEqual({
      status: "ok",
    });
  });
});