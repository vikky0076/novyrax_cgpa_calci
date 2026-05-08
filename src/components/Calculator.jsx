import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, RotateCcw, Calculator as CalcIcon } from 'lucide-react';
import confetti from 'canvas-confetti';

const Calculator = ({ onCgpaCalculate, cgpaResult }) => {
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Subject 1', gpa: '', credits: '' },
    { id: 2, name: 'Subject 2', gpa: '', credits: '' },
    { id: 3, name: 'Subject 3', gpa: '', credits: '' },
    { id: 4, name: 'Subject 4', gpa: '', credits: '' },
    { id: 5, name: 'Subject 5', gpa: '', credits: '' },
    { id: 6, name: 'Subject 6', gpa: '', credits: '' },
  ]);

  const handleAddSubject = () => {
    setSubjects([...subjects, { id: subjects.length + 1, name: `Subject ${subjects.length + 1}`, gpa: '', credits: '' }]);
  };

  const handleSubjectChange = (id, field, value) => {
    setSubjects(subjects.map(sub => sub.id === id ? { ...sub, [field]: value } : sub));
  };

  const handleReset = () => {
    setSubjects([
      { id: 1, name: 'Subject 1', gpa: '', credits: '' },
      { id: 2, name: 'Subject 2', gpa: '', credits: '' },
      { id: 3, name: 'Subject 3', gpa: '', credits: '' },
      { id: 4, name: 'Subject 4', gpa: '', credits: '' },
      { id: 5, name: 'Subject 5', gpa: '', credits: '' },
      { id: 6, name: 'Subject 6', gpa: '', credits: '' },
    ]);
    onCgpaCalculate(null);
  };

  const handleCalculate = () => {
    let totalCredits = 0;
    let totalGradePoints = 0;
    let validSubjects = 0;

    subjects.forEach(sub => {
      const gpa = parseFloat(sub.gpa);
      const credits = parseFloat(sub.credits);
      
      if (!isNaN(gpa)) {
        validSubjects++;
        const c = isNaN(credits) ? 1 : credits; // Default credit is 1 if not provided
        totalCredits += c;
        totalGradePoints += (gpa * c);
      }
    });

    if (validSubjects === 0) return;

    const cgpa = (totalGradePoints / totalCredits).toFixed(2);
    onCgpaCalculate(parseFloat(cgpa));

    if (parseFloat(cgpa) >= 8.5) {
      triggerConfetti();
    }
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const getStatus = (cgpa) => {
    if (cgpa >= 8.5) return { text: 'Distinction', color: 'text-green-400', border: 'border-green-400', bg: 'bg-green-400/20' };
    if (cgpa >= 7.0) return { text: 'First Class', color: 'text-blue-400', border: 'border-blue-400', bg: 'bg-blue-400/20' };
    if (cgpa >= 5.0) return { text: 'Pass', color: 'text-cyan-400', border: 'border-cyan-400', bg: 'bg-cyan-400/20' };
    return { text: 'Fail', color: 'text-red-400', border: 'border-red-400', bg: 'bg-red-400/20' };
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-3xl p-6 md:p-10 w-full relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"></div>
      
      <div className="flex flex-col md:flex-row gap-10">
        
        {/* Input Section */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <CalcIcon className="text-cyan-400" />
              Customize & Enter Grades
            </h2>
            <button 
              onClick={handleReset}
              className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-sm font-medium"
            >
              <RotateCcw size={16} /> Reset
            </button>
          </div>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence>
              {subjects.map((sub, index) => (
                <motion.div 
                  key={sub.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col sm:flex-row gap-3 sm:items-center bg-slate-900/50 p-3 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-colors"
                >
                  <div className="flex-1 min-w-[120px]">
                    <input 
                      type="text" 
                      placeholder="Subject Name" 
                      value={sub.name}
                      onChange={(e) => handleSubjectChange(sub.id, 'name', e.target.value)}
                      className="w-full bg-transparent border-b border-slate-700 focus:border-cyan-400 outline-none px-2 py-1.5 text-white placeholder-slate-600 transition-colors font-medium text-sm"
                    />
                  </div>
                  <div className="flex gap-3 w-full sm:w-auto">
                    <div className="flex-1 sm:w-32">
                      <select 
                        value={sub.gpa}
                        onChange={(e) => handleSubjectChange(sub.id, 'gpa', e.target.value)}
                        className="w-full bg-transparent border-b border-slate-700 focus:border-cyan-400 outline-none px-1 py-1.5 text-white placeholder-slate-600 transition-colors cursor-pointer appearance-none text-sm"
                      >
                        <option value="" disabled className="bg-slate-900 text-slate-500">Grade</option>
                        <option value="10" className="bg-slate-900 text-white">O (10)</option>
                        <option value="9" className="bg-slate-900 text-white">A+ (9)</option>
                        <option value="8" className="bg-slate-900 text-white">A (8)</option>
                        <option value="7" className="bg-slate-900 text-white">B+ (7)</option>
                        <option value="6" className="bg-slate-900 text-white">B (6)</option>
                        <option value="5" className="bg-slate-900 text-white">C (5)</option>
                        <option value="0" className="bg-slate-900 text-white">U / Fail (0)</option>
                      </select>
                    </div>
                    <div className="w-20">
                      <input 
                        type="number" 
                        placeholder="Credits" 
                        value={sub.credits}
                        onChange={(e) => handleSubjectChange(sub.id, 'credits', e.target.value)}
                        className="w-full bg-transparent border-b border-slate-700 focus:border-purple-400 outline-none px-1 py-1.5 text-white placeholder-slate-600 transition-colors text-sm"
                        step="0.5"
                        min="1"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Grade Guide */}
          <div className="bg-slate-800/30 rounded-xl p-4 text-xs text-slate-400 border border-slate-700/50">
            <p className="font-semibold text-slate-300 mb-2">10-Point System:</p>
            <div className="grid grid-cols-4 gap-2">
              <span><strong className="text-cyan-400">O</strong>: 10</span>
              <span><strong className="text-cyan-400">A+</strong>: 9</span>
              <span><strong className="text-cyan-400">A</strong>: 8</span>
              <span><strong className="text-cyan-400">B+</strong>: 7</span>
              <span><strong className="text-cyan-400">B</strong>: 6</span>
              <span><strong className="text-cyan-400">C</strong>: 5</span>
              <span><strong className="text-red-400">U</strong>: 0</span>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              onClick={handleAddSubject}
              className="flex-1 py-3 rounded-xl border border-dashed border-slate-600 hover:border-cyan-400 hover:text-cyan-400 transition-colors flex items-center justify-center gap-2 font-medium"
            >
              <Plus size={18} /> Add Subject
            </button>
            <button 
              onClick={handleCalculate}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all hover:-translate-y-1 active:translate-y-0"
            >
              Calculate
            </button>
          </div>
        </div>

        {/* Result Section */}
        <div className="flex-1 flex flex-col items-center justify-center bg-slate-900/40 rounded-2xl p-8 border border-white/5 relative overflow-hidden">
          {cgpaResult !== null ? (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center w-full relative z-10"
            >
              <div className="relative w-48 h-48 mb-6">
                {/* SVG Progress Ring */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle 
                    cx="96" cy="96" r="88" 
                    className="stroke-slate-800" 
                    strokeWidth="12" fill="none" 
                  />
                  <motion.circle 
                    initial={{ strokeDasharray: "0, 1000" }}
                    animate={{ strokeDasharray: `${(cgpaResult / 10) * 553}, 1000` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx="96" cy="96" r="88" 
                    className="stroke-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" 
                    strokeWidth="12" fill="none" 
                    strokeLinecap="round" 
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Your CGPA</span>
                  <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
                    {cgpaResult.toFixed(2)}
                  </span>
                </div>
              </div>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className={`px-6 py-2 rounded-full border-2 ${getStatus(cgpaResult).border} ${getStatus(cgpaResult).bg} backdrop-blur-sm flex items-center gap-2`}
              >
                <div className={`w-3 h-3 rounded-full bg-current ${getStatus(cgpaResult).color} animate-pulse`}></div>
                <span className={`font-bold uppercase tracking-wider ${getStatus(cgpaResult).color}`}>
                  {getStatus(cgpaResult).text}
                </span>
              </motion.div>
            </motion.div>
          ) : (
            <div className="text-center text-slate-500 flex flex-col items-center relative z-10">
              <CalcIcon size={64} className="mb-4 opacity-20" />
              <p className="text-lg">Enter your grades and credits <br/> to see your results</p>
            </div>
          )}

          {/* Background decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-tr from-cyan-500/5 to-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
        </div>

      </div>
    </motion.div>
  );
};

export default Calculator;
