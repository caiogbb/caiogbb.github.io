export const profile = {
  name: "Caio Gabriel Barreto Balieiro",
  shortName: "Caio G. B. Balieiro",
  email: "cbalieiro39@gmail.com",
  phone: "+55 (92) 99126-3473",
  location: "Manaus, Amazonas, Brasil",
  github: "https://github.com/caiogbb",
  linkedin: "https://www.linkedin.com/in/caio-balieiro-m-sc-a0711b188",
  lattes: "http://lattes.cnpq.br/7155498703018831",
  photo: "/foto_caio_balieiro_3x4.jpeg",
  resumePt: "/curriculo-caio-pt.pdf",
  resumeEn: "/curriculo-caio-en.pdf",
};

export const experiencesPt = [
  {
    company: "Instituto de Desenvolvimento Tecnológico – INDT",
    role: "Consultor de Ciência de Dados",
    period: "Abril de 2026 – Atual",
    location: "Manaus, AM",
    description:
      "Atuação como especialista e líder técnico em projetos de pesquisa, desenvolvimento e inovação. Responsável pela concepção de arquiteturas, desenvolvimento e validação de modelos de IA, séries temporais, visão computacional, IA Generativa, APIs, pipelines de dados e soluções de MLOps para aplicações industriais.",
  },
  {
    company: "CESAR",
    role: "Cientista de Dados Especialista",
    period: "Outubro de 2025 – Abril de 2026",
    location: "Remoto",
    description:
      "Liderança técnica no desenvolvimento de dashboards, modelos de aprendizado de máquina e soluções de IA Generativa para cliente internacional do setor de tecnologia, com foco em automação de processos, análise de dados e agentes de IA.",
  },
  {
    company: "FIT Tecnologia",
    role: "Cientista de Dados Especialista",
    period: "Abril de 2025 – Outubro de 2025",
    location: "Manaus, AM",
    description:
      "Desenvolvimento de soluções de IA Generativa e agentes inteligentes para processos de manufatura de cliente internacional do setor de tecnologia.",
  },
  {
    company: "Sys Manager",
    role: "Cientista de Dados Especialista",
    period: "Março de 2025 – Junho de 2025",
    location: "Remoto",
    description:
      "Desenvolvimento de análises de dados, indicadores de desempenho e modelos de predição de churn para apoio a campanhas de marketing e tomada de decisão usando Google Cloud Platform.",
  },
  {
    company: "Universidade Federal do Amazonas",
    role: "Professor Substituto de Estatística",
    period: "2024 – 2026",
    location: "Manaus, AM",
    description:
      "Docência em disciplinas de Probabilidade e Estatística para cursos de graduação, elaboração de avaliações, materiais didáticos e atividades práticas utilizando métodos estatísticos.",
  },
  {
    company: "Instituto de Pesquisas Eldorado",
    role: "Cientista de Dados",
    period: "Dezembro de 2022 – Fevereiro de 2025",
    location: "Manaus, AM",
    description:
      "Desenvolvimento de modelos de churn, detecção de fraude, segmentação de clientes, recomendação de aplicativos, análise de indicadores e dashboards para cliente global do setor de tecnologia.",
  },
  {
    company: "A3Data",
    role: "Cientista de Dados",
    period: "Abril de 2022 – Dezembro de 2022",
    location: "Remoto",
    description:
      "Desenvolvimento de modelos de predição de churn, análise de sobrevivência e segmentação de clientes para apoio às estratégias de retenção e relacionamento de banco digital.",
  },
];

export const experiencesEn = [
  {
    company: "Institute for Technological Development – INDT",
    role: "Data Science Consultant",
    period: "April 2026 – Present",
    location: "Manaus, Brazil",
    description:
      "Technical leadership in research, development and innovation projects. Responsible for AI architectures, model development and validation, time series, computer vision, Generative AI, APIs, data pipelines and MLOps solutions for industrial applications.",
  },
  {
    company: "CESAR",
    role: "Specialist Data Scientist",
    period: "October 2025 – April 2026",
    location: "Remote",
    description:
      "Technical leadership in dashboards, machine learning models and Generative AI solutions for an international technology client, focusing on process automation, data analytics and AI agents.",
  },
  {
    company: "FIT Tecnologia",
    role: "Specialist Data Scientist",
    period: "April 2025 – October 2025",
    location: "Manaus, Brazil",
    description:
      "Development of Generative AI solutions and intelligent agents for manufacturing processes of an international technology client.",
  },
  {
    company: "Sys Manager",
    role: "Specialist Data Scientist",
    period: "March 2025 – June 2025",
    location: "Remote",
    description:
      "Data analysis, performance indicators and churn prediction models to support marketing campaigns and decision-making using Google Cloud Platform.",
  },
  {
    company: "Federal University of Amazonas",
    role: "Substitute Professor of Statistics",
    period: "2024 – 2026",
    location: "Manaus, Brazil",
    description:
      "Teaching Probability and Statistics courses, preparing assessments, teaching materials and practical activities using statistical methods.",
  },
  {
    company: "Eldorado Research Institute",
    role: "Data Scientist",
    period: "December 2022 – February 2025",
    location: "Manaus, Brazil",
    description:
      "Development of churn models, fraud detection, customer segmentation, app recommendation systems, KPI analysis and dashboards for a global technology client.",
  },
  {
    company: "A3Data",
    role: "Data Scientist",
    period: "April 2022 – December 2022",
    location: "Remote",
    description:
      "Development of churn prediction models, survival analysis and customer segmentation to support retention strategies for a digital bank.",
  },
];

export const projectsPt = [
  {
    title: "Monitoramento inteligente de processos industriais",
    year: "2026",
    summary:
      "Solução para monitoramento de séries temporais industriais, identificação de desvios de temperatura, detecção de anomalias e geração de alertas em tempo real.",
    details:
      "O projeto foi concebido para apoiar operações industriais que precisam acompanhar variáveis críticas de processo em tempo real. A solução combina ingestão de dados, análise temporal, modelos estatísticos e algoritmos de IA para identificar comportamentos fora do padrão. Além da camada analítica, foram definidos componentes de API, orquestração, banco de dados, monitoramento e rastreabilidade dos experimentos.",
    technologies: ["Python", "Scikit-learn", "Statsmodels", "PyTorch", "FastAPI", "Docker", "Airflow", "PostgreSQL", "MLflow"],
  },
  {
    title: "Automação de processos com IA Generativa",
    year: "2026",
    summary:
      "Agentes de IA e aplicações baseadas em modelos de linguagem para automatizar tarefas operacionais, consultas em dados corporativos e análise de documentos.",
    details:
      "O foco foi transformar atividades repetitivas em fluxos inteligentes com LLMs, RAG e agentes. A arquitetura permite consultar dados corporativos, interpretar documentos, gerar respostas estruturadas e apoiar decisões com menor esforço operacional.",
    technologies: ["Gemini", "LangChain", "LangGraph", "RAG", "BigQuery", "Cloud Run", "Python"],
  },
  {
    title: "OCR e LLM para documentos técnicos",
    year: "2026",
    summary:
      "Plataforma para extração, estruturação, comparação e geração automática de relatórios a partir de documentos técnicos.",
    details:
      "A solução combina OCR, modelos de linguagem e geração automatizada de documentos. O fluxo extrai conteúdo de PDFs técnicos, estrutura informações em JSON, compara resultados e gera relatórios em Markdown e DOCX.",
    technologies: ["OCR", "Ollama", "Python", "Streamlit", "Docker", "JSON", "Markdown", "DOCX"],
  },
  {
    title: "Busca de padrões em séries temporais com banco vetorial",
    year: "2026",
    summary:
      "Arquitetura para geração de janelas temporais, criação de embeddings e recuperação de padrões similares.",
    details:
      "O projeto explora como representar trechos de séries temporais como embeddings vetoriais para permitir busca por similaridade. Essa abordagem ajuda a recuperar padrões históricos parecidos com eventos atuais.",
    technologies: ["Python", "Milvus", "APIs", "Embeddings", "Similaridade Vetorial"],
  },
  {
    title: "Recomendação de campanhas com modelos de linguagem",
    year: "2026",
    summary:
      "Sistema para geração automática de campanhas personalizadas com base em dados comportamentais, transacionais e operacionais.",
    details:
      "A solução utiliza dados de comportamento, transações e regras de negócio para gerar recomendações de campanhas personalizadas. O modelo propõe objetivo, tipo de campanha, desconto, período, público e justificativa de negócio.",
    technologies: ["Gemini", "Vertex AI", "BigQuery", "Python", "Regras de Negócio"],
  },
  {
    title: "Monitoramento de segurança com visão computacional",
    year: "2026",
    summary:
      "Solução para detecção e rastreamento de pessoas, análise de permanência em zonas de risco, mapas de calor, logs e relatórios automáticos.",
    details:
      "O projeto propõe uso de visão computacional para apoiar segurança operacional. A solução identifica presença, permanência e deslocamento em zonas críticas, gerando evidências e relatórios automáticos.",
    technologies: ["Computer Vision", "Detecção de Objetos", "Tracking", "Mapas de Calor", "Python"],
  },
];

export const projectsEn = [
  {
    title: "Intelligent industrial process monitoring",
    year: "2026",
    summary:
      "Solution for industrial time series monitoring, temperature deviation detection, anomaly detection and real-time alerts.",
    details:
      "The project was designed to support industrial operations that need to monitor critical process variables in real time. The solution combines data ingestion, temporal analysis, statistical models and AI algorithms to identify abnormal behavior.",
    technologies: ["Python", "Scikit-learn", "Statsmodels", "PyTorch", "FastAPI", "Docker", "Airflow", "PostgreSQL", "MLflow"],
  },
  {
    title: "Process automation with Generative AI",
    year: "2026",
    summary:
      "AI agents and language-model-based applications to automate operational tasks, corporate data queries and document analysis.",
    details:
      "The goal was to transform repetitive tasks into intelligent workflows using LLMs, RAG and agents. The architecture supports corporate data queries, document interpretation and structured responses.",
    technologies: ["Gemini", "LangChain", "LangGraph", "RAG", "BigQuery", "Cloud Run", "Python"],
  },
  {
    title: "OCR and LLM for technical documents",
    year: "2026",
    summary:
      "Platform for extraction, structuring, comparison and automatic report generation from technical documents.",
    details:
      "The solution combines OCR, language models and automated document generation. The workflow extracts technical PDF content, structures information in JSON, compares results and generates Markdown and DOCX reports.",
    technologies: ["OCR", "Ollama", "Python", "Streamlit", "Docker", "JSON", "Markdown", "DOCX"],
  },
  {
    title: "Time series pattern search with vector database",
    year: "2026",
    summary:
      "Architecture for generating temporal windows, creating embeddings and retrieving similar patterns.",
    details:
      "The project explores how to represent time series segments as vector embeddings to enable similarity search and retrieve historical patterns similar to current events.",
    technologies: ["Python", "Milvus", "APIs", "Embeddings", "Vector Similarity"],
  },
  {
    title: "Campaign recommendation with language models",
    year: "2026",
    summary:
      "System for automatic generation of personalized campaigns using behavioral, transactional and operational data.",
    details:
      "The solution uses behavioral data, transactions and business rules to generate personalized campaign recommendations including objective, campaign type, discount, duration, audience and business rationale.",
    technologies: ["Gemini", "Vertex AI", "BigQuery", "Python", "Business Rules"],
  },
  {
    title: "Safety monitoring with computer vision",
    year: "2026",
    summary:
      "Solution for people detection and tracking, zone permanence analysis, heatmaps, logs and automated reports.",
    details:
      "The project proposes computer vision to support operational safety by identifying presence, movement and permanence in critical areas, generating evidence and automatic reports.",
    technologies: ["Computer Vision", "Object Detection", "Tracking", "Heatmaps", "Python"],
  },
];

export const skillsPt = [
  "Python", "R", "SQL", "Git", "GitLab", "Machine Learning", "Séries Temporais",
  "Análise de Sobrevivência", "LLMs", "RAG", "Gemini", "Ollama", "LangChain",
  "LangGraph", "Embeddings", "Milvus", "OCR", "Visão Computacional", "MLflow",
  "Airflow", "FastAPI", "Docker", "GCP", "AWS", "BigQuery", "Cloud Run",
  "Vertex AI", "Streamlit", "Power BI", "Looker Studio", "PostgreSQL"
];

export const skillsEn = [
  "Python", "R", "SQL", "Git", "GitLab", "Machine Learning", "Time Series",
  "Survival Analysis", "LLMs", "RAG", "Gemini", "Ollama", "LangChain",
  "LangGraph", "Embeddings", "Milvus", "OCR", "Computer Vision", "MLflow",
  "Airflow", "FastAPI", "Docker", "GCP", "AWS", "BigQuery", "Cloud Run",
  "Vertex AI", "Streamlit", "Power BI", "Looker Studio", "PostgreSQL"
];

export const educationPt = [
  ["Doutorado em Estatística", "Universidade Federal do Amazonas", "2024 – Atual"],
  ["Mestrado em Estatística", "Universidade Federal de Minas Gerais", "2019 – 2021"],
  ["Bacharelado em Estatística", "Universidade Federal do Amazonas", "2014 – 2019"],
];

export const educationEn = [
  ["PhD in Statistics", "Federal University of Amazonas", "2024 – Present"],
  ["MSc in Statistics", "Federal University of Minas Gerais", "2019 – 2021"],
  ["BSc in Statistics", "Federal University of Amazonas", "2014 – 2019"],
];
