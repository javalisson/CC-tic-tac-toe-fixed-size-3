// Core Types
export type Player = "X" | "O";
export type CellValue = Player | null;
export type GameStatus = "ongoing" | "draw" | `winner:${Player}`;

// Game Logic
export function calculateWinner(
  board: CellValue[],
  size: number
): GameStatus | null {
  const lines = getWinningLines(size);

  for (const line of lines) {
    const [a, b, c] = line;
    if (board[a] !== null) {
      const p: Player = board[a] as Player;
      if (p !== null && p === board[b] && p === board[c]) {
        return `winner:${p}`;
      }
    }
  }

  if (board.every((cell) => cell !== null)) {
    return "draw";
  }

  return null;
}

function getWinningLines(size: number): number[][] {
  return [
    // Rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // Columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // Diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];
}
