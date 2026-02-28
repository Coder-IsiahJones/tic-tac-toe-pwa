export type AIDifficulty = 'easy' | 'medium' | 'hard';

const LINES: [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinner(board: string[]): 'X' | 'O' | 'draw' | null {
  for (const [a, b, c] of LINES) {
    const va = board[a];
    const vb = board[b];
    const vc = board[c];
    if (va && va === vb && vb === vc) {
      return va as 'X' | 'O';
    }
  }
  if (
    board.every((cell) => {
      return cell !== '';
    })
  ) {
    return 'draw';
  }
  return null;
}

function getEmptyIndices(board: string[]): number[] {
  return board
    .map((_, i) => {
      return i;
    })
    .filter((i) => {
      return board[i] === '';
    });
}

function getBestMoveMinimax(board: string[], emptyIndices: number[]): number {
  let bestScore = -Infinity;
  let bestMove = emptyIndices[0]!;

  for (const index of emptyIndices) {
    const nextBoard = [...board];
    nextBoard[index] = 'O';
    const score = minimax(nextBoard, false);
    if (score > bestScore) {
      bestScore = score;
      bestMove = index;
    }
  }

  return bestMove;
}

/**
 * Returns the move index for player O (computer) based on difficulty.
 * - easy: random valid move
 * - medium: 50% minimax, 50% random
 * - hard: minimax (perfect play)
 */
export function getComputerMove(board: string[], difficulty: AIDifficulty = 'hard'): number {
  const emptyIndices = getEmptyIndices(board);

  if (emptyIndices.length === 0) {
    return -1;
  }

  if (difficulty === 'easy') {
    return emptyIndices[Math.floor(Math.random() * emptyIndices.length)]!;
  }

  if (difficulty === 'medium') {
    return Math.random() < 0.5
      ? getBestMoveMinimax(board, emptyIndices)
      : emptyIndices[Math.floor(Math.random() * emptyIndices.length)]!;
  }

  return getBestMoveMinimax(board, emptyIndices);
}

function minimax(board: string[], isMaximizing: boolean): number {
  const winner = getWinner(board);
  if (winner === 'O') {
    return 1;
  }

  if (winner === 'X') {
    return -1;
  }

  if (winner === 'draw') {
    return 0;
  }

  const emptyIndices = board
    .map((_, i) => {
      return i;
    })
    .filter((i) => {
      return board[i] === '';
    });

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (const index of emptyIndices) {
      const nextBoard = [...board];
      nextBoard[index] = 'O';
      const score = minimax(nextBoard, false);
      bestScore = Math.max(bestScore, score);
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (const index of emptyIndices) {
      const nextBoard = [...board];
      nextBoard[index] = 'X';
      const score = minimax(nextBoard, true);
      bestScore = Math.min(bestScore, score);
    }
    return bestScore;
  }
}
