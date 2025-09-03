import React, { useState } from "react";

export default function RockPaperScissors() {
  const choices = ["rock", "paper", "scissors"];
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [score, setScore] = useState(0);

  const playGame = (choice) => {
    const compChoice = choices[Math.floor(Math.random() * 3)];
    setPlayerChoice(choice);
    setComputerChoice(compChoice);

    if (choice === compChoice) {
      setResult("It's a Draw! 😐");
    } else if (
      (choice === "rock" && compChoice === "scissors") ||
      (choice === "paper" && compChoice === "rock") ||
      (choice === "scissors" && compChoice === "paper")
    ) {
      setResult("You Win! 🎉");
      setScore(score + 1);
    } else {
      setResult("You Lose! 😢");
      setScore(score > 0 ? score - 1 : 0);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">Rock Paper Scissors ✊📄✂️</h1>
      <p className="text-xl mb-4">Score: {score}</p>

      <div className="flex space-x-4 mb-6">
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => playGame(choice)}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl text-lg font-semibold shadow-md"
          >
            {choice.charAt(0).toUpperCase() + choice.slice(1)}
          </button>
        ))}
      </div>

      {playerChoice && (
        <div className="text-center">
          <p className="mb-2">You chose: <span className="font-bold">{playerChoice}</span></p>
          <p className="mb-2">Computer chose: <span className="font-bold">{computerChoice}</span></p>
          <h2 className="text-2xl font-bold mt-2">{result}</h2>
        </div>
      )}
    </div>
  );
}
