// ... (Rest of the Hero.jsx imports)
import { Button } from "@/components/Button";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  ArrowRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { CosmicWeb } from "@/components/ui/cosmic-web";
import { motion } from "framer-motion";
import { StarsBackground } from "@/components/ui/stars-background";
import { ShootingStars } from "@/components/ui/shooting-stars";



const socialLinks = [
  {
    title: "GitHub",
    icon: (
      <Github className="h-full w-full text-neutral-500 dark:text-neutral-300" />
    ),
    href: "https://github.com/amantiwari612",
  },
  {
    title: "LinkedIn",
    icon: (
      <Linkedin className="h-full w-full text-neutral-500 dark:text-neutral-300" />
    ),
    href: "https://linkedin.com/in/aman-tiwari-064a46240",
  },
  {
    title: "Twitter",
    icon: (
      <Twitter className="h-full w-full text-neutral-500 dark:text-neutral-300" />
    ),
    href: "#not-available",
  },
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "GelDB",
  "Redis",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "Jest",
  "Cypress",
  "Figma",
  "Git",
  "GitHub Actions",
];

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#010208] w-full">
      {/* Peaceful Ambient Space Background (Replaces Black Hole) */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <StarsBackground />
        <ShootingStars />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 pt-32 pb-20 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center ">
          {/* left column -Text content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Engineer • Javascript Specialist
              </span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-6">
              <div className="flex flex-col items-start space-y-6">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-4xl md:text-3xl text-muted-foreground font-medium"
                >
                  <span className="wave-hand inline-block mr-2">👋</span>
                  Hey there !
                </motion.h2>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-left"
                >
                  <span className="text-primary mr-3">I'm</span>
                  <span
                    className="bg-gradient-to-r from-primary via-purple-400 to-primary 
    bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(139,92,246,0.5)]"
                  >
                    Aman Tiwari
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed text-left"
                >
                  JavaScript Software Engineer building scalable web and desktop
                  applications using React, Next.js, Vue, Electron, and
                  TypeScript.
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="text-2xl md:text-3xl font-serif italic font-normal text-white"
                >
                  Crafting{" "}
                  <span className="text-primary">digital experiences</span> with
                  precision.
                </motion.h2>
              </div>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap gap-4"
            >
              <a href="#contact">
                <Button size="lg">
                  Contact Me <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <a href="/assets/Resume.pdf" download="Aman_Tiwari_Resume.pdf">
                <AnimatedBorderButton>
                  <Download />
                  Download CV
                </AnimatedBorderButton>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex items-center gap-4 sm:gap-6 flex-nowrap"
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest whitespace-nowrap shrink-0">Follow me:</span>

              <div className="w-fit shrink-0">
                <FloatingDock
                  items={socialLinks}
                  desktopClassName="bg-transparent border-none shadow-none"
                  mobileClassName="bg-transparent border-none shadow-none"
                />
              </div>
            </motion.div>
          </div>
          {/* Right column - Cosmic Web Frameworks Display */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            className="flex justify-center items-center relative w-full h-[500px]"
          >
            <CosmicWeb />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
