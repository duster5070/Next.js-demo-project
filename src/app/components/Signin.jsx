"use client";

import { signIn } from "next-auth/react";

export default function SignIn() {
  return (
    <button
      className="btn btn-primary py-1 px-2 mx-2"
      onClick={() => signIn("github")}
    >
      {" "}
      Sign In
    </button>
  );
}
