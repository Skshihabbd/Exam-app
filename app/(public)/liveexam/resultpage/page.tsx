"use client";
import { FaCheckCircle, FaTimesCircle, FaArrowLeft } from "react-icons/fa";

export default function ResultPage() {
  const results = [
    {
      id: 1,
      question: "How Many Properties Does The Person Object Have?",
      code: "var person = {};\nperson.name = 'John';\nperson.age = 30;",
      options: ["0", "1", "2", "3"],
      userAnswer: 2,
      correctAnswer: 2,
      isCorrect: true
    },
    {
      id: 3,
      question: "Which Of The Following Statements Is True About String Concatenation?",
      options: ["Always happens from left to right", "Adding numbers to strings converts them automatically", "String is non-primitive"],
      userAnswer: 0,
      correctAnswer: 1,
      isCorrect: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#1A1625] text-white py-10 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Result Summary Card */}
        <div className="bg-[#251F35] rounded-[2.5rem] p-8 md:p-10 border border-white/5 mb-10 shadow-2xl">
          <h2 className="text-[#39E75F] text-2xl font-black mb-8 tracking-tight">Result Details</h2>
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-[#39E75F] text-xl" />
                <span className="font-bold text-gray-300">Correct Answer</span>
              </div>
              <span className="text-[#39E75F] font-black text-xl">8</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FaTimesCircle className="text-[#FF4D4D] text-xl" />
                <span className="font-bold text-gray-300">Wrong answer</span>
              </div>
              <span className="text-[#FF4D4D] font-black text-xl">2</span>
            </div>
          </div>
        </div>

        {/* Detailed Review Section */}
        <div className="space-y-16">
          {results.map((q, index) => (
            <div key={q.id} className="relative">
              <p className="text-gray-500 font-bold mb-4 text-xs uppercase tracking-widest">Question 0{index + 1}</p>
              <h3 className="text-xl font-bold mb-6">{q.question}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {q.options.map((option, i) => (
                  <div
                    key={i}
                    className={`p-5 rounded-2xl border flex items-center justify-between ${
                      i === q.correctAnswer 
                      ? "border-[#39E75F] bg-[#39E75F]/5" 
                      : i === q.userAnswer && !q.isCorrect
                      ? "border-[#FF4D4D] bg-[#FF4D4D]/5"
                      : "border-white/5 bg-[#251F35]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-gray-400 font-bold">{String.fromCharCode(65 + i)}</span>
                      <span className={i === q.correctAnswer ? "text-white" : "text-gray-400"}>{option}</span>
                    </div>
                    {i === q.correctAnswer && <FaCheckCircle className="text-[#39E75F]" />}
                    {i === q.userAnswer && !q.isCorrect && <FaTimesCircle className="text-[#FF4D4D]" />}
                  </div>
                ))}
              </div>

              {/* Status Message */}
              <div className={`text-sm font-bold ${q.isCorrect ? "text-[#39E75F]" : "text-[#FF4D4D]"}`}>
                {q.isCorrect ? "Your answer is correct!" : `Your answer is wrong! Correct answer: (${String.fromCharCode(65 + q.correctAnswer)})`}
              </div>
              <div className="mt-8 border-b border-dashed border-gray-700"></div>
            </div>
          ))}
        </div>

        <button className="mt-12 flex items-center gap-3 text-gray-400 hover:text-white transition-colors font-bold uppercase text-xs tracking-[0.2em]">
          <FaArrowLeft /> Back to Dashboard
        </button>
      </div>
    </div>
  );
}