import { NextResponse } from "next/server";
import {cookies} from "next/headers";


export async function POST(request: Request) {
  try {
    const {role} = await request.json();
   const safeRole = role === "admin" ? "admin" : "staff";

    const cookieStore = await cookies();

    cookieStore.set("user_role", safeRole, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    const response = NextResponse.json({
      success: true,
      role: safeRole,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}