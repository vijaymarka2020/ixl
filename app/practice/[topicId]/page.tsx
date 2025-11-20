"use client";
import { useState, useEffect, use, useRef } from "react";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { generateQuestion, Question } from "@/utils/generator";
import Navbar from "@/components/Navbar";
import VisualRenderer from "@/components/VisualRenderer";
import Certificate from "@/components/Certificate";

export default function PracticePage({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);
  const topicId = resolvedParams.topicId;

  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState("");
  const [userWrongAnswer, setUserWrongAnswer] = useState("");

  // UI States
  const [score, setScore] = useState(0); // Reset to 0
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [viewMode, setViewMode] = useState<
    "question" | "review" | "success" | "certificate"
  >("question");
  const [shake, setShake] = useState(false); // New State for Animation

  // Audio Refs (You can replace these URLs with your own files later)
  // Using short reliable CDN sounds for demo
  const audioSuccess = useRef<HTMLAudioElement | null>(null);
  const audioError = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize Audio
    audioSuccess.current = new Audio(
      "https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3"
    );
    audioError.current = new Audio(
      "https://codeskulptor-demos.commondatastorage.googleapis.com/assets/soundboard/explode.wav"
    );
    // Note: These are placeholder sounds. For a real clone, download "ding.mp3" and "buzz.mp3" to your public folder.
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (viewMode !== "certificate") setSecondsElapsed((p) => p + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [viewMode]);

  useEffect(() => {
    setQuestion(generateQuestion(topicId));
  }, [topicId]);

  const formatTime = (t: number) =>
    `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, "0")}`;

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // Stop previous speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const triggerCelebration = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  const handleSubmit = () => {
    if (!question) return;
    const isCorrect = answer.trim() === question.correctAnswer;

    if (isCorrect) {
      // === CORRECT ===
      audioSuccess.current?.play().catch(() => {}); // Play Sound
      const newScore = Math.min(100, score + 10);
      setScore(newScore);
      setQuestionsAnswered((q) => q + 1);

      if (newScore === 100) {
        speak("Congratulations! You have mastered this skill.");
        setViewMode("certificate");
        triggerCelebration();
      } else {
        setViewMode("success");
        speak("Correct!");
        setTimeout(() => {
          setAnswer("");
          setViewMode("question");
          setQuestion(generateQuestion(topicId));
        }, 1500);
      }
    } else {
      // === WRONG ===
      audioError.current?.play().catch(() => {}); // Play Sound
      setShake(true); // Trigger Shake
      setTimeout(() => setShake(false), 500); // Remove shake class after animation

      speak("Sorry, incorrect.");
      setUserWrongAnswer(answer);
      setScore((s) => Math.max(0, s - 5));
      setViewMode("review");
    }
  };

  const handleGotIt = () => {
    setAnswer("");
    setViewMode("question");
    setQuestion(generateQuestion(topicId));
  };

  if (viewMode === "certificate") {
    return (
      <div className="min-h-screen bg-[#e3f6fd]">
        <Navbar />
        <Certificate
          topic={topicId}
          questions={questionsAnswered}
          time={formatTime(secondsElapsed)}
          onPrint={() => window.print()}
          onHome={() => router.push("/")}
        />
      </div>
    );
  }

  if (!question) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-white md:bg-[#e3f6fd]">
      <Navbar />
      <div className="bg-[#f5f5f5] border-b border-gray-200 px-4 py-2 text-[11px] md:text-xs text-gray-600 font-medium flex items-center gap-1">
        <span>Class II</span> <span className="text-gray-400">&gt;</span>{" "}
        <span>{topicId}</span>
      </div>

      {/* Mobile Stats */}
      <div className="md:hidden grid grid-cols-3 bg-white border-b border-gray-300">
        <div className="flex flex-col items-center py-1 border-r border-gray-200 relative">
          <span className="text-[10px] text-gray-500 font-bold">Questions</span>
          <span className="text-lg text-gray-700 leading-none">
            {questionsAnswered}
          </span>
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#84c52a]"></div>
        </div>
        <div className="flex flex-col items-center py-1 border-r border-gray-200 relative">
          <span className="text-[10px] text-gray-500 font-bold">Time</span>
          <span className="text-lg text-gray-400 leading-none font-light">
            {formatTime(secondsElapsed)}
          </span>
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#25aae1]"></div>
        </div>
        <div className="flex flex-col items-center py-1 relative bg-orange-50/30">
          <span className="text-[10px] text-gray-500 font-bold">
            SmartScore
          </span>
          <span className="text-lg text-[#f78f1e] font-bold leading-none">
            {score}
          </span>
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#f78f1e]"></div>
        </div>
      </div>

      <div className="flex-1 max-w-6xl mx-auto w-full md:p-4 flex gap-6 items-start">
        <div className="flex-1 bg-white md:rounded-[20px] md:shadow-lg p-4 md:p-8 relative min-h-[500px]">
          {/* Correct Overlay */}
          {viewMode === "success" && (
            <div className="fixed inset-0 md:absolute z-50 bg-white/95 flex flex-col items-center justify-center animate-in fade-in duration-200">
              <span className="text-[#59a606] text-5xl md:text-6xl font-bold mb-2">
                Correct!
              </span>
            </div>
          )}

          {/* Wrong Overlay */}
          {viewMode === "review" && (
            <div className="animate-in slide-in-from-top-4 duration-300">
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                <h2 className="text-2xl font-bold text-red-700 mb-1">
                  Sorry, incorrect...
                </h2>
                <div className="text-gray-700 text-sm">
                  The correct answer is:{" "}
                  <span className="font-bold">{question.correctAnswer}</span>
                </div>
              </div>
              <div className="mb-8 border-b pb-8">
                <h3 className="text-gray-500 font-bold uppercase text-xs mb-2 tracking-wide">
                  You Answered:
                </h3>
                <div className="text-xl text-gray-800 font-mono bg-gray-100 inline-block px-3 py-1 rounded border border-gray-300">
                  {userWrongAnswer}
                </div>
              </div>
              <div className="mb-8">
                <h3 className="text-[#0072ce] font-bold text-lg mb-4 flex items-center gap-2">
                  <span>💡</span> Explanation
                </h3>
                <div className="bg-[#e3f6fd] p-6 rounded-lg flex justify-center border border-blue-100">
                  <VisualRenderer
                    type={question.type}
                    data={question.visualData}
                  />
                </div>
                <p className="mt-4 text-gray-700">
                  There are{" "}
                  <span className="font-bold">{question.correctAnswer}</span>{" "}
                  items.
                </p>
              </div>
              <button
                onClick={handleGotIt}
                className="bg-[#0072ce] text-white font-bold py-2 px-8 rounded shadow hover:bg-[#005cb8]"
              >
                Got it
              </button>
            </div>
          )}

          {/* Question Mode */}
          {viewMode === "question" && (
            <div className="space-y-6 md:space-y-8">
              <div className="flex justify-center mb-2">
                <button className="flex items-center gap-2 text-[#0072ce] font-bold text-xs hover:underline bg-blue-50 md:bg-transparent px-3 py-1 rounded-full">
                  <span className="bg-[#0072ce] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]">
                    💡
                  </span>
                  <span>Learn with an example</span>
                </button>
              </div>

              <div className="flex items-start gap-3">
                <button
                  onClick={() => speak(question.prompt)}
                  className="text-[#0072ce] hover:scale-110 transition-transform"
                >
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                  </svg>
                </button>
                <h2 className="text-lg md:text-xl text-gray-900 font-medium leading-snug">
                  {question.prompt}
                </h2>
              </div>

              <div className="py-2 md:py-4 flex justify-left ml-8">
                {question.type === "equation" ? (
                  <div className="text-5xl font-mono text-gray-700">
                    {question.subPrompt?.replace("Solve:", "")}
                  </div>
                ) : (
                  <div className="transform scale-90 md:scale-100 origin-center">
                    <VisualRenderer
                      type={question.type}
                      data={question.visualData}
                    />
                  </div>
                )}
              </div>

              <div className="ml-9 flex flex-col items-start gap-4">
                <input
                  autoFocus
                  type="text"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  // Updated class with conditional shake
                  className={`border border-gray-400 rounded-sm p-2 w-32 h-10 text-lg shadow-inner outline-none focus:border-[#0072ce] focus:ring-1 focus:ring-[#0072ce] transition-colors ${
                    shake ? "animate-shake" : ""
                  }`}
                />
                <button
                  onClick={handleSubmit}
                  className="bg-[#59a606] hover:bg-[#4c8f05] text-white font-bold text-lg py-2 px-10 rounded shadow transition-all w-full md:w-auto"
                >
                  Submit
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="hidden md:flex w-32 flex-col gap-3 pt-4">
          <div className="bg-white rounded shadow-sm overflow-hidden">
            <div className="bg-[#84c52a] text-white text-[10px] font-bold text-center py-1">
              QUESTIONS
            </div>
            <div className="text-center text-2xl py-2 text-gray-600">
              {questionsAnswered}
            </div>
          </div>
          <div className="bg-white rounded shadow-sm overflow-hidden">
            <div className="bg-[#00a4e4] text-white text-[10px] font-bold text-center py-1">
              TIME
            </div>
            <div className="text-center text-2xl py-2 text-gray-600 text-sm font-mono">
              {formatTime(secondsElapsed)}
            </div>
          </div>
          <div className="bg-white rounded shadow-sm overflow-hidden">
            <div className="bg-[#f78f1e] text-white text-[10px] font-bold text-center py-1">
              SMARTSCORE
            </div>
            <div className="text-center text-2xl py-2 text-[#f78f1e] font-bold">
              {score}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
