import React, { useState, useEffect, lazy, Suspense } from "react";
import Preloader from "./components/preloader/Preloader";
import Navbar from "./components/navbar/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Techstack from "./components/TechStack/Techstack";
import Footer from "./components/footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import { ThemeContext } from "./Context/theme";
import { Container } from "react-bootstrap";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation,
} from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

const PortfolioEditor = import.meta.env.DEV
  ? lazy(() => import("./components/Editor/PortfolioEditor"))
  : null;

function SinglePagePortfolio({ initialSection, isLoading }) {
  const location = useLocation();

  useEffect(() => {
    if (isLoading) return;

    const targetId =
      initialSection || (location.hash ? location.hash.replace("#", "") : "");

    if (!targetId || targetId === "home") {
      if (initialSection === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const rafId = requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [initialSection, location.hash, isLoading]);

  return (
    <main className="single-page-main">
      <section id="home" className="portfolio-section">
        <Home />
      </section>

      <section id="about" className="portfolio-section">
        <About />
      </section>

      <section id="experience" className="portfolio-section">
        <Experience />
      </section>

      <section id="projects" className="portfolio-section">
        <Projects />
      </section>

      <section id="techstack" className="portfolio-section techstack-section">
        <Container fluid className="techstack-container">
          <Container>
            <Techstack />
          </Container>
        </Container>
      </section>

      <ScrollToTop />
    </main>
  );
}

function App() {
  const [load, upadateLoad] = useState(true);
  const [{ themename }] = React.useContext(ThemeContext);

  useEffect(() => {
    const timer = setTimeout(() => {
      upadateLoad(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`${themename} app`}>
      <Router>
        <Preloader load={load} />
        <div className="App" id={load ? "no-scroll" : "scroll"}>
          <Navbar isLoading={load} />
          <Routes>
            <Route path="/" element={<SinglePagePortfolio isLoading={load} />} />
            <Route
              path="/about"
              element={<SinglePagePortfolio initialSection="about" isLoading={load} />}
            />
            <Route
              path="/About"
              element={<SinglePagePortfolio initialSection="about" isLoading={load} />}
            />
            <Route
              path="/experience"
              element={<SinglePagePortfolio initialSection="experience" isLoading={load} />}
            />
            <Route
              path="/project"
              element={<SinglePagePortfolio initialSection="projects" isLoading={load} />}
            />
            <Route
              path="/projects"
              element={<SinglePagePortfolio initialSection="projects" isLoading={load} />}
            />
            <Route
              path="/TechStack"
              element={<SinglePagePortfolio initialSection="techstack" isLoading={load} />}
            />
            <Route
              path="/techstack"
              element={<SinglePagePortfolio initialSection="techstack" isLoading={load} />}
            />
            {import.meta.env.DEV && PortfolioEditor && (
              <Route
                path="/editor"
                element={
                  <Suspense fallback={null}>
                    <PortfolioEditor />
                  </Suspense>
                }
              />
            )}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </div>
  );
}

export default App;
