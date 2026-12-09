
import { describe, it, expect } from 'vitest';

import {
  BEST_KEY,
  createNextSequence,
  isCorrectSelection,
  calculateProgress,
  readPersonalBest,
  savePersonalBest
} from '../src/utils/gameUtils';

function createMockStorage(initialValue = null) {
  const data = new Map();

  if (initialValue !== null) {
    data.set(BEST_KEY, String(initialValue));
  }

  return {
    getItem: (key) => data.has(key) ? data.get(key) : null,
    setItem: (key, value) => data.set(key, String(value))
  };
}

describe('SequenceMind Game Tests', () => {

  // Sequence generation
  it('should generate a valid random tile', () => {
    expect(createNextSequence([], () => 0.5)).toEqual([4]);
  });

  it('should append one tile to the sequence', () => {
    const result = createNextSequence([1, 2], () => 0.3);

    expect(result).toHaveLength(3);
    expect(result.slice(0, 2)).toEqual([1, 2]);
  });

  // Player input
  it('should validate correct player input', () => {
    expect(isCorrectSelection([2, 4, 1], 0, 2)).toBe(true);
  });

  it('should reject incorrect player input', () => {
    expect(isCorrectSelection([2, 4, 1], 0, 5)).toBe(false);
  });

  // Progress
  it('should calculate sequence progress', () => {
    expect(calculateProgress(2, 4)).toBe(50);
  });

  // Read personal best
  it('should return 0 when no personal best exists', () => {
    expect(readPersonalBest(createMockStorage())).toBe(0);
  });

  it('should read the saved personal best', () => {
    expect(readPersonalBest(createMockStorage(8))).toBe(8);
  });

  it('should return 0 when the saved value is invalid', () => {
    const storage = { getItem: () => 'invalid' };

    expect(readPersonalBest(storage)).toBe(0);
  });

  // Save personal best
  it('should save a new personal best', () => {
    const storage = createMockStorage();

    expect(savePersonalBest(0, 5, storage)).toBe(5);
    expect(storage.getItem(BEST_KEY)).toBe('5');
  });

  it('should update a lower personal best', () => {
    const storage = createMockStorage(5);

    expect(savePersonalBest(5, 9, storage)).toBe(9);
    expect(storage.getItem(BEST_KEY)).toBe('9');
  });

  it('should preserve a higher personal best', () => {
    const storage = createMockStorage(9);

    expect(savePersonalBest(9, 4, storage)).toBe(9);
    expect(storage.getItem(BEST_KEY)).toBe('9');
  });

  it('should preserve the personal best when scores are equal', () => {
    const storage = createMockStorage(7);

    expect(savePersonalBest(7, 7, storage)).toBe(7);
    expect(storage.getItem(BEST_KEY)).toBe('7');
  });

});
