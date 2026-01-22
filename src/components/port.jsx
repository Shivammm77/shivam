import React, { useState } from 'react';
import { Github, Linkedin, Mail, Sun, Moon, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import eventArchImg from "../assets/image.png";
import talktotube from "../assets/talktotube.png"
import d from "../assets/libr.jpeg"
const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(true);

  const profile = {
    name: "Shivam Soni", // [cite: 1]
    email: "sonishivam12356@gmail.com", // 
    github: "https://github.com/Shivammm77", // 
    linkedin: "https://linkedin.com/in/shivam-soni11", // 
    projects: [
      {
        title: "Talk To Tube", // [cite: 17]
        desc: "Engineered a RAG-based video analysis pipeline using Meta Llama 3 8B to extract YouTube transcripts and generate context-aware summaries.", // [cite: 19]
        tech: ["LangChain", "FastAPI", "Llama 3", "Groq"], // [cite: 19]
        github: "https://github.com/Shivammm77/talktotube",
        img: talktotube // Add your image path here
      },
      {
        title: "Event Driven Architecture", // [cite: 11]
        desc: "Designed and implemented an event-driven backend for a food delivery platform using FastAPI and Redis for asynchronous communication.", // [cite: 13]
        tech: ["FastAPI", "Redis", "Postgres", ], // [cite: 13, 16, 9, 8]
        github: "https://github.com/Shivammm77/Event_Architecture_System",
        img: eventArchImg // Add your image path here
      },
      {
        title: "Library AI System", // [cite: 22]
        desc: "Developed a Library Management & AI Recommendation System using FastAPI and Python with secure JWT-based role access control.", // [cite: 24, 25]
        tech: ["FastAPI", "PostgreSQL", "JWT", "Python"], // [cite: 24, 25]
        github: "https://github.com/Shivammm77/Library",
        img: d // Add your image path here
      }
    ]
  };

  return (
    <div className={`${darkMode ? 'bg-[#0F1115] text-white' : 'bg-gray-50 text-slate-900'} min-h-screen p-6 md:p-12 transition-colors duration-300`}>
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <header className="flex justify-between items-start mb-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Hey, I am Shivam</h1>
            
            <div className="flex items-center gap-4 mb-4">
              <a href={profile.linkedin} className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-all border border-white/10"><Linkedin size={20}/></a>
              <a href={profile.github} className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-all border border-white/10"><Github  size={20}/></a>
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 bg-white/5 rounded-lg border border-white/10">
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            <div className="flex items-center gap-2 text-gray-400">
  <Mail size={16} />
  <p className="text-sm">
    Open to backend and AI/ML roles — feel free to reach out via my{" "}
    <span className="underline decoration-blue-500 underline-offset-4">
      sonishivam12356@gmail.com
    </span>.
  </p>
</div>
          </motion.div>

          <a 
            href={`mailto:${profile.email}?subject=Job Opportunity&body=Hi Shivam, I saw your portfolio and...`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold shadow-lg shadow-blue-500/20 transition-all"
          >
            Hire Me
          </a>
        </header>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span>
          OPEN FOR INTERNSHIP & FULL TIME ROLES
        </motion.div>

        <h2 className="text-3xl font-bold mb-8">Things I've made</h2>

        {/* Projects List */}
        <div className="space-y-6">
          {profile.projects.map((project, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.01 }}
              className="group p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row gap-6 relative"
            >
              {/* Image Placeholder */}
              <div className="w-full md:w-64 h-40 bg-zinc-800 rounded-xl overflow-hidden flex items-center justify-center border border-white/5">
                {project.img ? (
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-zinc-600 text-xs font-mono uppercase tracking-widest text-center px-4">Project Preview Image Placeholder</span>
                )}
              </div>

              {/* Project Content */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      {project.title}
                      <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-gray-400">Project</span>
                    </h3>
                    <a href={project.github} className="text-gray-500 hover:text-white transition-colors">
                      <Github size={22} />
                    </a>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {project.desc}
                  </p>
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-white/5 border border-white/5 text-gray-300 rounded text-[10px] font-mono uppercase tracking-wider group-hover:border-blue-500/30 transition-colors">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <footer className="mt-20 py-8 border-t border-white/5 text-center text-gray-600 text-sm">
          Built by Shivam Soni • 2026
        </footer>
      </div>
    </div>
  );
};

export default Portfolio;