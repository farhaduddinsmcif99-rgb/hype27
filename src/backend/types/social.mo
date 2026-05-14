// types/social.mo — follows, notifications domain types for Hype27
import Common "common";

module {
  /// Notification type variants
  public type NotificationType = {
    #followed;       // someone followed the recipient
    #liked;          // someone liked recipient's post
    #commented;      // someone commented on recipient's post
  };

  /// Notification record
  public type Notification = {
    id : Common.Id;
    recipientPrincipal : Principal;
    notificationType : NotificationType;
    actorPrincipal : Principal;   // who triggered the notification
    postId : ?Common.Id;          // null for #followed notifications
    createdAt : Common.Timestamp;
    var isRead : Bool;
  };

  /// Shared-safe notification (no var fields)
  public type NotificationPublic = {
    id : Common.Id;
    recipientPrincipal : Principal;
    notificationType : NotificationType;
    actorPrincipal : Principal;
    postId : ?Common.Id;
    createdAt : Common.Timestamp;
    isRead : Bool;
  };
};
