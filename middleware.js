import { NextResponse } from "next/server";

export function middleware(request) {
  const isLoggedIn = request.cookies.get("auth")?.value === "true";
  const pathname = request.nextUrl.pathname;

  // If user is logged in and tries to access login page
  if (isLoggedIn && pathname === "/") {
    return NextResponse.redirect(new URL("/main_screen/dashboard", request.url));
  }

  // If user is NOT logged in and tries protected pages
  if (!isLoggedIn && pathname.startsWith("/main_screen")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/main_screen/:path*"],
};
