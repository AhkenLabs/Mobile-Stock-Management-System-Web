"use server";
import { cookies } from "next/headers";

export type UserRole = "admin" | "staff";

export async function getUserRole(): Promise<UserRole> {
  const cookieStore = await cookies();
  const cookieRole = cookieStore.get("user_role")?.value;
  return cookieRole === "admin" ? "admin" : "staff";
}