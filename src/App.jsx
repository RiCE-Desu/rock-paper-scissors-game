import { useState } from "react";
import "./App.css";

export default function App() {
  const choices = [
    { name: "Rock", emoji: "🪨" },
    { name: "Paper", emoji: "📃" },
    { name: "Scissors", emoji: "✂️" },
  ];

  const emojiMap = {
    ["Rock"]: "🪨",
    ["Paper"]: "📃",
    ["Scissors"]: "✂️",
  }

  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState({ player: 0, computer: 0 });
  const [history, setHistory] = useState([]);

  const playGame = (choice) => {
    const compChoice = choices[Math.floor(Math.random() * choices.length)].name;
    setPlayerChoice(choice);
    setComputerChoice(compChoice);

    let gameResult = "";

    if (choice === compChoice) {
      gameResult = "Draw!";
    } else if (
      (choice === "Rock" && compChoice === "Scissors") ||
      (choice === "Paper" && compChoice === "Rock") ||
      (choice === "Scissors" && compChoice === "Paper")
    ) {
      gameResult = "You Win!";
      setScore((prev) => ({ ...prev, player: prev.player + 1 }));
    } else {
      gameResult = "You Lose!";
      setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
    }

    setResult(gameResult);
    setHistory((prev) => [
      { player: choice, computer: compChoice, result: gameResult },
      ...prev.slice(0, 4), // keep last 5 rounds
    ]);

    console.log(playerChoice)
    console.log(computerChoice)
  };

  const resetGame = () => {
    setPlayerChoice("");
    setComputerChoice("");
    setResult("");
    setScore({ player: 0, computer: 0 });
    setHistory([]);
  };

  return (
    <div className="min-h-screen min-w-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-400 to-purple-500 p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Rock Paper Scissors 🪨📃✂️</h1>

      <div className="flex space-x-4 mb-6">
        {choices.map((choice) => (
          <button
            key={choice.name}z
            onClick={() => playGame(choice.name)}
            className="px-6 py-3 bg-white text-white rounded-2xl shadow-lg hover:scale-110 transition flex items-center space-x-2"
          >
            <span className="text-2xl">{choice.emoji}</span>
            <span>{choice.name.charAt(0).toUpperCase() + choice.name.slice(1)}</span>
          </button>
        ))}
      </div>

      {result && (
        <div className="bg-white text-black p-4 rounded-2xl shadow-lg mb-4 animate-bounce text-center">
          <p className="font-bold text-lg">{result}</p>
          <p>You chose: <span className="text-xl">{emojiMap[playerChoice]}</span></p>
          <p>Computer chose: <span className="text-xl">{emojiMap[computerChoice]}</span></p>
        </div>
      )}

      <div className="flex space-x-8 text-lg mb-6">
        <p>Player: {score.player}</p>
        <p>Computer: {score.computer}</p>
      </div>

      {history.length > 0 && (
        <div className="bg-white text-black p-4 rounded-2xl shadow-lg mb-6 w-full max-w-md">
          <h2 className="font-bold mb-2">Last 5 Rounds</h2>
          <ul className="space-y-1 text-sm">
            {history.map((round, index) => (
              <li key={index} className="flex justify-between">
                <span>🙋 {round.player} vs 🤖 {round.computer}</span>
                <span className="font-semibold">{round.result}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={resetGame}
        className="px-6 py-3 bg-red-500 rounded-2xl shadow-lg hover:bg-red-600 transition"
      >
        Reset Game
      </button>
    </div>
  );
}
