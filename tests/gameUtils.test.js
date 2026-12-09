
import { describe, it, expect } from 'vitest';

import {
  createNextSequence,
  isCorrectSelection,
  calculateProgress
} from '../src/utils/gameUtils';

describe('SequenceMind Game Tests', () => {

  it('should generate a valid random tile', () => {
    const result = createNextSequence([], () => 0.5);

    expect(result).toEqual([4]);
  });

  it('should append one tile to the sequence', () => {
    const result = createNextSequence([1, 2], () => 0.3);

    expect(result).toHaveLength(3);
    expect(result.slice(0, 2)).toEqual([1, 2]);
  });

  it('should validate correct player input', () => {
    expect(isCorrectSelection([2, 4, 1], 0, 2)).toBe(true);
  });

  it('should reject incorrect player input', () => {
    expect(isCorrectSelection([2, 4, 1], 0, 5)).toBe(false);
  });

  it('should calculate sequence progress', () => {
    expect(calculateProgress(2, 4)).toBe(50);
  });

});
