import { TOPICS } from "../data/kannadaData";

const topicKeys = Object.keys(TOPICS);

export default function TopicSelector({ selectedTopics, setSelectedTopics, onStart }) {
  const allSelected = selectedTopics.length === topicKeys.length;

  function toggleTopic(key) {
    setSelectedTopics((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }

  function toggleAll() {
    setSelectedTopics(allSelected ? [] : [...topicKeys]);
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6 text-slate-800 dark:text-slate-100">
        ವಿಷಯ ಆಯ್ಕೆ — Choose Topics
      </h2>

      <div className="space-y-3 mb-6">
        {/* Select All */}
        <label className="flex items-center gap-3 p-3 rounded-lg bg-slate-100 dark:bg-slate-700 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-600 transition">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={toggleAll}
            className="w-5 h-5 accent-indigo-600"
          />
          <span className="font-semibold text-slate-700 dark:text-slate-200">Select All</span>
        </label>

        {topicKeys.map((key) => (
          <label
            key={key}
            className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 cursor-pointer hover:border-indigo-400 transition"
          >
            <input
              type="checkbox"
              checked={selectedTopics.includes(key)}
              onChange={() => toggleTopic(key)}
              className="w-5 h-5 accent-indigo-600"
            />
            <span className="text-slate-700 dark:text-slate-200">{TOPICS[key].label}</span>
          </label>
        ))}
      </div>

      <button
        onClick={onStart}
        disabled={selectedTopics.length === 0}
        className="w-full py-3 px-6 rounded-xl font-bold text-lg text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
      >
        Start Session
      </button>
    </div>
  );
}
