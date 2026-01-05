import { useState } from "react";
import ToolsPanel from "./ToolsPanel";

const ASPECT_MAP = {
  "1:1": { width: 1024, height: 1024 },
  "16:9": { width: 1344, height: 768 },
  "9:16": { width: 768, height: 1344 },
  "4:5": { width: 1024, height: 1280 },
};

export default function Controls({ setLoading, setImage, setHistory }) {
  const [prompt, setPrompt] = useState("");
  const [aspect, setAspect] = useState("1:1");
  const [style, setStyle] = useState("realistic");

  const resolution = ASPECT_MAP[aspect];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          width: resolution.width,
          height: resolution.height,
          style,
        }),
      });

      const data = await res.json();

      setImage(data.image);

      setHistory((prev) => [
        {
          id: Date.now(),
          prompt,
          image: data.image,
          aspect,
          style,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    } catch (err) {
      console.error("Generation error", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="w-80 bg-black/40 rounded-2xl p-6 space-y-5">
      <h2 className="text-sm font-semibold">Description</h2>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Write here your image details"
        className="w-full h-24 bg-black/30 rounded-xl p-3 text-sm focus:outline-none"
      />

      <div className="text-xs text-gray-400">
        Resolution: {resolution.width} × {resolution.height}
      </div>

      <button
        onClick={handleGenerate}
        className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold py-3 rounded-xl"
      >
        Generate Image
      </button>

      <ToolsPanel
        aspect={aspect}
        setAspect={setAspect}
        style={style}
        setStyle={setStyle}
      />
    </aside>
  );
}
