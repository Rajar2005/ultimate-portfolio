"use client";

import { motion } from "framer-motion";
import {
  FaReact,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiMysql,
} from "react-icons/si";

const skills = [
  {
    name: "React",
    icon: <FaReact className="text-cyan-400 text-6xl" />,
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="text-white text-6xl" />,
  },
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-yellow-400 text-6xl" />,
  },
  {
    name: "Java",
    icon: <FaJava className="text-red-400 text-6xl" />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-sky-400 text-6xl" />,
  },
  {
    name: "MySQL",
    icon: <SiMysql className="text-blue-400 text-6xl" />,
  },
  {
    name: "HTML",
    icon: <FaHtml5 className="text-orange-500 text-6xl" />,
  },
  {
    name: "CSS",
    icon: <FaCss3Alt className="text-blue-500 text-6xl" />,
  },
  {
    name: "Git",
    icon: <FaGitAlt className="text-orange-400 text-6xl" />,
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-white text-6xl" />,
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 px-6 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-center text-5xl font-black mb-5">
          My <span className="text-cyan-400">Skills</span>
        </h2>

        <p className="text-center text-gray-400 mb-20 text-lg">
          Technologies I use to build modern web applications.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={index}
              whileHover={{
                y: -12,
                scale: 1.05,
              }}
              transition={{
                duration: .3,
              }}
              className="bg-white/5 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col items-center justify-center hover:shadow-[0_0_40px_#06b6d4] transition"
            >

              {skill.icon}

              <h3 className="mt-6 text-xl font-bold">
                {skill.name}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}