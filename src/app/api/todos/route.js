// import todos from "@/app/data/todos";

import { connectToDatabase } from "@/lib/mongoose";
import Todo from "@/models/Todo";

export async function GET() {
  await connectToDatabase();

  const todos = await Todo.find({});

  return new Response(JSON.stringify(todos, null, 2), {
    status: 200,
  });
}

export async function POST(req) {
  await connectToDatabase();
  const todos = await Todo.find({});
  const todo = await req.json();
  const maxId = todos.reduce((max, currItem) => {
    return +max > +currItem.id ? +max : +currItem.id;
  });
  const newId = maxId + 1;
  await Todo.create({
    userId: 3,
    id: newId,
    ...todo,
  });
  const updatedTodos = await Todo.find({});
  return new Response(JSON.stringify(updatedTodos, null, 2), {
    status: 201,
  });
}
// export function GET(req) {
//   return new Response(JSON.stringify(todos, null, 2), {
//     status: 200,
//   });
// }

// export async function POST(req) {
//   const todo = await req.json();
//   const maxId = todos.reduce((max, currItem) => {
//     return +max > +currItem.id ? +max : +currItem.id;
//   }, 0);
//   const newId = maxId + 1;
//   todos.push({ userId: 3, id: newId, ...todo });

//   return new Response(JSON.stringify(todos), {
//     status: 200,
//   });
// }
