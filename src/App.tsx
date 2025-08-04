import React, { useState } from "react";
import { Board } from "./components/Board";
import { GameStatus, calculateWinner, CellValue, Player } from "./utils/game";

const BOARD_SIZE = 3;

export default function App() {
  const [board, setBoard] = useState<CellValue[]>(
    Array(BOARD_SIZE * BOARD_SIZE).fill(null)
  );
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [status, setStatus] = useState<GameStatus>("ongoing");

  const handleMove = (index: number) => {
    if (board[index] || status !== "ongoing") return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const winner = calculateWinner(newBoard, BOARD_SIZE);
    if (winner) {
      setStatus(winner);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  const resetGame = () => {
    setBoard(Array(BOARD_SIZE * BOARD_SIZE).fill(null));
    setCurrentPlayer("X");
    setStatus("ongoing");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Tic-Tac-Toe</h1>
      <Board board={board} onCellClick={handleMove} size={BOARD_SIZE} />
      <p>
        {status === "ongoing" && `Current Player: ${currentPlayer}`}
        {status.startsWith("winner") && `Winner: ${status.split(":")[1]}`}
        {status === "draw" && "Draw!"}
      </p>
      <button onClick={resetGame}>Restart</button>
    </div>
  );
}
