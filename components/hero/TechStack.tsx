const stack = ["Playwright", "Agentic QA", "AI Testing", "Microservices", "Cloud", "Leadership"];

export default function TechStack() {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      {stack.map((item) => (
        <div
          key={item}
          className="rounded-full border border-cyan-400/20 bg-slate-900/60 px-5 py-2 text-sm text-cyan-300"
        >
          {item}
        </div>
      ))}
    </div>
  );
}
