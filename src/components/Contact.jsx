import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from "react-icons/fa";

const contactItems = [
  { icon: <FaEnvelope size={28} />, label: "Email", value: "guiannexandlergarcia@gmail.com", href: "guianmnexandlergarcia@gmail.com" },
  { icon: <FaPhone size={28} />, label: "Phone", value: "+639565396269", href: "tel:+639565396269" },
  { icon: <FaLinkedin size={28} />, label: "LinkedIn", value: "linkedin.com/in/guiannexandler", href: "https://linkedin.com/in/guiannexandler" },
  { icon: <FaGithub size={28} />, label: "GitHub", value: "github.com/guiannexandler", href: "https://github.com/guiannexandler" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="bg-black text-white flex flex-col items-center px-6 py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <motion.h2
        className="text-4xl font-bold text-center mb-4 text-orange-500"
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Let's collaborate on your next project!
      </motion.h2>

      <motion.h1
        className="font-extrabold text-6xl mb-12 text-center tracking-wide text-orange-600"
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        LET'S CONNECT
      </motion.h1>

      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {contactItems.map((c) => (
          <motion.a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            className="flex flex-col items-center p-6 bg-black rounded-xl border border-orange-700 shadow-md transition"
            whileHover={{
              scale: 1.08,
              borderColor: "#f97316",
              boxShadow: "0 0 25px rgba(249,115,22,0.35)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.div
              className="text-orange-500 mb-4"
              whileHover={{ rotate: 8 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {c.icon}
            </motion.div>
            <h3 className="font-bold text-xl text-white">{c.label}</h3>
            <p className="text-orange-300 mt-2 text-center">{c.value}</p>
          </motion.a>
        ))}
      </motion.div>
    </motion.section>
  );
}
