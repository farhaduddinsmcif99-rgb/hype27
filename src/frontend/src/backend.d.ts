import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface NotificationPublic {
    id: Id;
    notificationType: NotificationType;
    createdAt: Timestamp;
    isRead: boolean;
    actorPrincipal: Principal;
    recipientPrincipal: Principal;
    postId?: Id;
}
export type ImageBlob = Uint8Array;
export type Timestamp = bigint;
export interface Comment {
    id: Id;
    createdAt: Timestamp;
    text: string;
    authorPrincipal: Principal;
    postId: Id;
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
export type Id = bigint;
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
export enum NotificationType {
    commented = "commented",
    liked = "liked",
    followed = "followed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addComment(postId: Id, text: string): Promise<Comment>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    banUser(p: Principal): Promise<void>;
    createPost(text: string, imageIds: Array<ImageBlob>): Promise<Post>;
    deletePost(postId: Id): Promise<void>;
    editPost(postId: Id, newText: string, newImageIds: Array<ImageBlob>): Promise<Post>;
    followUser(target: Principal): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getComments(postId: Id): Promise<Array<Comment>>;
    getFollowers(p: Principal): Promise<Array<UserSummary>>;
    getFollowing(p: Principal): Promise<Array<UserSummary>>;
    getNotifications(): Promise<Array<NotificationPublic>>;
    getPosts(offset: bigint, limit: bigint): Promise<Array<Post>>;
    getProfile(p: Principal): Promise<UserProfile | null>;
    getRecentPosts(limit: bigint): Promise<Array<Post>>;
    getReportedPosts(): Promise<Array<Post>>;
    hasAdmin(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    isFollowing(target: Principal): Promise<boolean>;
    isUserBanned(p: Principal): Promise<boolean>;
    isUsernameAvailable(username: string): Promise<boolean>;
    likePost(postId: Id): Promise<Post>;
    markNotificationsRead(ids: Array<Id>): Promise<void>;
    removePost(postId: Id): Promise<void>;
    reportPost(postId: Id, reason: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchPosts(keyword: string): Promise<Array<Post>>;
    searchUsers(keyword: string): Promise<Array<UserSummary>>;
    unbanUser(p: Principal): Promise<void>;
    unfollowUser(target: Principal): Promise<void>;
    updateProfile(username: string, bio: string, profileImageId: ImageBlob | null, coverImageId: ImageBlob | null): Promise<UserProfile>;
}
