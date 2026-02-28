import { describe, it, expect } from 'vitest';

import { getComputerMove } from '../composables/useTicTacToeAI';

describe('getComputerMove', () => {
  it('returns -1 when board is full', () => {
    const board = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
    expect(getComputerMove(board)).toBe(-1);
  });

  it('returns a valid empty index for empty board', () => {
    const board = ['', '', '', '', '', '', '', '', ''];
    const move = getComputerMove(board);
    expect(move).toBeGreaterThanOrEqual(0);
    expect(move).toBeLessThan(9);
    expect(board[move]).toBe('');
  });

  it('blocks X from winning in a row', () => {
    // X has 0 and 1, O must play 2 to block
    const board = ['X', 'X', '', 'O', '', '', '', '', ''];
    expect(getComputerMove(board)).toBe(2);
  });

  it('blocks X from winning in center column', () => {
    // X has 1 and 4, O must play 7 to block column 1-4-7
    const board = ['O', 'X', '', '', 'X', '', '', '', ''];
    expect(getComputerMove(board)).toBe(7);
  });

  it('takes the win when O has two in a row', () => {
    // O has 4 and 8, O should play 0 to win diagonal 0-4-8
    const board = ['', 'X', 'X', 'X', 'O', '', '', '', 'O'];
    expect(getComputerMove(board)).toBe(0);
  });

  it('takes center when board is empty (optimal first response)', () => {
    const board = ['X', '', '', '', '', '', '', '', ''];
    expect(getComputerMove(board)).toBe(4);
  });
});
