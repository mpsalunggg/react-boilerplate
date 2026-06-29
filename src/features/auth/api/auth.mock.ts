import type { LoginInput } from "../schemas/auth.schema";
import type { LoginResponse } from "../types/auth.types";

const DEMO_EMAIL = "admin@example.com";
const DEMO_PASSWORD = "password";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authMock = {
  login: async ({ email, password }: LoginInput): Promise<LoginResponse> => {
    await delay(600);

    if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      throw new Error("Email atau password salah");
    }

    return {
      token: "mock-jwt-token",
      user: { id: "1", name: "Admin", email: DEMO_EMAIL },
    };
  },
};
