import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import data from "../../data.json";
import "../About/about.css";

const iconComponents = {
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  VscVscode,
};

function Toolstack() {
  const { skills } = data;

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <h1 data-aos="fade-right">
        <span className="primary-header">Tools</span> I Use
      </h1>

      {(skills.tools || []).map((tool, index) => {
        const Icon = iconComponents[tool.icon];
        if (!Icon) return null;

        return (
          <Col
            xs={4}
            sm={3}
            md={2}
            className="tech-icons"
            key={index}
            title={tool.name}
          >
            <Icon />
            <span className="tech-icon-label">{tool.name}</span>
          </Col>
        );
      })}
    </Row>
  );
}

export default Toolstack;
