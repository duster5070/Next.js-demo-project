"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
export default function AddTodo() {
  const { status } = useSession();
  const router = useRouter();
  const [todo, setTodo] = useState({
    title: "",
    completed: "",
  });

  if (status === "loading") {
    return <div>Loading...</div>;
  }

  if (status === "unauthenticated") {
    signIn();
    return <div>redirecting to Sign In page...</div>;
  }
  const handleChange = (e) => {
    setTodo({ ...todo, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (todo.title === "" || todo.completed === "") {
      alert("todo title or status are missing");
    } else {
      fetch(`http://localhost:3000/api/todos`, {
        method: "Post",
        headers: {
          "content-Type": "application/json",
        },
        body: JSON.stringify({
          title: todo.title,
          completed: todo.completed,
        }),
      });
      router.refresh();
      router.push("/mytodos");
    }
  };
  const handleCancel = (e) => {
    e.preventDefault();
    router.push("/mytodos");
  };

  return (
    <div className="container d-flex flex-column gap-3 p-3 bg-dark align-items-center">
      <div className="w-75 p-3 rounded-2 bg-white">
        <form>
          <div className="form-group">
            <label htmlFor="todo Title">Title</label>
            <input
              name="title"
              value={todo.title}
              onChange={handleChange}
              type="text"
              className="form-control"
              id="todo Title"
              placeholder="enter your new todo"
            />
          </div>
          <div className="form-group">
            <label htmlFor="todo status">Status</label>
            <input
              name="completed"
              value={todo.completed}
              onChange={handleChange}
              type="text"
              className="form-control"
              id="todo status"
              placeholder="status"
            />
          </div>
          <button
            className="btn btn-danger py-1 px-2 mt-3 mx-3"
            onClick={handleCancel}
          >
            cancel
          </button>
          <button
            className="btn btn-primary py-1 px-2 mt-3"
            onClick={handleAdd}
          >
            Add New Todo
          </button>
        </form>
      </div>
    </div>
  );
}
