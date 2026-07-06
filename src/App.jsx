import { useState, useEffect, useCallback } from "react";
import { useUser } from "@clerk/clerk-react";
import Navbar from "./components/Navbar";
import ImageGenerator from "./components/ImageGenerator";
import ImageGallery from "./components/ImageGallery";
import ApiKeyModal from "./components/ApiKeyModal";
import { initGemini } from "./lib/gemini";

export default function App() {
  const { isSignedIn } = useUser();
  const [gallery, setGallery] = useState(() => {
    try {
      const saved = localStorage.getItem("ai-image-gallery");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showApiModal, setShowApiModal] = useState(false);

  useEffect(() => {
    localStorage.setItem("ai-image-gallery", JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    const storedKey = localStorage.getItem("gemini-api-key");
    if (storedKey) {
      initGemini(storedKey);
    } else {
      setShowApiModal(true);
    }
  }, []);

  const handleApiKey = useCallback((key) => {
    localStorage.setItem("gemini-api-key", key);
    initGemini(key);
    setShowApiModal(false);
  }, []);

  const handleSkip = useCallback(() => {
    setShowApiModal(false);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      <Navbar />
      <main className="flex-1 flex flex-col pt-16 min-h-0">
        {isSignedIn ? (
          <>
            <ImageGenerator gallery={gallery} setGallery={setGallery} />
            <ImageGallery gallery={gallery} setGallery={setGallery} />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center p-4">
            <div className="text-center max-w-md">
              <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Welcome to AI Image Generator</h2>
              <p className="text-gray-400 mb-6">
                Sign in to start generating stunning images with AI. Describe anything and watch it come to life.
              </p>
              <p className="text-sm text-gray-600">
                Click <span className="text-indigo-400">Sign In</span> in the top right to get started.
              </p>
            </div>
          </div>
        )}
      </main>

      {showApiModal && <ApiKeyModal onSubmit={handleApiKey} onSkip={handleSkip} />}
    </div>
  );
}
