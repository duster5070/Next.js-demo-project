import { auth } from "@/auth";
import Link from "next/link";
import { redirect } from "next/navigation";
export default async function Todo({ params }) {
  const session = await auth();
  if (!session) {
    redirect("../api/auth/signin");
  }
  const { todo: id } = await params;
  const res = await fetch(`http://localhost:3000/api/todos/${id}`);
  const todo = await res.json();

  return (
    <div className="container d-flex flex-column gap-3 p-3 bg-dark align-items-center">
      <div className="w-75 p-3 rounded-2 bg-white" key={todo.id}>
        <h3>{todo.title}</h3>
        <span>{todo.completed ? "completed" : "not completed"}</span>
        <div>
          <Link href={"/mytodos"}>
            <button className="btn btn-secondary py-1 px-3 mt-3">return</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
