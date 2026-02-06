import React, { useContext, useState, useEffect } from "react"; 
import { ThemeContext } from "./context/ThemeContext";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Projects from "./components/Projects/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Footer from "./components/Footer/Footer";
import Skills from "./components/Skills/Skills";

function App() {
  const { dark } = useContext(ThemeContext);

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  return (
    <div>
      <Navbar />
      <Hero />
      <Skills/>
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
