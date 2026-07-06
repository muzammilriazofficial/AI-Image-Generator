import { useState } from "react";
import { Image, Trash2, Download, X } from "lucide-react";

export default function ImageGallery({ gallery, setGallery }) {
  const [selected, setSelected] = useState(null);

  if (gallery.length === 0) return null;

  function handleDelete(id) {
    setGallery((prev) => prev.filter((img) => img.id !== id));
    if (selected?.id === id) setSelected(null);
  }

  function handleDownload(img) {
    const link = document.createElement("a");
    link.download = `ai-image-${img.id}.png`;
    link.href = img.dataUrl;
    link.click();
  }

  return (
    <>
      <div className="border-t border-gray-800 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 mb-3">
            <Image size={16} className="text-indigo-400" />
            <span className="text-sm text-gray-400">Recent Generations</span>
            <span className="text-xs text-gray-600">({gallery.length})</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {gallery.map((img) => (
              <div
                key={img.id}
                onClick={() => setSelected(img)}
                className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border border-gray-700 hover:border-indigo-500 cursor-pointer transition-all group relative"
              >
                <img
                  src={img.dataUrl}
                  alt={img.prompt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Image size={16} className="text-white" />
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(img.id); }}
                  className="absolute top-1 right-1 w-5 h-5 bg-red-600/80 hover:bg-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={10} className="text-white" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-3 right-3 z-10 flex gap-2">
              <button
                onClick={() => handleDownload(selected)}
                className="p-2 bg-gray-800/80 hover:bg-gray-700 rounded-lg transition-all"
              >
                <Download size={18} className="text-white" />
              </button>
              <button
                onClick={() => setSelected(null)}
                className="p-2 bg-gray-800/80 hover:bg-gray-700 rounded-lg transition-all"
              >
                <X size={18} className="text-white" />
              </button>
            </div>
            <img
              src={selected.dataUrl}
              alt={selected.prompt}
              className="w-full max-h-[70vh] object-contain"
            />
            <div className="p-4 border-t border-gray-800">
              <p className="text-sm text-gray-300">{selected.prompt}</p>
              <p className="text-xs text-gray-600 mt-1">
                {new Date(selected.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
