import todos from "@/app/data/todos";

import { connectToDatabase } from "@/lib/mongoose";
import Todo from "@/models/Todo";

export async function GET(req, { params }) {
  const { todo: id } = await params;
  await connectToDatabase();
  const todo = await Todo.findOne({ id: { $eq: Number(id) } });

  return new Response(JSON.stringify(todo, null, 2), {
    status: 200,
  });
}

// export async function GET(req, { params }) {
//   const { todo: id } = await params;
//   const todo = todos.find((t) => +t.id === +id);

//   return new Response(JSON.stringify(todo, null, 2), {
//     status: 200,
//   });
// }

export async function DELETE(req, { params }) {
  const { todo: id } = await params;
  await connectToDatabase();
  await Todo.deleteOne({ id: Number(id) });
  const updatedTodos = await Todo.find({});
  return new Response(JSON.stringify(updatedTodos, null, 2), {
    status: 200,
  });
}

// export async function DELETE(req, { params }) {
//   const { todo: id } = await params;
//   const idx = todos.findIndex((t) => +t.id === +id);
//   todos.splice(idx, 1);

//   return new Response(JSON.stringify(todos, null, 2));
// }

export async function PUT(req, { params }) {
  const { todo: id } = await params;
  const todo = await req.json();

  await connectToDatabase();
  await Todo.findOneAndUpdate(
    { id: Number(id) },
    {
      $set: {
        ...(todo.title !== undefined && { title: todo.title }),
        ...(todo.completed !== undefined && { completed: todo.completed }),
      },
    }
  );
  const updatedTodos = await Todo.find({});
  return new Response(JSON.stringify(updatedTodos, null, 2), {
    status: 200,
  });
}

// export async function PUT(req, { params }) {
//   const { todo: id } = await params;
//   const todo = await req.json();

//   const exist = todos.some((t) => t.id == todo.id);
//   if (exist) {
//     const newTodos = todos.map((t) => {
//       if (t.id === todo.id) {
//         t.title = todo.title || t.title;
//         t.completed = todo.completed || t.completed;
//         return t;
//       }
//       return t;
//     });
//     return new Response(JSON.stringify(newTodos, null, 2), {
//       status: 200,
//     });
//   } else {
//     return new Response(
//       { error: "todo not found" },
//       {
//         status: 404,
//       }
//     );
//   }
// }
