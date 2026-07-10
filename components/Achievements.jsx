"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "10+",
    title: "Projects",
  },
  {
    number: "300+",
    title: "Coding Problems",
  },
  {
    number: "5+",
    title: "Certificates",
  },
  {
    number: "100%",
    title: "Passion",
  },
];

export default function Achievements() {
  return (
    <section className="py-20 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: .6 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Achievements
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item,index)=>(
            <motion.div
              key={index}
              whileHover={{ scale:1.05 }}
              className="rounded-2xl bg-slate-900 border border-purple-500 p-8 text-center shadow-lg hover:shadow-purple-500/30 transition"
            >
              <h3 className="text-5xl font-bold text-purple-400">
                {item.number}
              </h3>

              <p className="mt-4 text-lg text-gray-300">
                {item.title}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}