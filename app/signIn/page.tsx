"use client";
import React from "react";
import page from "../page";
import InputBox from "../_components/inputbox";
import Button from "../_components/button";
import { useState } from "react";
import { useRouter } from "next/navigation";

// dummy data for user authentication
const user = {
  role: {
    staff: {
      email: "asmaIqbal@gmail.com",
      password: "1234asma",
    },
    admin: {
      email: "john@gmail.com",
      password: "5678john",
    },
  },
};

const SignIn = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const { staff, admin } = user.role;
    if (email === "" && password === "") {
      setError("Password and Email are required");
    } else if ((email === admin.email || staff.email) && password === "") {
      setError("Password is required");
    } else if  (email === "" && (password === admin.password||staff.password)){
      setError("Email is required");
    } else if (email === admin.email && password === admin.password) {
      router.push("/home");
    } else if (email === staff.email && password === staff.password) {
      router.push("/home");
    } else {
      setError("Invalid Password or Email");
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
            backgroundColor="bg-[#6155F5]"
            text="Sign In"
          />
        </form>

      </div>
    </div>
  );
};

export default SignIn;
