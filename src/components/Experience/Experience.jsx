import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./Experience.css";
import data from "../../data.json";
import ScrollToTop from "../ScrollToTop/ScrollToTop";

function Experience() {
  return (
    <Container fluid className="experience-section">
      <Container>
        <h1 className="experience-heading mb-4" data-aos="fade-up">
          Work <span className="primary-header">Experience</span>
        </h1>
        <Row className="justify-content-center">
          <Col md={10} lg={9}>
            {data.experience.map((exp, idx) => (
              <Card
                className={`experience-card ${
                  idx !== data.experience.length - 1 ? "mb-4" : ""
                }`}
                data-aos="fade-up"
                key={exp.id}
              >
                <Card.Body>
                  <div className="experience-header">
                    <div>
                      <Card.Title className="experience-title">
                        {exp.title}
                      </Card.Title>
                      <Card.Subtitle className="experience-company mb-2">
                        {exp.company} · {exp.location}
                      </Card.Subtitle>
                    </div>
                    <span className="experience-duration">{exp.duration}</span>
                  </div>
                  <Card.Text as="div">
                    <ul className="experience-list">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx}>{resp}</li>
                      ))}
                    </ul>
                  </Card.Text>
                </Card.Body>
              </Card>
            ))}
          </Col>
        </Row>
      </Container>
      <ScrollToTop />
    </Container>
  );
}

export default Experience;
