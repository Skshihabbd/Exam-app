import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export default async function middleware(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const { pathname } = req.nextUrl;

  // Protected routes
  const authRoutes = ["/dashboard","/studentdashboard"];

  // Admin only routes
  const adminRoutes = ["/dashboard"];

  // Login page url
  const loginUrl = new URL("/login", req.url);

  // -------------------------
  // Protected Route Check
  // -------------------------
  if (authRoutes.some((route) => pathname.startsWith(route))) {
    if (!token) {
      // user যে page এ যেতে চেয়েছিল সেটা save
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // -------------------------
  // Admin Route Check
  // -------------------------
  if (adminRoutes.some((route) => pathname.startsWith(route))) {
    if (!token || token.role !== "admin") {
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard", "/studentdashboard"],
};