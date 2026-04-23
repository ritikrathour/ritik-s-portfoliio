import Footer from "./layouts/Footer";
import "./index.css";
import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Header from "./layouts/Header";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import { useEffect, useState } from "react";
const App = () => {
  let [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check if scrolled down
      if (window.scrollY > 0) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    };

    // 1. Add listener on mount
    window.addEventListener("scroll", handleScroll);

    // 2. Cleanup listener on unmount to avoid memory leaks
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scroll]); // Empty array ensures this setup only runs once

  return (
    <>
      <header
        className={`header border-emerald-500/20 bg-[#0a0a0f]/95 backdrop-blur-xl ${scroll ? "h-20" : "h-[122px]"}`}
      >
        <Header />
      </header>
      {/* main */}
      <main className="px-[34px] dark:bg-black pt-16! md:pt-[0px]!">
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<About />} path="/about" />
          <Route element={<Projects />} path="/projects" />
          <Route element={<Resume />} path="/resume" />
          <Route element={<Contact />} path="/contact" />
        </Routes>
      </main>
      <footer className="dark:bg-black backdrop-blur-xl border-t border-emerald-500/20">
        <Footer />
      </footer>
      {/* fooler */}
    </>
  );
};
export default App;
