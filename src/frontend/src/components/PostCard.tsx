import { createActor } from "@/backend";
// PostCard — renders a single post with like, comment, edit, delete, report actions
import { HypeAvatar } from "@/components/HypeAvatar";
import { HypeButton } from "@/components/HypeButton";
import { HypeCard } from "@/components/HypeCard";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import {
  useAddComment,
  useComments,
  useDeletePost,
  useToggleLike,
} from "@/hooks/use-feed";
import { cn } from "@/lib/utils";
import type { Comment, Post } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { ExternalBlob } from "@caffeineai/object-storage";
import { Link } from "@tanstack/react-router";
import {
  Edit3,
  Flag,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const diff = Date.now() - ms;
  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return new Date(ms).toLocaleDateString();
}

// Parse @mentions and render as styled spans
function PostText({ text }: { text: string }) {
  const parts = text.split(/(@\w+)/g);
  const renderedParts = parts.map((part, i) =>
    part.startsWith("@") ? (
      <Link
        // biome-ignore lint/suspicious/noArrayIndexKey: text parts have no stable id
        key={i}
        to="/profile/$principal"
        params={{ principal: part.slice(1) }}
        className="text-primary hover:underline font-medium"
      >
        {part}
      </Link>
    ) : (
      <span
        // biome-ignore lint/suspicious/noArrayIndexKey: text parts have no stable id
        key={i}
      >
        {part}
      </span>
    ),
  );
  return (
    <p className="text-foreground text-sm leading-relaxed whitespace-pre-wrap break-words">
      {renderedParts}
    </p>
  );
}

// 2x2 image grid
function ImageGrid({ imageIds }: { imageIds: Uint8Array[] }) {
  if (!imageIds.length) return null;
  const images = imageIds.slice(0, 4);
  const cols = images.length === 1 ? "grid-cols-1" : "grid-cols-2";
  const renderedImages = images.map((id, i) => {
    const blob = ExternalBlob.fromBytes(id as Uint8Array<ArrayBuffer>);
    return (
      <img
        // biome-ignore lint/suspicious/noArrayIndexKey: images are blobs with no stable id
        key={i}
        src={blob.getDirectURL()}
        alt={`Attachment ${i + 1}`}
        className={cn(
          "w-full object-cover",
          images.length === 1 ? "max-h-80" : "h-40",
          images.length === 3 && i === 0 ? "row-span-2 h-full" : "",
        )}
      />
    );
  });
  return (
    <div className={cn("grid gap-1 mt-3 rounded-xl overflow-hidden", cols)}>
      {renderedImages}
    </div>
  );
}

// Single comment row
function CommentRow({ comment }: { comment: Comment }) {
  const { actor } = useActor(createActor);
  const [authorUsername, setAuthorUsername] = useState<string | null>(null);
  // Fetch username on mount
  useEffect(() => {
    if (!actor) return;
    actor.getProfile(comment.authorPrincipal).then((p) => {
      setAuthorUsername(p ? (p.username ?? null) : null);
    });
  }, [actor, comment.authorPrincipal]);

  return (
    <div className="flex gap-2 items-start">
      <HypeAvatar name={authorUsername ?? "?"} size="xs" />
      <div className="flex-1 min-w-0">
        <span className="text-xs font-semibold text-foreground">
          @{authorUsername ?? "..."}
        </span>
        <p className="text-xs text-muted-foreground break-words">
          {comment.text}
        </p>
      </div>
    </div>
  );
}

// ── Main PostCard ─────────────────────────────────────────────────────────────

interface PostCardProps {
  post: Post;
  index: number;
  authorUsername?: string;
  onEdit?: (post: Post) => void;
}

export function PostCard({
  post,
  index,
  authorUsername,
  onEdit,
}: PostCardProps) {
  const { principal, actor } = useAuth();
  const toggleLike = useToggleLike();
  const deletePost = useDeletePost();
  const addComment = useAddComment();

  const [commentsOpen, setCommentsOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const commentInputRef = useRef<HTMLTextAreaElement>(null);

  const { data: comments, isLoading: commentsLoading } = useComments(
    post.id,
    commentsOpen,
  );

  const myPrincipalText = principal?.toText();
  const isLiked = post.likedBy.some((p) => p.toText() === myPrincipalText);
  const isOwn = post.authorPrincipal.toText() === myPrincipalText;
  const likeCount = post.likedBy.length;

  function handleLike() {
    toggleLike.mutate(post.id, {
      onError: () => toast.error("Failed to like post"),
    });
  }

  function handleDelete() {
    deletePost.mutate(post.id, {
      onSuccess: () => toast.success("Post deleted"),
      onError: () => toast.error("Failed to delete post"),
    });
  }

  function handleSubmitComment() {
    const text = commentText.trim();
    if (!text) return;
    addComment.mutate(
      { postId: post.id, text },
      {
        onSuccess: () => {
          setCommentText("");
          toast.success("Comment added");
        },
        onError: () => toast.error("Failed to add comment"),
      },
    );
  }

  return (
    <HypeCard
      padding="none"
      className="border border-white/8 hover:border-white/15 transition-smooth"
    >
      <div className="p-4" data-ocid={`post.item.${index}`}>
        {/* Header: avatar + author + time + menu */}
        <div className="flex items-start gap-3">
          <Link
            to="/profile/$principal"
            params={{ principal: post.authorPrincipal.toText() }}
          >
            <HypeAvatar
              name={authorUsername ?? post.authorPrincipal.toText().slice(0, 6)}
              size="md"
            />
          </Link>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <Link
                  to="/profile/$principal"
                  params={{ principal: post.authorPrincipal.toText() }}
                  className="text-sm font-semibold text-foreground hover:text-primary transition-fast truncate"
                >
                  @{authorUsername ?? post.authorPrincipal.toText().slice(0, 8)}
                </Link>
                <span className="text-xs text-muted-foreground ml-2">
                  · {formatTime(post.createdAt)}
                </span>
              </div>

              {/* Actions menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Post options"
                    data-ocid={`post.options_button.${index}`}
                    className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-white/10 transition-fast flex-shrink-0"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="glass border-white/10"
                >
                  {isOwn && (
                    <>
                      <DropdownMenuItem
                        data-ocid={`post.edit_button.${index}`}
                        className="gap-2 cursor-pointer"
                        onClick={() => onEdit?.(post)}
                      >
                        <Edit3 className="w-4 h-4" /> Edit post
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        data-ocid={`post.delete_button.${index}`}
                        className="gap-2 cursor-pointer text-destructive focus:text-destructive"
                        onClick={handleDelete}
                      >
                        <Trash2 className="w-4 h-4" /> Delete post
                      </DropdownMenuItem>
                    </>
                  )}
                  {!isOwn && (
                    <DropdownMenuItem
                      data-ocid={`post.report_button.${index}`}
                      className="gap-2 cursor-pointer text-muted-foreground"
                      onClick={() =>
                        actor
                          ?.reportPost(post.id, "Reported by user")
                          .catch(() => toast.error("Failed to report post"))
                      }
                    >
                      <Flag className="w-4 h-4" /> Report post
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Post text */}
            <div className="mt-1">
              <PostText text={post.text} />
            </div>
          </div>
        </div>

        {/* Image grid */}
        <ImageGrid imageIds={post.imageIds} />

        {/* Action bar */}
        <div className="flex items-center gap-1 mt-3 pt-3 border-t border-white/5">
          {/* Like */}
          <button
            type="button"
            onClick={handleLike}
            disabled={toggleLike.isPending}
            data-ocid={`post.like_button.${index}`}
            aria-label={isLiked ? "Unlike post" : "Like post"}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-smooth",
              isLiked
                ? "text-pink-400 bg-pink-500/10 hover:bg-pink-500/20"
                : "text-muted-foreground hover:text-pink-400 hover:bg-pink-500/10",
            )}
          >
            <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
            <span>{likeCount}</span>
          </button>

          {/* Comment */}
          <button
            type="button"
            onClick={() => {
              setCommentsOpen((o) => !o);
              setTimeout(() => commentInputRef.current?.focus(), 100);
            }}
            data-ocid={`post.comment_button.${index}`}
            aria-label="Show comments"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{Number(post.commentCount)}</span>
          </button>
        </div>
      </div>

      {/* Collapsible comment section */}
      {commentsOpen && (
        <div
          className="border-t border-white/8 px-4 pb-4 pt-3 space-y-3"
          data-ocid={`post.comments_section.${index}`}
        >
          {commentsLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-3/4" />
            </div>
          ) : comments && comments.length > 0 ? (
            <div className="space-y-2">
              {comments.map((c) => (
                <CommentRow key={c.id.toString()} comment={c} />
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              No comments yet. Be the first!
            </p>
          )}

          {/* Add comment */}
          <div className="flex gap-2 items-end mt-2">
            <textarea
              ref={commentInputRef}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment…"
              rows={1}
              data-ocid={`post.comment_input.${index}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmitComment();
                }
              }}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary min-w-0"
            />
            <HypeButton
              size="icon"
              variant="primary"
              onClick={handleSubmitComment}
              disabled={!commentText.trim() || addComment.isPending}
              data-ocid={`post.comment_submit.${index}`}
              aria-label="Submit comment"
            >
              <Send className="w-4 h-4" />
            </HypeButton>
          </div>
        </div>
      )}
    </HypeCard>
  );
}
