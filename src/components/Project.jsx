import { motion } from "framer-motion";
import { image } from "framer-motion/client";

const projectList = [
  {
    id: 1,
    title: "Travelers Brochure",
    description: "To make booking easier and speed up their travel.",
    tech: ["Framer", "Figma"],
    link: "https://cyan-permission-379420.framer.app/",
    image: "https://imgs.search.brave.com/X2QoooGogCHutNho5PQWolNIRExqtrogxVkvc13Pkvo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91c2Fn/aWYuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy9naWZzL2dsb2Jl/LTQzLmdpZg.gif"
  },
  {
    id: 2,
    title: "Movie Website",
    description: "We created a website similar to Xprime for movies.",
    tech: ["Framer", "Figma"],
    link: "https://xx-cena.framer.website/?editSite",
    image: "https://imgs.search.brave.com/W3O54X4-899gTZafp7Y9uhGYEVjCmcakOYqf2iVnnZs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9naWZk/Yi5jb20vaW1hZ2Vz/L2hpZ2gvZGVtb24t/c2xheWVyLWhhc2hp/cmEtOTZ2ajRqYTR1/MXR6M204bC5naWY.gif"
  },
  {
    id: 3,
    title: "F1 cards store",
    description: "Formula 1 trading cards, and they release official F1 collections each year.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    link: "https://example.com",
    image: "https://imgs.search.brave.com/DWLCu1cWjpyNY6aYsKagRsKYML6zkuyZDVhVKrvv-F4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YTEuZ2lwaHkuY29t/L21lZGlhL3YxLlky/bGtQVGM1TUdJM05q/RXhjalo1TVRGNU9Y/Sm5OWHA1Y2pRNU4y/TTRZbVp5YjNsaGJH/bzRlRGM1TTJvMU1u/b3hZbTUyZENabGNE/MTJNVjluYVdaelgz/TmxZWEpqYUNaamRE/MW4vTEVlWjd2SHNj/d0tFSElGdVNpLzIw/MC5naWY.gif"
  }
];

export default function ProjectsSection() {
  return (
    <motion.section
      className="px-6 py-12 bg-black flex flex-col items-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-5xl font-extrabold text-orange-500 mb-4">Featured Projects</h1>
      <p className="text-orange-300 text-center max-w-2xl mb-12">
        A diverse portfolio of apps demonstrating practical, scalable web development skills
      </p>

      <div className="w-full max-w-6xl grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectList.map((proj) => (
          <motion.a
            key={proj.id}
            href={proj.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-black rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 overflow-hidden"
            whileHover={{ scale: 1.03 }}
          >
            {proj.video ? (
              <video src={proj.video} autoPlay loop muted className="w-full h-64 object-cover" />
            ) : (
              <img src={proj.image} alt={proj.title} className="w-full h-64 object-cover" />
            )}

            <div className="p-6">
              <h2 className="text-2xl font-bold text-orange-500 mb-2">{proj.title}</h2>
              <p className="text-orange-300 mb-4">{proj.description}</p>
              <div className="flex flex-wrap gap-2">
                {proj.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-black border border-orange-500 text-orange-400 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </motion.section>
  );
}
