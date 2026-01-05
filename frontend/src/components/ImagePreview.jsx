export default function ImagePreview({ loading, image }) {
  return (
    <main className="flex-1 bg-black/30 rounded-2xl p-6 flex items-center justify-center">
      {loading ? (
        <p className="text-gray-400">Generating...</p>
      ) : image ? (
        <img
          src={image}
          className="max-w-full max-h-[70vh] object-contain rounded-2xl"
        />
      ) : (
        <p className="text-gray-500">Image Preview</p>
      )}
    </main>
  );
}
