import { Layout } from "@/components/Layout";
// App.tsx — router configuration + providers only
import { ProtectedRoute } from "@/components/ProtectedRoute";
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-loaded protected pages
const FeedPage = lazy(() => import("@/pages/FeedPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));
const ExplorePage = lazy(() => import("@/pages/ExplorePage"));
const NotificationsPage = lazy(() => import("@/pages/NotificationsPage"));
const SettingsPage = lazy(() => import("@/pages/SettingsPage"));
const OnboardingPage = lazy(() => import("@/pages/OnboardingPage"));
const MessagesPage = lazy(() => import("@/pages/MessagesPage"));
const AdminPage = lazy(() => import("@/pages/AdminPage"));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

// Root route
const rootRoute = createRootRoute({ component: Outlet });

// Public routes
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

// Onboarding (auth required but !onboarded)
const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/onboarding",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <OnboardingPage />
    </Suspense>
  ),
});

// Protected routes wrapped in Layout
const feedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/feed",
  component: () => (
    <ProtectedRoute>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <FeedPage />
        </Suspense>
      </Layout>
    </ProtectedRoute>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/$principal",
  component: () => (
    <ProtectedRoute>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <ProfilePage />
        </Suspense>
      </Layout>
    </ProtectedRoute>
  ),
});

const exploreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/explore",
  component: () => (
    <ProtectedRoute>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <ExplorePage />
        </Suspense>
      </Layout>
    </ProtectedRoute>
  ),
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: () => (
    <ProtectedRoute>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <NotificationsPage />
        </Suspense>
      </Layout>
    </ProtectedRoute>
  ),
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: () => (
    <ProtectedRoute>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <SettingsPage />
        </Suspense>
      </Layout>
    </ProtectedRoute>
  ),
});

const messagesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/messages",
  component: () => (
    <ProtectedRoute>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <MessagesPage />
        </Suspense>
      </Layout>
    </ProtectedRoute>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <ProtectedRoute requireAdmin>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <AdminPage />
        </Suspense>
      </Layout>
    </ProtectedRoute>
  ),
});

const router = createRouter({
  routeTree: rootRoute.addChildren([
    landingRoute,
    loginRoute,
    onboardingRoute,
    feedRoute,
    profileRoute,
    exploreRoute,
    notificationsRoute,
    settingsRoute,
    messagesRoute,
    adminRoute,
  ]),
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
