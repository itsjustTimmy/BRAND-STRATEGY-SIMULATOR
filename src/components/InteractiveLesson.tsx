import { useState } from "react";
import { CompanyCaseStudy } from "../types";
import { CheckCircle2, AlertTriangle, Lightbulb, GraduationCap, ChevronRight, HelpCircle } from "lucide-react";

interface InteractiveLessonProps {
  company: CompanyCaseStudy;
  onLessonPassed: () => void;
}

export default function InteractiveLesson({ company, onLessonPassed }: InteractiveLessonProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const quiz = company.quiz;

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    if (selectedOption === quiz.correctIndex) {
      onLessonPassed();
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
  };

  const isCorrect = selectedOption === quiz.correctIndex;

  return (
    <div className="glass-card rounded-[24px] p-6 sm:p-8 border border-white/10 shadow-2xl space-y-6 relative overflow-hidden">
      {/* Background ambient accent */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#0052FF]/5 rounded-full filter blur-xl pointer-events-none" />

      {/* Title */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0052FF] to-[#00D8FF] flex items-center justify-center shadow-lg shadow-[#0052FF]/20">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">Interactive Strategy Lecture</span>
            <h4 className="text-lg font-display font-extrabold text-white tracking-tight">{company.lessonTitle}</h4>
          </div>
        </div>
        <span className="text-xs bg-[#0052FF]/10 text-[#00D8FF] px-2 py-1 rounded-md border border-[#0052FF]/20 font-mono">
          EXP: +150
        </span>
      </div>

      {/* Lecture Content */}
      <div className="space-y-4">
        <p className="text-sm font-sans font-light leading-relaxed text-neutral-300 bg-neutral-900/40 border border-white/5 p-4 rounded-xl">
          {company.lessonContent}
        </p>

        <div className="flex gap-2.5 items-start text-xs text-neutral-400">
          <Lightbulb className="w-4 h-4 text-[#00D8FF] shrink-0 mt-0.5" />
          <p className="font-sans leading-relaxed">
            Read the strategy above, then solve the alignment enigma to store this custom milestone in your browser session.
          </p>
        </div>
      </div>

      {/* Quiz Block */}
      <div className="bg-black/20 rounded-2xl p-4 sm:p-6 border border-white/5 space-y-4">
        <div className="flex gap-2 items-start text-sm sm:text-base font-display font-bold text-white tracking-tight">
          <HelpCircle className="w-5 h-5 text-[#0052FF] mt-0.5 shrink-0" />
          <h5>{quiz.question}</h5>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-2.5 pt-2">
          {quiz.options.map((option, idx) => {
            let btnStyle = "bg-[#141415] border-white/5 hover:border-white/10 text-neutral-300";
            if (selectedOption === idx) {
              btnStyle = "bg-[#0052FF]/10 border-[#0052FF] text-[#00D8FF] ring-2 ring-[#0052FF]/30";
            }
            if (isSubmitted) {
              if (idx === quiz.correctIndex) {
                btnStyle = "bg-emerald-950/20 border-emerald-500 text-emerald-400 ring-2 ring-emerald-500/20";
              } else if (selectedOption === idx) {
                btnStyle = "bg-rose-950/20 border-rose-500 text-rose-400 ring-2 ring-rose-500/20";
              } else {
                btnStyle = "bg-[#0d0d0d] border-white/5 text-neutral-500 opacity-60";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={isSubmitted}
                className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm font-sans font-light leading-normal transition-all duration-150 cursor-pointer ${btnStyle}`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isSubmitted && idx === quiz.correctIndex && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                  )}
                  {isSubmitted && selectedOption === idx && idx !== quiz.correctIndex && (
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 ml-2" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Action button */}
        <div className="pt-2 flex justify-end">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={selectedOption === null}
              className={`px-6 py-2.5 rounded-full font-display font-semibold text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                selectedOption === null
                  ? "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                  : "bg-white text-black hover:bg-[#0052FF] hover:text-white"
              }`}
            >
              <span>Submit Answer</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white font-display font-semibold text-xs tracking-wider uppercase transition cursor-pointer"
            >
              Reset Quiz Enigma
            </button>
          )}
        </div>
      </div>

      {/* Explanation alert panel */}
      {isSubmitted && (
        <div 
          className={`p-4 rounded-xl border flex items-start gap-3 text-xs leading-relaxed font-sans ${
            isCorrect
              ? "bg-emerald-950/15 border-emerald-500/20 text-emerald-300"
              : "bg-rose-950/15 border-rose-500/20 text-rose-300"
          }`}
        >
          <div className="shrink-0 mt-0.5">
            {isCorrect ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            )}
          </div>
          <div>
            <p className="font-extrabold mb-1">{isCorrect ? "Correct Diagnosis!" : "Incorrect Strategy Analysis"}</p>
            <p>{quiz.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
