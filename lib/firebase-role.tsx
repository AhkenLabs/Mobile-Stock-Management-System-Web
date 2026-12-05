import { doc, getDoc } from "firebase/firestore";
import { firestore } from "@/lib/firebase";
import type { UserRole } from "@/lib/cookie"; // update path if getUserRole lives elsewhere

export async function fetchUserRole(uid: string): Promise<UserRole> {
  const snap = await getDoc(doc(firestore, "Roles", uid));
  if (!snap.exists()) return "staff";

  const role = snap.data()?.role;
  return role === "admin" ? "admin" : "staff";
}
