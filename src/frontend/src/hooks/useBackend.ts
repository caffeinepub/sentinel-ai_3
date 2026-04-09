import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { AnalysisResult, ReviewEntry } from "../types";

function useBackendActor() {
  return useActor(createActor);
}

export function useAnalyzeReview() {
  const { actor, isFetching } = useBackendActor();
  return useMutation<AnalysisResult, Error, string>({
    mutationFn: async (text: string) => {
      if (!actor || isFetching) throw new Error("Backend not ready");
      return actor.analyzeReview(text);
    },
  });
}

export function useSaveReview() {
  const { actor, isFetching } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<bigint, Error, { text: string; result: AnalysisResult }>({
    mutationFn: async ({ text, result }) => {
      if (!actor || isFetching) throw new Error("Backend not ready");
      return actor.saveReview(text, result);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["history"] });
    },
  });
}

export function useHistory() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ReviewEntry[]>({
    queryKey: ["history"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDeleteReview() {
  const { actor, isFetching } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id: bigint) => {
      if (!actor || isFetching) throw new Error("Backend not ready");
      return actor.deleteReview(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["history"] });
    },
  });
}

export function useClearHistory() {
  const { actor, isFetching } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      if (!actor || isFetching) throw new Error("Backend not ready");
      return actor.clearHistory();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["history"] });
    },
  });
}
