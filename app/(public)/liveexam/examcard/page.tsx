"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaChevronDown, FaRegClock, FaLayerGroup, 
  FaQuestionCircle, FaArrowRight, FaLock 
} from "react-icons/fa";
import Link from "next/link";

// পরীক্ষার ডাটাবেস (JSON Structure)
const examSetsData = [
  {
    id: 1,
    title: "Batch 01: BCS Preparation",
    totalExams: 5,
    exams: [
      { id: "ex1", name: "Exam-1: Basic Mathematics", questions: 20, time: "15 min", status: "open" },
      { id: "ex2", name: "Exam-2: Geometry & Trigonometry", questions: 25, time: "20 min", status: "open" },
      { id: "ex3", name: "Exam-3: Mental Ability", questions: 15, time: "10 min", status: "locked" },
    ]
  },
  {
    id: 2,
    title: "Batch 02: Bank Job Special",
    totalExams: 3,
    exams: [
      { id: "ex4", name: "Exam-1: Advance Arithmetic", questions: 30, time: "25 min", status: "open" },
      { id: "ex5", name: "Exam-2: Data Interpretation", questions: 20, time: "15 min", status: "open" },
    ]
  },
  {
    id: 3,
    title: "Academic: HSC Physics (Chap 1-5)",
    totalExams: 10,
    exams: [
      { id: "ex6", name: "Exam-1: Vector & Motion", questions: 20, time: "20 min", status: "open" },
      { id: "ex7", name: "Exam-2: Work, Energy & Power", questions: 20, time: "20 min", status: "open" },
    ]
  }
];

const ExamSetsPage = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  // ২. ফাংশন টাইপ এখন স্টেটের সাথে মিলবে
  const toggleAccordion = (id: number): void => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Header Section */}
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">
            Available <span className="text-blue-600">Exam Sets</span>
          </h1>
          <p className="text-gray-500 font-medium">নিচের তালিকা থেকে আপনার পছন্দের এক্সাম সেটটি ওপেন করুন এবং পরীক্ষায় অংশগ্রহণ করুন।</p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {examSetsData.map((set) => (
            <div 
              key={set.id} 
              className={`border-2 transition-all duration-300 rounded-[2rem] overflow-hidden ${
                openId === set.id ? "border-blue-600 shadow-xl shadow-blue-50 bg-white" : "border-gray-100 bg-gray-50/50"
              }`}
            >
              {/* Accordion Header (Trigger) */}
              <button
                onClick={() => toggleAccordion(set.id)}
                className="w-full flex items-center justify-between p-6 md:p-8 outline-none"
              >
                <div className="flex items-center gap-4 md:gap-6">
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center text-xl transition-colors ${
                    openId === set.id ? "bg-blue-600 text-white" : "bg-white text-gray-400 border border-gray-100"
                  }`}>
                    <FaLayerGroup />
                  </div>
                  <div className="text-left">
                    <h3 className="font-black text-gray-900 text-lg md:text-xl">{set.title}</h3>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
                      {set.totalExams} Exams Available
                    </p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: openId === set.id ? 180 : 0 }}
                  className={`text-xl ${openId === set.id ? "text-blue-600" : "text-gray-300"}`}
                >
                  <FaChevronDown />
                </motion.div>
              </button>

              {/* Accordion Content (Exams List) */}
              <AnimatePresence>
                {openId === set.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 md:p-8 pt-0 space-y-3">
                      {set.exams.map((exam) => (
                        <div 
                          key={exam.id}
                          className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-2xl border border-gray-50 bg-white hover:border-red-200 transition-all group"
                        >
                          <div className="flex items-center gap-4 mb-4 md:mb-0">
                            <div className="text-gray-300 group-hover:text-red-500 transition-colors">
                              <FaQuestionCircle className="text-xl" />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800">{exam.name}</h4>
                              <div className="flex items-center gap-4 mt-1">
                                <span className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400">
                                  <FaRegClock className="text-blue-500" /> {exam.time}
                                </span>
                                <span className="text-[10px] font-bold text-gray-400">
                                  {exam.questions} Questions
                                </span>
                              </div>
                            </div>
                          </div>

                          {exam.status === "open" ? (
                            <Link href={`/exam/${exam.id}`}>
                              <button className="flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg active:scale-95">
                                Start Now <FaArrowRight />
                              </button>
                            </Link>
                          ) : (
                            <button disabled className="flex items-center justify-center gap-2 bg-gray-100 text-gray-400 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest cursor-not-allowed">
                              Locked <FaLock />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-12 p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100 flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 text-2xl shadow-sm">
            💡
          </div>
          <div>
            <h4 className="font-black text-blue-900">Need help with exams?</h4>
            <p className="text-blue-700/70 text-sm font-medium">প্রতিটি পরীক্ষার পর আপনি আপনার ভুলগুলো দেখতে পারবেন এবং সঠিক উত্তরের ব্যাখ্যা পাবেন।</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamSetsPage;