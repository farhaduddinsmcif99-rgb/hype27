// types/common.mo — cross-cutting types shared across all Hype27 domains
import Storage "mo:caffeineai-object-storage/Storage";

module {
  /// Unique identifier for posts, comments, notifications, reports
  public type Id = Nat;

  /// Nanosecond timestamp from Time.now()
  public type Timestamp = Int;

  /// Blob reference stored via object-storage extension
  public type ImageBlob = Storage.ExternalBlob;
};
