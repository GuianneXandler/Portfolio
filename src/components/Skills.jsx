import { motion } from "framer-motion";
import { FaReact, FaGithub } from "react-icons/fa";
import {
  SiTailwindcss,
  SiJavascript,
  SiVite,
  SiFramer,
  SiFigma,
} from "react-icons/si";

const skillSet = [
  { name: "React.js", icon: <FaReact size={48} />, level: "Advanced", progress: 85 },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={48} />, level: "Intermediate", progress: 70 },
  { name: "JavaScript", icon: <SiJavascript size={48} />, level: "Advanced", progress: 85 },
  { name: "Vite", icon: <SiVite size={48} />, level: "Intermediate", progress: 60 },
  { name: "Framer Motion", icon: <SiFramer size={48} />, level: "Intermediate", progress: 65 },
  { name: "GitHub", icon: <FaGithub size={48} />, level: "Advanced", progress: 85 },
  { name: "Figma", icon: <SiFigma size={48} />, level: "Intermediate", progress: 70 },
];

export default function SkillsSection() {
  return (
    <motion.section
      className="px-6 py-12 bg-black flex flex-col items-center overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="text-5xl font-extrabold text-orange-500 mb-4"
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Skills & Tools
      </motion.h1>

      <motion.p
        className="text-orange-400 text-center max-w-2xl mb-12"
        initial={{ y: -10, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        My toolkit for building scalable, modern web applications
      </motion.p>

      <div className="w-full overflow-hidden">
        {/* Skills container centered in the middle */}
        <div className="flex gap-8 justify-center items-center flex-wrap">
          {skillSet.map((skill, idx) => (
            <motion.div
              key={idx}
              className="flex flex-col items-center justify-center min-w-[140px] h-28 px-6 py-4 bg-gray-800 rounded-xl shadow-md border-4 border-orange-500 text-orange-300 font-medium text-lg"
              initial={{ opacity: 0, y: 20, rotate: 5 }}
              animate={{
                opacity: 1,
                y: 0,
                rotate: 0,
                transition: {
                  delay: 0.2 * idx,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 300,
                },
              }}
              whileHover={{
                scale: 1.15,
                rotate: -10,
                boxShadow: "0 0 20px rgba(255,153,0,0.4)",
                transition: { duration: 0.3, ease: "ease-out" },
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="mb-2">{skill.icon}</div>

              <p className="text-sm font-semibold">{skill.name}</p>

              <div className="w-full h-2 bg-gray-700 rounded-full mt-2 overflow-hidden">
                <motion.div
                  className="h-2 bg-orange-500 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Custom CSS animations */}
      <style>
        {`
          @keyframes carouselEffect {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .carousel {
            display: flex;
            gap: 3rem;
            animation: carouselEffect 15s ease-in-out infinite;
          }
        `}
      </style>
    </motion.section>
  );
}
