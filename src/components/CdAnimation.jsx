import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export const CdAnimation = ({ className = "" }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tracking for 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const codeSnippets = [
    "const portfolio = new Project();",
    "import { motion } from 'framer-motion';",
    "export const AI = () => {",
    "return <CodeVisualizer />",
    "console.log('Hello World!');",
    "if (inspired) { create(); }",
    "while (true) { innovate(); }",
    "const stacks = ['React', 'Node'];",
  ];

  return (
    <div
      className={`relative w-80 h-80 md:w-96 md:h-96 perspective-1000 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full"
      >
        {/* Shadow */}
        <div
          className="absolute inset-0 rounded-full bg-black/40 blur-3xl translate-y-12 scale-90"
          style={{ transform: "translateZ(-50px)" }}
        />

        {/* Outer Disc */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: isHovered ? 4 : 10,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0 rounded-full bg-neutral-950 border-4 border-primary/30 flex items-center justify-center overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.2)]"
          style={{
            transform: "translateZ(0px)",
            boxShadow: "inset 0 0 100px rgba(0,0,0,0.8), 0 0 30px rgba(0,0,0,0.5)"
          }}
        >
          {/* Vinyl Grooves */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute inset-0 rounded-full border border-primary/10"
                style={{ margin: `${i * 5}%` }}
              />
            ))}
          </div>

          {/* Reflections */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/5 to-transparent rotate-45 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-secondary/5 to-transparent -rotate-45 pointer-events-none" />

          {/* Label Area */}
          <div
            className="w-1/2 h-1/2 rounded-full glass-strong border-2 border-secondary/30 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(236,72,153,0.2)]"
            style={{ transform: "translateZ(10px)" }}
          >
            {/* Scrolling Code */}
            <div className="flex flex-col gap-1 text-[8px] font-mono text-primary/70 select-none">
              <motion.div
                animate={{ y: [0, -100] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="whitespace-nowrap"
              >
                {[...codeSnippets, ...codeSnippets].map((snippet, i) => (
                  <div key={i}>{snippet}</div>
                ))}
              </motion.div>
            </div>

            {/* Center Hole */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-neutral-950 border-2 border-primary/20 shadow-inner" />
            </div>
          </div>
        </motion.div>

        {/* Decorative Floating Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-10 -right-10 w-20 h-20 glass rounded-2xl flex items-center justify-center text-primary neon-border backdrop-blur-md"
          style={{ transform: "translateZ(40px)" }}
        >
          {"< />"}
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-10 -left-10 w-16 h-16 glass rounded-full flex items-center justify-center text-secondary neon-border-secondary backdrop-blur-md"
          style={{ transform: "translateZ(30px)" }}
        >
          JS
        </motion.div>
      </motion.div>
    </div>
  );
};
