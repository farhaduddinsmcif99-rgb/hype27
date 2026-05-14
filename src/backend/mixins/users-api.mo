// mixins/users-api.mo — public user profile and follow API endpoints for Hype27
import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import UserTypes "../types/users";
import SocialTypes "../types/social";
import UsersLib "../lib/users";
import SocialLib "../lib/social";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<Principal, UserTypes.UserProfileInternal>,
  follows : Set.Set<(Principal, Principal)>,
  notifications : Map.Map<Principal, List.List<SocialTypes.Notification>>,
  state : { var nextNotificationId : Nat },
) {
  // ── Profile queries ──────────────────────────────────────────────────────

  /// Returns the caller's own profile (or null if not yet onboarded)
  public query ({ caller }) func getCallerUserProfile() : async ?UserTypes.UserProfile {
    UsersLib.getProfile(profiles, caller);
  };

  /// Returns any user's public profile
  public query func getProfile(p : Principal) : async ?UserTypes.UserProfile {
    UsersLib.getProfile(profiles, p);
  };

  /// Check whether a username string is still available
  public query func isUsernameAvailable(username : Text) : async Bool {
    not UsersLib.isUsernameTaken(profiles, username);
  };

  // ── Profile update ──────────────────────────────────────────────────────

  /// Required by authorization extension: save caller's UserProfile
  public shared ({ caller }) func saveCallerUserProfile(
    profile : UserTypes.UserProfile
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    // Delegate to updateProfile logic using the profile fields
    ignore UsersLib.upsertProfile(
      profiles, caller,
      profile.username, profile.bio,
      profile.profileImageId, profile.coverImageId,
      Time.now(),
    );
  };

  /// Create or update the caller's profile; returns updated public view
  public shared ({ caller }) func updateProfile(
    username : Text,
    bio : Text,
    profileImageId : ?Common.ImageBlob,
    coverImageId : ?Common.ImageBlob,
  ) : async UserTypes.UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    // Validate username not taken by someone else
    switch (profiles.get(caller)) {
      case (?existing) {
        if (existing.username != username and UsersLib.isUsernameTaken(profiles, username)) {
          Runtime.trap("Username already taken");
        };
      };
      case null {
        if (UsersLib.isUsernameTaken(profiles, username)) {
          Runtime.trap("Username already taken");
        };
      };
    };
    UsersLib.upsertProfile(profiles, caller, username, bio, profileImageId, coverImageId, Time.now());
  };

  // ── Follow / unfollow ─────────────────────────────────────────────────────

  public shared ({ caller }) func followUser(target : Principal) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    if (Principal.equal(caller, target)) Runtime.trap("Cannot follow yourself");
    UsersLib.addFollow(profiles, follows, caller, target);
    // Notify the followed user
    SocialLib.emit(notifications, state, target, #followed, caller, null, Time.now());
  };

  public shared ({ caller }) func unfollowUser(target : Principal) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    UsersLib.removeFollow(profiles, follows, caller, target);
  };

  public query ({ caller }) func isFollowing(target : Principal) : async Bool {
    UsersLib.isFollowing(follows, caller, target);
  };

  public query func getFollowers(p : Principal) : async [UserTypes.UserSummary] {
    UsersLib.getFollowers(profiles, follows, p);
  };

  public query func getFollowing(p : Principal) : async [UserTypes.UserSummary] {
    UsersLib.getFollowing(profiles, follows, p);
  };

  // ── Search ─────────────────────────────────────────────────────────────────

  public query func searchUsers(keyword : Text) : async [UserTypes.UserSummary] {
    UsersLib.searchUsers(profiles, keyword);
  };
};
