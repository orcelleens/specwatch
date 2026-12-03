import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const PROTECTED_ROUTES = ["/dashboard", "/settings"];
const AUTH_ROUTES = ["/sign-in", "/sign-up"];

function matchesRoute(pathname: string, route: string): boolean {
  return pathname === route || pathname.startsWith(`${route}/`);
}

export default clerkMiddleware(async (auth, req) => {
  const { pathname } = new URL(req.url);
  const { userId } = await auth();

  // Redirect authenticated users away from auth pages.
  if (userId && AUTH_ROUTES.some((route) => matchesRoute(pathname, route))) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Protect app routes. Layouts under /dashboard also enforce this (and the
  // admin layout enforces admin), so auth is checked at the resource too.
  if (PROTECTED_ROUTES.some((route) => matchesRoute(pathname, route))) {
    await auth.protect({
      unauthenticatedUrl: new URL("/sign-in", req.url).toString(),
    });
  }
});

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api/cron (cron endpoints should not require auth)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$|api/cron).*)",
  ],
};