import React from "react";
import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import About from "./component/About";
import Skills from "./component/Skills";
import Education from "./Education";
import Projects from "./Projects";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

const App = () => {
  return (
    <div className="scroll-smooth bg-white text-sky-800">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
