import { NextRequest, NextResponse } from "next/server";
export async function proxy(req:NextRequest){
    // logics here
    const {pathname} = req.nextUrl;
    if (pathname == "/login"){
        return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        //list of path to apply rules/proxy
        "/admin/:path*",
        "/login",
        "/register",
    ],
}