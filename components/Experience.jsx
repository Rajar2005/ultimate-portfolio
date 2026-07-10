"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    year: "2022",
    title: "Started with B.Sc Compiuter Science",
    description:
      "Began my journey in software development by learning programming fundamentals and problem-solving.",
  },
  {
    year: "2023",
    title: "Frontend Development",
    description:
      "Learned HTML, CSS, JavaScript and built responsive websites with modern UI principles.",
  },
  {
    year: "2024",
    title: "React & Next.js",
    description:
      "Built multiple projects using React, Next.js, Tailwind CSS and explored backend technologies.",
  },
  {
    year: "2025",
    title: "Full Stack Developer",
    description:
      "Developing production-level projects, AI applications and preparing for software engineering roles.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 bg-gradient-to-b from-slate-950 to-black text-white"
    >
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-16"
      >
        Experience Journey
      </motion.h2>

      <div className="relative max-w-5xl mx-auto">

        {/* Timeline Line */}
        <div className="absolute left-1/2 top-0 h-full w-1 bg-purple-500 transform -translate-x-1/2"></div>

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className={`mb-16 flex ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div className="relative w-full md:w-5/12">

              <div className="bg-slate-900 border border-purple-500 rounded-2xl p-6 shadow-xl hover:shadow-purple-500/40 transition duration-300">

                <span className="text-purple-400 font-bold text-xl">
                  {exp.year}
                </span>

                <h3 className="text-2xl font-semibold mt-2">
                  {exp.title}
                </h3>

                <p className="text-gray-300 mt-3 leading-relaxed">
                  {exp.description}
                </p>

              </div>

              <div className="hidden md:block absolute top-8 -right-8 w-5 h-5 rounded-full bg-purple-500 border-4 border-black"></div>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}