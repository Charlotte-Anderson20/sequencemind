
export const TILE_COUNT = 9;

export const BEST_KEY = 'sequencemind-personal-best-v1';

// Generate one new random tile and append it to the sequence.
export function createNextSequence(previous = [], random = Math.random) {
  const nextTile = Math.floor(random() * TILE_COUNT);

  return [...previous, nextTile];
}

// Validate the player's selected tile.
export function isCorrectSelection(sequence, playerIndex, tile) {
  return sequence[playerIndex] === tile;
}

// Calculate sequence progress as a percentage.
export function calculateProgress(playerIndex, sequenceLength) {
  if (!sequenceLength) return 0;

  return Math.round((playerIndex / sequenceLength) * 100);
}

// Read personal best safely from localStorage.
export function readPersonalBest(storage) {
  try {
    const target = storage ?? globalThis.localStorage;
    const value = Number(target.getItem(BEST_KEY));

    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}

// Save a new personal best without overwriting a higher record.
export function savePersonalBest(currentBest, completedLength, storage) {
  const nextBest = Math.max(currentBest, completedLength);

  if (nextBest > currentBest) {
    try {
      const target = storage ?? globalThis.localStorage;
      target.setItem(BEST_KEY, String(nextBest));
    } catch {
      // Gameplay should continue even if storage is unavailable.
    }
  }

  return nextBest;
}

// Promise-based delay for sequence playback.
export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
