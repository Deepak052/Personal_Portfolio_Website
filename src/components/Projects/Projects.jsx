import React, { useMemo, useState } from "react";
import { Container, Row, Col, Modal, Button } from "react-bootstrap";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { FaServer } from "react-icons/fa";
import ScrollToTop from "../ScrollToTop/ScrollToTop";
import ProjectCard from "./ProjectCards";
import {
  normalizeExternalUrl,
  renderHighlightItem,
} from "../../utils/projectHelpers";
import { resolveProjectImage } from "../../utils/projectImages";
import "./project.css";
import data from "../../data.json";

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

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

  const selectedGh = normalizeExternalUrl(selectedProject?.ghLink);
  const selectedBackend = normalizeExternalUrl(selectedProject?.backendLink);
  const selectedDemo = normalizeExternalUrl(selectedProject?.demoLink);

  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="primary-header">Works</strong>
        </h1>
        <p className="project-subheading">
          Full-stack platforms, real-time systems, AI integrations, and web applications.
        </p>

        <div
          className="project-filters"
          role="tablist"
          aria-label="Filter projects by category"
        >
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
                highlights={project.highlights}
                techStack={project.techStack}
                ghLink={project.ghLink}
                backendLink={project.backendLink}
                demoLink={project.demoLink}
                onShowMore={() => setSelectedProject(project)}
              />
            </Col>
          ))}
        </Row>
      </Container>

      <Modal
        show={Boolean(selectedProject)}
        onHide={() => setSelectedProject(null)}
        size="lg"
        centered
        contentClassName="project-modal-content"
      >
        {selectedProject && (
          <>
            <Modal.Header closeButton className="project-modal-header">
              <div>
                {selectedProject.category && (
                  <span className="project-modal-category">
                    {selectedProject.category}
                  </span>
                )}
                <Modal.Title className="project-modal-title">
                  {selectedProject.title}
                </Modal.Title>
              </div>
            </Modal.Header>
            <Modal.Body className="project-modal-body">
              <div className="project-modal-img-wrap">
                <img
                  src={resolveProjectImage(
                    selectedProject.image || selectedProject.imageKey
                  )}
                  alt={selectedProject.title}
                  className="project-modal-img"
                />
              </div>

              <p className="project-modal-desc">
                {selectedProject.description}
              </p>

              {selectedProject.highlights &&
                selectedProject.highlights.length > 0 && (
                  <div className="project-modal-section">
                    <h6 className="project-modal-section-title">
                      Key Features
                    </h6>
                    <ul className="project-highlights-list">
                      {selectedProject.highlights.map((item, idx) => (
                        <li key={idx}>{renderHighlightItem(item)}</li>
                      ))}
                    </ul>
                  </div>
                )}

              {selectedProject.techStack &&
                selectedProject.techStack.length > 0 && (
                  <div className="project-modal-section">
                    <h6 className="project-modal-section-title">Tech Stack</h6>
                    <div className="project-tech-list mb-0">
                      {selectedProject.techStack.map((tech, idx) => (
                        <span className="project-tech-badge" key={idx}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
            </Modal.Body>
            <Modal.Footer className="project-modal-footer">
              <div className="d-flex flex-wrap gap-2 me-auto">
                {selectedGh && (
                  <Button
                    variant="primary"
                    href={selectedGh}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                  >
                    <BsGithub /> &nbsp;
                    {selectedBackend ? "Frontend" : "GitHub"}
                  </Button>
                )}
                {selectedBackend && (
                  <Button
                    variant="primary"
                    href={selectedBackend}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                  >
                    <FaServer /> &nbsp;Backend
                  </Button>
                )}
                {selectedDemo && (
                  <Button
                    variant="primary"
                    href={selectedDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                  >
                    <CgWebsite /> &nbsp;Live Demo
                  </Button>
                )}
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>

      <ScrollToTop />
    </Container>
  );
}

export default Projects;
