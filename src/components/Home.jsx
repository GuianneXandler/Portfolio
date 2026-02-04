import { motion } from "framer-motion";
import profileImage from "../assets/h2.jpg"; 
import AboutSection from "../components/About.jsx"; 
import SkillsSection from "../components/Skills.jsx"; 
import ProjectSection from "../components/Project.jsx"; 
import ReviewsSection from "../components/Reviews.jsx"; 
import ContactSection from "../components/Contact.jsx"; 

export default function HomePage() {
  return (
    <motion.div className="bg-black text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      <section className="text-center flex flex-col items-center justify-center px-6 py-20">
        <motion.img src={profileImage} alt="Guianne Xandler Birondo" className="mx-auto rounded-full border-4 border-orange-500 mb-6 w-44 h-44 object-cover" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.8 }} />
        <motion.h1 className="text-6xl md:text-7xl font-extrabold text-white mb-4 tracking-tight" initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>Guianne Xandler Birondo</motion.h1>
        <motion.p className="text-xl md:text-2xl text-orange-500 mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>Aspiring Web Developer | Student & Learner</motion.p>
        <motion.p className="text-orange-300 max-w-2xl text-lg leading-relaxed mb-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
         Constantly learning and evolving to build innovative web solutions that make a difference. Committed to growing as a developer by learning new skills and creating meaningful web projects.
        </motion.p>
      </section>

      <AboutSection />
      <SkillsSection />
      <ProjectSection />
      <ReviewsSection />
      <ContactSection />
    </motion.div>
  );
}
