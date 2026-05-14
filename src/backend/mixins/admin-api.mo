// mixins/admin-api.mo — public admin-only API endpoints for Hype27
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import PostTypes "../types/posts";
import UserTypes "../types/users";
import PostsLib "../lib/posts";
import UsersLib "../lib/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<Principal, UserTypes.UserProfileInternal>,
  posts : Map.Map<Common.Id, PostTypes.PostInternal>,
) {
  /// True if the caller has admin role
  public query ({ caller }) func hasAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  /// True if the given principal is banned
  public query ({ caller }) func isUserBanned(p : Principal) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    UsersLib.isBanned(profiles, p);
  };

  /// Ban a user (admin only)
  public shared ({ caller }) func banUser(p : Principal) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    UsersLib.setBanned(profiles, p, true);
  };

  /// Unban a user (admin only)
  public shared ({ caller }) func unbanUser(p : Principal) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    UsersLib.setBanned(profiles, p, false);
  };

  /// Admin remove a post (admin only)
  public shared ({ caller }) func removePost(postId : Common.Id) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    PostsLib.adminRemovePost(posts, postId);
  };

  /// Return all posts with at least one report (admin only)
  public query ({ caller }) func getReportedPosts() : async [PostTypes.Post] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    PostsLib.getReportedPosts(posts);
  };
};
