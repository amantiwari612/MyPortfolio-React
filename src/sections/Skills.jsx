import React from "react";
import { motion } from "framer-motion";
import {
  IconBrandHtml5,
  IconBrandCss3,
  IconBrandJavascript,
  IconBrandTypescript,
  IconBrandReact,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandGraphql,
  IconBrandMongodb,
  IconBrandDocker,
  IconBrandAws,
  IconBrandTailwind,
  IconBrandPrisma,
  IconBrandCypress,
  IconBrandFigma,
  IconBrandGit,
  IconBrandGithub,
  IconBrandVercel,
  IconBrandRedux,
  IconBrandVue,
} from "@tabler/icons-react";
import { Database, TestTube, Server, Beaker, FlaskConical } from "lucide-react";

import { StarsBackground } from "@/components/ui/stars-background";

export const allSkills = [
  { name: "HTML5", icon: <IconBrandHtml5 className="w-12 h-12" /> },
  { name: "CSS3", icon: <IconBrandCss3 className="w-12 h-12" /> },
  { name: "JavaScript", icon: <IconBrandJavascript className="w-12 h-12" /> },
  { name: "TypeScript", icon: <IconBrandTypescript className="w-12 h-12" /> },
  { name: "React", icon: <IconBrandReact className="w-12 h-12" /> },
  { name: "Next.js", icon: <IconBrandNextjs className="w-12 h-12" /> },
  { name: "Vue", icon: <IconBrandVue className="w-12 h-12" /> },
  { name: "Redux", icon: <IconBrandRedux className="w-12 h-12" /> },

  { name: "Node.js", icon: <IconBrandNodejs className="w-12 h-12" /> },
  { name: "Express", icon: <Server className="w-12 h-12" /> },
  { name: "Feathers.js", icon: <Server className="w-12 h-12" /> },

  { name: "GraphQL", icon: <IconBrandGraphql className="w-12 h-12" /> },
  { name: "MongoDB", icon: <IconBrandMongodb className="w-12 h-12" /> },
  { name: "PostgreSQL", icon: <Database className="w-12 h-12" /> },
  { name: "Redis", icon: <Database className="w-12 h-12" /> },

  { name: "Docker", icon: <IconBrandDocker className="w-12 h-12" /> },
  { name: "AWS", icon: <IconBrandAws className="w-12 h-12" /> },
  { name: "Vercel", icon: <IconBrandVercel className="w-12 h-12" /> },

  { name: "Tailwind", icon: <IconBrandTailwind className="w-12 h-12" /> },
  { name: "Prisma", icon: <IconBrandPrisma className="w-12 h-12" /> },

  { name: "Jest", icon: <TestTube className="w-12 h-12" /> },
  { name: "Mocha", icon: <FlaskConical className="w-12 h-12" /> },
  { name: "Chai", icon: <Beaker className="w-12 h-12" /> },

  { name: "Git", icon: <IconBrandGit className="w-12 h-12" /> },
  { name: "GitHub", icon: <IconBrandGithub className="w-12 h-12" /> },

  { name: "Figma", icon: <IconBrandFigma className="w-12 h-12" /> },
];

export const Skills = () => {
  return (
    <section
      id="skills"
      className="py-22 relative overflow-hidden bg-[#020617] border-t border-primary/10 w-full"
    >
      <div className="absolute inset-0 z-0 opacity-70">
        <StarsBackground starDensity={0.00015} maxTwinkleSpeed={3} />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10 w-full">
        {/* Heading */}
        <div className="text-center mb-20 text-white">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Professional{" "}
            <span className="text-secondary drop-shadow-[0_0_20px_rgba(176,38,255,0.6)]">
              Skillset
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg font-serif italic"
          >
            Crafting scalable apps with modern technologies
          </motion.p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8 max-w-6xl mx-auto">
          {allSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.01,
                duration: 0.2,
              }}
              whileHover={{ scale: 1.08 }}
              className="group relative aspect-square min-h-[120px] md:min-h-[140px] rounded-2xl flex flex-col items-center justify-center cursor-pointer overflow-hidden border border-secondary/20 hover:border-secondary transition-all duration-300 backdrop-blur-xl bg-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
            >
              {/* Floating Animation */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3 + index * 0.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {/* ICON */}
                <div className="text-white drop-shadow-[0_0_20px_rgba(0,243,255,0.6)] group-hover:scale-110 transition duration-300">
                  {React.cloneElement(skill.icon, {
                    className: "w-14 h-14 md:w-16 md:h-16",
                  })}
                </div>
              </motion.div>

              {/* Hover Background Glow */}
              <div className="absolute inset-0 bg-secondary/90 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />

              {/* Hover Text */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 z-10">
                <span className="text-base md:text-lg font-semibold tracking-wide text-secondary-foreground text-center px-2">
                  {skill.name}
                </span>
              </div>

              {/* Glow Pulse Ring */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none border border-white/20 shadow-[0_0_25px_rgba(0,243,255,0.5)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
