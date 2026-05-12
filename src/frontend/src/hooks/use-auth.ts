import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import type { Identity } from "@icp-sdk/core/agent";
import { useQueryClient } from "@tanstack/react-query";

export interface UseAuthReturn {
  isAuthenticated: boolean;
  isInitializing: boolean;
  isLoggingIn: boolean;
  identity: Identity | null;
  principal: string | null;
  login: () => void;
  logout: () => void;
}

export function useAuth(): UseAuthReturn {
  const {
    login,
    clear,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    identity,
  } = useInternetIdentity();

  const queryClient = useQueryClient();

  const logout = () => {
    clear();
    queryClient.clear();
  };

  const principal =
    isAuthenticated && identity ? identity.getPrincipal().toString() : null;

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    identity: identity ?? null,
    principal,
    login,
    logout,
  };
}
