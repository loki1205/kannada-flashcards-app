export default function Controls({
  onKnow,
  onDontKnow,
  onFlip,
  flipped,
  mode,
  onSwitchMode,
  onRestart,
  onEnd,
}) {
  return (
    <div className="w-full max-w-sm mx-auto mt-6 space-y-4">
      {/* Know / Don't Know buttons */}
      <div className="flex gap-3">
        <button
          onClick={onDontKnow}
          className="flex-1 py-3 rounded-xl font-bold text-lg bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900/60 transition active:scale-95"
        >
          ❌ Don&apos;t Know
        </button>
        <button
          onClick={onKnow}
          className="flex-1 py-3 rounded-xl font-bold text-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900/60 transition active:scale-95"
        >
          ✅ Know
        </button>
      </div>

      {/* Flip hint */}
      <button
        onClick={onFlip}
        className="w-full py-2 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition"
      >
        {flipped ? "Hide answer (Space)" : "Show answer (Space)"}
      </button>

      {/* Mode & session controls */}
      <div className="flex gap-2 flex-wrap justify-center pt-2 border-t border-slate-200 dark:border-slate-700">
        <button
          onClick={() => onSwitchMode(mode === "weak" ? "shuffle" : "weak")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            mode === "weak"
              ? "bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100"
              : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
          }`}
        >
          {mode === "weak" ? "All Cards" : "Weak Cards"}
        </button>
        <button
          onClick={onRestart}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition"
        >
          Restart
        </button>
        <button
          onClick={onEnd}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition"
        >
          End Session
        </button>
      </div>

      {/* Keyboard shortcut hint */}
      <p className="text-center text-xs text-slate-400 dark:text-slate-500">
        ⌨️ Space: flip &nbsp;|&nbsp; →: Know &nbsp;|&nbsp; ←: Don&apos;t Know
      </p>
    </div>
  );
}
