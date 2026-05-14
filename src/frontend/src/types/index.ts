// Core types matching backend Motoko types
import type { Principal } from "@icp-sdk/core/principal";

export type Id = bigint;
export type Timestamp = bigint;
export type ImageBlob = Uint8Array;

export interface UserProfile {
  bio: string;
  principal: Principal;
  profileImageId?: ImageBlob;
  username: string;
  coverImageId?: ImageBlob;
  createdAt: Timestamp;
  isOnboarded: boolean;
  isBanned: boolean;
  followerCount: bigint;
  followingCount: bigint;
}

export interface UserSummary {
  bio: string;
  principal: Principal;
  profileImageId?: ImageBlob;
  username: string;
  isOnboarded: boolean;
}

export interface Post {
  id: Id;
  isDeleted: boolean;
  reportCount: bigint;
  createdAt: Timestamp;
  text: string;
  likedBy: Array<Principal>;
  imageIds: Array<ImageBlob>;
  commentCount: bigint;
  authorPrincipal: Principal;
  isRemoved: boolean;
}

export interface Comment {
  id: Id;
  createdAt: Timestamp;
  text: string;
  authorPrincipal: Principal;
  postId: Id;
}

export enum NotificationType {
  commented = "commented",
  liked = "liked",
  followed = "followed",
}

export interface NotificationPublic {
  id: Id;
  notificationType: NotificationType;
  createdAt: Timestamp;
  isRead: boolean;
  actorPrincipal: Principal;
  recipientPrincipal: Principal;
  postId?: Id;
}

export enum UserRole {
  admin = "admin",
  user = "user",
  guest = "guest",
}
