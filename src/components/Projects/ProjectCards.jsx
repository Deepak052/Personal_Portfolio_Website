import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { FaServer } from "react-icons/fa";
import { normalizeExternalUrl } from "../../utils/projectHelpers";

const MAX_VISIBLE_TECH = 5;

function ProjectCards({
  imgPath,
  title,
  description,
  highlights = [],
  techStack = [],
  ghLink,
  backendLink,
  demoLink,
  isBlog,
  onShowMore,
}) {
  const safeGh = normalizeExternalUrl(ghLink);
  const safeBackend = normalizeExternalUrl(backendLink);
  const safeDemo = normalizeExternalUrl(demoLink);

  const visibleTech = techStack.slice(0, MAX_VISIBLE_TECH);
  const hiddenTechCount = Math.max(0, techStack.length - MAX_VISIBLE_TECH);
  const canShowMore = Boolean(
    onShowMore && (highlights.length > 0 || hiddenTechCount > 0)
  );

  return (
    <Card className="project-card-view d-flex flex-column w-100">
      <div
        className={`project-img-wrapper ${canShowMore ? "project-clickable" : ""}`}
        onClick={canShowMore ? onShowMore : undefined}
        role={canShowMore ? "button" : undefined}
        tabIndex={canShowMore ? 0 : undefined}
        onKeyDown={
          canShowMore
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") onShowMore();
              }
            : undefined
        }
      >
        <Card.Img
          variant="top"
          src={imgPath}
          alt={title}
          className="project-card-img"
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title
          className={`project-card-title ${canShowMore ? "project-clickable" : ""}`}
          onClick={canShowMore ? onShowMore : undefined}
        >
          {title}
        </Card.Title>

        <Card.Text className="project-card-desc">
          {description}
          {canShowMore && (
            <>
              {" "}
              <button
                type="button"
                className="project-show-more-link"
                onClick={onShowMore}
              >
                ...Show more
              </button>
            </>
          )}
        </Card.Text>

        {techStack.length > 0 && (
          <div className="project-tech-list">
            {visibleTech.map((tech, idx) => (
              <span className="project-tech-badge" key={idx}>
                {tech}
              </span>
            ))}
            {hiddenTechCount > 0 && (
              <button
                type="button"
                className="project-tech-badge project-tech-more"
                onClick={onShowMore}
                title="View all technologies"
              >
                +{hiddenTechCount} more
              </button>
            )}
          </div>
        )}

        {(safeGh || safeBackend || safeDemo) && (
          <div className="project-card-actions mt-auto">
            {safeGh && (
              <Button
                variant="primary"
                href={safeGh}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                <BsGithub /> &nbsp;
                {safeBackend ? "Frontend" : "GitHub"}
              </Button>
            )}

            {safeBackend && (
              <Button
                variant="primary"
                href={safeBackend}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                <FaServer /> &nbsp;Backend
              </Button>
            )}

            {!isBlog && safeDemo && (
              <Button
                variant="primary"
                href={safeDemo}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                <CgWebsite /> &nbsp;Live Demo
              </Button>
            )}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;
