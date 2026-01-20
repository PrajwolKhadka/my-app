import { NextRequest, NextResponse } from "next/server";
export async function proxy(req:NextRequest){
    // logics here
}

export const config = {
    matcher: [
        //list of path to apply rules/proxy
        "/admin/:path*",
        "/login",
        "/register",
    ],
}