import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navigation from "./components/Navigation.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Project from "./components/Project.jsx";
import Reviews from "./components/Reviews.jsx";
import ReviewsDetails from "./components/ReviewsDetails.jsx";
import Contact from "./components/Contact.jsx";  // Importing the Contact component

function App() {
  const location = useLocation();

  return (
    <>
      <Navigation />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Project />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/reviews/:id" element={<ReviewsDetails />} />
          <Route path="/contact" element={<Contact />} /> {/* Added the Contact Route here */}
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
