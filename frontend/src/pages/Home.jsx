export default function Home() {
  return (
    <main className="flex-1 bg-black/30 rounded-3xl p-10 backdrop-blur-xl border border-white/5">
      <h1 className="text-3xl font-semibold mb-4">AI Image Art</h1>
      <p className="text-gray-300 max-w-xl leading-relaxed">
        AI Image Art lets you generate stunning images using Stable Diffusion.
        Describe anything you imagine and get high-quality AI visuals instantly.
      </p>

      <ul className="mt-6 text-gray-400 space-y-2">
        <li>• Stable Diffusion (SDXL)</li>
        <li>• Download images</li>
        <li>• Image history</li>
        <li>• Built with React + Tailwind</li>
      </ul>
    </main>
  );
}
