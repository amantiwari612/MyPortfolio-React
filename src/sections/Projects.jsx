import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { StarsBackground } from "@/components/ui/stars-background";
import { Animated3DCard } from "@/components/ui/3d-card";
import { Button } from "@/components/Button";

const projectList = [
  {
    title: "VideoTube",
    description:
      "VideoTube is a full-stack video streaming web application where users can upload, watch, and manage videos similar to a simplified video platform. The application provides secure authentication, video uploads, and a responsive frontend interface.",
    image: "/assets/projects/VideoTube.jpg",
    tags: ["React", "Node", "MongoDB", "Express", "Multer", "Redux", "JWT"],
    github: "https://github.com/amantiwari612/VideoTube",
    live: "https://video-tube-amantiwari612.vercel.app/",
    category: "Web App",
  },
  {
    title: "Expense Tracker",
    description:
      "To Track the Daily expenses along with the categories which locate the expenses in it. This template should help get you started developing with Vue 3 in Vite.",
    image: "/assets/projects/ExpenseTracker-Dashboard.png",
    tags: ["Vue", "Vite", "Tailwind"],
    github: "https://github.com/amantiwari612/Expense-Tracker",
    live: "https://expense-tracker-amantiwari612.vercel.app/",
    category: "Web App",
  }
];

// ✅ Move ProjectCard OUTSIDE
const ProjectCard = ({ project, idx }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--x", `${x}px`);
    cardRef.current.style.setProperty("--y", `${y}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: idx * 0.15 }}
      onMouseMove={handleMouseMove}
    >
      <Animated3DCard>
        <div
          ref={cardRef}
          className="group relative glass rounded-3xl overflow-hidden border border-white/10 hover:border-primary/50 transition-colors duration-500 h-full flex flex-col"
        >
          {/* Spotlight */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(0,243,255,0.15)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Image */}
          <div className="relative h-64 overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#010208] via-transparent to-transparent opacity-80" />

            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-xs text-white/80 font-medium">
              {project.category}
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-4 flex-grow flex flex-col">
            <div className="flex justify-between items-start">
              <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <div className="flex items-center gap-3">
                <a href={project.github}>
                  <Github size={18} />
                </a>
                <a href={project.live}>
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>

            <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto pt-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase px-2 py-0.5 rounded bg-primary/5 border border-primary/20 text-primary/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Animated3DCard>
    </motion.div>
  );
};

// ✅ Single correct Projects component
export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden w-full bg-[#010208]">
      <div className="absolute inset-0 z-0 opacity-40">
        <StarsBackground starDensity={0.0001} maxTwinkleSpeed={2} />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Experimental{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                Creations
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projectList.map((project, idx) => (
            <ProjectCard key={idx} project={project} idx={idx} />
          ))}
        </div>

        {/* Button */}
        <div className="mt-24 text-center">
          <Button size="lg" className="rounded-full px-12">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};