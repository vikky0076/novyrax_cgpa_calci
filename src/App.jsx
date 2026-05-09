import React, { useState } from 'react';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import CertificateGenerator from './components/CertificateGenerator';
import Background from './components/Background';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [cgpa, setCgpa] = useState(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col bg-slate-950 font-sans text-slate-100 overflow-x-hidden selection:bg-cyan-500/30">
      <Background />
      
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center w-full px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          {!showCalculator ? (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
              className="w-full flex-1 flex flex-col items-center justify-center"
            >
              <Hero onStart={() => setShowCalculator(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ duration: 0.5, type: 'spring', bounce: 0.4 }}
              className="w-full max-w-4xl mx-auto"
            >
              {/* Floating Multicolour Home Button for Calculator Page */}
              <motion.button 
                onClick={() => {
                  setShowCalculator(false);
                  setCgpa(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="fixed top-6 left-6 md:top-10 md:left-10 px-5 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white rounded-full flex items-center gap-2 text-sm font-bold shadow-[0_0_25px_rgba(217,70,239,0.5)] hover:shadow-[0_0_40px_rgba(6,182,212,0.8)] hover:scale-105 border-2 border-white/20 z-50 group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-0.5 transition-transform">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                <span className="hidden sm:inline uppercase tracking-widest text-xs ml-1">Home</span>
              </motion.button>

              <Calculator onCgpaCalculate={setCgpa} cgpaResult={cgpa} />
              
              <AnimatePresence>
                {cgpa !== null && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 flex justify-center"
                  >
                    <button
                      onClick={() => setShowCertificate(true)}
                      className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-bold text-lg text-white shadow-[0_0_40px_rgba(124,58,237,0.4)] hover:shadow-[0_0_60px_rgba(124,58,237,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                      <span className="relative flex items-center gap-2">
                        Generate Academic Certificate
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Section */}
      <footer className="relative z-10 w-full py-8 text-center bg-slate-950/80 backdrop-blur-md border-t border-white/10 mt-auto">
        <p className="flex items-center justify-center gap-2 text-sm font-medium tracking-widest text-slate-400 uppercase">
          Developed By
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 font-black text-xl drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] animate-pulse">
            VIGNESH
          </span>
        </p>
      </footer>

      <AnimatePresence>
        {showCertificate && (
          <CertificateGenerator 
            cgpa={cgpa} 
            onClose={() => {
              setShowCertificate(false);
              setShowCalculator(false);
              setCgpa(null); // Optional: reset calculator when going home
            }} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
