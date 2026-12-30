import React, { useContext, useEffect, useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import { ThemeContext } from "../../Context/theme";
import Container from "react-bootstrap/Container";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./navbar.css";
import data from "../../data.json";

const SECTION_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "techstack", label: "TechStack" },
];

function NavBar({ isLoading }) {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [{ themename, toggeltheme }] = useContext(ThemeContext);
  const location = useLocation();
  const navigate = useNavigate();

  const isEditorPage = location.pathname === "/editor";

  useEffect(() => {
    const body = document.body;
    const toggle = document.querySelector(".toggle-inner");
    if (themename === "dark") {
      body.classList.add("dark-mode");
      toggle?.classList.add("toggle-active");
    } else {
      body.classList.remove("dark-mode");
      toggle?.classList.remove("toggle-active");
    }
  }, [themename]);

  useEffect(() => {
    const scrollHandler = () => {
      updateNavbar(window.scrollY >= 20);

      if (isEditorPage || isLoading) return;

      const scrollPosition = window.scrollY + 140;
      let current = "home";

      for (const { id } of SECTION_LINKS) {
        const section = document.getElementById(id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= scrollPosition) {
          current = id;
        }
      }

      // Highlight the last section only when the page is genuinely scrollable and at the bottom
      const docHeight = document.documentElement.scrollHeight;
      if (
        docHeight > window.innerHeight + 100 &&
        window.innerHeight + window.scrollY >= docHeight - 40
      ) {
        current = SECTION_LINKS[SECTION_LINKS.length - 1].id;
      }

      setActiveSection(current);
    };

    if (!isLoading && !isEditorPage) {
      const hashId = location.hash ? location.hash.replace("#", "") : "";
      if (hashId && SECTION_LINKS.some((s) => s.id === hashId)) {
        setActiveSection(hashId);
      } else {
        scrollHandler();
      }
    }

    window.addEventListener("scroll", scrollHandler, { passive: true });
    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, [isEditorPage, isLoading, location.hash, location.pathname]);

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    updateExpanded(false);

    if (isEditorPage) {
      navigate(sectionId === "home" ? "/" : `/#${sectionId}`);
      return;
    }

    setActiveSection(sectionId);
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (location.pathname !== "/" || location.hash) {
        navigate("/", { replace: true });
      }
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `/#${sectionId}`);
    }
  };

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={navColour ? "sticky" : "navbar"}
    >
      <Container>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => {
            updateExpanded(expand ? false : "expanded");
          }}
        >
          <div className="toggleButton">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </Navbar.Toggle>

        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            {SECTION_LINKS.map(({ id, label }) => (
              <Nav.Item key={id}>
                <a
                  href={`/#${id}`}
                  onClick={(e) => handleSectionClick(e, id)}
                  className={`nav-link ${
                    !isEditorPage && activeSection === id ? "active" : ""
                  }`}
                >
                  {label}
                </a>
              </Nav.Item>
            ))}

            {import.meta.env.DEV && (
              <Nav.Item>
                <Nav.Link
                  as={NavLink}
                  to="/editor"
                  onClick={() => updateExpanded(false)}
                >
                  Edit
                </Nav.Link>
              </Nav.Item>
            )}

            <Nav.Item>
              <a
                href={data.personalInfo.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => updateExpanded(false)}
                className="nav-link"
              >
                Resume
              </a>
            </Nav.Item>

            <Nav.Item>
              <div className="theme-switch">
                <div id="toggle" onClick={toggeltheme}>
                  <div className="toggle-inner" />
                </div>
              </div>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
