import { api } from "@/lib/api";
import { env } from "@/lib/env";

import { authMock } from "./auth.mock";
import type { LoginInput } from "../schemas/auth.schema";
import type { LoginResponse, User } from "../types/auth.types";

export const authService = {
  login: async (payload: LoginInput): Promise<LoginResponse> => {
    if (env.useMock) return authMock.login(payload);
    const { data } = await api.post<LoginResponse>("/auth/login", payload);
    return data;
  },

  getProfile: async (): Promise<User> => {
    const { data } = await api.get<User>("/auth/me");
    return data;
  },

  logout: async (): Promise<void> => {
    await api.post("/auth/logout");
  },
};
