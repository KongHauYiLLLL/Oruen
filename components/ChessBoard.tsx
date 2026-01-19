'use client';

import { useState, useCallback } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';
import { Button } from './ui/Button';

export default function ChessBoard() {
  const [game, setGame] = useState(() => new Chess());

  // Reset game
  const resetGame = useCallback(() => {
    setGame(new Chess());
  }, []);

  // Undo move
  const undoMove = useCallback(() => {
    const gameCopy = new Chess(game.fen());
    gameCopy.undo();
    setGame(gameCopy);
  }, [game]);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
      {/* Game Status */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Interactive Chess Board
        </h2>
        <div className="text-lg font-semibold text-blue-600">
          {game.turn() === 'w' ? 'White to move' : 'Black to move'}
        </div>
        {game.isCheck() && (
          <div className="text-sm text-red-600">
            Check!
          </div>
        )}
      </div>

      {/* Chess Board */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="relative">
          <div className="border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
            <Chessboard />
          </div>
        </div>

        {/* Game Controls and Move List */}
        <div className="flex flex-col gap-6 min-w-[300px]">
          {/* Control Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={resetGame}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            >
              New Game
            </Button>
            <Button
              onClick={undoMove}
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded"
            >
              Undo Move
            </Button>
          </div>

          {/* Move List */}
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Move List
            </h3>
            <div className="max-h-64 overflow-y-auto">
              {game.history().length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  No moves yet
                </p>
              ) : (
                <ol className="space-y-1">
                  {game.history().map((move, index) => (
                    <li
                      key={index}
                      className="text-sm text-gray-700 dark:text-gray-300 font-mono"
                    >
                      {index + 1}. {move}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>

          {/* Game Info */}
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Game Info
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Current Turn:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {game.turn() === 'w' ? 'White' : 'Black'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Moves Made:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {game.history().length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">In Check:</span>
                <span className={`font-semibold ${game.isCheck() ? 'text-red-600' : 'text-green-600'}`}>
                  {game.isCheck() ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="text-center text-sm text-gray-600 dark:text-gray-400 max-w-2xl">
        <p className="mb-2">
          <strong>How to play:</strong> Drag and drop pieces to make moves. 
          The chess.js library handles all game logic and move validation.
        </p>
        <p>
          Click &quot;New Game&quot; to start over or &quot;Undo Move&quot; to take back your last move.
        </p>
      </div>
    </div>
  );
}