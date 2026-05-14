// mixins/notifications-api.mo — public notifications API endpoints for Hype27
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import SocialTypes "../types/social";
import SocialLib "../lib/social";

mixin (
  accessControlState : AccessControl.AccessControlState,
  notifications : Map.Map<Principal, List.List<SocialTypes.Notification>>,
) {
  /// Return the caller's notifications, newest-first
  public query ({ caller }) func getNotifications() : async [SocialTypes.NotificationPublic] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SocialLib.getNotifications(notifications, caller);
  };

  /// Mark a set of notification IDs as read for the caller
  public shared ({ caller }) func markNotificationsRead(ids : [Common.Id]) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SocialLib.markRead(notifications, caller, ids);
  };
};
