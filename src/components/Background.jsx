import React from 'react';
import { motion } from 'framer-motion';

const Background = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#020617]">
      {/* Mesh Gradient Base */}
      <div className="absolute inset-0 mix-blend-screen opacity-60">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/40 rounded-full blur-[100px]" />
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] bg-cyan-500/20 rounded-full blur-[120px]" />
      </div>

      {/* Floating 3D Blobs */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, 30, 0],
          rotate: [0, 45, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[10%] left-[10%] w-72 h-72 bg-gradient-to-tr from-purple-500 to-indigo-500 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-2xl opacity-60 mix-blend-screen"
      />
      
      <motion.div
        animate={{
          y: [0, 50, 0],
          x: [0, -40, 0],
          rotate: [0, -45, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-gradient-to-bl from-cyan-400 to-blue-600 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-2xl opacity-50 mix-blend-screen"
      />

      {/* Grid Pattern overlay for depth */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* Falling / Splash Animation Effects */}
      {Array.from({ length: 60 }).map((_, i) => {
        const size = Math.random() * 4 + 2; // 2px to 6px
        const duration = Math.random() * 10 + 5; // 5s to 15s
        const delay = Math.random() * 10;
        const xPos = Math.random() * 100;
        const colorClass = ['bg-cyan-400', 'bg-blue-500', 'bg-purple-500', 'bg-white'][Math.floor(Math.random() * 4)];
        
        return (
          <motion.div
            key={`falling-${i}`}
            className={`absolute rounded-full ${colorClass} mix-blend-screen shadow-[0_0_15px_rgba(255,255,255,0.8)] pointer-events-none`}
            style={{
              width: size,
              height: size,
              opacity: Math.random() * 0.5 + 0.2,
            }}
            initial={{
              y: "-10vh",
              x: `${xPos}vw`,
            }}
            animate={{
              y: "110vh",
              x: [`${xPos}vw`, `${xPos + (Math.random() * 10 - 5)}vw`, `${xPos}vw`],
            }}
            transition={{
              y: {
                duration: duration,
                repeat: Infinity,
                ease: "linear",
                delay: delay,
              },
              x: {
                duration: duration / 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: delay,
              }
            }}
          />
        );
      })}

      {/* Falling Flashing Stars */}
      {Array.from({ length: 25 }).map((_, i) => {
        const size = Math.random() * 14 + 6; // 6px to 20px
        const duration = Math.random() * 15 + 10; // 10s to 25s
        const delay = Math.random() * 10;
        const xPos = Math.random() * 100;
        const blinkDuration = Math.random() * 2 + 1.5; // 1.5s to 3.5s
        const colorClass = ['text-yellow-200', 'text-white', 'text-cyan-200'][Math.floor(Math.random() * 3)];
        
        return (
          <motion.div
            key={`star-${i}`}
            className={`absolute ${colorClass} mix-blend-screen pointer-events-none`}
            style={{ width: size, height: size }}
            initial={{
              y: "-10vh",
              x: `${xPos}vw`,
            }}
            animate={{
              y: "110vh",
              x: [`${xPos}vw`, `${xPos + (Math.random() * 15 - 7.5)}vw`, `${xPos}vw`],
              opacity: [0, 0.9, 0], // flashing light effect
              rotate: [0, 90, 180]
            }}
            transition={{
              y: { duration: duration, repeat: Infinity, ease: "linear", delay: delay },
              x: { duration: duration / 1.5, repeat: Infinity, ease: "easeInOut", delay: delay },
              opacity: { duration: blinkDuration, repeat: Infinity, ease: "easeInOut", delay: Math.random() * 3 },
              rotate: { duration: duration * 1.5, repeat: Infinity, ease: "linear", delay: delay }
            }}
          >
            {/* 4-point glowing star SVG */}
            <svg viewBox="0 0 512 512" fill="currentColor" className="w-full h-full drop-shadow-[0_0_10px_currentColor]">
              <path d="M256 0c0 141.4-114.6 256-256 256 141.4 0 256 114.6 256 256 0-141.4 114.6-256 256-256-141.4 0-256-114.6-256-256z"/>
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
};

export default Background;
