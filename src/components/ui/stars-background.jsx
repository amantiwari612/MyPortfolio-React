import React, { useEffect, useRef, useCallback } from "react";

export const StarsBackground = ({
  starDensity = 0.00015,
  allStarsTwinkle = true,
  twinkleProbability = 0.7,
  minTwinkleSpeed = 0.5,
  maxTwinkleSpeed = 1,
  className = ""
}) => {
  const canvasRef = useRef(null);
  const starsRef = useRef([]);

  const generateStars = useCallback((width, height) => {
    const area = width * height;
    const numStars = Math.floor(area * starDensity);
    return Array.from({ length: numStars }, () => {
      const radius = Math.random() * 1.5 + 0.5;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        opacity: Math.random() * 0.5 + 0.5,
        twinkleSpeed: Math.random() * (maxTwinkleSpeed - minTwinkleSpeed) + minTwinkleSpeed,
        twinkleDirection: Math.random() > 0.5 ? 1 : -1,
        color: Math.random() > 0.8 ? "176, 38, 255" : "0, 243, 255", // Neon Purple & Neon Cyan (RGB values)
      };
    });
  }, [starDensity, maxTwinkleSpeed, minTwinkleSpeed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeObserver = new ResizeObserver(() => {
      if (canvasRef.current && canvasRef.current.parentElement) {
        const { width, height } = canvasRef.current.parentElement.getBoundingClientRect();
        canvas.width = width;
        canvas.height = height;
        starsRef.current = generateStars(width, height);
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      starsRef.current.forEach((star) => {
        if (allStarsTwinkle || Math.random() < twinkleProbability) {
          star.opacity += star.twinkleSpeed * star.twinkleDirection * 0.01;
          if (star.opacity >= 1 || star.opacity <= 0) {
            star.twinkleDirection *= -1;
          }
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${Math.max(0, Math.min(1, star.opacity))})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${Math.max(0, Math.min(1, star.opacity * 0.2))})`;
        ctx.fill();

        // Gentle Parallax Drift
        star.x -= 0.05;
        star.y += 0.02;
        if (star.x < 0) star.x = canvas.width;
        if (star.y > canvas.height) star.y = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [allStarsTwinkle, twinkleProbability, generateStars]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
    />
  );
};
