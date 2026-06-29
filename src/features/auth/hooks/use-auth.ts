import { useMutation } from "@tanstack/react-query";

import { getErrorMessage } from "@/lib/utils";

import { authService } from "../api/auth.service";
import { useAuthStore } from "../stores/auth.store";
import type { LoginInput } from "../schemas/auth.schema";

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const logout = useAuthStore((s) => s.clearAuth);

  return { user, isAuthenticated, logout };
}

export function usePostLogin() {
  const setAuth = useAuthStore((s) => s.setAuth);

  const mutation = useMutation({
    mutationFn: (payload: LoginInput) => authService.login(payload),
    onSuccess: setAuth,
  });

  return {
    login: mutation.mutate,
    isLoading: mutation.isPending,
    error: getErrorMessage(mutation.error),
  };
}
