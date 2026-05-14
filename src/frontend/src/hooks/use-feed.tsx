// Feed hook: fetches posts with pagination, polling, and optimistic mutations
import { createActor } from "@/backend";
import type { Comment, Post } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { ExternalBlob } from "@caffeineai/object-storage";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

const PAGE_SIZE = 10n;

// ── Posts ────────────────────────────────────────────────────────────────────

export function useInfinitePosts() {
  const { actor, isFetching } = useActor(createActor);

  return useInfiniteQuery<
    Post[],
    Error,
    { pages: Post[][]; pageParams: bigint[] },
    [string],
    bigint
  >({
    queryKey: ["posts"],
    queryFn: async ({ pageParam }) => {
      if (!actor) return [];
      return actor.getPosts(pageParam, PAGE_SIZE);
    },
    initialPageParam: 0n,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < Number(PAGE_SIZE)) return undefined;
      return BigInt(allPages.flat().length);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
    staleTime: 10_000,
  });
}

export function useRecentPosts(limit = 5n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Post[]>({
    queryKey: ["recentPosts", limit.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecentPosts(limit);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

// ── Like ────────────────────────────────────────────────────────────────────

export function useToggleLike() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (postId: bigint) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.likePost(postId);
    },
    onMutate: async (_postId) => {
      await qc.cancelQueries({ queryKey: ["posts"] });
      const snapshot = qc.getQueryData(["posts"]);
      // Optimistic toggle handled locally in PostCard component
      return { snapshot };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (_err, _postId, ctx) => {
      if (ctx?.snapshot) qc.setQueryData(["posts"], ctx.snapshot);
    },
  });
}

// ── Delete ──────────────────────────────────────────────────────────────────

export function useDeletePost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (postId: bigint) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.deletePost(postId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

// ── Edit ────────────────────────────────────────────────────────────────────

export function useEditPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      postId,
      newText,
      newImageIds,
    }: {
      postId: bigint;
      newText: string;
      newImageIds: Uint8Array[];
    }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.editPost(postId, newText, newImageIds);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

// ── Create ──────────────────────────────────────────────────────────────────

export function useCreatePost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      text,
      imageIds,
    }: {
      text: string;
      imageIds: Uint8Array[];
    }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.createPost(text, imageIds);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

// ── Comments ────────────────────────────────────────────────────────────────

export function useComments(postId: bigint, enabled: boolean) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Comment[]>({
    queryKey: ["comments", postId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getComments(postId);
    },
    enabled: enabled && !!actor && !isFetching,
  });
}

export function useAddComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, text }: { postId: bigint; text: string }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.addComment(postId, text);
    },
    onSuccess: (_data, { postId }) => {
      qc.invalidateQueries({ queryKey: ["comments", postId.toString()] });
      qc.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

// ── Image upload helper ──────────────────────────────────────────────────────

export async function uploadImageBlob(file: File): Promise<Uint8Array> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const blob = ExternalBlob.fromBytes(bytes);
  return blob.getBytes();
}

export { ExternalBlob };
