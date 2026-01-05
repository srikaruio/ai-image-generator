export default function ToolsPanel({ aspect, setAspect, style, setStyle }) {
  return (
    <div className="space-y-4 pt-4 border-t border-white/10">

      {/* Aspect Ratio */}
      <div>
        <h3 className="text-sm mb-2">Aspect Ratio</h3>
        <div className="flex gap-2 flex-wrap">
          {["1:1", "16:9", "9:16", "4:5"].map((r) => (
            <button
              key={r}
              onClick={() => setAspect(r)}
              className={`px-3 py-1 rounded-lg text-sm ${
                aspect === r
                  ? "bg-cyan-500 text-black"
                  : "bg-white/10"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Style */}
      <div>
        <h3 className="text-sm mb-2">Style</h3>
        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          className="w-full bg-black/30 rounded-lg p-2 text-sm"
        >
          <option value="realistic">Realistic</option>
          <option value="cinematic">Cinematic</option>
          <option value="oil painting">Oil Painting</option>
          <option value="cyberpunk">Cyberpunk</option>
          <option value="anime">Anime</option>
        </select>
      </div>
    </div>
  );
}
