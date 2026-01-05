import { useState } from "react";
import { Download, Copy, Share2, Image as ImageIcon } from "lucide-react";

export default function App() {
  const [prompt, setPrompt] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-900 text-white flex p-6">
      {/* Sidebar */}
      <aside className="w-64 bg-black/40 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <h1 className="text-xl font-bold text-cyan-400 mb-6">AI Image Art</h1>
          <nav className="space-y-3 text-sm">
            {['Home','Explore','Generate Image','Library','Messages','Settings'].map(item => (
              <div key={item} className={`px-3 py-2 rounded-lg cursor-pointer ${item==='Generate Image' ? 'bg-white/10' : 'hover:bg-white/5'}`}>
                {item}
              </div>
            ))}
          </nav>
        </div>
        <div className="text-xs text-gray-400">Logged in</div>
      </aside>

      {/* Main */}
      <main className="flex-1 mx-6 bg-black/30 rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-4">Generate Image</h2>

        {/* Image Preview */}
        <div className="bg-black/40 rounded-2xl p-4 flex flex-col items-center">
          <div className="w-80 h-80 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
            <ImageIcon size={80} className="text-gray-500" />
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-4">
            <button className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20"><Download size={16}/>Download</button>
            <button className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20"><Copy size={16}/>Copy</button>
            <button className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20"><Share2 size={16}/>Share</button>
          </div>
        </div>

        {/* Related Images */}
        <div className="mt-6">
          <h3 className="text-sm text-gray-300 mb-2">Related Images</h3>
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-24 rounded-xl bg-gray-700/40" />
            ))}
          </div>
        </div>
      </main>

      {/* Right Panel */}
      <aside className="w-80 bg-black/40 rounded-2xl p-6">
        <h3 className="text-sm font-semibold mb-2">Description</h3>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Write here your image details"
          className="w-full h-24 bg-black/30 rounded-xl p-3 text-sm focus:outline-none"
        />

        <h3 className="text-sm font-semibold mt-4 mb-2">Image ratio</h3>
        <div className="grid grid-cols-4 gap-2 text-xs">
          {['4:5','2:3','1:1','3:6'].map(r => (
            <button key={r} className="py-2 rounded-lg bg-white/10 hover:bg-cyan-500/40">{r}</button>
          ))}
        </div>

        <h3 className="text-sm font-semibold mt-4 mb-2">Number of images</h3>
        <div className="flex gap-2">
          {[1,2,3].map(n => (
            <button key={n} className="w-10 h-10 rounded-lg bg-white/10 hover:bg-cyan-500/40">{n}</button>
          ))}
        </div>

        <h3 className="text-sm font-semibold mt-4 mb-2">Image type</h3>
        <div className="grid grid-cols-3 gap-2 text-xs">
          {['Realistic','3D','Anime'].map(t => (
            <div key={t} className="p-3 bg-white/10 rounded-xl text-center">{t}</div>
          ))}
        </div>

        <button className="w-full mt-6 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold py-3 rounded-xl">
          Generate Image
        </button>
      </aside>
    </div>
  );
}
