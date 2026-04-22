import { useEffect, useState, useCallback } from "react";
import TopicSelector from "./components/TopicSelector";
import Flashcard from "./components/Flashcard";
import Controls from "./components/Controls";
import ProgressBar from "./components/ProgressBar";
import { useFlashcards } from "./hooks/useFlashcards";

export default function App() {
  const {
    selectedTopics,
    setSelectedTopics,
    sessionActive,
    startSession,
    endSession,
    restartSession,
    currentCard,
    flipped,
    flipCard,
    answer,
    mode,
    switchMode,
    progress,
    sessionStats,
    totalCards,
    weakCardCount,
    completed,
    resetProgress,
  } = useFlashcards();

  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.getItem("kannada_dark") === "true" ||
        (!localStorage.getItem("kannada_dark") &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      );
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("kannada_dark", String(dark));
  }, [dark]);

  // Keyboard shortcuts
  const handleKeyDown = useCallback(
    (e) => {
      if (!sessionActive || completed) return;
      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        flipCard();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        answer(true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        answer(false);
      }
    },
    [sessionActive, completed, flipCard, answer]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-800 shadow-sm">
        <h1 className="text-xl font-bold text-indigo-700 dark:text-indigo-300">
          ಕನ್ನಡ ಕಲಿ
        </h1>
        <div className="flex items-center gap-3">
          {sessionActive && (
            <button
              onClick={resetProgress}
              className="text-xs px-3 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 transition"
            >
              Reset Progress
            </button>
          )}
          <button
            onClick={() => setDark((d) => !d)}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition text-xl"
            aria-label="Toggle dark mode"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        {!sessionActive ? (
          <TopicSelector
            selectedTopics={selectedTopics}
            setSelectedTopics={setSelectedTopics}
            onStart={startSession}
          />
        ) : completed ? (
          /* Completion state */
          <div className="text-center space-y-4">
            <div className="text-6xl mb-2">🎉</div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              Session Complete!
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              You reviewed <strong>{sessionStats.seen}</strong> cards with{" "}
              <strong>
                {sessionStats.seen > 0
                  ? Math.round(
                      (sessionStats.correct / sessionStats.seen) * 100
                    )
                  : 0}
                %
              </strong>{" "}
              accuracy.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <button
                onClick={restartSession}
                className="px-6 py-3 rounded-xl font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                Practice Again
              </button>
              <button
                onClick={() => switchMode("weak")}
                disabled={weakCardCount === 0}
                className={`px-6 py-3 rounded-xl font-bold transition ${
                  weakCardCount === 0
                    ? "bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400 cursor-not-allowed"
                    : "bg-amber-500 text-white hover:bg-amber-600"
                }`}
              >
                Review Weak Cards{weakCardCount > 0 ? ` (${weakCardCount})` : ""}
              </button>
              <button
                onClick={endSession}
                className="px-6 py-3 rounded-xl font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 transition"
              >
                Change Topics
              </button>
            </div>
          </div>
        ) : (
          /* Active session */
          <div className="w-full flex flex-col items-center">
            <ProgressBar
              sessionStats={sessionStats}
              totalCards={totalCards}
              progress={progress}
            />
            <Flashcard card={currentCard} flipped={flipped} onFlip={flipCard} />
            <Controls
              onKnow={() => answer(true)}
              onDontKnow={() => answer(false)}
              onFlip={flipCard}
              flipped={flipped}
              mode={mode}
              onSwitchMode={switchMode}
              onRestart={restartSession}
              onEnd={endSession}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-slate-400 dark:text-slate-600 py-2">
        Kannada Flashcards — Learn offline, anytime
      </footer>
    </div>
  );
}
