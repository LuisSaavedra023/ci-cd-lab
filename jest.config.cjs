/** @type {import('jest').Config} */

module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",

  testMatch: [
    "<rootDir>/tests/**/*.test.ts"
  ],

  clearMocks: true,
  restoreMocks: true,

  collectCoverageFrom: [
    "src/**/*.ts",
    "!src/server.ts"
  ],

  coverageDirectory: "coverage"
};