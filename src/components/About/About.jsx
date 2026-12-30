import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaGraduationCap, FaCertificate } from "react-icons/fa";
import Github from "./Github";
import Techstack from "../TechStack/Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../assets/about.png";
import ScrollToTop from "../ScrollToTop/ScrollToTop";
import data from "../../data.json";

import "./about.css";

function About() {
  const { personalInfo, certifications } = data;

  return (
    <Container fluid className="about-section">
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "40px",
            }}
          >
            <h1
              style={{ fontSize: "2.1em", paddingBottom: "20px" }}
              data-aos="fade-right"
            >
              <span className="primary-header">Who</span> I&apos;M
            </h1>
            <div data-aos="fade-up">
              <Aboutcard />
            </div>
          </Col>
          <Col
            md={5}
            style={{ paddingTop: "80px", paddingBottom: "40px" }}
            className="about-img"
          >
            <img
              src={laptopImg}
              alt="about"
              className="img-fluid"
              data-aos="fade-left"
            />
          </Col>
        </Row>

        {/* Education & Certifications */}
        <Row className="justify-content-center mb-5" data-aos="fade-up">
          <Col md={6} className="mb-3">
            <Card className="info-card-view h-100">
              <Card.Body>
                <Card.Title className="info-card-title">
                  <FaGraduationCap /> &nbsp;Education
                </Card.Title>
                <h5 className="info-card-heading">{personalInfo.degree}</h5>
                <p className="info-card-meta mb-1">{personalInfo.university}</p>
                <p className="info-card-meta mb-0">
                  {personalInfo.duration} &nbsp;|&nbsp; CGPA: {personalInfo.cgpa}
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} className="mb-3">
            <Card className="info-card-view h-100">
              <Card.Body>
                <Card.Title className="info-card-title">
                  <FaCertificate /> &nbsp;Certifications
                </Card.Title>
                <ul className="cert-list mb-0">
                  {certifications.map((cert, index) => (
                    <li key={index}>
                      <strong>{cert.title}</strong>
                      <span> — {cert.platform}</span>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <div data-aos="fade-up">
          <Techstack />
        </div>

        <Github />
      </Container>
      <ScrollToTop />
    </Container>
  );
}

export default About;
