import { HypeCard } from "@/components/HypeCard";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/use-auth";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  Bug,
  ChevronRight,
  Edit3,
  LogOut,
  Moon,
  ShieldAlert,
  Sun,
} from "lucide-react";
// SettingsPage — theme toggle, profile info, logout with confirmation
import { useState } from "react";
import { toast } from "sonner";

// ── Section wrapper ──────────────────────────────────────────────────────────
function SettingsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-1">
        {title}
      </h2>
      <HypeCard
        padding="none"
        className="overflow-hidden divide-y divide-white/5"
      >
        {children}
      </HypeCard>
    </div>
  );
}

// ── Row item ─────────────────────────────────────────────────────────────────
function SettingsRow({
  icon,
  label,
  right,
  onClick,
  variant = "default",
  ocid,
}: {
  icon: React.ReactNode;
  label: string;
  right?: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "danger";
  ocid?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className={cn(
        "w-full flex items-center gap-4 px-5 py-4 text-left transition-fast",
        "hover:bg-white/5 active:bg-white/10 focus-visible:outline-none focus-visible:bg-white/5",
        variant === "danger" && "hover:bg-destructive/10",
        !onClick && "cursor-default pointer-events-none",
      )}
    >
      <span
        className={cn(
          "flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center",
          variant === "danger"
            ? "bg-destructive/15 text-destructive"
            : "bg-primary/10 text-primary",
        )}
      >
        {icon}
      </span>
      <span
        className={cn(
          "flex-1 text-sm font-medium",
          variant === "danger" ? "text-destructive" : "text-foreground",
        )}
      >
        {label}
      </span>
      {right ??
        (onClick && <ChevronRight className="w-4 h-4 text-muted-foreground" />)}
    </button>
  );
}

// ── Theme toggle pill ─────────────────────────────────────────────────────────
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-ocid="settings.theme_toggle"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative flex items-center rounded-full p-1 transition-smooth",
        "w-[72px] h-9 border border-white/10",
        isDark ? "bg-primary/20" : "bg-amber-500/20",
      )}
    >
      {/* track icons */}
      <Sun
        className={cn(
          "absolute left-2 w-4 h-4 transition-fast",
          isDark ? "text-muted-foreground" : "text-amber-400",
        )}
      />
      <Moon
        className={cn(
          "absolute right-2 w-4 h-4 transition-fast",
          isDark ? "text-primary" : "text-muted-foreground",
        )}
      />
      {/* sliding thumb */}
      <span
        className={cn(
          "absolute w-7 h-7 rounded-full flex items-center justify-center transition-smooth",
          isDark
            ? "right-1 bg-primary text-primary-foreground shadow-md shadow-primary/40"
            : "left-1 bg-amber-400 text-white shadow-md shadow-amber-400/40",
        )}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5" />
        ) : (
          <Sun className="w-3.5 h-3.5" />
        )}
      </span>
    </button>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();
  const [logoutOpen, setLogoutOpen] = useState(false);

  const username = profile?.username ?? "Anonymous";
  const initial = username.charAt(0).toUpperCase();

  async function handleLogout() {
    logout();
    navigate({ to: "/login" });
  }

  return (
    <div
      data-ocid="settings.page"
      className="max-w-lg mx-auto px-4 py-8 space-y-8"
    >
      {/* ── Profile header ── */}
      <div className="flex items-center gap-4 px-1">
        <Avatar className="w-16 h-16 ring-2 ring-primary/40">
          <AvatarFallback className="bg-primary/20 text-primary text-xl font-bold">
            {initial}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="text-lg font-bold text-foreground truncate">
            @{username}
          </p>
          {profile?.isBanned ? (
            <Badge variant="destructive" className="mt-1 text-xs">
              Banned
            </Badge>
          ) : (
            <p className="text-sm text-muted-foreground mt-0.5 truncate">
              {profile?.bio || "No bio yet"}
            </p>
          )}
        </div>
      </div>

      <Separator className="opacity-20" />

      {/* ── Appearance ── */}
      <SettingsSection title="Appearance">
        <SettingsRow
          icon={<Moon className="w-4 h-4" />}
          label="Dark / Light Mode"
          right={<ThemeToggle />}
          ocid="settings.appearance_row"
        />
      </SettingsSection>

      {/* ── Account ── */}
      <SettingsSection title="Account">
        <SettingsRow
          icon={<Edit3 className="w-4 h-4" />}
          label="Edit Profile"
          onClick={() =>
            navigate({
              to: "/profile/$principal",
              params: { principal: profile?.principal?.toText() ?? "" },
            })
          }
          ocid="settings.edit_profile_button"
        />
        {/* Logout — opens confirm dialog */}
        <AlertDialog open={logoutOpen} onOpenChange={setLogoutOpen}>
          <AlertDialogTrigger asChild>
            {/* Wrapper div so AlertDialogTrigger can pass ref cleanly */}
            <div>
              <SettingsRow
                icon={<LogOut className="w-4 h-4" />}
                label="Log Out"
                variant="danger"
                onClick={() => setLogoutOpen(true)}
                ocid="settings.logout_button"
              />
            </div>
          </AlertDialogTrigger>
          <AlertDialogContent
            data-ocid="settings.logout_dialog"
            className="glass border-white/10"
          >
            <AlertDialogHeader>
              <AlertDialogTitle>Log out of Hype27?</AlertDialogTitle>
              <AlertDialogDescription>
                You’ll need to sign in again with Internet Identity to access
                your account.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel
                data-ocid="settings.logout_cancel_button"
                className="border-white/10 hover:bg-white/5"
              >
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                data-ocid="settings.logout_confirm_button"
                onClick={handleLogout}
                className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              >
                Log out
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </SettingsSection>

      {/* ── Support / Danger ── */}
      <SettingsSection title="Support">
        <SettingsRow
          icon={<Bug className="w-4 h-4" />}
          label="Report a Bug"
          variant="danger"
          onClick={() =>
            toast.success("Thank you for the report!", {
              description: "Our team will look into it shortly.",
            })
          }
          ocid="settings.report_bug_button"
        />
        <SettingsRow
          icon={<ShieldAlert className="w-4 h-4" />}
          label="Privacy Policy"
          onClick={() => window.open("https://caffeine.ai", "_blank")}
          ocid="settings.privacy_button"
        />
      </SettingsSection>

      {/* ── App version ── */}
      <p className="text-center text-xs text-muted-foreground pb-4">
        Hype27 · v1.0.0 · Feel the Hype.
      </p>
    </div>
  );
}
