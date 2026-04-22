import { useState, useCallback, useEffect, useRef } from "react";
import { getCardsByTopics } from "../data/kannadaData";
import { shuffleArray } from "../utils/spacedRepetition";
import { loadProgress, saveProgress, clearProgress } from "../utils/storage";

export function useFlashcards() {
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [sessionActive, setSessionActive] = useState(false);
  const [allCards, setAllCards] = useState([]);
  const [cards, setCards] = useState([]);
  const [cardIndex, setCardIndex] = useState(0);
  const [currentCard, setCurrentCard] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const [progress, setProgress] = useState(loadProgress);
  const [mode, setMode] = useState("shuffle"); // "shuffle" | "weak"
  const [sessionStats, setSessionStats] = useState({ seen: 0, correct: 0, wrong: 0 });
  // Tracks cards the user has NOT proven they know in the current round
  const sessionWrongIdsRef = useRef(new Set());
  const [weakCardCount, setWeakCardCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Persist progress whenever it changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Start a new deck: set cards, reset index, show first card, init weak tracking
  const beginDeck = useCallback((deck) => {
    setCards(deck);
    setCardIndex(0);
    setCurrentCard(deck.length > 0 ? deck[0] : null);
    setFlipped(false);
    setCompleted(deck.length === 0);
    // All cards in the deck start as weak until proven correct
    sessionWrongIdsRef.current = new Set(deck.map((c) => c.id));
    setWeakCardCount(deck.length);
  }, []);

  const startSession = useCallback(() => {
    if (selectedTopics.length === 0) return;
    const pool = shuffleArray(getCardsByTopics(selectedTopics));
    setAllCards(pool);
    setSessionStats({ seen: 0, correct: 0, wrong: 0 });
    setMode("shuffle");
    setSessionActive(true);
    beginDeck(pool);
  }, [selectedTopics, beginDeck]);

  const flipCard = useCallback(() => {
    setFlipped((f) => !f);
  }, []);

  const answer = useCallback(
    (knew) => {
      if (!currentCard) return;

      setProgress((prev) => {
        const stat = prev[currentCard.id] || { correctCount: 0, wrongCount: 0, lastSeen: null };
        return {
          ...prev,
          [currentCard.id]: {
            correctCount: stat.correctCount + (knew ? 1 : 0),
            wrongCount: stat.wrongCount + (knew ? 0 : 1),
            lastSeen: Date.now(),
          },
        };
      });

      if (knew) {
        sessionWrongIdsRef.current.delete(currentCard.id);
      }
      setWeakCardCount(sessionWrongIdsRef.current.size);

      setSessionStats((prev) => ({
        seen: prev.seen + 1,
        correct: prev.correct + (knew ? 1 : 0),
        wrong: prev.wrong + (knew ? 0 : 1),
      }));

      // Advance to next card or complete
      const nextIndex = cardIndex + 1;
      if (nextIndex >= cards.length) {
        setCurrentCard(null);
        setCompleted(true);
      } else {
        setCardIndex(nextIndex);
        setCurrentCard(cards[nextIndex]);
        setFlipped(false);
      }
    },
    [currentCard, cards, cardIndex]
  );

  const switchMode = useCallback(
    (newMode) => {
      setMode(newMode);
      setSessionStats({ seen: 0, correct: 0, wrong: 0 });
      if (newMode === "weak") {
        // Only include cards still in the weak set
        const weak = shuffleArray(allCards.filter((c) => sessionWrongIdsRef.current.has(c.id)));
        if (weak.length === 0) {
          setCards([]);
          setCurrentCard(null);
          setCompleted(true);
          return;
        }
        // beginDeck re-initializes weak tracking for this new deck
        beginDeck(weak);
      } else {
        // Back to all cards — beginDeck re-initializes weak tracking
        beginDeck(shuffleArray(allCards));
      }
    },
    [allCards, beginDeck]
  );

  const restartSession = useCallback(() => {
    setSessionStats({ seen: 0, correct: 0, wrong: 0 });
    setMode("shuffle");
    // beginDeck re-initializes weak tracking for the full deck
    beginDeck(shuffleArray(allCards));
  }, [allCards, beginDeck]);

  const endSession = useCallback(() => {
    setSessionActive(false);
    setCurrentCard(null);
    setFlipped(false);
    setCompleted(false);
  }, []);

  const resetProgress = useCallback(() => {
    clearProgress();
    setProgress({});
    setSessionStats({ seen: 0, correct: 0, wrong: 0 });
  }, []);

  return {
    // Topic selection
    selectedTopics,
    setSelectedTopics,
    // Session
    sessionActive,
    startSession,
    endSession,
    restartSession,
    // Card
    currentCard,
    flipped,
    flipCard,
    answer,
    // Mode
    mode,
    switchMode,
    // Progress
    progress,
    sessionStats,
    totalCards: cards.length,
    weakCardCount,
    completed,
    resetProgress,
  };
}
