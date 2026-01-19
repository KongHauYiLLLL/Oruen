"use client";

import { useState } from "react";

export default function RandomNumberGenerator() {
  const [minValue, setMinValue] = useState<number>(1);
  const [maxValue, setMaxValue] = useState<number>(100);
  const [randomNumber, setRandomNumber] = useState<number | null>(null);
  const [error, setError] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const generateRandomNumber = () => {
    if (minValue >= maxValue) {
      setError("Minimum value must be less than maximum value");
      setRandomNumber(null);
      return;
    }

    setError("");
    setIsGenerating(true);

    setTimeout(() => {
      const random = Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
      setRandomNumber(random);
      setIsGenerating(false);
    }, 300);
  };

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) {
      setMinValue(value);
      setError("");
    }
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) {
      setMaxValue(value);
      setError("");
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-colors dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="mb-6 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Random Number Generator
      </h2>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="min-value"
              className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Minimum
            </label>
            <input
              id="min-value"
              type="number"
              value={minValue}
              onChange={handleMinChange}
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 transition-colors focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-400 dark:focus:ring-zinc-800"
            />
          </div>

          <div>
            <label
              htmlFor="max-value"
              className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Maximum
            </label>
            <input
              id="max-value"
              type="number"
              value={maxValue}
              onChange={handleMaxChange}
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 transition-colors focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-400 dark:focus:ring-zinc-800"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
            {error}
          </div>
        )}

        <button
          onClick={generateRandomNumber}
          disabled={isGenerating}
          className="w-full rounded-lg bg-zinc-900 px-6 py-3 font-medium text-white transition-all hover:bg-zinc-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {isGenerating ? "Generating..." : "Generate Random Number"}
        </button>

        {randomNumber !== null && (
          <div className="rounded-xl border-2 border-zinc-200 bg-zinc-50 p-8 text-center transition-colors dark:border-zinc-800 dark:bg-zinc-900">
            <p className="mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Your random number
            </p>
            <p className="text-5xl font-bold text-zinc-900 dark:text-zinc-50">
              {randomNumber}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
