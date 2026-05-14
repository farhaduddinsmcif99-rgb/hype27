// lib/posts.mo — post, comment, and report domain logic for Hype27
import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import PostTypes "../types/posts";
import UserTypes "../types/users";
import Array "mo:core/Array";
import Order "mo:core/Order";

module {
  // ── Converters ─────────────────────────────────────────────────────────────

  /// Convert internal mutable post to public shared type
  public func toPublic(self : PostTypes.PostInternal) : PostTypes.Post {
    {
      id = self.id;
      authorPrincipal = self.authorPrincipal;
      text = self.text;
      imageIds = self.imageIds;
      likedBy = self.likedBy;
      commentCount = self.commentCount;
      createdAt = self.createdAt;
      isDeleted = self.isDeleted;
      isRemoved = self.isRemoved;
      reportCount = self.reportCount;
    };
  };

  /// Convert internal mutable comment to public shared type
  public func commentToPublic(self : PostTypes.CommentInternal) : PostTypes.Comment {
    {
      id = self.id;
      postId = self.postId;
      authorPrincipal = self.authorPrincipal;
      text = self.text;
      createdAt = self.createdAt;
    };
  };

  // ── Post CRUD ──────────────────────────────────────────────────────────────

  /// Create a new post; returns the new post's public view
  public func createPost(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    state : { var nextPostId : Nat },
    author : Principal,
    text : Text,
    imageIds : [Common.ImageBlob],
    now : Common.Timestamp,
  ) : PostTypes.Post {
    let id = state.nextPostId;
    state.nextPostId += 1;
    let post : PostTypes.PostInternal = {
      id;
      authorPrincipal = author;
      var text;
      imageIds;
      var likedBy = [];
      var commentCount = 0;
      createdAt = now;
      var isDeleted = false;
      var isRemoved = false;
      var reportCount = 0;
    };
    posts.add(id, post);
    toPublic(post);
  };

  /// Soft-delete a post (author only). Traps if not found or unauthorised.
  public func deletePost(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    caller : Principal,
    postId : Common.Id,
  ) : () {
    let post = switch (posts.get(postId)) {
      case (?p) p;
      case null Runtime.trap("Post not found");
    };
    if (not Principal.equal(post.authorPrincipal, caller)) Runtime.trap("Unauthorized: not the author");
    post.isDeleted := true;
  };

  /// Edit a post (author only). Traps if not found, unauthorized, deleted, or removed.
  public func editPost(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    caller : Principal,
    postId : Common.Id,
    newText : Text,
    newImageIds : [Common.ImageBlob],
  ) : PostTypes.Post {
    let post = switch (posts.get(postId)) {
      case (?p) p;
      case null Runtime.trap("Post not found");
    };
    if (not Principal.equal(post.authorPrincipal, caller)) Runtime.trap("Unauthorized: not the author");
    if (post.isDeleted) Runtime.trap("Cannot edit a deleted post");
    if (post.isRemoved) Runtime.trap("Cannot edit a removed post");
    // imageIds is immutable on PostInternal so replace the whole entry
    let updated : PostTypes.PostInternal = {
      id = post.id;
      authorPrincipal = post.authorPrincipal;
      var text = newText;
      imageIds = newImageIds;
      var likedBy = post.likedBy;
      var commentCount = post.commentCount;
      createdAt = post.createdAt;
      var isDeleted = post.isDeleted;
      var isRemoved = post.isRemoved;
      var reportCount = post.reportCount;
    };
    posts.add(postId, updated);
    toPublic(updated);
  };

  /// Toggle like on a post for `caller`; returns updated public post
  public func toggleLike(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    caller : Principal,
    postId : Common.Id,
  ) : PostTypes.Post {
    let post = switch (posts.get(postId)) {
      case (?p) p;
      case null Runtime.trap("Post not found");
    };
    let alreadyLiked = post.likedBy.find<Principal>(func(p : Principal) : Bool { Principal.equal(p, caller) }) != null;
    if (alreadyLiked) {
      post.likedBy := post.likedBy.filter<Principal>(func(p : Principal) : Bool { not Principal.equal(p, caller) });
    } else {
      post.likedBy := post.likedBy.concat([caller]);
    };
    toPublic(post);
  };

  // ── Paginated feed ─────────────────────────────────────────────────────────

  /// Return `limit` posts starting at `offset`, newest-first,
  /// excluding deleted / removed / posts by banned authors.
  public func getPosts(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    bannedAuthors : (Principal -> Bool),
    offset : Nat,
    limit : Nat,
  ) : [PostTypes.Post] {
    let all = posts.values()
      .filter(func(p) {
        not p.isDeleted and not p.isRemoved and not bannedAuthors(p.authorPrincipal)
      })
      .map(func(p) { toPublic(p) })
      .toArray()
      .sort(func(a : PostTypes.Post, b : PostTypes.Post) : Order.Order { Nat.compare(b.id, a.id) });
    if (offset >= all.size()) return [];
    let end = Nat.min(offset + limit, all.size());
    all.sliceToArray(offset.toInt(), end.toInt());
  };

  /// Return the most-recent `limit` public posts (explore page)
  public func getRecentPosts(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    bannedAuthors : (Principal -> Bool),
    limit : Nat,
  ) : [PostTypes.Post] {
    getPosts(posts, bannedAuthors, 0, limit);
  };

  // ── Comments ───────────────────────────────────────────────────────────────

  /// Add a comment to a post; returns the new comment's public view
  public func addComment(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    comments : Map.Map<Common.Id, PostTypes.CommentInternal>,
    state : { var nextCommentId : Nat },
    author : Principal,
    postId : Common.Id,
    text : Text,
    now : Common.Timestamp,
  ) : PostTypes.Comment {
    let post = switch (posts.get(postId)) {
      case (?p) p;
      case null Runtime.trap("Post not found");
    };
    if (post.isDeleted or post.isRemoved) Runtime.trap("Post not available");
    let id = state.nextCommentId;
    state.nextCommentId += 1;
    let comment : PostTypes.CommentInternal = {
      id;
      postId;
      authorPrincipal = author;
      var text;
      createdAt = now;
    };
    comments.add(id, comment);
    post.commentCount += 1;
    commentToPublic(comment);
  };

  /// Return all comments for a post
  public func getComments(
    comments : Map.Map<Common.Id, PostTypes.CommentInternal>,
    postId : Common.Id,
  ) : [PostTypes.Comment] {
    comments.values()
      .filter(func(c) { c.postId == postId })
      .map(func(c) { commentToPublic(c) })
      .toArray();
  };

  // ── Reports ────────────────────────────────────────────────────────────────

  /// File a report against a post; increments post.reportCount
  public func reportPost(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    reports : List.List<PostTypes.Report>,
    state : { var nextReportId : Nat },
    reporter : Principal,
    postId : Common.Id,
    reason : Text,
    now : Common.Timestamp,
  ) : () {
    let post = switch (posts.get(postId)) {
      case (?p) p;
      case null Runtime.trap("Post not found");
    };
    let id = state.nextReportId;
    state.nextReportId += 1;
    let report : PostTypes.Report = {
      id;
      reporterPrincipal = reporter;
      postId;
      reason;
      createdAt = now;
    };
    reports.add(report);
    post.reportCount += 1;
  };

  /// Return all posts that have at least one report (admin view)
  public func getReportedPosts(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
  ) : [PostTypes.Post] {
    posts.values()
      .filter(func(p) { p.reportCount > 0 })
      .map(func(p) { toPublic(p) })
      .toArray();
  };

  // ── Admin ──────────────────────────────────────────────────────────────────

  /// Admin removes a post (sets isRemoved flag)
  public func adminRemovePost(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    postId : Common.Id,
  ) : () {
    switch (posts.get(postId)) {
      case (?p) p.isRemoved := true;
      case null Runtime.trap("Post not found");
    };
  };

  // ── Search ─────────────────────────────────────────────────────────────────

  /// Case-insensitive substring search across non-deleted, non-removed posts
  public func searchPosts(
    posts : Map.Map<Common.Id, PostTypes.PostInternal>,
    bannedAuthors : (Principal -> Bool),
    keyword : Text,
  ) : [PostTypes.Post] {
    let lower = keyword.toLower();
    posts.values()
      .filter(func(p) {
        not p.isDeleted and not p.isRemoved and not bannedAuthors(p.authorPrincipal)
        and p.text.toLower().contains(#text lower)
      })
      .map(func(p) { toPublic(p) })
      .toArray();
  };
};
