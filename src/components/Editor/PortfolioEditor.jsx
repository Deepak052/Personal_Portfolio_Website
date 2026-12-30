import React, { useMemo, useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import initialData from "../../data.json";
import {
  availableProjectImages,
  resolveProjectImage,
} from "../../utils/projectImages";
import "./PortfolioEditor.css";

const cloneData = (value) => JSON.parse(JSON.stringify(value));

const EMPTY_PROJECT = (nextId) => ({
  id: nextId,
  image: "",
  title: "New Project",
  category: "Full Stack",
  techStack: ["React.js", "Node.js"],
  description: "",
  highlights: [],
  ghLink: "",
  backendLink: "",
  demoLink: "",
  featured: false,
});

function PortfolioEditor() {
  const [draft, setDraft] = useState(() => cloneData(initialData));
  const [activeTab, setActiveTab] = useState("projects");
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [saving, setSaving] = useState(false);

  const isDirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(initialData),
    [draft]
  );

  const categories = useMemo(() => {
    const set = new Set([
      "ShopSphere",
      "Full Stack",
      "AI & Tools",
      "Frontend & Desktop",
    ]);
    (draft.projects || []).forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [draft.projects]);

  const handleSave = async () => {
    setSaving(true);
    setStatus({ type: "", message: "" });
    try {
      const cleaned = cloneData(draft);
      cleaned.projects = (cleaned.projects || []).map((proj) => {
        const out = { ...proj };
        if (!out.ghLink?.trim()) delete out.ghLink;
        if (!out.backendLink?.trim()) delete out.backendLink;
        if (!out.demoLink?.trim()) delete out.demoLink;
        if (!out.featured) delete out.featured;
        if (Array.isArray(out.highlights)) {
          out.highlights = out.highlights
            .map((line) => String(line).trim())
            .filter(Boolean);
          if (out.highlights.length === 0) delete out.highlights;
        }
        return out;
      });

      const res = await fetch("/__portfolio-editor/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleaned),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        throw new Error(result.error || "Failed to write src/data.json");
      }
      setDraft(cleaned);
      setStatus({
        type: "success",
        message: "Saved directly to src/data.json!",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Could not save. Make sure `npm run dev` is running.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2) + "\n"], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateProject = (idx, patch) => {
    setDraft((prev) => {
      const projects = [...prev.projects];
      projects[idx] = { ...projects[idx], ...patch };
      return { ...prev, projects };
    });
  };

  const addProject = () => {
    setDraft((prev) => {
      const maxId = prev.projects.reduce(
        (max, p) => Math.max(max, Number(p.id) || 0),
        0
      );
      const next = [...prev.projects, EMPTY_PROJECT(maxId + 1)];
      setSelectedProjectIdx(next.length - 1);
      return { ...prev, projects: next };
    });
  };

  const removeProject = (idx) => {
    const target = draft.projects[idx];
    if (!window.confirm(`Remove "${target?.title || "this project"}"?`)) return;
    setDraft((prev) => {
      const next = prev.projects.filter((_, i) => i !== idx);
      setSelectedProjectIdx(Math.max(0, Math.min(idx, next.length - 1)));
      return { ...prev, projects: next };
    });
  };

  const moveProject = (idx, direction) => {
    const swapIdx = idx + direction;
    if (swapIdx < 0 || swapIdx >= draft.projects.length) return;
    setDraft((prev) => {
      const next = [...prev.projects];
      [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
      setSelectedProjectIdx(swapIdx);
      return { ...prev, projects: next };
    });
  };

  const duplicateProject = (idx) => {
    setDraft((prev) => {
      const maxId = prev.projects.reduce(
        (max, p) => Math.max(max, Number(p.id) || 0),
        0
      );
      const copy = {
        ...cloneData(prev.projects[idx]),
        id: maxId + 1,
        title: `${prev.projects[idx].title} (Copy)`,
      };
      const next = [...prev.projects];
      next.splice(idx + 1, 0, copy);
      setSelectedProjectIdx(idx + 1);
      return { ...prev, projects: next };
    });
  };

  const updatePersonal = (key, value) => {
    setDraft((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [key]: value },
    }));
  };

  const updateSocial = (key, value) => {
    setDraft((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [key]: value },
    }));
  };

  const updateExperience = (idx, patch) => {
    setDraft((prev) => {
      const experience = [...prev.experience];
      experience[idx] = { ...experience[idx], ...patch };
      return { ...prev, experience };
    });
  };

  const addExperience = () => {
    setDraft((prev) => {
      const maxId = prev.experience.reduce(
        (max, e) => Math.max(max, Number(e.id) || 0),
        0
      );
      return {
        ...prev,
        experience: [
          {
            id: maxId + 1,
            title: "New Role",
            company: "",
            location: "",
            duration: "",
            responsibilities: [""],
          },
          ...prev.experience,
        ],
      };
    });
  };

  const removeExperience = (idx) => {
    if (!window.confirm("Remove this experience entry?")) return;
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== idx),
    }));
  };

  const updateCert = (idx, patch) => {
    setDraft((prev) => {
      const certifications = [...prev.certifications];
      certifications[idx] = { ...certifications[idx], ...patch };
      return { ...prev, certifications };
    });
  };

  const addCert = () => {
    setDraft((prev) => ({
      ...prev,
      certifications: [
        ...(prev.certifications || []),
        { title: "New Certification", platform: "" },
      ],
    }));
  };

  const removeCert = (idx) => {
    setDraft((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== idx),
    }));
  };

  const selectedProject = draft.projects[selectedProjectIdx];

  return (
    <Container fluid className="editor-section">
      <Container>
        <div className="editor-topbar">
          <div>
            <h1 className="editor-heading">
              Portfolio <span className="primary-header">Editor</span>
            </h1>
            <p className="editor-subtitle">
              Dev-only editor — saves straight to <code>src/data.json</code>{" "}
              and is automatically excluded from production builds.
            </p>
          </div>
          <div className="editor-topbar-actions">
            {isDirty && (
              <span className="editor-dirty-badge">Unsaved changes</span>
            )}
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setDraft(cloneData(initialData));
                setStatus({ type: "", message: "" });
              }}
              disabled={!isDirty || saving}
            >
              Reset
            </Button>
            <Button variant="primary" size="sm" onClick={handleDownload}>
              Download JSON
            </Button>
            <Button
              className="editor-save-btn"
              size="sm"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save to data.json"}
            </Button>
          </div>
        </div>

        {status.message && (
          <div className={`editor-status editor-status-${status.type}`}>
            {status.message}
          </div>
        )}

        <div className="editor-tabs">
          {[
            { id: "projects", label: `Projects (${draft.projects.length})` },
            { id: "personal", label: "Personal & Links" },
            { id: "experience", label: `Experience (${draft.experience.length})` },
            {
              id: "certifications",
              label: `Certifications (${(draft.certifications || []).length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`editor-tab-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* PROJECTS TAB */}
        {activeTab === "projects" && (
          <Row className="g-4">
            <Col lg={4}>
              <div className="editor-panel">
                <div className="editor-panel-header">
                  <h5>Projects</h5>
                  <Button size="sm" className="editor-save-btn" onClick={addProject}>
                    + Add Project
                  </Button>
                </div>
                <div className="editor-project-list">
                  {draft.projects.map((proj, idx) => (
                    <div
                      key={proj.id ?? idx}
                      className={`editor-project-item ${
                        idx === selectedProjectIdx ? "selected" : ""
                      }`}
                      onClick={() => setSelectedProjectIdx(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          setSelectedProjectIdx(idx);
                        }
                      }}
                    >
                      <div className="editor-project-item-title">
                        {proj.title || "Untitled Project"}
                      </div>
                      <div className="editor-project-item-meta">
                        <span>{proj.category || "Uncategorized"}</span>
                        {proj.demoLink ? (
                          <span className="editor-live-dot">LIVE</span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Col>

            <Col lg={8}>
              {selectedProject ? (
                <div className="editor-panel">
                  <div className="editor-panel-header flex-wrap gap-2">
                    <h5>Edit Project</h5>
                    <div className="d-flex flex-wrap gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => moveProject(selectedProjectIdx, -1)}
                        disabled={selectedProjectIdx === 0}
                      >
                        ↑ Up
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => moveProject(selectedProjectIdx, 1)}
                        disabled={selectedProjectIdx === draft.projects.length - 1}
                      >
                        ↓ Down
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => duplicateProject(selectedProjectIdx)}
                      >
                        Duplicate
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => removeProject(selectedProjectIdx)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>

                  <div className="editor-preview-box mb-3">
                    <img
                      src={resolveProjectImage(selectedProject.image)}
                      alt={selectedProject.title}
                      className="editor-preview-img"
                    />
                  </div>

                  <Row className="g-3">
                    <Col md={7}>
                      <Form.Label>Title</Form.Label>
                      <Form.Control
                        value={selectedProject.title || ""}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            title: e.target.value,
                          })
                        }
                      />
                    </Col>
                    <Col md={5}>
                      <Form.Label>Category</Form.Label>
                      <Form.Control
                        list="editor-categories"
                        value={selectedProject.category || ""}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            category: e.target.value,
                          })
                        }
                      />
                      <datalist id="editor-categories">
                        {categories.map((cat) => (
                          <option key={cat} value={cat} />
                        ))}
                      </datalist>
                    </Col>

                    <Col xs={12}>
                      <Form.Label>Short Summary (shown on card)</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        value={selectedProject.description || ""}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            description: e.target.value,
                          })
                        }
                      />
                    </Col>

                    <Col xs={12}>
                      <Form.Label>
                        Key Features / Bullet Points (one per line — shown in
                        &ldquo;...Show more&rdquo;)
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        placeholder="Feature Name: Brief explanation of what it does"
                        value={(selectedProject.highlights || []).join("\n")}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            highlights: e.target.value.split("\n"),
                          })
                        }
                      />
                    </Col>

                    <Col md={6}>
                      <Form.Label>
                        Image (filename in <code>src/assets/Projects/</code> or URL)
                      </Form.Label>
                      <Form.Control
                        value={selectedProject.image || ""}
                        placeholder="e.g. trimly.svg or https://..."
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            image: e.target.value,
                          })
                        }
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>Or pick an existing asset</Form.Label>
                      <Form.Select
                        value={
                          availableProjectImages.includes(selectedProject.image)
                            ? selectedProject.image
                            : ""
                        }
                        onChange={(e) => {
                          if (e.target.value) {
                            updateProject(selectedProjectIdx, {
                              image: e.target.value,
                            });
                          }
                        }}
                      >
                        <option value="">-- Choose image file --</option>
                        {availableProjectImages.map((file) => (
                          <option key={file} value={file}>
                            {file}
                          </option>
                        ))}
                      </Form.Select>
                    </Col>

                    <Col xs={12}>
                      <Form.Label>Tech Stack (comma-separated)</Form.Label>
                      <Form.Control
                        value={(selectedProject.techStack || []).join(", ")}
                        placeholder="React.js, Redux Toolkit, Node.js, MongoDB"
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            techStack: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                      />
                    </Col>

                    <Col md={4}>
                      <Form.Label>GitHub / Frontend URL</Form.Label>
                      <Form.Control
                        type="url"
                        value={selectedProject.ghLink || ""}
                        placeholder="https://github.com/..."
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            ghLink: e.target.value,
                          })
                        }
                      />
                    </Col>
                    <Col md={4}>
                      <Form.Label>Backend Repo URL (optional)</Form.Label>
                      <Form.Control
                        type="url"
                        value={selectedProject.backendLink || ""}
                        placeholder="https://github.com/..."
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            backendLink: e.target.value,
                          })
                        }
                      />
                    </Col>
                    <Col md={4}>
                      <Form.Label>Live Demo URL (optional)</Form.Label>
                      <Form.Control
                        type="url"
                        value={selectedProject.demoLink || ""}
                        placeholder="https://..."
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            demoLink: e.target.value,
                          })
                        }
                      />
                    </Col>

                    <Col xs={12}>
                      <Form.Check
                        type="checkbox"
                        id="featured-checkbox"
                        label="Mark as Featured"
                        checked={Boolean(selectedProject.featured)}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            featured: e.target.checked,
                          })
                        }
                      />
                    </Col>
                  </Row>
                </div>
              ) : (
                <div className="editor-panel text-center">
                  <p className="mb-3">No projects yet.</p>
                  <Button className="editor-save-btn" onClick={addProject}>
                    + Add Your First Project
                  </Button>
                </div>
              )}
            </Col>
          </Row>
        )}

        {/* PERSONAL & LINKS TAB */}
        {activeTab === "personal" && (
          <div className="editor-panel">
            <h5 className="mb-3">Personal Information & Social Links</h5>
            <Row className="g-3">
              <Col md={6}>
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  value={draft.personalInfo.name || ""}
                  onChange={(e) => updatePersonal("name", e.target.value)}
                />
              </Col>
              <Col md={6}>
                <Form.Label>Resume Link (Google Drive / PDF URL)</Form.Label>
                <Form.Control
                  type="url"
                  value={draft.personalInfo.resumeLink || ""}
                  onChange={(e) => updatePersonal("resumeLink", e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Form.Label>Current Role</Form.Label>
                <Form.Control
                  value={draft.personalInfo.currentRole || ""}
                  onChange={(e) => updatePersonal("currentRole", e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Form.Label>Headline Role</Form.Label>
                <Form.Control
                  value={draft.personalInfo.role || ""}
                  onChange={(e) => updatePersonal("role", e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Form.Label>Location</Form.Label>
                <Form.Control
                  value={draft.personalInfo.location || ""}
                  onChange={(e) => updatePersonal("location", e.target.value)}
                />
              </Col>
              <Col md={6}>
                <Form.Label>Company</Form.Label>
                <Form.Control
                  value={draft.personalInfo.company || ""}
                  onChange={(e) => updatePersonal("company", e.target.value)}
                />
              </Col>
              <Col md={6}>
                <Form.Label>Company Location</Form.Label>
                <Form.Control
                  value={draft.personalInfo.companyLocation || ""}
                  onChange={(e) =>
                    updatePersonal("companyLocation", e.target.value)
                  }
                />
              </Col>
              <Col md={6}>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  value={draft.personalInfo.email || ""}
                  onChange={(e) => {
                    updatePersonal("email", e.target.value);
                    updateSocial("email", e.target.value);
                  }}
                />
              </Col>
              <Col md={6}>
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  value={draft.personalInfo.phone || ""}
                  onChange={(e) => updatePersonal("phone", e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Form.Label>GitHub URL</Form.Label>
                <Form.Control
                  value={draft.socialLinks.github || ""}
                  onChange={(e) => updateSocial("github", e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Form.Label>LinkedIn URL</Form.Label>
                <Form.Control
                  value={draft.socialLinks.linkedin || ""}
                  onChange={(e) => updateSocial("linkedin", e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Form.Label>Instagram URL</Form.Label>
                <Form.Control
                  value={draft.socialLinks.instagram || ""}
                  onChange={(e) => updateSocial("instagram", e.target.value)}
                />
              </Col>
              <Col md={5}>
                <Form.Label>Degree</Form.Label>
                <Form.Control
                  value={draft.personalInfo.degree || ""}
                  onChange={(e) => updatePersonal("degree", e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Form.Label>University</Form.Label>
                <Form.Control
                  value={draft.personalInfo.university || ""}
                  onChange={(e) => updatePersonal("university", e.target.value)}
                />
              </Col>
              <Col md={3}>
                <Form.Label>CGPA</Form.Label>
                <Form.Control
                  value={draft.personalInfo.cgpa || ""}
                  onChange={(e) => updatePersonal("cgpa", e.target.value)}
                />
              </Col>
            </Row>
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {activeTab === "experience" && (
          <div className="d-flex flex-column gap-3">
            <div className="d-flex justify-content-end">
              <Button className="editor-save-btn" size="sm" onClick={addExperience}>
                + Add Experience
              </Button>
            </div>
            {draft.experience.map((exp, idx) => (
              <div className="editor-panel" key={exp.id ?? idx}>
                <div className="editor-panel-header">
                  <h5>{exp.title || "Untitled Role"}</h5>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => removeExperience(idx)}
                  >
                    Delete
                  </Button>
                </div>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Label>Job Title</Form.Label>
                    <Form.Control
                      value={exp.title || ""}
                      onChange={(e) =>
                        updateExperience(idx, { title: e.target.value })
                      }
                    />
                  </Col>
                  <Col md={6}>
                    <Form.Label>Company</Form.Label>
                    <Form.Control
                      value={exp.company || ""}
                      onChange={(e) =>
                        updateExperience(idx, { company: e.target.value })
                      }
                    />
                  </Col>
                  <Col md={6}>
                    <Form.Label>Location</Form.Label>
                    <Form.Control
                      value={exp.location || ""}
                      onChange={(e) =>
                        updateExperience(idx, { location: e.target.value })
                      }
                    />
                  </Col>
                  <Col md={6}>
                    <Form.Label>Duration</Form.Label>
                    <Form.Control
                      value={exp.duration || ""}
                      placeholder="e.g. Dec 2024 – Present"
                      onChange={(e) =>
                        updateExperience(idx, { duration: e.target.value })
                      }
                    />
                  </Col>
                  <Col xs={12}>
                    <Form.Label>Responsibilities (one bullet per line)</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      value={(exp.responsibilities || []).join("\n")}
                      onChange={(e) =>
                        updateExperience(idx, {
                          responsibilities: e.target.value.split("\n"),
                        })
                      }
                    />
                  </Col>
                </Row>
              </div>
            ))}
          </div>
        )}

        {/* CERTIFICATIONS TAB */}
        {activeTab === "certifications" && (
          <div className="editor-panel">
            <div className="editor-panel-header">
              <h5>Certifications</h5>
              <Button className="editor-save-btn" size="sm" onClick={addCert}>
                + Add Certification
              </Button>
            </div>
            <div className="d-flex flex-column gap-3">
              {(draft.certifications || []).map((cert, idx) => (
                <Row className="g-2 align-items-end" key={idx}>
                  <Col md={6}>
                    <Form.Label>Title</Form.Label>
                    <Form.Control
                      value={cert.title || ""}
                      onChange={(e) =>
                        updateCert(idx, { title: e.target.value })
                      }
                    />
                  </Col>
                  <Col md={4}>
                    <Form.Label>Platform / Issuer</Form.Label>
                    <Form.Control
                      value={cert.platform || ""}
                      onChange={(e) =>
                        updateCert(idx, { platform: e.target.value })
                      }
                    />
                  </Col>
                  <Col md={2}>
                    <Button
                      variant="outline-danger"
                      className="w-100"
                      onClick={() => removeCert(idx)}
                    >
                      Delete
                    </Button>
                  </Col>
                </Row>
              ))}
            </div>
          </div>
        )}
      </Container>
    </Container>
  );
}

export default PortfolioEditor;
