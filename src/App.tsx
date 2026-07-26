import { Box } from "@chakra-ui/react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./pages/Home/Hero";
import About from "./pages/Home/About/About";
import Skills from "./pages/Home/Skills/Skills";
import Projects from "./pages/Home/Projects/Projects";

import Experience from "./components/experience/Experience";
import Contact from "./components/contact/Contact";
import BackToTop from "./components/common/BackToTop";

function App() {
  return (
    <Box
      bg="#030712"
      color="white"
      minH="100vh"
      overflowX="hidden"
    >
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </Box>
  );
}

export default App;