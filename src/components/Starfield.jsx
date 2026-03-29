import { StarsBackground } from "./ui/stars-background";
import { ShootingStars } from "./ui/shooting-stars";

export const Starfield = () => {
  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden bg-[#030614]">
      {/* Cool deep purple/blue gradient from Aceternity themes */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-background to-background" />
      
      <StarsBackground 
        starDensity={0.0003} 
        allStarsTwinkle={true} 
        twinkleProbability={0.8}
        minTwinkleSpeed={0.2}
        maxTwinkleSpeed={0.8}
      />
      <ShootingStars 
        starColor="#00f3ff" 
        trailColor="#b026ff" 
        minDelay={1500}
        maxDelay={3500}
      />
    </div>
  );
};
