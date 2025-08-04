# CC-tic-tac-toe-fixed-size-3

## Overview

This project implements a classic 3x3 Tic-Tac-Toe game using **React** and **TypeScript**. It's designed with separation of concerns and modular components for easy readability and testing.

## Features

- Fixed 3x3 board size
- Two-player turn-based play (X and O)
- Winner and draw detection
- Clean, minimal UI
- Modular component structure (`Cell`, `Board`)
- Game logic encapsulated in `utils/game.ts`

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
# or
yarn install
```

### Running the App

```bash
npm run dev
# or
yarn dev
```

Visit [http://localhost:5173](http://localhost:5173) to play the game (default Vite port).

## Project Structure

```
src/
  components/
    Board.tsx       # Board layout and rendering
    Cell.tsx        # Individual cell behavior
  utils/
    game.ts         # Win and draw detection logic
  App.tsx           # Main stateful component
  index.tsx         # Entry point
  styles.css        # Basic styles
```

## Building for Production

```bash
npm run build
# or
yarn build
```

## Previewing Production Build

```bash
npm run preview
# or
yarn preview
```

## Running Tests

To run unit tests for game logic:

```bash
npm test
# or
yarn test
```

This will execute the unit tests located in `src/utils/__tests__/game.test.ts`, which cover:

* Horizontal, vertical, and diagonal win detection
* Draw scenarios
* Ongoing/incomplete games
