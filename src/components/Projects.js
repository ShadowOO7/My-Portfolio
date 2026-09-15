import React from 'react';
import './Projects.css';

const projectsData = [
  {
    id: 0,
    title: "WebRAG 2.0 — Private Chrome Extension for Local QA",
    description: "Chrome extension that lets you save pages you read and ask questions about them in plain English — with exact source citations. Everything runs locally: embedding model, vector DB, hybrid retrieval, reranker, LLM. No API keys, no cloud calls, no data leaving your machine. Self-hostable via docker compose up.",
    technologies: ["Chrome Extension", "RAG", "Local LLM", "Vector DB", "Docker", "Hybrid Retrieval", "Python"],
    githubLink: "https://github.com/ShadowOO7/WebRAG2.0",
  },
  {
    id: 1,
    title: "DataPilot — Multi-Agent AI Data Analyst",
    description: "Ask questions about datasets in plain language. Multi-agent system with planning, SQL generation/execution (routes to Python when needed), validation, charting, and honest explanations — says 'I can't compute that' instead of guessing. LangGraph orchestration, MCP tool servers, self-correction loop, ChromaDB memory, eval harness with ground-truth checks.",
    technologies: ["LangGraph", "MCP", "SQL", "Python", "ChromaDB", "Multi-Agent", "LLM Guardrails"],
    githubLink: "https://github.com/ShadowOO7/DataPilot-multi-agent-AI-data-analyst",
  },
  {
    id: 2,
    title: "VSCE-EL: Visually-Driven Multimodal Entity Linking",
    description: "M.Tech thesis. Five-stage pipeline over 90K+ entities — hybrid retrieval (R@50=100% on Wikidiverse), fine-tuned BGE cross-encoder reranker, QLoRA-adapted Qwen2-7B for final selection. Top-1: 94.75% WikiMEL, 93.38% Richpedia, 93.12% Wikidiverse.",
    technologies: ["LLaMA-3", "LLaVA", "Qwen2-7B", "QLoRA", "CLIP-ViT", "PyTorch", "HuggingFace PEFT"],
    githubLink: "https://github.com/ShadowOO7/Unified-MEL",
  },
  {
    id: 3,
    title: "AskMyDoc — RAG System for Research Papers",
    description: "Production-grade RAG pipeline combining BM25 keyword search with dense vector retrieval + SBERT reranking. Citation-grounded generation, evaluated with RAGAS on 100+ QA pairs at >85% faithfulness — no hallucinated answers, returns 'I don't know' when unsupported.",
    technologies: ["LangChain", "ChromaDB", "SBERT", "BM25", "RAGAS"],
    githubLink: "https://github.com/ShadowOO7/AskMyDoc-RAG-System-for-Research-Papers",
  },
  {
    id: 4,
    title: "Real-Time Face Mask Detection & Alert System",
    description: "OpenCV DNN + MobileNetV2 transfer learning, 95-97% accuracy at 20-25 FPS on CPU. Screenshots + email alerts on violation. Published in IJSREM.",
    technologies: ["OpenCV DNN", "MobileNetV2", "Transfer Learning", "Python"],
    githubLink: "https://github.com/ShadowOO7/Real-Time-Face-Mask-Detector-With-E-mail-Alert-",
  },
  {
    id: 5,
    title: "Real-Time Trip Planning Assistant",
    description: "Collaborative travel planner, MERN stack, live group itineraries via Socket.IO.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    githubLink: "https://github.com/ShadowOO7/Real-Time-Trip-Planning-Assistant",
  },
  {
    id: 6,
    title: "Personal Finance Assistant",
    description: "Full-stack finance tracker, PDF receipt parsing, income/expense visualization.",
    technologies: ["React", "Express", "MongoDB", "JWT"],
    githubLink: "https://github.com/ShadowOO7/Personal-Finance-Tracker",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-header">
        <h2>Featured Research & Projects</h2>
      </div>
      <div className="projects-grid">
        {projectsData.map(project => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tech">
              {project.technologies.map((tech, index) => (
                <span key={index} className="tech-pill">{tech}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link github-link">GitHub</a>
              {project.liveDemoLink && (
                <a href={project.liveDemoLink} target="_blank" rel="noopener noreferrer" className="project-link demo-link">Live Demo</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
