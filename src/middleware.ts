/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const LOGIN = "/";
const ADMIN_DASH = "/admin/add-course";
const USER_DASH = "/user/dashboard";

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const accessToken = request.cookies.get("accessToken")?.value || "";
    const refreshToken = request.cookies.get("refreshToken")?.value || "";
    const role = request.cookies.get("role")?.value || "";

    const isLoggedIn = Boolean(accessToken) && Boolean(refreshToken);


    if (pathname === LOGIN) {
        if (!isLoggedIn) return NextResponse.next();

        if (role === "ADMIN") {
            return NextResponse.redirect(new URL(ADMIN_DASH, request.url));
        }
        if (role === "USER") {
            return NextResponse.redirect(new URL(USER_DASH, request.url));
        }

        return NextResponse.redirect(new URL(LOGIN, request.url));
    }


    if (!isLoggedIn || !role) {
        return NextResponse.redirect(new URL(LOGIN, request.url));
    }

    if (pathname.startsWith("/admin")) {
        if (role !== "ADMIN") {
            return NextResponse.redirect(new URL(USER_DASH, request.url));
        }
        return NextResponse.next();
    }

    if (pathname.startsWith("/user")) {
        if (role !== "USER") {
            return NextResponse.redirect(new URL(ADMIN_DASH, request.url));
        }
        return NextResponse.next();
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/", "/admin/:path*", "/user/:path*", "/profile"],
};
