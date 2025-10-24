import React, { useState } from "react";
import questions from "./data/questions";
import Question from "./components/Question";
import Result from "./components/Result";

export default function App() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ creativity: 0, logic: 0, structure: 0 });
  const [finished, setFinished] = useState(false);

  // 答题逻辑
  const handleAnswer = (choice) => {
    setScores((prev) => ({
      creativity: prev.creativity + choice.creativity,
      logic: prev.logic + choice.logic,
      structure: prev.structure + choice.structure,
    }));

    if (step + 1 < questions.length) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  // 重新开始
  const handleRestart = () => {
    setStep(0);
    setScores({ creativity: 0, logic: 0, structure: 0 });
    setFinished(false);
  };

  // 平均得分
  const averagedScores = {
    creativity: scores.creativity / questions.length,
    logic: scores.logic / questions.length,
    structure: scores.structure / questions.length,
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-400 to-pink-500 p-6 text-white">
      <h1 className="text-4xl font-bold mb-4">🧬 Code Personality Test</h1>

      {!finished ? (
        <>
          <h2 className="text-xl mb-6">{`第 ${step + 1} / ${questions.length} 题`}</h2>
          <Question data={questions[step]} onAnswer={handleAnswer} />
        </>
      ) : (
        <Result scores={averagedScores} onRestart={handleRestart} />
      )}
    </div>
  );
}
