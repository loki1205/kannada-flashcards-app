export default function ProgressBar({ sessionStats, totalCards, progress }) {
  const { seen, correct, wrong } = sessionStats;
  const accuracy = seen > 0 ? Math.round((correct / seen) * 100) : 0;

  // Overall mastery: cards with correctCount > wrongCount
  const cardIds = Object.keys(progress);
  const mastered = cardIds.filter(
    (id) => progress[id].correctCount > progress[id].wrongCount
  ).length;

  const pct = totalCards > 0 ? Math.round((seen / totalCards) * 100) : 0;

  return (
    <div className="w-full max-w-sm mx-auto mb-4 space-y-2">
      {/* Progress bar */}
      <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-500 transition-all duration-300 rounded-full"
          style={{ width: `${Math.min(pct, 100)}%` }}
        />
      </div>

      {/* Stats row */}
      <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
        <span>
          Seen: <strong>{seen}</strong>/{totalCards}
        </span>
        <span>
          ✅ {correct} &nbsp; ❌ {wrong}
        </span>
        <span>
          Accuracy: <strong>{accuracy}%</strong>
        </span>
      </div>

      {cardIds.length > 0 && (
        <p className="text-xs text-center text-slate-400 dark:text-slate-500">
          Overall mastery: {mastered}/{cardIds.length} cards
        </p>
      )}
    </div>
  );
}
