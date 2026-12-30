import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  DiHtml5,
  DiCss3,
  DiJavascript1,
  DiReact,
  DiBootstrap,
  DiNodejsSmall,
} from "react-icons/di";
import {
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiJsonwebtokens,
  SiGoogle,
  SiAmazonwebservices,
  SiRender,
  SiNetlify,
  SiOpenai,
  SiGooglegemini,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

import Toolstack from "./Toolstack";
import data from "../../data.json";
import "../About/about.css";

const iconComponents = {
  DiHtml5,
  DiCss3,
  DiJavascript1,
  DiReact,
  DiBootstrap,
  DiNodejsSmall,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiJsonwebtokens,
  SiGoogle,
  SiAmazonwebservices,
  SiRender,
  SiNetlify,
  SiOpenai,
  SiGooglegemini,
  TbApi,
};

const SKILL_GROUPS = [
  { key: "languages", label: "Languages" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend & APIs" },
  { key: "databases", label: "Databases" },
  { key: "cloudAndAuth", label: "Auth, Security & Cloud" },
  { key: "ai", label: "AI / LLM" },
];

function Techstack() {
  const { skills } = data;

  return (
    <div style={{ padding: "10px" }}>
      <h1 data-aos="fade-right">
        <span className="primary-header">Skillset</span> I Work With
      </h1>

      {SKILL_GROUPS.map(({ key, label }) => {
        const items = skills[key] || [];
        if (items.length === 0) return null;

        return (
          <div key={key}>
            <h2 className="tech-category-title">{label}</h2>
            <Row style={{ justifyContent: "center" }}>
              {items.map((skill, index) => {
                const Icon = iconComponents[skill.icon];
                if (!Icon) return null;

                return (
                  <Col
                    xs={4}
                    sm={3}
                    md={2}
                    className="tech-icons"
                    key={`${key}-${index}`}
                    title={skill.name}
                  >
                    <Icon />
                    <span className="tech-icon-label">{skill.name}</span>
                  </Col>
                );
              })}
            </Row>
          </div>
        );
      })}

      <div data-aos="fade-up" style={{ marginTop: "24px" }}>
        <Toolstack />
      </div>
    </div>
  );
}

export default Techstack;
