import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

/* =========================
   STAR CANVAS (Improved Physics)
========================= */
const SlowSuckingStarsCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationFrameId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const numStars = Math.floor(
        (window.innerWidth * window.innerHeight) / 1500
      );

      for (let i = 0; i < numStars; i++) {
        const radius =
          Math.random() * Math.max(canvas.width, canvas.height) + 100;
        const angle = Math.random() * Math.PI * 2;

        particles.push({
          angle,
          radius,
          size: Math.random() * 1.5 + 0.5,
          speed: Math.random() * 0.001 + 0.0005,
          opacity: Math.random(),
          color:
            Math.random() > 0.8
              ? "176, 38, 255"
              : "0, 243, 255",
        });
      }
    };

    window.addEventListener("resize", resize);
    resize();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const eventHorizon =
        Math.min(canvas.width, canvas.height) * 0.15;

      particles.forEach((p) => {
        const distanceRatio = Math.max(0.1, p.radius / 800);

        // smoother gravity
        const gravity = 0.08 / (distanceRatio * distanceRatio + 0.3);

        // spiral motion
        p.radius -= gravity * 0.5;
        p.angle += p.speed + gravity * 0.002;

        const x = centerX + Math.cos(p.angle) * p.radius;
        const y = centerY + Math.sin(p.angle) * p.radius;

        const stretch = 1 + gravity * 0.15;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(p.angle + Math.PI / 2);

        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * stretch, 0, 0, Math.PI * 2);

        const fade = Math.min(
          1,
          Math.max(0, (p.radius - eventHorizon) / 40)
        );

        ctx.fillStyle = `rgba(${p.color}, ${p.opacity * fade})`;
        ctx.fill();
        ctx.restore();

        // reset particle
        if (p.radius <= eventHorizon) {
          p.radius =
            Math.max(canvas.width, canvas.height) +
            Math.random() * 200;
          p.angle = Math.random() * Math.PI * 2;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas className="absolute inset-0 z-0 opacity-90" ref={canvasRef} />
  );
};

/* =========================
   MAIN BLACK HOLE
========================= */
export const Blackhole = () => {
  return (
    <div className="absolute inset-0 w-full h-full bg-[#010208] overflow-hidden flex items-center justify-center">

      {/* 🌠 Stars */}
      <SlowSuckingStarsCanvas />

      {/* 🌌 Lensing Glow */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "60vw",
          height: "60vw",
          maxWidth: "600px",
          maxHeight: "600px",
          background:
            "radial-gradient(circle, rgba(0,180,255,0.12), transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* 🔥 Rotating Plasma INSIDE */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "30vw",
          height: "30vw",
          maxWidth: "260px",
          maxHeight: "260px",
          background:
            "conic-gradient(from 0deg, transparent, rgba(0,200,255,0.3), transparent, rgba(176,38,255,0.3), transparent)",
          filter: "blur(20px)",
          mixBlendMode: "screen",
        }}
      />

      {/* 🌑 Transparent Event Horizon */}
      <div
        className="absolute rounded-full pointer-events-none z-10"
        style={{
          width: "35vw",
          height: "35vw",
          maxWidth: "320px",
          maxHeight: "320px",
          background: "transparent", // Fully transparent center
          backdropFilter: "blur(4px)",
          boxShadow: "0 0 50px 10px rgba(0,243,255,0.3), inset 0 0 40px 10px rgba(0,0,0,0.8)" // Inner shadow maintains definition
        }}
      />

      {/* 💡 Sharp Realistic Photon Ring */}
      <div
        className="absolute rounded-full pointer-events-none z-10"
        style={{
          width: "35.5vw",
          height: "35.5vw",
          maxWidth: "324px",
          maxHeight: "324px",
          border: "2px solid rgba(255,255,255,0.9)",
          boxShadow:
            "0 0 20px 3px rgba(0,243,255,0.8), 0 0 40px 10px rgba(176,38,255,0.4)",
          opacity: 0.9,
        }}
      />

      {/* 🌠 Rotating Light Sweep (Two Torches Emitting Light) */}
      <motion.div
        animate={{ rotateZ: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full border-[15px] border-l-white border-r-white border-y-transparent blur-[15px] opacity-90 mix-blend-screen"
        style={{
          width: "85vw",
          height: "85vw",
          maxWidth: "800px",
          maxHeight: "800px",
          transform: "rotateX(75deg)",
        }}
      />
      {/* Secondary huge atmospheric glow for the two torches */}
      <motion.div
        animate={{ rotateZ: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full border-[50px] border-l-[#00f3ff] border-r-[#a855f7] border-y-transparent blur-[45px] opacity-60 mix-blend-screen"
        style={{
          width: "85vw",
          height: "85vw",
          maxWidth: "800px",
          maxHeight: "800px",
          transform: "rotateX(75deg)",
        }}
      />

      {/* 🌀 Accretion Disk (Front) */}
      <motion.div
        animate={{ rotateZ: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full border-t-transparent border-b-cyan-400 border-l-cyan-300 border-r-purple-400/30 blur-[6px] mix-blend-screen"
        style={{
          width: "85vw",
          height: "85vw",
          maxWidth: "800px",
          maxHeight: "800px",
          transform: "rotateX(75deg)",
        }}
      />

      {/* ✨ Glow Layer */}
      <motion.div
        animate={{ rotateZ: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full border-[40px] border-t-cyan-400/20 border-b-purple-400/10 border-l-transparent border-r-transparent blur-[40px] opacity-70 mix-blend-screen"
        style={{
          width: "50vw",
          height: "50vw",
          maxWidth: "450px",
          maxHeight: "450px",
        }}
      />

      {/* 🌠 Massive Revolving Torch Light & Solid Ring */}
      <motion.div
        animate={{ rotateZ: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full border-[3px] border-cyan-400/40 shadow-[0_0_30px_rgba(0,243,255,0.4)] mix-blend-screen z-20"
        style={{
          width: "85vw",
          height: "85vw",
          maxWidth: "800px",
          maxHeight: "800px",
          transform: "rotateX(75deg)",
        }}
      >
        {/* Huge Torch Plasma Beam (Massive light sweep) */}
        <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[80%] h-[40%] bg-[radial-gradient(ellipse_at_center,rgba(0,243,255,0.8)_0%,transparent_70%)] blur-[40px] rounded-[100%]" />

        {/* Blinding White Core of the Torch */}
        <div className="absolute top-[-5%] left-1/2 -translate-x-1/2 w-[40%] h-[15%] bg-white blur-[20px] rounded-[100%] opacity-100" />
      </motion.div>

    </div>
  );
};