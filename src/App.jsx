
import styles from "./App.module.css";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Experience from "./components/Experience/Experience";
import Hero from "./components/Hero/Hero";
import Navbar from './components/Navbar/Navbar';
import Projects from "./components/Projects/Projects";
import Research from "./components/Research/Research";
import WorkExperience from "./components/WorkExperience/WorkExperience";

function App() {
  return (
  <div className={styles.App}>
    <Navbar />
    <Hero />
    <About />
    <WorkExperience />
    <Experience />
    <Research />
    <Projects />
    <Contact />
  </div>
  );
}

export default App;
