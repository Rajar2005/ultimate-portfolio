"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "E-Commerce Website",
    description:
      "A modern e-commerce platform with product browsing, shopping cart, responsive UI, and secure authentication.",
    tech: ["Next.js", "React", "Tailwind CSS", "Firebase"],
    github: "https://github.com/Rajar2005",
    demo: "#",
  },
  {
    title: "Task Management System",
    description:
      "A productivity application that helps users manage tasks with CRUD operations, status tracking, and an intuitive dashboard.",
    tech: ["React", "JavaScript", "Node.js", "MongoDB"],
    github: "https://github.com/Rajar2005",
    demo: "#",
  },
  {
    title: "Movie Explorer",
    description:
      "A responsive movie discovery application that fetches real-time movie information using a public API with search and filtering.",
    tech: ["React", "API", "Tailwind CSS"],
    github: "https://github.com/Rajar2005",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-gradient-to-b from-gray-950 to-black text-white"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          My <span className="text-cyan-400">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-lg hover:border-cyan-400 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-5 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded-full text-sm border border-cyan-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-gray-800 hover:bg-cyan-500 px-4 py-2 rounded-lg transition"
                >
                  <FaGithub />
                  Code
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-cyan-400 hover:bg-cyan-500 px-4 py-2 rounded-lg transition"
                >
                  <FaExternalLinkAlt />
                  Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}