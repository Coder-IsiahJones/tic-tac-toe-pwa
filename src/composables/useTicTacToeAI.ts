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

/**
 * Returns the best move index for player O (computer) using minimax.
 * Assumes O is the maximizing player and X is the minimizing player.
 */
export function getComputerMove(board: string[]): number {
  const emptyIndices = board
    .map((_, i) => {
      return i;
    })
    .filter((i) => {
      return board[i] === '';
    });

  if (emptyIndices.length === 0) {
    return -1;
  }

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

function minimax(board: string[], isMaximizing: boolean): number {
  const winner = getWinner(board);
  if (winner === 'O') return 1;
  if (winner === 'X') return -1;
  if (winner === 'draw') return 0;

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
