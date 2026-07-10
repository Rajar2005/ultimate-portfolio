import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-cyan-500/20 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-2xl font-bold text-cyan-400">
          Rama Krishnan
        </h2>

        <p className="text-gray-400 mt-2">
          Software Engineer
        </p>

        <div className="flex justify-center gap-6 mt-6 text-2xl">

          <a
            href="https://github.com/Rajar2005"
            target="_blank"
            className="text-white hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/ramakrishnan-m-b27656373?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            className="text-white hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:yourmail@gmail.com"
            className="text-white hover:text-cyan-400 transition"
          >
            <FaEnvelope />
          </a>

        </div>

        

      </div>
    </footer>
  );
}