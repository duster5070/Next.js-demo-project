"use client";
import { signOut } from "next-auth/react";

export function SignOut() {
  return (
    <button
      className="btn btn-primary py-1 px-2 mx-2"
      onClick={() => signOut()}
    >
      Sign Out
    </button>
  );
}
