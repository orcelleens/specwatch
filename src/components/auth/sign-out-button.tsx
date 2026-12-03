"use client";

import { SignOutButton as ClerkSignOutButton } from "@clerk/nextjs";

/**
 * Client-side sign-out. Clerk clears the session cookies + client state and
 * then redirects, so the next request is genuinely unauthenticated.
 *
 * (A server action that only revokes the session leaves the browser's Clerk
 * state and short-lived session token in place, which made sign-out look like
 * a no-op until the token expired.)
 */
export function SignOutButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <ClerkSignOutButton redirectUrl="/">
      <button type="button" className={className}>
        {children}
      </button>
    </ClerkSignOutButton>
  );
}