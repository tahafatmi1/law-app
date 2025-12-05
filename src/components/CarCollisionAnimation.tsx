import React from "react";

const CarCollisionAnimation: React.FC = () => {
  return (
    <div className="relative w-full h-64 xl:h-80 overflow-hidden pointer-events-none">
      <svg
        viewBox="0 0 800 300"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="car1" className="animate-car-left">
          <rect x="50" y="150" width="120" height="60" rx="8" fill="hsl(var(--accent))" />
          <rect x="60" y="130" width="100" height="40" rx="6" fill="hsl(var(--accent))" opacity="0.8" />
          <circle cx="80" cy="220" r="18" fill="hsl(var(--foreground))" />
          <circle cx="140" cy="220" r="18" fill="hsl(var(--foreground))" />
          <circle cx="80" cy="220" r="10" fill="hsl(var(--muted))" />
          <circle cx="140" cy="220" r="10" fill="hsl(var(--muted))" />
          <rect x="70" y="140" width="30" height="25" rx="3" fill="hsl(var(--background))" opacity="0.6" />
          <rect x="110" y="140" width="40" height="25" rx="3" fill="hsl(var(--background))" opacity="0.6" />
        </g>

        <g id="car2" className="animate-car-right">
          <rect x="630" y="150" width="120" height="60" rx="8" fill="hsl(var(--primary))" />
          <rect x="640" y="130" width="100" height="40" rx="6" fill="hsl(var(--primary))" opacity="0.8" />
          <circle cx="660" cy="220" r="18" fill="hsl(var(--foreground))" />
          <circle cx="720" cy="220" r="18" fill="hsl(var(--foreground))" />
          <circle cx="660" cy="220" r="10" fill="hsl(var(--muted))" />
          <circle cx="720" cy="220" r="10" fill="hsl(var(--muted))" />
          <rect x="650" y="140" width="40" height="25" rx="3" fill="hsl(var(--background))" opacity="0.6" />
          <rect x="700" y="140" width="30" height="25" rx="3" fill="hsl(var(--background))" opacity="0.6" />
        </g>

        <g id="impact" className="animate-impact" opacity="0">
          <circle cx="400" cy="180" r="30" fill="hsl(var(--accent))" opacity="0.3" />
          <circle cx="400" cy="180" r="20" fill="hsl(var(--accent))" opacity="0.5" />
          <circle cx="400" cy="180" r="10" fill="hsl(var(--accent))" opacity="0.7" />
        </g>
      </svg>

      <style>{`
        @keyframes carLeft {
          0% {
            transform: translateX(0);
          }
          45% {
            transform: translateX(280px);
          }
          55% {
            transform: translateX(280px);
          }
          100% {
            transform: translateX(280px);
          }
        }

        @keyframes carRight {
          0% {
            transform: translateX(0);
          }
          45% {
            transform: translateX(-280px);
          }
          55% {
            transform: translateX(-280px);
          }
          100% {
            transform: translateX(-280px);
          }
        }

        @keyframes impact {
          0% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(1.5);
          }
          100% {
            opacity: 0;
            transform: scale(2);
          }
        }

        .animate-car-left {
          animation: carLeft 4s ease-in-out infinite;
        }

        .animate-car-right {
          animation: carRight 4s ease-in-out infinite;
        }

        .animate-impact {
          animation: impact 0.5s ease-out 1.8s infinite;
        }
      `}</style>
    </div>
  );
};

export default CarCollisionAnimation;
