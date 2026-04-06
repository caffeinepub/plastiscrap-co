import { useMutation, useQuery } from "@tanstack/react-query";
import type { Stats } from "../backend";
import { useActor } from "./useActor";

export function useGetStats() {
  const { actor, isFetching } = useActor();
  return useQuery<Stats>({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor) {
        return {
          yearsInBusiness: 15n,
          warehouses: 50n,
          clients: 2000n,
          cargoHandled: 10000000n,
        };
      }
      return actor.getStats();
    },
    enabled: !isFetching,
    staleTime: 60_000,
  });
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      message,
    }: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Backend not available");
      return actor.submitContactForm(name, email, message);
    },
  });
}
