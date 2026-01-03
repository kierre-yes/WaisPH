import { Hono } from "hono";
import { html } from "hono/html";
import { jsxRenderer } from "hono/jsx-renderer";

type Bindings = {
  alkansya_db: D1Database;
};

const app = new Hono<{ Bindings: Bindings }>();

app.all(
  "*",
  jsxRenderer(({ children }) => {
    return (
      <html>
        <head>
          <meta charset="UTF-8" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />
          <script src="https://cdn.tailwindcss.com"></script>
          <title>Alkansya OS</title>
        </head>
        <body className="bg-slate-50 text-slate-900 antialiased">
          {children}
        </body>
      </html>
    );
  })
);

app.get("/", async (c) => {
  const today = new Date();
  const day = today.getDate();

  const { results } = await c.env.alkansya_db
    .prepare("SELECT * FROM strategies")
    .all();

  let recommended = results[0];

  if (day <= 5)
    recommended = results.find((s) => s.method === "reverse") || results[0];
  else if (day >= 10 && day <= 15)
    recommended = results.find((s) => s.method === "nudge") || results[0];

  return c.render(
    <main className="max-w-md mx-auto p-6 space-y-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-black tracking-tight">Alkansya OS</h1>
        <p className="text-slate-500 font-medium">
          Mag-ipon tayo,{" "}
          {today.toLocaleDateString("en-PH", { month: "long", day: "numeric" })}
          .
        </p>
      </header>

      <section className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
        <span className="bg-yellow-400 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider border border-slate-900">
          Daily Challenge
        </span>
        <h2 className="text-2xl font-bold mt-3">{recommended.name}</h2>
        <p className="text-slate-600 mt-2 leading-relaxed">
          {recommended.description}
        </p>

        <div className="mt-6 flex items-end justify-between">
          <div>
            <p className="text-xs text-slate-400 uppercase font-bold">
              Target Today
            </p>
            <p className="text-3xl font-black text-slate-900">
              ₱{recommended.daily_target}
            </p>
          </div>
          <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all active:scale-95">
            Done!
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-bold text-slate-400 uppercase text-xs tracking-widest">
          Other Strategies
        </h3>
        <div className="grid gap-3">
          {results.map((s) => (
            <div
              key={s.id}
              className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center"
            >
              <span className="font-semibold">{s.name}</span>
              <span className="text-slate-400 text-sm">₱{s.daily_target}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
});

export default app;
