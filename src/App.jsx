import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Hero from "./pages/hero";
import About from "./pages/about";
import Experience from "./pages/experience";
import TechStack from "./pages/techstack";
import WhatIDo from "./pages/whatido";
import Contact from "./pages/contact";
import Projects from "./pages/project";


function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 ease-in-out">
      <Navbar />
      <Hero />
      <About/>
      <Experience/>
      <TechStack/>
      <WhatIDo/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;