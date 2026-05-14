// main.mo — Hype27 composition root
// Owns all stable state, wires extension + domain mixins. No business logic here.
import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import UserTypes "types/users";
import PostTypes "types/posts";
import SocialTypes "types/social";
import Common "types/common";
import UsersMixin "mixins/users-api";
import PostsMixin "mixins/posts-api";
import NotificationsMixin "mixins/notifications-api";
import AdminMixin "mixins/admin-api";

actor {
  // ── Extension infrastructure ─────────────────────────────────────────────
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  // ── User domain state ───────────────────────────────────────────────────
  let profiles = Map.empty<Principal, UserTypes.UserProfileInternal>();

  /// (follower, followed) pairs — canonical follow graph
  let follows = Set.empty<(Principal, Principal)>();

  // ── Post domain state ───────────────────────────────────────────────────
  let posts = Map.empty<Common.Id, PostTypes.PostInternal>();
  let comments = Map.empty<Common.Id, PostTypes.CommentInternal>();
  let reports = List.empty<PostTypes.Report>();

  // ── Notification state ─────────────────────────────────────────────────
  let notifications = Map.empty<Principal, List.List<SocialTypes.Notification>>();

  // ── Shared counters (mutable, passed by record reference) ───────────────
  let state = {
    var nextPostId : Nat = 0;
    var nextCommentId : Nat = 0;
    var nextReportId : Nat = 0;
    var nextNotificationId : Nat = 0;
  };

  // ── Domain mixins ───────────────────────────────────────────────────────
  include UsersMixin(accessControlState, profiles, follows, notifications, state);
  include PostsMixin(accessControlState, profiles, posts, comments, reports, notifications, state);
  include NotificationsMixin(accessControlState, notifications);
  include AdminMixin(accessControlState, profiles, posts);
};

