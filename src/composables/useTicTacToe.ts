import { ref, computed, watch } from 'vue'

const LINES: [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export type Player = 'X' | 'O'
export type GameStatus = 'playing' | Player | 'draw'

export function useTicTacToe() {
  const board = ref<string[]>(Array(9).fill(''))
  const currentPlayer = ref<Player>('X')
  const winsX = ref(0)
  const winsO = ref(0)

  const winner = computed<Player | 'draw' | null>(() => {
    for (const [a, b, c] of LINES) {
      const va = board.value[a]
      const vb = board.value[b]
      const vc = board.value[c]
      if (va && va === vb && vb === vc) {
        return va as Player
      }
    }

    if (
      board.value.every((cell) => {
        return cell !== ''
      })
    ) {
      return 'draw'
    }

    return null
  })

  const winningLine = computed<[number, number, number] | null>(() => {
    if (!winner.value || winner.value === 'draw') {
      return null
    }

    for (const line of LINES) {
      const [a, b, c] = line
      const v = board.value[a]
      if (v && board.value[b] === v && board.value[c] === v) {
        return line
      }
    }

    return null
  })

  const status = computed<GameStatus>(() => {
    if (winner.value === 'draw') {
      return 'draw'
    }
    if (winner.value) {
      return winner.value
    }

    return 'playing'
  })

  watch(status, (newStatus, oldStatus) => {
    if (oldStatus === 'playing' && newStatus === 'X') {
      winsX.value++
    }
    if (oldStatus === 'playing' && newStatus === 'O') {
      winsO.value++
    }
  })

  function play(index: number): void {
    if (board.value[index] !== '' || status.value !== 'playing') {
      return
    }

    board.value[index] = currentPlayer.value
    currentPlayer.value = currentPlayer.value === 'X' ? 'O' : 'X'
  }

  function reset(): void {
    board.value = Array(9).fill('')
    currentPlayer.value = 'X'
  }

  function resetScores(): void {
    winsX.value = 0
    winsO.value = 0
  }

  return {
    board,
    currentPlayer,
    winner,
    winningLine,
    status,
    winsX,
    winsO,
    play,
    reset,
    resetScores,
  }
}
