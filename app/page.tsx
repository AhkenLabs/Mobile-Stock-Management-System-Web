"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import InputBox from "../app/_components/inputbox";
import Button from "../app/_components/button";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { fetchUserRole } from "@/lib/firebase-role";

// sending the user ID to cookie
async function syncRoleAfterLogin(uid: string) {
   const role = await fetchUserRole(uid);

      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role }),
      });
      
      if (!response.ok) {
       throw new Error("Failed to sync role after login.");
  }
      return role;
};

const SignIn = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // handling the form submission
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail && !password) {
      setError("Password and Email are required");
      return;
    }
    if (!trimmedEmail) {
      setError("Email is required");
      return;
    }
    if (!password) {
      setError("Password is required");
      return;
    }

    setLoading(true);

    try {

      // sign in the user with Firebase Authentication
      const result = await signInWithEmailAndPassword(auth, trimmedEmail, password);
      // send the user ID to the backend to set the cookie
      await syncRoleAfterLogin(result.user.uid);

      router.push("/home");
      router.refresh();
    } catch {
      setError("Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[url('/Back-ground.png')]">
      <div className="w-162.5 h-145 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] bg-[#FFFFFF] flex flex-col items-center justify-center">
        <img src="/logo.png" alt="Logo" className="w-25 h-25 mb-5.5" />
        <p className="text-[32px] font-semibold text-[#050135] mb-5.5">
          Welcome Back
        </p>
        <p className="text-[16px] font-regular text-[#3F3F41] mb-5.5">
          Type your email and password
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5.5 items-center"
        >
          <InputBox
            type="email"
            placeholder="Email"
            width="w-[400px]"
            value={email}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(event.target.value)
            }
          />
          <InputBox
            type="password"
            placeholder="Password"
            width="w-[400px]"
            value={password}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
              setPassword(event.target.value)
            }
          />
          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
          <Button
            type="submit"
            width="w-[400px]"
            text={loading ? "Signing In..." : "Sign In"}
          />
        </form>
      </div>
    </div>
  );
};

export default SignIn;