import Link from "next/link";
import DeleteButton from "../components/DeleteButton";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
export default async function Home() {
  const session = await auth();
  if (!session) {
    redirect("api/auth/signin");
  }

  const res = await fetch("http://localhost:3000/api/todos");
  const todos = await res.json();
  const sample = todos.filter((t) => t.userId === 3).slice(-5);

  return (
    <div className="container d-flex flex-column gap-3 p-3 bg-dark align-items-center">
      <Link href={"/mytodos/addTodo"}>
        <button className="btn btn-success py-1 px-2">Add Todo</button>
      </Link>
      {sample.map((t) => {
        return (
          <div className="w-75 p-3 rounded-2 bg-white" key={t.id}>
            <h3>{t.title}</h3>
            <Link href={`http://localhost:3000/mytodos/${t.id}`}>
              <button className="btn btn-success py-1 px-2">
                go to details
              </button>
            </Link>
            <Link href={`http://localhost:3000/mytodos/edit/${t.id}`}>
              <button className="btn btn-primary py-1 px-2 ms-3">
                Edit Todo
              </button>
            </Link>
            <DeleteButton id={t.id} />
          </div>
        );
      })}
    </div>
  );
}
