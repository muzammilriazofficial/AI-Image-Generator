import { useState, useRef, useEffect } from "react";
import { Send, Download, RotateCcw, ImageIcon, Sparkles } from "lucide-react";
import { generateImage } from "../lib/gemini";

const EXAMPLE_PROMPTS = [
  "A mystical forest with glowing mushrooms and floating fireflies, digital art",
  "Cyberpunk city street at night with neon signs and flying cars",
  "A majestic dragon made of crystal, sitting on a mountain of clouds",
  "An astronaut riding a horse through a field of lavender on Mars",
  "Steampunk airship floating above Victorian London at sunset",
  "A cozy library inside a giant ancient tree trunk, warm lighting",
];

export default function ImageGenerator({ gallery, setGallery }) {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  async function handleGenerate(e) {
    e?.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError(null);
    setImage(null);

    try {
      const result = await generateImage(prompt.trim());
      setImage(result);
      setGallery((prev) => [
        { id: Date.now(), prompt: prompt.trim(), ...result, createdAt: new Date().toISOString() },
        ...prev,
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleDownload() {
    if (!image) return;
    const link = document.createElement("a");
    link.download = `ai-image-${Date.now()}.png`;
    link.href = image.dataUrl;
    link.click();
  }

  function handleReset() {
    setImage(null);
    setPrompt("");
    setError(null);
    inputRef.current?.focus();
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 overflow-y-auto">
        {!image && !loading && (
          <div className="text-center mb-8 max-w-2xl">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles size={32} className="text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Generate Images with AI
            </h1>
            <p className="text-gray-400 text-lg">
              Describe anything you imagine and watch AI bring it to life.
            </p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gray-800 border border-gray-700 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 animate-pulse-slow" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                  <p className="text-sm text-gray-400">Creating your image...</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500 max-w-md text-center italic">
              "{prompt}"
            </p>
          </div>
        )}

        {error && (
          <div className="w-full max-w-lg mb-6 p-4 bg-red-900/30 border border-red-800 rounded-xl">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {image && !loading && (
          <div className="w-full max-w-2xl mb-6 animate-[fadeIn_0.3s_ease-out]">
            <div className="relative group rounded-2xl overflow-hidden border border-gray-800 bg-gray-900">
              <img
                src={image.dataUrl}
                alt={prompt}
                className="w-full h-auto max-h-[550px] object-contain"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
                <button
                  onClick={handleDownload}
                  className="px-4 py-2.5 bg-white text-gray-900 rounded-xl font-medium text-sm hover:bg-gray-200 transition-all flex items-center gap-2"
                >
                  <Download size={16} /> Download
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2.5 bg-gray-800 text-white rounded-xl font-medium text-sm hover:bg-gray-700 transition-all flex items-center gap-2"
                >
                  <RotateCcw size={16} /> Generate New
                </button>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-400 text-center italic">
              "{prompt}"
            </p>
          </div>
        )}

        {!image && !loading && (
          <div className="w-full max-w-2xl mb-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {EXAMPLE_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setPrompt(p);
                    inputRef.current?.focus();
                  }}
                  className="px-3 py-1.5 text-xs text-gray-400 bg-gray-800/50 hover:bg-gray-800 hover:text-gray-200 rounded-full border border-gray-700/50 transition-all"
                >
                  {p.length > 40 ? p.slice(0, 40) + "..." : p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-gray-800 p-4 bg-gray-950/80 backdrop-blur-xl">
        <form onSubmit={handleGenerate} className="max-w-3xl mx-auto flex gap-3">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image you want to generate..."
              className="w-full px-5 py-3.5 pr-12 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            disabled={!prompt.trim() || loading}
            className="px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Send size={18} />
                <span className="hidden sm:inline">Generate</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
