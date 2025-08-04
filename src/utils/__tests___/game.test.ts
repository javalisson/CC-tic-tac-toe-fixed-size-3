import { calculateWinner, CellValue, GameStatus } from "../game";

describe("calculateWinner (3x3)", () => {
  it("detects horizontal win", () => {
    const board: CellValue[] = [
      "X",
      "X",
      "X",
      null,
      "O",
      "O",
      null,
      null,
      null,
    ];
    expect(calculateWinner(board, 3)).toBe("winner:X");
  });

  it("detects vertical win", () => {
    const board: CellValue[] = [
      "O",
      "X",
      null,
      "O",
      "X",
      null,
      "O",
      null,
      null,
    ];
    expect(calculateWinner(board, 3)).toBe("winner:O");
  });

  it("detects diagonal win", () => {
    const board: CellValue[] = [
      "X",
      null,
      "O",
      null,
      "X",
      null,
      null,
      null,
      "X",
    ];
    expect(calculateWinner(board, 3)).toBe("winner:X");
  });

  it("detects draw", () => {
    const board: CellValue[] = ["X", "O", "X", "X", "O", "O", "O", "X", "X"];
    expect(calculateWinner(board, 3)).toBe("draw");
  });

  it("returns null if game is still ongoing", () => {
    const board: CellValue[] = ["X", "O", null, "X", null, "O", "O", "X", null];
    expect(calculateWinner(board, 3)).toBeNull();
  });
});
