export default function Library({ history, setImage, setActivePage }) {
  return (
    <main className="flex-1 bg-black/30 rounded-3xl p-8 backdrop-blur-xl border border-white/5 overflow-y-auto">
      <h2 className="text-xl font-semibold mb-6">Your Library</h2>

      {history.length === 0 ? (
        <p className="text-gray-400">No images generated yet.</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {history.map((item) => (
            <div
              key={item.id}
              className="cursor-pointer group"
              onClick={() => {
                setImage(item.image);
                setActivePage("generate");
              }}
            >
              <img
                src={item.image}
                className="w-full h-48 object-cover rounded-2xl group-hover:ring-2 ring-cyan-400 transition"
              />
              <p className="text-xs text-gray-400 mt-2 truncate">
                {item.prompt}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
