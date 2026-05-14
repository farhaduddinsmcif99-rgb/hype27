import { HypeAvatar } from "@/components/HypeAvatar";
// Main layout with glassmorphic sidebar (desktop) and bottom nav (mobile)
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  Compass,
  Home,
  MessageSquare,
  Settings,
  User,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";

const navItems = [
  { to: "/feed", label: "Home", icon: Home, ocid: "nav.home_link" },
  { to: "/explore", label: "Explore", icon: Compass, ocid: "nav.explore_link" },
  {
    to: "/messages",
    label: "Messages",
    icon: MessageSquare,
    ocid: "nav.messages_link",
  },
  {
    to: "/notifications",
    label: "Notifications",
    icon: Bell,
    ocid: "nav.notifications_link",
  },
  {
    to: "/settings",
    label: "Settings",
    icon: Settings,
    ocid: "nav.settings_link",
  },
];

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { profile, principal } = useAuth();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const profileTo = `/profile/${principal?.toText() ?? ""}`;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 z-40 glass border-r border-white/10 px-4 py-6">
        {/* Logo */}
        <Link to="/feed" className="flex items-center gap-3 mb-8 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-electric flex-shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xl font-display font-bold text-foreground tracking-tight">
              Hype<span className="text-primary">27</span>
            </div>
            <div className="text-xs text-muted-foreground">Feel the Hype.</div>
          </div>
        </Link>

        {/* Nav Links */}
        <nav className="flex-1 flex flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon, ocid }) => {
            const active = currentPath.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                data-ocid={ocid}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-smooth text-sm font-medium",
                  active
                    ? "bg-primary/20 text-primary glow-electric-sm border border-primary/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/10",
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {label}
              </Link>
            );
          })}
          {/* Profile link */}
          <Link
            to={profileTo}
            data-ocid="nav.profile_link"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-smooth text-sm font-medium",
              currentPath.startsWith("/profile")
                ? "bg-primary/20 text-primary glow-electric-sm border border-primary/30"
                : "text-muted-foreground hover:text-foreground hover:bg-white/10",
            )}
          >
            <User className="w-5 h-5 flex-shrink-0" />
            Profile
          </Link>
        </nav>

        {/* User avatar at bottom */}
        {profile && (
          <Link
            to={profileTo}
            data-ocid="sidebar.user_card"
            className="flex items-center gap-3 mt-4 p-3 rounded-xl hover:bg-white/10 transition-smooth"
          >
            <HypeAvatar name={profile.username} size="sm" ring />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground truncate">
                @{profile.username}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {profile.bio || "No bio"}
              </p>
            </div>
          </Link>
        )}
      </aside>

      {/* Main content area — offset for sidebar on desktop */}
      <main className="flex-1 md:ml-64 min-h-screen pb-20 md:pb-0">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-white/10 flex items-center justify-around px-2 py-2">
        {navItems.slice(0, 4).map(({ to, label, icon: Icon, ocid }) => {
          const active = currentPath.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              data-ocid={`mobile.${ocid}`}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-smooth min-w-[44px]",
                active ? "text-primary" : "text-muted-foreground",
              )}
              aria-label={label}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px]">{label}</span>
            </Link>
          );
        })}
        <Link
          to={profileTo}
          data-ocid="mobile.nav.profile_link"
          className={cn(
            "flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-smooth min-w-[44px]",
            currentPath.startsWith("/profile")
              ? "text-primary"
              : "text-muted-foreground",
          )}
          aria-label="Profile"
        >
          <User className="w-5 h-5" />
          <span className="text-[10px]">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
