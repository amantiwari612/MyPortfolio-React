import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

/* =========================
   BIG BANG CANVAS
========================= */
const BigBangStarsCanvas = () => {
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
                (window.innerWidth * window.innerHeight) / 1000
            );

            for (let i = 0; i < numStars; i++) {
                particles.push(createParticle());
            }
        };

        const createParticle = () => {
            return {
                angle: Math.random() * Math.PI * 2,
                radius: Math.random() * 10, // start near center
                speed: Math.random() * 1.5 + 0.5,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random(),
                color:
                    Math.random() > 0.7
                        ? "255, 120, 50"
                        : Math.random() > 0.5
                            ? "0, 243, 255"
                            : "176, 38, 255",
            };
        };

        window.addEventListener("resize", resize);
        resize();

        const render = () => {
            // 🔥 TRAIL EFFECT (important)
            ctx.fillStyle = "rgba(1, 2, 8, 0.25)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            particles.forEach((p) => {
                // 🚀 EXPANSION
                p.radius += p.speed;
                p.speed *= 1.015; // slight acceleration

                const x = centerX + Math.cos(p.angle) * p.radius;
                const y = centerY + Math.sin(p.angle) * p.radius;

                // draw star
                ctx.beginPath();
                ctx.arc(x, y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
                ctx.fill();

                // reset when out of bounds
                if (
                    x < -50 ||
                    x > canvas.width + 50 ||
                    y < -50 ||
                    y > canvas.height + 50
                ) {
                    Object.assign(p, createParticle());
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
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full z-0"
        />
    );
};

/* =========================
   MAIN BIG BANG
========================= */
export const BigBang = () => {
    return (
        <div className="absolute inset-0 w-full h-full bg-[#010208] overflow-hidden">

            {/* 🌌 Stars Explosion */}
            <BigBangStarsCanvas />

            {/* 💥 CENTER FLASH */}
            <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 4, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute left-1/2 top-1/2 w-[120px] h-[120px] 
                   bg-white rounded-full blur-[80px] 
                   -translate-x-1/2 -translate-y-1/2 z-10"
            />

            {/* 🌊 ENERGY WAVE */}
            <motion.div
                initial={{ scale: 0, opacity: 0.8 }}
                animate={{ scale: 6, opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute left-1/2 top-1/2 w-[100px] h-[100px] 
                   border border-cyan-400 rounded-full 
                   -translate-x-1/2 -translate-y-1/2 z-10"
            />

            {/* ✨ GLOW CORE */}
            <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
                   w-[200px] h-[200px] rounded-full z-10"
                style={{
                    background:
                        "radial-gradient(circle, rgba(0,243,255,0.4), rgba(176,38,255,0.2), transparent 70%)",
                    filter: "blur(40px)",
                }}
            />

            {/* 🌑 Bottom cinematic fade */}
            <div className="absolute bottom-0 left-0 w-full h-[40%] bg-gradient-to-t from-black via-black/80 to-transparent z-20" />
        </div>
    );
};