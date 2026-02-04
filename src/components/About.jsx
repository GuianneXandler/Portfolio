import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <motion.section className="relative z-10 flex flex-col items-center bg-black px-6 py-20" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
      <motion.p className="mb-4 select-none text-sm uppercase tracking-widest text-orange-500" initial={{ y: -25, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.55 }}>AMA College Student</motion.p>
      <motion.h1 className="mb-12 text-center text-6xl font-extrabold tracking-tight text-orange-500 md:text-7xl" initial={{ y: -35, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
        ABOUT <span className="text-orange-600">ME</span>
      </motion.h1>
      <motion.div className="max-w-3xl rounded-xl border border-orange-500/25 bg-black/50 p-8 text-center shadow-xl shadow-orange-500/30 backdrop-blur-sm" initial={{ y: 45, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
        <p className="mb-6 text-lg leading-relaxed text-orange-300">
          I am <strong className="text-orange-400">Guianne Xandler Birondo</strong>, studying at <strong className="text-orange-500">AMA College</strong>. My goal is to grow into a professional frontend developer and contribute to meaningful digital products.
        </p>
        <p className="text-md italic tracking-wide text-orange-400">“Still learning. Always building.”</p>
      </motion.div>
    </motion.section>
  );
}
