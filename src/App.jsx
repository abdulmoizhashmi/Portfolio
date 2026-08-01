import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Services from "./components/services";
import Projects from "./components/projects";
import Contact from "./components/contact";
import Footer from "./components/footer";

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0f172a] text-slate-800 dark:text-white transition-colors duration-300">
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;