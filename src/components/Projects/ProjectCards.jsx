import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { FaServer } from "react-icons/fa";

const isValidUrl = (url) => Boolean(url && url !== "#");

function ProjectCards(props) {
  const hasGithub = isValidUrl(props.ghLink);
  const hasBackend = isValidUrl(props.backendLink);
  const hasDemo = isValidUrl(props.demoLink);

  return (
    <Card className="project-card-view d-flex flex-column w-100">
      <div className="project-img-wrapper">
        <Card.Img
          variant="top"
          src={props.imgPath}
          alt={props.title}
          className="project-card-img"
        />
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="project-card-title">{props.title}</Card.Title>
        <Card.Text className="project-card-desc">
          {props.description}
        </Card.Text>

        {props.techStack && props.techStack.length > 0 && (
          <div className="project-tech-list">
            {props.techStack.map((tech, idx) => (
              <span className="project-tech-badge" key={idx}>
                {tech}
              </span>
            ))}
          </div>
        )}

        {(hasGithub || hasBackend || hasDemo) && (
          <div className="project-card-actions mt-auto">
            {hasGithub && (
              <Button
                variant="primary"
                href={props.ghLink}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                <BsGithub /> &nbsp;
                {hasBackend ? "Frontend" : "GitHub"}
              </Button>
            )}

            {hasBackend && (
              <Button
                variant="primary"
                href={props.backendLink}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                <FaServer /> &nbsp;Backend
              </Button>
            )}

            {!props.isBlog && hasDemo && (
              <Button
                variant="primary"
                href={props.demoLink}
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
