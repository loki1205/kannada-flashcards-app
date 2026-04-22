/**
 * Simple weighted-random card selection.
 * Cards answered wrong more often get higher weight.
 * Cards recently marked correct get lower weight.
 */

export function pickNextCard(cards, progress) {
  if (cards.length === 0) return null;

  const weights = cards.map((card) => {
    const stat = progress[card.id];
    if (!stat) return 5; // unseen cards get high weight
    const wrong = stat.wrongCount || 0;
    const correct = stat.correctCount || 0;
    // More wrong → higher weight; more correct → lower weight (min 1)
    return Math.max(1, 5 + wrong * 3 - correct * 2);
  });

  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let rand = Math.random() * totalWeight;

  for (let i = 0; i < cards.length; i++) {
    rand -= weights[i];
    if (rand <= 0) return cards[i];
  }

  return cards[cards.length - 1];
}

export function getWeakCards(cards, progress) {
  return cards.filter((card) => {
    const stat = progress[card.id];
    return stat && stat.wrongCount > 0 && stat.wrongCount >= (stat.correctCount || 0);
  });
}

export function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
