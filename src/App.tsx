import Navbar from "./Components/Navbar/Navbar";

import About from "./Components/About/About";
import Projects from "./Components/Projects/Projects";

import Skills from "./Components/Skills/Skills";
import Contact from "./Components/Contact/Contact";
import Hero from "./Components/Hero/Hero";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero/>

      <About />
      <Projects />
      
      <Skills />
      <Contact />
      <Footer/>
    </>
  );
}

export default App;