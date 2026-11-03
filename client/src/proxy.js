import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // Protect all /ytc-admin routes except /ytc-admin/login
  if (pathname.startsWith("/ytc-admin") && pathname !== "/ytc-admin/login") {
    const token = request.cookies.get("ytc_admin_token")?.value;

    if (!token) {
      const loginUrl = new URL("/ytc-admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // If already logged in and visiting /ytc-admin/login, redirect to /ytc-admin
  if (pathname === "/ytc-admin/login") {
    const token = request.cookies.get("ytc_admin_token")?.value;
    if (token) {
      const dashboardUrl = new URL("/ytc-admin", request.url);
      return NextResponse.redirect(dashboardUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/ytc-admin/:path*"],
};
