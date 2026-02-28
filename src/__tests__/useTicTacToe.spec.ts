import { describe, it, expect } from 'vitest';
import { nextTick } from 'vue';

import { useTicTacToe } from '../composables/useTicTacToe';

describe('useTicTacToe', () => {
  it('starts with empty board and X as current player', () => {
    const { board, currentPlayer } = useTicTacToe();
    expect(board.value).toEqual(['', '', '', '', '', '', '', '', '']);
    expect(currentPlayer.value).toBe('X');
  });

  it('play() places mark and alternates player', () => {
    const { board, currentPlayer, play } = useTicTacToe();
    play(0);
    expect(board.value[0]).toBe('X');
    expect(currentPlayer.value).toBe('O');
    play(1);
    expect(board.value[1]).toBe('O');
    expect(currentPlayer.value).toBe('X');
  });

  it('play() does nothing when cell is already filled', () => {
    const { board, currentPlayer, play } = useTicTacToe();
    play(0);
    play(0);
    expect(board.value[0]).toBe('X');
    expect(currentPlayer.value).toBe('O');
  });

  it('play() does nothing when game is over (winner)', () => {
    const { board, play } = useTicTacToe();
    play(0); // X
    play(3); // O
    play(1); // X
    play(4); // O
    play(2); // X wins
    const before = [...board.value];
    play(5);
    expect(board.value).toEqual(before);
  });

  it('detects X win in top row', () => {
    const { status, play } = useTicTacToe();
    play(0);
    play(3);
    play(1);
    play(4);
    play(2);
    expect(status.value).toBe('X');
  });

  it('detects O win in diagonal', () => {
    const { status, play } = useTicTacToe();
    play(0); // X
    play(4); // O center
    play(1); // X
    play(6); // O
    play(3); // X
    play(2); // O wins diagonal 2-4-6
    expect(status.value).toBe('O');
  });

  it('detects draw when board is full with no winner', () => {
    const { status, play } = useTicTacToe();
    play(0);
    play(1);
    play(2);
    play(4);
    play(3);
    play(5);
    play(7);
    play(6);
    play(8);
    expect(status.value).toBe('draw');
  });

  it('winningLine returns the winning indices for X', () => {
    const { winningLine, play } = useTicTacToe();
    play(0);
    play(3);
    play(1);
    play(4);
    play(2);
    expect(winningLine.value).toEqual([0, 1, 2]);
  });

  it('reset() clears board and sets current player to X', () => {
    const { board, currentPlayer, play, reset } = useTicTacToe();
    play(0);
    play(1);
    reset();
    expect(board.value).toEqual(['', '', '', '', '', '', '', '', '']);
    expect(currentPlayer.value).toBe('X');
  });

  it('winsX increments when X wins', async () => {
    const { winsX, play } = useTicTacToe();
    expect(winsX.value).toBe(0);
    play(0);
    play(3);
    play(1);
    play(4);
    play(2);
    await nextTick();
    expect(winsX.value).toBe(1);
  });

  it('winsO increments when O wins', async () => {
    const { winsO, play } = useTicTacToe();
    play(0);
    play(4);
    play(1);
    play(6);
    play(3);
    play(2);
    await nextTick();
    expect(winsO.value).toBe(1);
  });

  it('neither winsX nor winsO increments on draw', () => {
    const { winsX, winsO, play } = useTicTacToe();
    play(0);
    play(1);
    play(2);
    play(4);
    play(3);
    play(5);
    play(7);
    play(6);
    play(8);
    expect(winsX.value).toBe(0);
    expect(winsO.value).toBe(0);
  });

  it('undo() reverts last move and restores current player', () => {
    const { board, currentPlayer, play, undo, historyLength } = useTicTacToe();
    play(0);
    expect(board.value[0]).toBe('X');
    expect(currentPlayer.value).toBe('O');
    expect(historyLength.value).toBe(2);
    undo();
    expect(board.value[0]).toBe('');
    expect(currentPlayer.value).toBe('X');
    expect(historyLength.value).toBe(1);
  });

  it('undo() does nothing when only initial state in history', () => {
    const { board, undo } = useTicTacToe();
    undo();
    expect(board.value).toEqual(['', '', '', '', '', '', '', '', '']);
  });

  it('undo() can revert multiple moves', () => {
    const { board, currentPlayer, play, undo } = useTicTacToe();
    play(0);
    play(1);
    undo();
    expect(board.value[1]).toBe('');
    expect(currentPlayer.value).toBe('O');
    undo();
    expect(board.value[0]).toBe('');
    expect(currentPlayer.value).toBe('X');
  });

  it('reset() clears history', () => {
    const { board, play, reset, historyLength } = useTicTacToe();
    play(0);
    play(1);
    reset();
    expect(board.value).toEqual(['', '', '', '', '', '', '', '', '']);
    expect(historyLength.value).toBe(1);
  });
});
