// types/posts.mo — post, comment, and report domain types for Hype27
import Common "common";

module {
  /// Internal mutable post stored in state
  public type PostInternal = {
    id : Common.Id;
    authorPrincipal : Principal;
    var text : Text;
    imageIds : [Common.ImageBlob]; // immutable after creation
    var likedBy : [Principal];     // rebuilt on toggle
    var commentCount : Nat;
    createdAt : Common.Timestamp;
    var isDeleted : Bool;          // soft-deleted by author
    var isRemoved : Bool;          // removed by admin
    var reportCount : Nat;
  };

  /// Public-facing post (shared-safe)
  public type Post = {
    id : Common.Id;
    authorPrincipal : Principal;
    text : Text;
    imageIds : [Common.ImageBlob];
    likedBy : [Principal];
    commentCount : Nat;
    createdAt : Common.Timestamp;
    isDeleted : Bool;
    isRemoved : Bool;
    reportCount : Nat;
  };

  /// Internal mutable comment stored in state
  public type CommentInternal = {
    id : Common.Id;
    postId : Common.Id;
    authorPrincipal : Principal;
    var text : Text;
    createdAt : Common.Timestamp;
  };

  /// Public-facing comment (shared-safe)
  public type Comment = {
    id : Common.Id;
    postId : Common.Id;
    authorPrincipal : Principal;
    text : Text;
    createdAt : Common.Timestamp;
  };

  /// Report filed against a post
  public type Report = {
    id : Common.Id;
    reporterPrincipal : Principal;
    postId : Common.Id;
    reason : Text;
    createdAt : Common.Timestamp;
  };
};
