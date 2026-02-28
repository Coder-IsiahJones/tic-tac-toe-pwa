import { describe, it, expect } from 'vitest';

import { getComputerMove } from '../composables/useTicTacToeAI';

describe('getComputerMove', () => {
  it('returns -1 when board is full', () => {
    const board = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
    expect(getComputerMove(board)).toBe(-1);
    expect(getComputerMove(board, 'easy')).toBe(-1);
    expect(getComputerMove(board, 'medium')).toBe(-1);
    expect(getComputerMove(board, 'hard')).toBe(-1);
  });

  describe('easy', () => {
    it('returns a valid empty index', () => {
      const board = ['', '', '', '', '', '', '', '', ''];
      for (let i = 0; i < 10; i++) {
        const move = getComputerMove(board, 'easy');
        expect(move).toBeGreaterThanOrEqual(0);
        expect(move).toBeLessThan(9);
        expect(board[move]).toBe('');
      }
    });

    it('returns a valid empty index when board is partially filled', () => {
      const board = ['X', 'O', 'X', '', '', 'O', '', '', ''];
      const emptyIndices = [3, 4, 6, 7, 8];
      for (let i = 0; i < 15; i++) {
        const move = getComputerMove(board, 'easy');
        expect(emptyIndices).toContain(move);
      }
    });
  });

  describe('medium', () => {
    it('returns a valid empty index', () => {
      const board = ['', '', '', '', '', '', '', '', ''];
      for (let i = 0; i < 10; i++) {
        const move = getComputerMove(board, 'medium');
        expect(move).toBeGreaterThanOrEqual(0);
        expect(move).toBeLessThan(9);
        expect(board[move]).toBe('');
      }
    });
  });

  describe('hard', () => {
    it('returns a valid empty index for empty board', () => {
      const board = ['', '', '', '', '', '', '', '', ''];
      const move = getComputerMove(board, 'hard');
      expect(move).toBeGreaterThanOrEqual(0);
      expect(move).toBeLessThan(9);
      expect(board[move]).toBe('');
    });

    it('blocks X from winning in a row', () => {
      const board = ['X', 'X', '', 'O', '', '', '', '', ''];
      expect(getComputerMove(board, 'hard')).toBe(2);
    });

    it('blocks X from winning in center column', () => {
      const board = ['O', 'X', '', '', 'X', '', '', '', ''];
      expect(getComputerMove(board, 'hard')).toBe(7);
    });

    it('takes the win when O has two in a row', () => {
      const board = ['', 'X', 'X', 'X', 'O', '', '', '', 'O'];
      expect(getComputerMove(board, 'hard')).toBe(0);
    });

    it('takes center when board is empty (optimal first response)', () => {
      const board = ['X', '', '', '', '', '', '', '', ''];
      expect(getComputerMove(board, 'hard')).toBe(4);
    });
  });
});
