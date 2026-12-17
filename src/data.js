export const profile = {
  name: 'Shekhar Nayak',
  email: 'shekharn402@gmail.com',
  resume: 'https://drive.google.com/file/d/1ComJ8oGCFZtpuaMpZFyRPFDaxZ4D7gHb/view?usp=share_link',
  formAction: 'https://formspree.io/f/xqalareo',
  links: [
    { label: 'LinkedIn', handle: 'Shekhar Nayak', href: 'https://www.linkedin.com/in/shekhar-nayak-21ab1b212/' },
    { label: 'GitHub', handle: 'ShadowOO7', href: 'https://github.com/ShadowOO7' },
    { label: 'LeetCode', handle: 'Shadow_oo7', href: 'https://leetcode.com/u/Shadow_oo7/' },
    { label: 'Codeforces', handle: 'Shekhar_Nayak', href: 'https://codeforces.com/profile/Shekhar_Nayak' },
    { label: 'GeeksforGeeks', handle: 'shekharn402', href: 'https://www.geeksforgeeks.org/user/shekharn402/' },
  ],
};

export const projects = [
  {
    id: 0, label: 'WebRAG', cluster: 0, category: 'LLM systems',
    title: 'WebRAG 2.0',
    tagline: 'Private Chrome extension for local question answering',
    signal: 'Runs fully local, no API keys',
    description: 'Chrome extension that lets you save pages you read and ask questions about them in plain English, with exact source citations. Everything runs locally: embedding model, vector DB, hybrid retrieval, reranker, LLM. No API keys, no cloud calls, no data leaving your machine. Self-hostable via docker compose up.',
    technologies: ['Chrome Extension', 'RAG', 'Local LLM', 'Vector DB', 'Docker', 'Hybrid Retrieval', 'Python'],
    githubLink: 'https://github.com/ShadowOO7/WebRAG2.0',
    diagram: {
      caption: 'How a question is answered, all on your machine. Select a step.',
      stages: [
        { name: 'Capture', detail: 'The Chrome extension saves the page you are reading and extracts it with structure-aware, markdown-native scraping.' },
        { name: 'Index', detail: 'A FastAPI backend embeds chunks with MiniLM-L6-v2 into ChromaDB and builds a BM25 keyword index.' },
        { name: 'Retrieve', detail: 'Dense and BM25 results are merged with Reciprocal Rank Fusion, tested over 100+ web articles.', metric: 'Hybrid retrieval: dense + BM25' },
        { name: 'Rerank', detail: 'A local LLM served by Ollama reranks the top 10 passages.' },
        { name: 'Answer', detail: 'The local LLM answers in plain English with exact source citations. Nothing leaves your machine.' },
      ],
    },
  },
  {
    id: 1, label: 'AskMyData', cluster: 2, category: 'LLM systems',
    title: 'AskMyData',
    tagline: 'Multi-agent AI data analyst',
    signal: 'Says “I can’t compute that” instead of guessing',
    description: 'Ask questions about datasets in plain language. Multi-agent system with planning, SQL generation and execution (routes to Python when needed), validation, charting, and honest explanations. LangGraph orchestration, MCP tool servers, self-correction loop, ChromaDB memory, and an eval harness with ground-truth checks.',
    technologies: ['LangGraph', 'MCP', 'SQL', 'Python', 'ChromaDB', 'Multi-Agent', 'LLM Guardrails'],
    githubLink: 'https://github.com/ShadowOO7/AskMyData-Multi-Agent-AI-Data-Analyst',
    Live_website:'https://askmydata-ask-your-spreadsheet-in-plain-english-37rmutmvi47ujv.streamlit.app',
    diagram: {
      caption: 'Six agents and three MCP tool servers. Select an agent.',
      stages: [
        { name: 'Planner', detail: 'Reads the question, pulls business-term definitions from ChromaDB memory, and picks the route. Correlation and chart requests are detected by deterministic keyword checks, not LLM judgment.' },
        { name: 'SQL Agent', detail: 'Writes SQL and runs it through the sql_tool MCP server on DuckDB. The server enforces read-only access and blocks DROP, DELETE, UPDATE and multi-statement queries. If the data can’t answer the question, it returns NOT_COMPUTABLE instead of guessing.', metric: 'Read-only SQL, enforced server-side' },
        { name: 'Python Agent', detail: 'Handles correlation questions through the python_tool MCP server, which exposes fixed pandas operations only. No arbitrary code is executed.' },
        { name: 'Validator', detail: 'Checks for SQL errors, empty or all-NULL results, and columns the question mentioned but the SQL ignored. Failures go back to the SQL Agent.', metric: 'Self-correction loop, capped at 2 retries' },
        { name: 'Chart Agent', detail: 'Draws bar charts through the chart_tool MCP server (matplotlib, one fixed function) when the result has a category and a value.' },
        { name: 'Interpreter', detail: 'Writes the final answer in plain language, and says so when the data can’t support one. An eval harness checks answers against ground truth computed independently in pandas.' },
      ],
    },
  },
  {
    id: 2, label: 'VSCE-EL', cluster: 1, category: 'Research',
    title: 'VSCE-EL',
    tagline: 'Visually-driven multimodal entity linking (M.Tech thesis)',
    signal: '94.75% Top-1 on WikiMEL',
    description: 'Five-stage pipeline over 90K+ entities: hybrid retrieval (R@50 = 100% on Wikidiverse), a fine-tuned BGE cross-encoder reranker, and QLoRA-adapted Qwen2-7B for final selection. Top-1 accuracy: 94.75% WikiMEL, 93.38% Richpedia, 93.12% Wikidiverse.',
    technologies: ['LLaMA-3', 'LLaVA', 'Qwen2-7B', 'QLoRA', 'CLIP-ViT', 'PyTorch', 'HuggingFace PEFT'],
    githubLink: 'https://github.com/ShadowOO7/Unified-MEL',
    diagram: {
      caption: 'From a visual mention to a linked entity. Select a stage.',
      stages: [
        { name: 'Hybrid retrieval', detail: 'Generates candidates for each mention from a knowledge base of 90K+ entities.', metric: 'Recall@50 = 100% on Wikidiverse' },
        { name: 'CLIP reranking', detail: 'A CLIP-ViT based reranker uses the mention’s image to narrow the candidates.' },
        { name: 'BGE reranker', detail: 'A fine-tuned BGE cross-encoder reads the mention and each candidate together and reranks them.' },
        { name: 'QLoRA selection', detail: 'Qwen2-7B, adapted with QLoRA (5.0M trainable parameters, 0.066% of 7.6B) and curriculum training, picks the final entity. A position-bias failure was diagnosed and fixed with listwise softmax fine-tuning.', metric: 'Top-1: 94.75% WikiMEL, 93.38% Richpedia, 93.12% Wikidiverse' },
      ],
    },
  },
  {
    id: 3, label: 'AskMyDoc', cluster: 0, category: 'LLM systems',
    title: 'AskMyDoc',
    tagline: 'RAG system for research papers',
    signal: '>85% faithfulness on RAGAS',
    description: 'Production-grade RAG pipeline combining BM25 keyword search with dense vector retrieval and SBERT reranking. Citation-grounded generation, evaluated with RAGAS on 100+ QA pairs at over 85% faithfulness. No hallucinated answers: it returns “I don’t know” when the sources don’t support one.',
    technologies: ['LangChain', 'ChromaDB', 'SBERT', 'BM25', 'RAGAS'],
    githubLink: 'https://github.com/ShadowOO7/AskMyDoc-RAG-System-for-Research-Papers',
  },
  {
    id: 4, label: 'Face mask', cluster: 3, category: 'Vision',
    title: 'Face mask detection',
    tagline: 'Real-time detection and alert system',
    signal: '95–97% accuracy at 20–25 FPS on CPU',
    description: 'OpenCV DNN with MobileNetV2 transfer learning, running at 20–25 FPS on CPU. Sends screenshots and email alerts on violation. Published in IJSREM.',
    technologies: ['OpenCV DNN', 'MobileNetV2', 'Transfer Learning', 'Python'],
    githubLink: 'https://github.com/ShadowOO7/Real-Time-Face-Mask-Detector-With-E-mail-Alert-',
  },
  {
    id: 5, label: 'Trip planner', cluster: 3, category: 'Full-stack',
    title: 'Trip Planning Assistant',
    tagline: 'Real-time collaborative travel planner',
    signal: 'Live group itineraries via Socket.IO',
    description: 'Collaborative travel planner built on the MERN stack, with live group itineraries synced through Socket.IO.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    githubLink: 'https://github.com/ShadowOO7/Real-Time-Trip-Planning-Assistant',
  },
  {
    id: 6, label: 'Finance', cluster: 3, category: 'Full-stack',
    title: 'Personal Finance Assistant',
    tagline: 'Full-stack finance tracker',
    signal: 'PDF receipt parsing',
    description: 'Full-stack finance tracker with PDF receipt parsing and income and expense visualization.',
    technologies: ['React', 'Express', 'MongoDB', 'JWT'],
    githubLink: 'https://github.com/ShadowOO7/Personal-Finance-Tracker',
  },
];

export const skillGroups = [
  { category: 'AI / ML / GenAI', skills: ['PyTorch', 'HuggingFace Transformers', 'PEFT', 'LoRA', 'QLoRA', 'LangChain', 'Sentence-Transformers', 'CLIP', 'LLMs', 'RAG', 'Multimodal Systems', 'Agentic AI'] },
  { category: 'Vector & Search', skills: ['FAISS', 'ChromaDB', 'BM25', 'Embedding Models', 'Semantic Search'] },
  { category: 'Programming & Data', skills: ['Python', 'C++', 'SQL', 'MySQL', 'MongoDB'] },
  { category: 'Tools & Platforms', skills: ['Git', 'Docker', 'Linux', 'Google Colab', 'Hugging Face Hub', 'Weights & Biases', 'Kaggle'] },
];

export const experience = [
  {
    when: 'Nov 2026 – present', role: 'Python Developer, LLM post-training', org: 'Parsewave, remote',
    points: [
      'Curate LLM post-training datasets and build Python tooling to generate, validate and transform data across JSON, CSV and YAML.',
      'Evaluate models on custom benchmarks and build RL environments for agent evaluation.',
    ],
  },
  {
    when: 'Aug 2024 – Jun 2026', role: 'Teaching Assistant, Machine Learning and Principles of Programming Languages', org: 'IIIT Allahabad',
    points: ['Supported 100+ students on regression, classification, feature engineering, model evaluation and programming paradigms, with Python tutorials and feedback.'],
  },
  { when: 'Aug 2024 – Jun 2026', role: 'M.Tech, Information Technology (ML and Intelligent Systems)', org: 'IIIT Allahabad', points: ['Thesis: VSCE-EL, visually-driven multimodal entity linking.'] },
  { when: 'Aug 2018 – Jul 2022', role: 'B.Tech, Information Technology', org: 'SSTC Bhilai' },
];

export const recognition = [
  { k: '2025', v: 'Selected for Amazon ML Summer School, top 3,000 nationally' },
  { k: '2024–25', v: 'HDFC Bank Parivartan ECSS award' },
  { k: '2024', v: 'Qualified GATE' },
  { k: 'Paper', v: 'Real-time face-mask detection, published in IJSREM' },
  { k: 'Practice', v: '350+ DSA problems across LeetCode, GeeksforGeeks and Codeforces' },
];

// Which projects use each skill (by project id). Skills with no match are not clickable.
export const skillUses = {
  PyTorch: [2], 'HuggingFace Transformers': [2], PEFT: [2], LoRA: [2], QLoRA: [2], LangChain: [3],
  'Sentence-Transformers': [3], CLIP: [2], LLMs: [0, 1, 2, 3], RAG: [0, 3], 'Multimodal Systems': [2], 'Agentic AI': [1],
  ChromaDB: [0, 1, 3], BM25: [0, 3], 'Embedding Models': [0, 2, 3], 'Semantic Search': [0, 3],
  Python: [0, 1, 3, 4], SQL: [1], MongoDB: [5, 6], Docker: [0], OpenCV: [4],
};

// Regions of the hero "embedding map". Positions are normalised 0-1.
export const clusters = [
  { name: 'retrieval', x: 0.27, y: 0.4 },
  { name: 'models', x: 0.73, y: 0.4 },
  { name: 'systems', x: 0.27, y: 0.76 },
  { name: 'data and apps', x: 0.73, y: 0.76 },
];

const extra = [
  ['FAISS', 0], ['ChromaDB', 0], ['BM25', 0], ['Semantic search', 0, 'Semantic Search'], ['Embeddings', 0, 'Embedding Models'], ['RAG', 0],
  ['PyTorch', 1], ['Transformers', 1, 'HuggingFace Transformers'], ['LoRA', 1], ['QLoRA', 1], ['CLIP', 1], ['PEFT', 1], ['LLMs', 1],
  ['LangChain', 2], ['Agentic AI', 2], ['Docker', 2], ['Python', 2], ['SQL', 2], ['Linux', 2], ['C++', 2],
  ['MongoDB', 3], ['MySQL', 3], ['OpenCV', 3], ['Kaggle', 3],
];

export const nodes = [
  ...projects.map((p) => ({ label: p.label, kind: 'project', cluster: p.cluster, pid: p.id })),
  ...extra.map(([label, cluster, key]) => ({ label, kind: 'skill', cluster, uses: skillUses[key || label] || [] })),
];
