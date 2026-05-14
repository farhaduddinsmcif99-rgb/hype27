// types/users.mo — user profile domain types for Hype27
import Common "common";

module {
  /// Public-facing user profile (all fields shared-safe)
  public type UserProfile = {
    principal : Principal;
    username : Text;
    bio : Text;
    profileImageId : ?Common.ImageBlob;
    coverImageId : ?Common.ImageBlob;
    followerCount : Nat;
    followingCount : Nat;
    isOnboarded : Bool;
    isBanned : Bool;
    createdAt : Common.Timestamp;
  };

  /// Internal mutable profile stored in state
  public type UserProfileInternal = {
    principal : Principal;
    var username : Text;
    var bio : Text;
    var profileImageId : ?Common.ImageBlob;
    var coverImageId : ?Common.ImageBlob;
    var followerCount : Nat;
    var followingCount : Nat;
    var isOnboarded : Bool;
    var isBanned : Bool;
    createdAt : Common.Timestamp;
  };

  /// Lightweight public summary used in search results / follow lists
  public type UserSummary = {
    principal : Principal;
    username : Text;
    bio : Text;
    profileImageId : ?Common.ImageBlob;
    isOnboarded : Bool;
  };
};
