export default function Flashcard({ card, flipped, onFlip }) {
  if (!card) return null;

  return (
    <div
      className="perspective-[800px] w-full max-w-sm mx-auto cursor-pointer select-none"
      onClick={onFlip}
      role="button"
      tabIndex={0}
      aria-label={flipped ? "Card back - click to flip" : "Card front - click to flip"}
      onKeyDown={(e) => {
        if (e.key === "Enter") onFlip();
      }}
    >
      <div
        className={`relative w-full aspect-[3/4] transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* FRONT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white dark:bg-slate-800 shadow-lg border-2 border-indigo-200 dark:border-indigo-700 [backface-visibility:hidden]">
          <span className="text-7xl sm:text-8xl leading-none mb-4 font-bold text-indigo-700 dark:text-indigo-300">
            {card.character}
          </span>
          <span className="text-sm text-slate-400 mt-2">Tap to reveal</span>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-indigo-50 dark:bg-slate-700 shadow-lg border-2 border-indigo-300 dark:border-indigo-600 [backface-visibility:hidden] [transform:rotateY(180deg)] p-6 text-center">
          <span className="text-5xl sm:text-6xl font-bold text-indigo-700 dark:text-indigo-300 mb-3">
            {card.character}
          </span>
          <p className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-2">
            {card.transliteration}
          </p>
          {card.pronunciation && (
            <p className="text-base text-slate-500 dark:text-slate-400 mb-2 italic">
              {card.pronunciation}
            </p>
          )}
          {card.example && (
            <p className="text-base text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-800/60 rounded-lg px-3 py-1 mt-1">
              {card.example}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
