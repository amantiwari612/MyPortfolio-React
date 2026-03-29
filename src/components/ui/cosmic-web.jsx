import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  IconBrandReact,
  IconBrandNextjs,
  IconBrandVue,
  IconBrandNodejs,
  IconBrandTypescript,
  IconBrandJavascript,
  IconAtom,
  IconBrandMongodb,
  IconBrandTailwind,
} from "@tabler/icons-react";

/* =========================
   REALISTIC NETWORK CANVAS
========================= */
const RealisticNetworkCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationFrameId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", resize);
    resize();

    const particles = [];
    const numParticles = 80;

    for (let i = 0; i < numParticles; i++) {
      const z = Math.random() * 2 + 0.2;
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: ((Math.random() - 0.5) * 1) / z,
        vy: ((Math.random() - 0.5) * 1) / z,
        size: (Math.random() * 3 + 1) / z,
        z: z,
        color: Math.random() > 0.6 ? "168, 85, 247" : "0, 243, 255",
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = "screen";

      for (let i = 0; i < numParticles; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -50) p.x = canvas.width + 50;
        if (p.x > canvas.width + 50) p.x = -50;
        if (p.y < -50) p.y = canvas.height + 50;
        if (p.y > canvas.height + 50) p.y = -50;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        const opacity = Math.min(0.8, 1 / p.z);
        ctx.fillStyle = `rgba(${p.color}, ${opacity})`;
        ctx.shadowBlur = 15 / p.z;
        ctx.shadowColor = `rgb(${p.color})`;
        ctx.fill();

        for (let j = i + 1; j < numParticles; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);

          const connectThreshold = 140;
          if (dist < connectThreshold) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);

            const lineOpacity =
              0.5 * (1 - dist / connectThreshold) * opacity;

            ctx.strokeStyle = `rgba(${p.color}, ${lineOpacity})`;
            ctx.lineWidth = 1.5 / p.z;
            ctx.shadowBlur = 0;
            ctx.stroke();
          }
        }
      }

      ctx.globalCompositeOperation = "source-over";
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

/* =========================
   FLOATING NODE
========================= */
const FloatingNode = ({ icon, label, pathX, pathY, delay, duration = 20 }) => {
  return (
    <motion.div
      animate={{ x: pathX, y: pathY }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
      className="absolute top-1/2 left-1/2 flex flex-col items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5),inset_0_0_10px_rgba(255,255,255,0.1)] backdrop-blur-xl bg-transparent hover:scale-110 hover:border-cyan-400/50 hover:shadow-[0_0_40px_rgba(0,243,255,0.5)] transition-all cursor-pointer z-10"
      style={{ marginLeft: "-40px", marginTop: "-40px" }}
    >
      <div className="drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]">
        {icon}
      </div>
      <span className="text-white text-[11px] tracking-widest">
        {label}
      </span>
    </motion.div>
  );
};

/* =========================
   MAIN COMPONENT
========================= */
export const CosmicWeb = () => {
  return (
    <div className="relative w-full max-w-[450px] h-[450px] flex items-center justify-center overflow-visible perspective-[800px] bg-transparent">

      {/* Glow Core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-[radial-gradient(circle,rgba(168,85,247,0.15)_0%,rgba(0,243,255,0.05)_40%,transparent_70%)] blur-[40px] rounded-full pointer-events-none mix-blend-screen" />

      {/* Canvas */}
      <div className="absolute inset-0 opacity-80 mix-blend-screen pointer-events-none">
        <RealisticNetworkCanvas />
      </div>

      {/* Nodes */}
      <div className="relative w-full h-full z-10 pointer-events-auto transform-style-[preserve-3d]">

        <FloatingNode icon={<IconBrandReact size={28} className="text-cyan-400" />} label="React"
          pathX={[-120, -50, -140, -120]} pathY={[-120, -160, -80, -120]} delay={0} />

        <FloatingNode icon={<IconBrandNextjs size={28} className="text-white" />} label="Next.js"
          pathX={[120, 180, 80, 120]} pathY={[-100, -60, -140, -100]} delay={1} />

        <FloatingNode icon={<IconBrandNodejs size={28} className="text-green-500" />} label="Node.js"
          pathX={[-130, -180, -70, -130]} pathY={[100, 50, 150, 100]} delay={2} />

        <FloatingNode icon={<IconBrandTypescript size={28} className="text-blue-500" />} label="TypeScript"
          pathX={[100, 60, 150, 100]} pathY={[110, 160, 80, 110]} delay={0.5} />

        <FloatingNode icon={<IconBrandVue size={28} className="text-green-400" />} label="Vue"
          pathX={[-180, -110, -200, -180]} pathY={[0, 40, -30, 0]} delay={1.5} />

        <FloatingNode icon={<IconBrandJavascript size={28} className="text-yellow-400" />} label="JavaScript"
          pathX={[170, 210, 130, 170]} pathY={[10, -30, 50, 10]} delay={2.5} />

        <FloatingNode icon={<IconAtom size={28} className="text-blue-300" />} label="Electron"
          pathX={[0, 40, -40, 0]} pathY={[-50, -10, -70, -50]} delay={3} />

        {/* NEW */}
        <FloatingNode icon={<span className="text-white text-[10px] font-bold">🪶</span>} label="Feathers"
          pathX={[-200, -160, -220, -200]} pathY={[-40, 0, -20, -40]} delay={1.2} />

        <FloatingNode icon={<span className="text-white text-[10px] font-bold">Ex</span>} label="Express"
          pathX={[200, 160, 220, 200]} pathY={[30, -20, 0, 30]} delay={2.2} />

        <FloatingNode icon={<IconBrandMongodb size={28} className="text-green-500" />} label="MongoDB"
          pathX={[-80, -30, -100, -80]} pathY={[180, 220, 150, 180]} delay={1.8} />

        <FloatingNode icon={<IconBrandTailwind size={28} className="text-sky-400" />} label="Tailwind"
          pathX={[80, 30, 100, 80]} pathY={[180, 220, 150, 180]} delay={2.8} />

      </div>
    </div>
  );
};