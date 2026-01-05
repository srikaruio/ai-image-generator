export default function Sidebar({ activePage, setActivePage }) {
  const menu = [
    { id: "home", label: "Home" },
    { id: "generate", label: "Generate Image" },
    { id: "library", label: "Library" },
  ];

  return (
    <aside className="w-60 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col">
      {/* Logo */}
      <h1 className="text-xl font-bold text-cyan-400 mb-8">
        AI Image Art
      </h1>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {menu.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`text-left px-4 py-2 rounded-xl transition ${
              activePage === item.id
                ? "bg-cyan-500/20 text-cyan-300"
                : "text-gray-300 hover:bg-white/5"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto text-xs text-gray-500">
        © 2026 AI Image App
      </div>
    </aside>
  );
}
