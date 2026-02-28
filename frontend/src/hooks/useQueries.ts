import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, CommunityDrink } from '../backend';

// ── User Profile ──────────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// ── Community Drinks ──────────────────────────────────────────────────────────

export function useListCommunityDrinks() {
  const { actor, isFetching } = useActor();

  return useQuery<CommunityDrink[]>({
    queryKey: ['communityDrinks'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCommunityDrinks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCommunityDrink() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, description }: { name: string; description: string | null }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addCommunityDrink(name, description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['communityDrinks'] });
    },
  });
}

// ── Ratings ───────────────────────────────────────────────────────────────────

export function useGetDrinkRatings(drinkId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[import('../backend').CommunityDrink['creator'], bigint]>>({
    queryKey: ['drinkRatings', drinkId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDrinkRatings(drinkId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetMyRating(drinkId: bigint, isAuthenticated: boolean) {
  const { actor, isFetching } = useActor();

  return useQuery<bigint | null>({
    queryKey: ['myRating', drinkId.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyRating(drinkId);
    },
    enabled: !!actor && !isFetching && isAuthenticated,
    retry: false,
  });
}

export function useRateDrink(drinkId: bigint) {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (rating: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.rateDrink(drinkId, rating);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drinkRatings', drinkId.toString()] });
      queryClient.invalidateQueries({ queryKey: ['myRating', drinkId.toString()] });
    },
  });
}
