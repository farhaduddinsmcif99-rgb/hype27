// mixins/posts-api.mo — public post, comment, and feed API endpoints for Hype27
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import PostTypes "../types/posts";
import UserTypes "../types/users";
import SocialTypes "../types/social";
import PostsLib "../lib/posts";
import UsersLib "../lib/users";
import SocialLib "../lib/social";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<Principal, UserTypes.UserProfileInternal>,
  posts : Map.Map<Common.Id, PostTypes.PostInternal>,
  comments : Map.Map<Common.Id, PostTypes.CommentInternal>,
  reports : List.List<PostTypes.Report>,
  notifications : Map.Map<Principal, List.List<SocialTypes.Notification>>,
  state : { var nextPostId : Nat; var nextCommentId : Nat; var nextReportId : Nat; var nextNotificationId : Nat },
) {
  // ---- helpers ----
  func isBanned(p : Principal) : Bool { UsersLib.isBanned(profiles, p) };

  // ── Feed ─────────────────────────────────────────────────────────────────

  /// Paginated feed — newest-first, excludes deleted / removed / banned-author posts
  public query func getPosts(offset : Nat, limit : Nat) : async [PostTypes.Post] {
    PostsLib.getPosts(posts, isBanned, offset, limit);
  };

  /// Explore: up to `limit` recent public posts
  public query func getRecentPosts(limit : Nat) : async [PostTypes.Post] {
    PostsLib.getRecentPosts(posts, isBanned, limit);
  };

  // ── Post CRUD ──────────────────────────────────────────────────────────────

  public shared ({ caller }) func createPost(
    text : Text,
    imageIds : [Common.ImageBlob],
  ) : async PostTypes.Post {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    if (UsersLib.isBanned(profiles, caller)) Runtime.trap("User is banned");
    PostsLib.createPost(posts, state, caller, text, imageIds, Time.now());
  };

  public shared ({ caller }) func deletePost(postId : Common.Id) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PostsLib.deletePost(posts, caller, postId);
  };

  /// Edit own post — only author, only non-deleted / non-removed posts
  public shared ({ caller }) func editPost(
    postId : Common.Id,
    newText : Text,
    newImageIds : [Common.ImageBlob],
  ) : async PostTypes.Post {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PostsLib.editPost(posts, caller, postId, newText, newImageIds);
  };

  public shared ({ caller }) func likePost(postId : Common.Id) : async PostTypes.Post {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let result = PostsLib.toggleLike(posts, caller, postId);
    // Emit notification to post author if this was a like (not an unlike)
    let alreadyLiked = result.likedBy.find(func(p : Principal) : Bool { Principal.equal(p, caller) }) != null;
    if (alreadyLiked) {
      SocialLib.emit(notifications, state, result.authorPrincipal, #liked, caller, ?postId, Time.now());
    };
    result;
  };

  // ── Comments ───────────────────────────────────────────────────────────────

  public shared ({ caller }) func addComment(
    postId : Common.Id,
    text : Text,
  ) : async PostTypes.Comment {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let comment = PostsLib.addComment(posts, comments, state, caller, postId, text, Time.now());
    // Notify post author
    switch (posts.get(postId)) {
      case (?post) {
        SocialLib.emit(notifications, state, post.authorPrincipal, #commented, caller, ?postId, Time.now());
      };
      case null {};
    };
    comment;
  };

  public query func getComments(postId : Common.Id) : async [PostTypes.Comment] {
    PostsLib.getComments(comments, postId);
  };

  // ── Reports ────────────────────────────────────────────────────────────────

  public shared ({ caller }) func reportPost(
    postId : Common.Id,
    reason : Text,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PostsLib.reportPost(posts, reports, state, caller, postId, reason, Time.now());
  };

  // ── Search ─────────────────────────────────────────────────────────────────

  public query func searchPosts(keyword : Text) : async [PostTypes.Post] {
    PostsLib.searchPosts(posts, isBanned, keyword);
  };
};
