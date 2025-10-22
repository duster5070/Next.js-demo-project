export default async function Home() {
  const res = await fetch("http://localhost:3000/api/todos");
  const todos = await res.json();
  const sample = todos.slice(1, 10);
  return (
    <div className="container d-flex flex-column gap-3 p-3 bg-dark align-items-center">
      {sample.map((t) => {
        return (
          <div className="w-75 p-3 rounded-2 bg-white" key={t.id}>
            <h3>{t.title}</h3>
          </div>
        );
      })}
    </div>
  );
}
