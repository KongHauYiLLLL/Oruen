import type { Metadata } from "next";
import ChessBoard from "../../components/ChessBoard";

export const metadata: Metadata = {
  title: "Interactive Chess Board",
  description: "Play chess with an interactive board powered by chess.js and react-chessboard",
};

export default function ChessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        <ChessBoard />
      </div>
    </div>
  );
}