import React, { useEffect, useState, useRef } from "react";

export const ShootingStars = ({
  minDelay = 1000,
  maxDelay = 3000,
  starColor = "#00f3ff",
  trailColor = "transparent",
  starWidth = 30,
  starHeight = 4,
  className = ""
}) => {
  const [star, setStar] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const createStar = () => {
      if (!containerRef.current) return;
      const { width, height } = containerRef.current.getBoundingClientRect();
      const newStar = {
        id: Date.now(),
        x: Math.random() * width * 1.5 - width * 0.25,
        y: Math.random() * height * 0.5, // Start somewhat universally high
        angle: Math.random() * 25 + 10,  // Angle downwards
        speed: Math.random() * 15 + 1,
        length: Math.random() * 200 + 100,
      };
      setStar(newStar);

      const delay = Math.random() * (maxDelay - minDelay) + minDelay;
      setTimeout(createStar, delay);
    };

    const initialDelay = Math.random() * (maxDelay - minDelay) + minDelay;
    const timeout = setTimeout(createStar, initialDelay);

    return () => clearTimeout(timeout);
  }, [maxDelay, minDelay]);

  return (
    <div ref={containerRef} className={`absolute inset-0 w-full h-full overflow-hidden pointer-events-none ${className}`}>
      {star && (
        <svg
          key={star.id}
          className="absolute"
          style={{
            top: `${star.y}px`,
            left: `${star.x}px`,
            width: `${star.length}px`,
            height: `${starHeight}px`,
            transform: `rotate(${star.angle}deg)`,
            transformOrigin: "top left",
            animation: "shooting-star 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards",
          }}
        >
          <defs>
            <linearGradient id={`gradient-${star.id}`} x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={starColor} stopOpacity="1" />
              <stop offset="20%" stopColor={starColor} stopOpacity="0.8" />
              <stop offset="100%" stopColor={trailColor} stopOpacity="0" />
            </linearGradient>
            <filter id={`glow-${star.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <rect
            width={star.length}
            height={starHeight}
            fill={`url(#gradient-${star.id})`}
            rx={starHeight / 2}
            filter={`url(#glow-${star.id})`}
          />
        </svg>
      )}
      <style>{`
        @keyframes shooting-star {
          0% {
            transform: rotate(${star?.angle}deg) translateX(0);
            opacity: 1;
          }
          60% {
            opacity: 1;
          }
          100% {
            transform: rotate(${star?.angle}deg) translateX(${star?.speed * 40}px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};
