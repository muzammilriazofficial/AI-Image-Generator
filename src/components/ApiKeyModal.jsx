import { useState } from "react";
import { Key, Eye, EyeOff, X } from "lucide-react";

export default function ApiKeyModal({ onSubmit, onSkip }) {
  const [key, setKey] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Key size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Gemini API Key</h2>
              <p className="text-sm text-gray-400">Get yours at Google AI Studio</p>
            </div>
          </div>
          <button onClick={onSkip} className="text-gray-500 hover:text-gray-300 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="relative mb-4">
          <input
            type={show ? "text" : "password"}
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Paste your Gemini API key..."
            className="w-full px-4 py-3 pr-12 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
          <button
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onSkip}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-300 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors"
          >
            Skip
          </button>
          <button
            onClick={() => key.trim() && onSubmit(key.trim())}
            disabled={!key.trim()}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Save Key
          </button>
        </div>

        <p className="mt-4 text-xs text-gray-500 text-center">
          Your key is stored locally and never sent to any server.
        </p>
      </div>
    </div>
  );
}
