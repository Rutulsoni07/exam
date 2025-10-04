import React, { useEffect, useState } from 'react'

export default function Quiz() {
  const questions = [
    {
      question: "Which language runs in a web browser?",
      options: ["Java", "C", "Python", "JavaScript"],
      answer: "JavaScript",
    },
    {
      question: "What does CSS stand for?",
      options: [
        "Central Style Sheets",
        "Cascading Style Sheets",
        "Cascading Simple Sheets",
        "Cars SUVs Sailboats",
      ],
      answer: "Cascading Style Sheets",
    },
    {
      question: "What is the output of 2 + '2' in JavaScript?",
      options: ["4", "22", "NaN", "undefined"],
      answer: "22",
    },
    {
      question: "What is the capital of France?",
      options: ["Berlin", "Medrid", "Paris", "Perth"],
      answer: "Paris",
    },
    {
      question: "Which company developed the React library?",
      options: ["Google", "Facebook", "Microsoft", "Apple"],
      answer: "Facebook",
    },
  ];

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (timeLeft === 0) {
      nextQuestion();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, );

  function checkAnswer(option) {
    setSelected(option);
    if (option === questions[index].answer) {
      setScore(score + 1);
    }
  }

  function nextQuestion() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setSelected(null);
      setTimeLeft(15);
    } else {
      setShowResult(true);
    }
  }
  function restartQuiz() {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setTimeLeft(15);
    setShowResult(false);
  }

  if (showResult) {
    return (
      <div className="p-6 max-w-md mx-auto text-center  text-black border mt-50 rounded shadow">
        <h2 className="text-2xl font-bold mb-4 ">Quiz Completed</h2>
        <p className="mb-4 bg-green-500">
          Your score: {score} / {questions.length}
        </p>
        <button
          onClick={restartQuiz}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-md mx-auto  mt-36 rounded shadow">
      <h2 className="text-xl font-bold mb-2">
        Question {index + 1} / {questions.length}
      </h2>
      <p className="mb-4">{questions[index].question}</p>
      <div className="mb-4 p-2 bg-red-200">Time Left: {timeLeft}s</div>

      {questions[index].options.map((opt, i) => (
        <button
          key={i}
          onClick={() => checkAnswer(opt)}
          disabled={selected !== null}
          className={`block w-full text-left px-4 py-2 mb-2 rounded border 
            ${
              selected === opt && opt === questions[index].answer
                ? "bg-green-400"
                : ""
            }
            ${
              selected === opt && opt !== questions[index].answer
                ? "bg-red-400"
                : ""
            }`}
        >
          {opt}
        </button>
      ))}

      <button
        onClick={nextQuestion}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Next
      </button>
    </div>
  );
}