import React, { useMemo, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ScrollToTop from "../ScrollToTop/ScrollToTop";
import ProjectCard from "./ProjectCards";
import { resolveProjectImage } from "../../utils/projectImages";
import "./project.css";
import data from "../../data.json";

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Categories are derived automatically from src/data.json
  const categories = useMemo(() => {
    const unique = new Set();
    (data.projects || []).forEach((project) => {
      if (project.category && project.category.trim()) {
        unique.add(project.category.trim());
      }
    });
    return ["All", ...Array.from(unique)];
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? data.projects || []
      : (data.projects || []).filter(
          (project) => (project.category || "").trim() === activeCategory
        );

  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="primary-header">Works</strong>
        </h1>
        <p className="project-subheading">
          Production-inspired full-stack platforms, multi-tenant SaaS apps, real-time systems, and UI projects.
        </p>

        <div className="project-filters" role="tablist" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`project-filter-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {filteredProjects.map((project, index) => (
            <Col
              md={6}
              lg={4}
              className="project-card d-flex"
              key={project.id ?? `${project.title}-${index}`}
            >
              <ProjectCard
                imgPath={resolveProjectImage(project.image || project.imageKey)}
                title={project.title}
                description={project.description}
                techStack={project.techStack}
                ghLink={project.ghLink}
                backendLink={project.backendLink}
                demoLink={project.demoLink}
              />
            </Col>
          ))}
        </Row>
      </Container>
      <ScrollToTop />
    </Container>
  );
}

export default Projects;
