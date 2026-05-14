import type { backendInterface } from "../backend";
import { NotificationType, UserRole } from "../backend";
import { Principal } from "@icp-sdk/core/principal";

// Sample principal for mock data
const samplePrincipal = Principal.fromText("2vxsx-fae");
const samplePrincipal2 = Principal.fromText("aaaaa-aa");

const now = BigInt(Date.now()) * BigInt(1_000_000);

const samplePost = (id: bigint, text: string) => ({
  id,
  isDeleted: false,
  reportCount: BigInt(0),
  createdAt: now - id * BigInt(60_000_000_000),
  text,
  likedBy: [samplePrincipal2],
  imageIds: [],
  commentCount: BigInt(3),
  authorPrincipal: samplePrincipal,
  isRemoved: false,
});

const sampleProfile = {
  bio: "Feel the Hype. 🚀 Digital creator | Explorer",
  principal: samplePrincipal,
  profileImageId: undefined,
  username: "AlexR",
  coverImageId: undefined,
  createdAt: now - BigInt(30 * 24 * 60 * 60) * BigInt(1_000_000_000),
  isOnboarded: true,
  isBanned: false,
  followerCount: BigInt(1342),
  followingCount: BigInt(256),
};

export const mockBackend: backendInterface = {
  addComment: async (postId, text) => ({
    id: BigInt(99),
    createdAt: now,
    text,
    authorPrincipal: samplePrincipal,
    postId,
  }),
  assignCallerUserRole: async () => undefined,
  banUser: async () => undefined,
  createPost: async (text, imageIds) => samplePost(BigInt(99), text),
  deletePost: async () => undefined,
  editPost: async (postId, newText) => samplePost(postId, newText),
  followUser: async () => undefined,
  getCallerUserProfile: async () => sampleProfile,
  getCallerUserRole: async () => UserRole.user,
  getComments: async () => [
    {
      id: BigInt(1),
      createdAt: now - BigInt(10 * 60) * BigInt(1_000_000_000),
      text: "This is awesome! 🔥",
      authorPrincipal: samplePrincipal2,
      postId: BigInt(1),
    },
    {
      id: BigInt(2),
      createdAt: now - BigInt(5 * 60) * BigInt(1_000_000_000),
      text: "Totally agree with this take.",
      authorPrincipal: samplePrincipal,
      postId: BigInt(1),
    },
  ],
  getFollowers: async () => [
    {
      bio: "Coffee & code",
      principal: samplePrincipal2,
      profileImageId: undefined,
      username: "JaneDoe",
      isOnboarded: true,
    },
  ],
  getFollowing: async () => [
    {
      bio: "Building the future",
      principal: samplePrincipal2,
      profileImageId: undefined,
      username: "TechGuru",
      isOnboarded: true,
    },
  ],
  getNotifications: async () => [
    {
      id: BigInt(1),
      notificationType: NotificationType.liked,
      createdAt: now - BigInt(5 * 60) * BigInt(1_000_000_000),
      isRead: false,
      actorPrincipal: samplePrincipal2,
      recipientPrincipal: samplePrincipal,
      postId: BigInt(1),
    },
    {
      id: BigInt(2),
      notificationType: NotificationType.followed,
      createdAt: now - BigInt(15 * 60) * BigInt(1_000_000_000),
      isRead: false,
      actorPrincipal: samplePrincipal2,
      recipientPrincipal: samplePrincipal,
    },
  ],
  getPosts: async (offset, limit) => [
    samplePost(BigInt(1), "Just launched Hype27! The future of social media is here. Feel the Hype! 🚀 #Hype27 #Social"),
    samplePost(BigInt(2), "Dark mode + glassmorphism = perfection. What's your favorite UI trend right now?"),
    samplePost(BigInt(3), "Building something amazing takes time but it's always worth it. Keep pushing! 💪 #Motivation"),
    samplePost(BigInt(4), "The Internet Computer is revolutionizing how we think about decentralized apps. Excited to be part of this!"),
    samplePost(BigInt(5), "Anyone else obsessed with neon color schemes? Electric blue and purple are my go-to. 💜⚡"),
    samplePost(BigInt(6), "New feature drop: you can now follow your favorite creators on Hype27! Go check it out."),
  ],
  getProfile: async () => sampleProfile,
  getRecentPosts: async () => [
    samplePost(BigInt(1), "Just launched Hype27! The future of social media is here. Feel the Hype! 🚀 #Hype27 #Social"),
    samplePost(BigInt(2), "Dark mode + glassmorphism = perfection. What's your favorite UI trend right now?"),
    samplePost(BigInt(3), "Building something amazing takes time but it's always worth it. Keep pushing! 💪 #Motivation"),
  ],
  getReportedPosts: async () => [],
  hasAdmin: async () => true,
  isCallerAdmin: async () => false,
  isFollowing: async () => false,
  isUserBanned: async () => false,
  isUsernameAvailable: async () => true,
  likePost: async (postId) => samplePost(postId, "Liked post"),
  markNotificationsRead: async () => undefined,
  removePost: async () => undefined,
  reportPost: async () => undefined,
  saveCallerUserProfile: async () => undefined,
  searchPosts: async (keyword) => [
    samplePost(BigInt(1), `Search result for: ${keyword}`),
  ],
  searchUsers: async () => [
    {
      bio: "Feel the Hype!",
      principal: samplePrincipal,
      profileImageId: undefined,
      username: "AlexR",
      isOnboarded: true,
    },
  ],
  unbanUser: async () => undefined,
  unfollowUser: async () => undefined,
  updateProfile: async () => sampleProfile,
};
