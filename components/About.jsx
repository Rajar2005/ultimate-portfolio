"use client";

import { motion } from "framer-motion";
import { FaGraduationCap, FaLaptopCode, FaCode } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-5xl font-black text-center mb-6"
        >
          About <span className="text-cyan-400">Me</span>
        </motion.h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-20 text-lg">
          I am an aspiring Full Stack Developer with a passion for building high-performance, scalable, and visually engaging web applications. My expertise includes Java, React.js, Next.js, JavaScript, HTML, CSS, Tailwind CSS, and MySQL, enabling me to develop modern, responsive, and user-focused digital solutions. I am dedicated to writing clean, maintainable, and efficient code while following industry best practices to ensure quality and performance. I thrive on learning emerging technologies, solving challenging problems, and transforming innovative ideas into impactful applications. With a strong commitment to continuous growth and excellence, I aspire to contribute to forward-thinking organizations and deliver technology solutions that create meaningful value.


        </p>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Education */}

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/20"
          >

            <FaGraduationCap className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-2xl font-bold mb-4">
              Education
            </h3>

            <p className="text-gray-400 leading-8">

              B.Sc Computer Science

              <br /><br />

             Government Arts and Science College, Kovilpatti (Tuticorin)

              <br /><br />

              2022 - 2025

            </p>

          </motion.div>

          {/* Experience */}

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/20"
          >

            <FaLaptopCode className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-2xl font-bold mb-4">
              Experience
            </h3>

            <p className="text-gray-400 leading-8">

              ✔ React Projects

              <br />

              ✔ Next.js Portfolio

              <br />

              ✔ Java Applications

              <br />

              ✔ Responsive Websites

              <br />

              ✔ UI Design

            </p>

          </motion.div>

          {/* Skills */}

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/20"
          >

            <FaCode className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-2xl font-bold mb-4">
              Strengths
            </h3>

            <p className="text-gray-400 leading-8">

              ✔ Problem Solving

              <br />

              ✔ Team Work

              <br />

              ✔ Fast Learner

              <br />

              ✔ Clean UI Design

              <br />

              ✔ Full Stack Development

            </p>

          </motion.div>

        </div>

      </div>
    </section>
  );
}