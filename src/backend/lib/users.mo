// lib/users.mo — user domain logic for Hype27
import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Types "../types/users";
import Common "../types/common";

module {
  // ── State accessors ────────────────────────────────────────────────────────

  /// Convert internal mutable profile to public shared type
  public func toPublic(self : Types.UserProfileInternal) : Types.UserProfile {
    {
      principal = self.principal;
      username = self.username;
      bio = self.bio;
      profileImageId = self.profileImageId;
      coverImageId = self.coverImageId;
      followerCount = self.followerCount;
      followingCount = self.followingCount;
      isOnboarded = self.isOnboarded;
      isBanned = self.isBanned;
      createdAt = self.createdAt;
    };
  };

  /// Convert internal mutable profile to lightweight summary
  public func toSummary(self : Types.UserProfileInternal) : Types.UserSummary {
    {
      principal = self.principal;
      username = self.username;
      bio = self.bio;
      profileImageId = self.profileImageId;
      isOnboarded = self.isOnboarded;
    };
  };

  // ── Profile management ─────────────────────────────────────────────────────

  /// Create a new blank internal profile for a principal
  public func newProfile(p : Principal, now : Common.Timestamp) : Types.UserProfileInternal {
    {
      principal = p;
      var username = "";
      var bio = "";
      var profileImageId = null;
      var coverImageId = null;
      var followerCount = 0;
      var followingCount = 0;
      var isOnboarded = false;
      var isBanned = false;
      createdAt = now;
    };
  };

  /// Check whether a username is taken (case-sensitive)
  public func isUsernameTaken(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    username : Text,
  ) : Bool {
    profiles.values().any(func(p) { p.username == username });
  };

  /// Retrieve public profile; returns null if principal not found
  public func getProfile(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    p : Principal,
  ) : ?Types.UserProfile {
    switch (profiles.get(p)) {
      case (?internal) ?toPublic(internal);
      case null null;
    };
  };

  /// Upsert caller profile — returns updated public view
  public func upsertProfile(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    p : Principal,
    username : Text,
    bio : Text,
    profileImageId : ?Common.ImageBlob,
    coverImageId : ?Common.ImageBlob,
    now : Common.Timestamp,
  ) : Types.UserProfile {
    let internal = switch (profiles.get(p)) {
      case (?existing) existing;
      case null {
        let fresh = newProfile(p, now);
        profiles.add(p, fresh);
        fresh;
      };
    };
    internal.username := username;
    internal.bio := bio;
    internal.profileImageId := profileImageId;
    internal.coverImageId := coverImageId;
    internal.isOnboarded := true;
    toPublic(internal);
  };

  // ── Follow management ──────────────────────────────────────────────────────

  /// Record that `follower` now follows `followed`; updates counters
  public func addFollow(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    follows : Set.Set<(Principal, Principal)>,
    follower : Principal,
    followed : Principal,
  ) : () {
    let pair = (follower, followed);
    let pairCompare = func(a : (Principal, Principal), b : (Principal, Principal)) : { #less; #equal; #greater } {
      let c = Principal.compare(a.0, b.0);
      if (c == #equal) Principal.compare(a.1, b.1) else c;
    };
    if (follows.contains(pairCompare, pair)) return;
    follows.add(pairCompare, pair);
    switch (profiles.get(follower)) {
      case (?p) p.followingCount += 1;
      case null {};
    };
    switch (profiles.get(followed)) {
      case (?p) p.followerCount += 1;
      case null {};
    };
  };

  /// Remove follow relationship; updates counters
  public func removeFollow(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    follows : Set.Set<(Principal, Principal)>,
    follower : Principal,
    followed : Principal,
  ) : () {
    let pair = (follower, followed);
    let pairCompare = func(a : (Principal, Principal), b : (Principal, Principal)) : { #less; #equal; #greater } {
      let c = Principal.compare(a.0, b.0);
      if (c == #equal) Principal.compare(a.1, b.1) else c;
    };
    if (not follows.contains(pairCompare, pair)) return;
    follows.remove(pairCompare, pair);
    switch (profiles.get(follower)) {
      case (?p) if (p.followingCount > 0) p.followingCount -= 1;
      case null {};
    };
    switch (profiles.get(followed)) {
      case (?p) if (p.followerCount > 0) p.followerCount -= 1;
      case null {};
    };
  };

  /// Return true if `follower` follows `followed`
  public func isFollowing(
    follows : Set.Set<(Principal, Principal)>,
    follower : Principal,
    followed : Principal,
  ) : Bool {
    let pairCompare = func(a : (Principal, Principal), b : (Principal, Principal)) : { #less; #equal; #greater } {
      let c = Principal.compare(a.0, b.0);
      if (c == #equal) Principal.compare(a.1, b.1) else c;
    };
    follows.contains(pairCompare, (follower, followed));
  };

  /// Return summaries of everyone who follows `p`
  public func getFollowers(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    follows : Set.Set<(Principal, Principal)>,
    p : Principal,
  ) : [Types.UserSummary] {
    // All (follower, p) pairs — collect follower principals
    let iter = follows.values().filter(func(pair : (Principal, Principal)) : Bool { Principal.equal(pair.1, p) });
    let result = List.empty<Types.UserSummary>();
    iter.forEach(func(pair : (Principal, Principal)) {
      switch (profiles.get(pair.0)) {
        case (?prof) result.add(toSummary(prof));
        case null {};
      };
    });
    result.toArray();
  };

  /// Return summaries of everyone `p` is following
  public func getFollowing(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    follows : Set.Set<(Principal, Principal)>,
    p : Principal,
  ) : [Types.UserSummary] {
    // All (p, followed) pairs — collect followed principals
    let iter = follows.values().filter(func(pair : (Principal, Principal)) : Bool { Principal.equal(pair.0, p) });
    let result = List.empty<Types.UserSummary>();
    iter.forEach(func(pair : (Principal, Principal)) {
      switch (profiles.get(pair.1)) {
        case (?prof) result.add(toSummary(prof));
        case null {};
      };
    });
    result.toArray();
  };

  // ── Search ─────────────────────────────────────────────────────────────────

  /// Case-insensitive substring search across all non-banned, onboarded users
  public func searchUsers(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    keyword : Text,
  ) : [Types.UserSummary] {
    let lower = keyword.toLower();
    profiles.values()
      .filter(func(p) { p.isOnboarded and not p.isBanned and p.username.toLower().contains(#text lower) })
      .map(func(p) { toSummary(p) })
      .toArray();
  };

  // ── Admin helpers ──────────────────────────────────────────────────────────

  /// Set banned flag on a user profile; no-op if principal unknown
  public func setBanned(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    p : Principal,
    banned : Bool,
  ) : () {
    switch (profiles.get(p)) {
      case (?internal) internal.isBanned := banned;
      case null {};
    };
  };

  /// Return true if principal is banned
  public func isBanned(
    profiles : Map.Map<Principal, Types.UserProfileInternal>,
    p : Principal,
  ) : Bool {
    switch (profiles.get(p)) {
      case (?internal) internal.isBanned;
      case null false;
    };
  };
};
