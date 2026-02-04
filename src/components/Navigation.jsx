import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Reviews", path: "/reviews" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-black shadow-md shadow-orange-900 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
        <div className="text-2xl font-bold text-orange-600">
          {location.pathname !== "/" && <Link to="/">Home</Link>}
        </div>
        <div className="flex space-x-6">
          {navLinks.map((link) => (
            <motion.div key={link.name} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Link
                to={link.path}
                className={`text-gray-300 hover:text-orange-500 transition-colors duration-300 ${
                  location.pathname === link.path ? "text-orange-500 font-semibold" : ""
                }`}
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </nav>
  );
}
