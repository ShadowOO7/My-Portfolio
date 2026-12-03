import React from 'react';
import profilePic from '../assets/profile.jpg';
import { recognition } from '../data';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap section-grid">
        <div className="side">
          <h2 className="section-title">About</h2>
          <img src={profilePic} alt="Shekhar Nayak" className="portrait" width="220" height="275" loading="lazy" />
        </div>
        <div>
          <div className="prose">
            <p>
              I’m an AI/ML engineer and researcher. I finished my M.Tech (AI/ML) at IIIT Allahabad, focused on LLMs, retrieval-augmented systems, and multimodal entity linking. My thesis work, VSCE-EL, links visual mentions to 90K+ knowledge-base entities using a five-stage pipeline (CLIP retrieval, cross-encoder reranking, QLoRA-tuned LLM selection) and reaches 94.75% Top-1 accuracy on WikiMEL.
            </p>
            <p>
              I’ve also built AskMyDoc, a hybrid BM25 + dense-retrieval RAG system with citation-grounded generation (85%+ RAGAS faithfulness), and a real-time face-mask detection system published in IJSREM. I was an Amazon ML Summer School 2025 selectee, mentored by Amazon research scientists on applied ML at scale.
            </p>
            <p>I care about systems that are grounded, efficient, and actually work outside a notebook.</p>
          </div>
          <dl className="timeline">
            {recognition.map((r) => (
              <div key={r.k} className="tl-row">
                <dt>{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
