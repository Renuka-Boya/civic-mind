/**
 * @file src/features/auth/components/route-guard.tsx
 * @description Centralized client-side route protection guard.
 * Validates authentication status, enforces role boundaries (Citizen, Officer, Admin),
 * and handles onboarding completion states without redirect loops.
 */

"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/providers/auth-provider";

interface RouteGuardProps {
  children: React.ReactNode;
  allowedRoles?: ("citizen" | "officer" | "admin")[];
  requireAuth?: boolean;
}

export function RouteGuard({
  children,
  allowedRoles,
  requireAuth = true,
}: RouteGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { firebaseUser, profile, loading, isAuthenticated, logout } = useAuth();
  const allowedRolesKey = allowedRoles?.join(",") || "";

  useEffect(() => {
    if (loading) return;

    const getDefaultRoute = (role?: string) => {
      switch (role) {
        case "admin":
          return "/admin";
        case "officer":
          return "/officer";
        default:
          return "/dashboard";
      }
    };

    const navigateIfNeeded = (target: string) => {
      if (pathname !== target) {
        router.replace(target);
      }
    };

    if (requireAuth) {
      if (!isAuthenticated || !firebaseUser) {
        navigateIfNeeded("/login");
        return;
      }

      if (!profile) {
        logout().catch((err) => console.error("RouteGuard logout failure:", err));
        navigateIfNeeded("/register");
        return;
      }

      if (profile.isActive === false) {
        logout().catch((err) => console.error("RouteGuard active check logout failure:", err));
        navigateIfNeeded("/login");
        return;
      }

      if (!profile.isProfileComplete && pathname !== "/complete-profile") {
        navigateIfNeeded("/complete-profile");
        return;
      }

      if (profile.isProfileComplete && pathname === "/complete-profile") {
        navigateIfNeeded(getDefaultRoute(profile.role));
        return;
      }

      const allowed = allowedRolesKey ? allowedRolesKey.split(",") : null;
      if (allowed && !allowed.includes(profile.role)) {
        navigateIfNeeded(getDefaultRoute(profile.role));
        return;
      }
    } else {
      if (isAuthenticated && firebaseUser && profile && profile.isProfileComplete) {
        navigateIfNeeded(getDefaultRoute(profile.role));
      }
    }
  }, [isAuthenticated, firebaseUser, profile, loading, requireAuth, allowedRolesKey, pathname, router, logout]);

  const isAuthorized = (() => {
    if (!requireAuth) return true;
    if (pathname === "/complete-profile") return true;
    if (!profile) return false;
    if (profile.isActive === false) return false;
    const allowed = allowedRolesKey ? allowedRolesKey.split(",") : null;
    if (allowed && !allowed.includes(profile.role)) return false;
    return true;
  })();

  const shouldShowLoader = (() => {
    if (loading) return true;

    if (requireAuth) {
      if (!isAuthenticated || !firebaseUser) return true;
      if (pathname === "/complete-profile") return false;
      if (!profile || !profile.isProfileComplete || !isAuthorized || profile.isActive === false) {
        return true;
      }
    } else {
      if (isAuthenticated && firebaseUser && profile && profile.isProfileComplete) {
        return true;
      }
    }

    return false;
  })();

  if (shouldShowLoader) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground animate-fade-in">
        <div className="flex flex-col items-center gap-4">
          <span className="text-xl font-bold tracking-tight text-primary animate-pulse">
            CivicMind
          </span>
          <div className="relative flex items-center justify-center">
            <svg
              className="animate-spin h-5 w-5 text-muted-foreground"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </div>
          <span className="text-xs text-muted-foreground font-medium select-none tracking-wide">
            Restoring secure session...
          </span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export default RouteGuard;
