"use client";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
export default function EditTodo() {
  const { status } = useSession();
  const router = useRouter();
  const { editTodo: id } = useParams();
  const [todo, setTodo] = useState({
    id: "",
    title: "",
    completed: false,
  });

  if (status === "loading") {
    return <div>Loading...</div>;
  }
  if (status === "unauthenticated") {
    signIn();
    return <div>redirecting to Sign In page...</div>;
  }
  useEffect(() => {
    if (status === "authenticated") {
      fetch(`http://localhost:3000/api/todos/${id}`)
        .then((res) => res.json())
        .then((data) => setTodo(data));
    }
  }, [id]);

  const handleChange = (e) => {
    setTodo({ ...todo, [e.target.name]: e.target.value });
  };

  const handleEdit = (e) => {
    e.preventDefault();
    fetch(`http://localhost:3000/api/todos/${id}`, {
      method: "PUT",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify({
        id: todo.id,
        title: todo.title,
        completed: todo.completed,
      }),
    })
      .then((res) => res.json())
      .then((data) => setTodo(data));
    router.push("/mytodos");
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
            />
          </div>
          <div className="form-group">
            <label htmlFor="todo status">Status</label>
            <input
              name="completed"
              value={todo.completed ? "completed" : "not completed"}
              onChange={handleChange}
              type="text"
              className="form-control"
              id="todo status"
              placeholder="Password"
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
            onClick={handleEdit}
          >
            edit
          </button>
        </form>
      </div>
    </div>
  );
}
