export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800">
      <nav className="container-custom flex h-20 items-center justify-between">
        <h1 className="text-xl font-bold tracking-wide">
          Vikas<span className="text-blue-500">.</span>
        </h1>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          <li>About</li>
          <li>Experience</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>

        <button className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium hover:bg-blue-700 transition">
          Resume
        </button>
      </nav>
    </header>
  );
}