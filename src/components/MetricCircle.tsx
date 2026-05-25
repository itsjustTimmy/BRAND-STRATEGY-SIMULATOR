import { motion } from "motion/react";

interface MetricCircleProps {
  score: number;
  label: string;
  subLabel: string;
  colorClass: string;
  strokeColor: string;
  id: string;
}

export default function MetricCircle({ score, label, subLabel, colorClass, strokeColor, id }: MetricCircleProps) {
  // SVG ring attributes
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div id={`${id}-card`} className="bg-[#1c1c1e] border border-neutral-800 rounded-xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-neutral-700">
      <div className="relative w-36 h-36 flex items-center justify-center">
        {/* Background Grey Ring */}
        <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="stroke-neutral-800"
            strokeWidth="8"
            fill="transparent"
          />
          {/* Animated Dynamic Ring */}
          <motion.circle
            cx="60"
            cy="60"
            r={radius}
            className={strokeColor}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        
        {/* Centered Score */}
        <div className="flex flex-col items-center justify-center">
          <motion.span 
            id={`${id}-score`}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            key={score}
            className="text-3xl font-mono font-medium tracking-tight text-white"
          >
            {score}%
          </motion.span>
          <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-medium mt-1">Goke Axis</span>
        </div>
      </div>

      <div className="mt-4">
        <h4 id={`${id}-label`} className={`text-base font-semibold ${colorClass} tracking-tight`}>{label}</h4>
        <p className="text-xs text-neutral-400 mt-1 font-sans">{subLabel}</p>
      </div>
    </div>
  );
}
