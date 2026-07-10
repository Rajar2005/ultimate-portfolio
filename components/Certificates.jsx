"use client";

import { motion } from "framer-motion";

const certificates = [
  {
    title: "NPTEL - Programming in Java",
    issuer: "NPTEL",
    year: "2024",
    link: "#",
  },
  {
    title: "AWS Cloud Foundation",
    issuer: "AWS Academy",
    year: "2025",
    link: "#",
  },
  {
    title: "React & Next.js",
    issuer: "Udemy",
    year: "2025",
    link: "#",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="py-20 px-6 bg-black text-white"
    >
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center mb-14"
      >
        Certificates
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10, scale: 1.03 }}
            className="bg-slate-900 border border-purple-500 rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-semibold">{cert.title}</h3>

            <p className="text-purple-400 mt-2">{cert.issuer}</p>

            <p className="text-gray-400 mt-2">{cert.year}</p>

            <a
              href={cert.link}
              target="_blank"
              className="inline-block mt-5 text-purple-400 hover:text-purple-300"
            >
              View Certificate →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}