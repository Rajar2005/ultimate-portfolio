"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24 px-6 lg:px-20 relative"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
            className="text-cyan-400 text-xl mb-6"
          >
            👋 Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
            className="text-6xl lg:text-8xl font-black leading-tight"
          >
            <span className="text-white">
              Rama
            </span>

            <br />

            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Krishnan
            </span>
          </motion.h1>

          
          <div className="text-2xl lg:text-4xl font-bold mt-8 h-14 text-cyan-400">
 Software Engineer
</div>
         

          <p className="text-gray-400 text-lg leading-9 mt-8 max-w-xl">
            Im eager to learn and work on challenging projects that push the boundaries of my skills. I am passionate about creating innovative solutions and contributing to the tech community.
          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="#projects"
              className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition text-black font-bold flex items-center gap-3 shadow-lg shadow-cyan-500/30"
            >
              View Projects
              <FaArrowRight />
            </a>

            <a
              href="/ram.pdf"
              target="_blank"
              className="px-8 py-4 rounded-xl border border-cyan-500 hover:bg-cyan-500/10 transition text-white font-bold flex items-center gap-3"
            >
              <FaDownload />
              Resume
            </a>

          </div>

          {/* Social */}

          <div className="flex gap-6 mt-10 text-3xl">

            <a
              href="https://github.com/Rajar2005"
              target="_blank"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/ramakrishnan-m-b27656373"
              target="_blank"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

          </div>

          {/* Stats */}

          

        </div>

        {/* RIGHT */}

        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
          className="flex justify-center"
        >

          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-cyan-500 blur-[120px] opacity-40"></div>

            <div className="relative w-[340px] h-[340px] lg:w-[460px] lg:h-[460px] rounded-full border-[8px] border-cyan-400 overflow-hidden shadow-[0_0_60px_#06b6d4]">

              <Image
                src="/Photo.jpg"
                alt="Rama Krishnan"
                fill
                className="object-cover"
                priority
              />

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}