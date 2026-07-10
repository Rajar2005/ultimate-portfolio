"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

export default function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      const result = await emailjs.sendForm(
        "service_ftyd7fa",          // Your Service ID
        "template_ojes585",     // 👈 Replace with your new Template ID
        form.current,
        "z3cC5MBEJpeR_QfNz"          // Your Public Key
      );

      console.log("SUCCESS:", result);

      setStatus("✅ Message Sent Successfully!");
      form.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      console.error("Status:", error?.status);
      console.error("Text:", error?.text);

      setStatus(
        `❌ ${error?.text || "Failed to send message. Please try again."}`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-black text-white"
    >
      <div className="max-w-3xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12"
        >
          Contact <span className="text-cyan-400">Me</span>
        </motion.h2>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:border-cyan-400 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:border-cyan-400 outline-none"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:border-cyan-400 outline-none"
          />

          <textarea
            name="message"
            rows={6}
            placeholder="Your Message"
            required
            className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:border-cyan-400 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 py-4 rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p className="text-center mt-4 text-lg">
              {status}
            </p>
          )}
        </form>

      </div>
    </section>
  );
}