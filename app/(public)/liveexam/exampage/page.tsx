"use client";

import { useState } from "react";
import { FaClock } from "react-icons/fa";

// প্রশ্নের জন্য টাইপ ডিফাইন করা
interface Question {
  id: number;
  question: string;
  code?: string; // কোড অপশনাল হতে পারে
  options: string[];
}

// সিলেক্টেড অ্যানসারের জন্য টাইপ (কী হবে নাম্বার, ভ্যালু হবে নাম্বার)
interface SelectedAnswers {
  [key: number]: number;
}

export default function ExamPage() {
  // টাইপসহ স্টেট ডিক্লেয়ারেশন
  const [selectedAnswers, setSelectedAnswers] = useState<SelectedAnswers>({});

  const questions: Question[] = [
    {
      id: 1,
      question: "How Many Properties Does The Person Object Have?",
      code: "var person = {};\nperson.name = 'John';\nperson.age = 30;",
      options: ["0", "1", "2", "3"],
    },
    {
      id: 2,
      question: "Which of the following is correct about TypeScript?",
      options: [
        "It is a compiled language",
        "It is a strictly typed version of JS",
        "It supports interfaces",
        "All of the above"
      ],
    },
  ];

  const handleSelect = (qId: number, optionIndex: number): void => {
    setSelectedAnswers({ ...selectedAnswers, [qId]: optionIndex });
  };

  const handleSubmit = (): void => {
    console.log("Submitted Answers:", selectedAnswers);
    alert("Exam Submitted! Check console for data.");
  };

  return (
    <div className="min-h-screen bg-[#1A1625] text-white py-10 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Header with Timer */}
        <div className="flex justify-between items-center mb-10 bg-[#251F35] p-5 rounded-3xl border border-white/5">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Skill Test</h2>
            <p className="text-gray-400 text-xs tracking-widest uppercase mt-1">Advanced TypeScript</p>
          </div>
          <div className="flex items-center gap-3 bg-[#1A1625] px-5 py-2 rounded-2xl border border-blue-500/30 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
            <FaClock className="animate-pulse" /> 
            <span className="font-mono font-bold">14:59</span>
          </div>
        </div>

        {/* Questions Loop */}
        {questions.map((q, index) => (
          <div key={q.id} className="mb-12 transition-all duration-500">
            <div className="flex items-center gap-3 mb-4">
               <span className="bg-blue-500/10 text-blue-400 text-[10px] font-black px-2 py-1 rounded-md border border-blue-500/20">
                 QUESTION 0{index + 1}
               </span>
            </div>
            
            <h3 className="text-2xl font-bold mb-6 text-gray-100 leading-snug">
              {q.question}
            </h3>
            
            {q.code && (
              <pre className="bg-[#120E1A] p-6 rounded-2xl mb-8 border border-white/5 font-mono text-blue-300 text-sm overflow-x-auto leading-relaxed shadow-inner">
                {q.code}
              </pre>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {q.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(q.id, i)}
                  className={`p-6 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between group relative overflow-hidden ${
                    selectedAnswers[q.id] === i 
                    ? "border-blue-500 bg-blue-500/10 shadow-[0_0_25px_rgba(59,130,246,0.15)]" 
                    : "border-white/5 bg-[#251F35] hover:border-white/20 hover:bg-[#2a243d]"
                  }`}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <span className={`w-8 h-8 flex items-center justify-center rounded-lg font-black transition-colors ${
                      selectedAnswers[q.id] === i 
                      ? "bg-blue-500 text-white shadow-lg shadow-blue-500/40" 
                      : "bg-[#1A1625] text-gray-500 group-hover:text-gray-300"
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className={`font-semibold ${selectedAnswers[q.id] === i ? "text-white" : "text-gray-300"}`}>
                      {option}
                    </span>
                  </div>
                  
                  {/* সিলেক্ট করলে ছোট্ট একটা ব্লু ডট বা ইন্ডিকেটর */}
                  {selectedAnswers[q.id] === i && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Submit Button */}
        <button 
          onClick={handleSubmit}
          className="w-full mt-8 py-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-[2rem] font-black uppercase tracking-[0.25em] text-sm shadow-2xl shadow-blue-500/25 hover:scale-[1.01] hover:brightness-110 active:scale-[0.98] transition-all duration-300"
        >
          Finish & Submit
        </button>
      </div>
    </div>
  );
}