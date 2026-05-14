// lib/social.mo — notifications domain logic for Hype27
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Common "../types/common";
import SocialTypes "../types/social";

module {
  // ── Converters ─────────────────────────────────────────────────────────────

  /// Convert internal mutable notification to public shared type
  public func toPublic(self : SocialTypes.Notification) : SocialTypes.NotificationPublic {
    {
      id = self.id;
      recipientPrincipal = self.recipientPrincipal;
      notificationType = self.notificationType;
      actorPrincipal = self.actorPrincipal;
      postId = self.postId;
      createdAt = self.createdAt;
      isRead = self.isRead;
    };
  };

  // ── Notifications ──────────────────────────────────────────────────────────

  /// Emit a new notification; no-op if recipient == actor (no self-notifs)
  public func emit(
    notifications : Map.Map<Principal, List.List<SocialTypes.Notification>>,
    state : { var nextNotificationId : Nat },
    recipient : Principal,
    notificationType : SocialTypes.NotificationType,
    actor_ : Principal,
    postId : ?Common.Id,
    now : Common.Timestamp,
  ) : () {
    if (Principal.equal(recipient, actor_)) return;
    let id = state.nextNotificationId;
    state.nextNotificationId += 1;
    let notif : SocialTypes.Notification = {
      id;
      recipientPrincipal = recipient;
      notificationType;
      actorPrincipal = actor_;
      postId;
      createdAt = now;
      var isRead = false;
    };
    let inbox = switch (notifications.get(recipient)) {
      case (?list) list;
      case null {
        let fresh = List.empty<SocialTypes.Notification>();
        notifications.add(recipient, fresh);
        fresh;
      };
    };
    inbox.add(notif);
  };

  /// Return all notifications for `recipient`, newest-first
  public func getNotifications(
    notifications : Map.Map<Principal, List.List<SocialTypes.Notification>>,
    recipient : Principal,
  ) : [SocialTypes.NotificationPublic] {
    switch (notifications.get(recipient)) {
      case (?list) {
        list.reverseValues()
          .map(func(n) { toPublic(n) })
          .toArray();
      };
      case null [];
    };
  };

  /// Mark notifications as read for `recipient`
  public func markRead(
    notifications : Map.Map<Principal, List.List<SocialTypes.Notification>>,
    recipient : Principal,
    ids : [Common.Id],
  ) : () {
    switch (notifications.get(recipient)) {
      case (?list) {
        list.mapInPlace(func(n) {
          if (ids.find(func(targetId : Common.Id) : Bool { n.id == targetId }) != null) {
            n.isRead := true;
          };
          n;
        });
      };
      case null {};
    };
  };
};
