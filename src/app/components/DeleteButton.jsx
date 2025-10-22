"use client";
import React from "react";
import { useRouter } from "next/navigation";
export default function DeleteButton({ id }) {
  const router = useRouter();
  const handleDelete = () => {
    fetch(`http://localhost:3000/api/todos/${id}`, {
      method: "DELETE",
    });
    router.refresh();
  };
  return (
    <button
      className="btn btn-danger py-1 px-2 mx-3 rounded-1"
      onClick={handleDelete}
    >
      Delete
    </button>
  );
}
