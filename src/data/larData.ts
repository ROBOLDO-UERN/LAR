export type Language = 'pt' | 'en';

export interface BiText {
  pt: string;
  en: string;
}

export const tr = (item: BiText, lang: Language): string => item[lang];

export interface FocusItem {
  id: string;
  code: string;
  icon: 'bot' | 'brain' | 'compass' | 'heart' | 'cpu' | 'sparkles';
  accent: string;
  glow: string;
  badge: BiText;
  title: BiText;
  shortDesc: BiText;
  deepDesc: BiText;
  highlights: BiText[];
  tags: string[];
  zoneUrl: string;
  zoneLabel: BiText;
  featuredSpan?: boolean;
}

export interface TeamMember {
  id: string;
  group: 'professor' | 'student';
  name: string;
  fullName: string;
  initials: string;
  roleBadge: BiText;
  title: BiText;
  degree: BiText;
  bio: BiText;
  specialties: BiText[];
  accentFrom: string;
  accentTo: string;
  email?: string;
  links: {
    label: string;
    url: string;
    kind: 'github' | 'lattes' | 'orcid' | 'scholar' | 'email';
  }[];
}

export interface RepoItem {
  id: string;
  name: string;
  zone: 'all' | 'core' | 'ihr' | 'ai' | 'hw' | 'edu';
  zoneBadge: BiText;
  description: BiText;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  category: BiText;
  title: BiText;
  caption: BiText;
}

export interface PublicationItem {
  id: string;
  year: string;
  venue: string;
  badge: string;
  title: string;
  authors: string;
  summary: BiText;
  url: string;
}

export const HERO_STATS: { value: string; label: BiText; detail: BiText }[] = [
  {
    value: '2019',
    label: { pt: 'Institucionalização', en: 'Established' },
    detail: { pt: 'DCC • UERN Campus Natal', en: 'Computer Science • UERN Natal' },
  },
  {
    value: '6',
    label: { pt: 'Focos de Pesquisa', en: 'Research Pillars' },
    detail: { pt: 'Robótica, IA, Visão & Inclusão', en: 'Robotics, AI, Vision & Inclusion' },
  },
  {
    value: '12+',
    label: { pt: 'Repositórios Abertos', en: 'Open Repositories' },
    detail: { pt: 'Ecossistema ROBOLDO-UERN', en: 'ROBOLDO-UERN Ecosystem' },
  },
  {
    value: 'Q1/IEEE',
    label: { pt: 'Impacto Científico', en: 'Scientific Impact' },
    detail: { pt: 'Springer, IEEE SBR & SBC JBCS', en: 'Springer, IEEE SBR & SBC JBCS' },
  },
];

export const ABOUT_PILLARS: {
  id: string;
  icon: 'graduation' | 'microscope' | 'accessibility' | 'code';
  title: BiText;
  desc: BiText;
}[] = [
  {
    id: 'research',
    icon: 'microscope',
    title: { pt: 'Pesquisa Científica Aplicada', en: 'Applied Scientific Research' },
    desc: {
      pt: 'Investigação de ponta em Interação Humano-Robô (IHR), mapeamento probabilístico, visão computacional e síntese neural de voz com publicações internacionais.',
      en: 'Cutting-edge research in Human-Robot Interaction (HRI), probabilistic mapping, computer vision, and neural speech synthesis published internationally.',
    },
  },
  {
    id: 'inclusion',
    icon: 'accessibility',
    title: { pt: 'Inclusão, Educação & Acessibilidade', en: 'Inclusion, Education & Accessibility' },
    desc: {
      pt: 'Desenvolvimento do robô social Roboldo, kits CellBots de baixo custo e pranchas assistivas (TEA/CAA) que conectam a universidade às escolas públicas.',
      en: 'Building the Roboldo social robot, low-cost CellBots kits, and AAC assistive tools that bridge university innovation and public schools.',
    },
  },
  {
    id: 'formation',
    icon: 'graduation',
    title: { pt: 'Formação de Novos Pesquisadores', en: 'Training Next-Gen Researchers' },
    desc: {
      pt: 'Ambiente colaborativo que integra estudantes de graduação, iniciação científica (PIBIC), residência tecnológica e mestrado lado a lado com docentes.',
      en: 'A collaborative environment uniting undergraduate researchers, PIBIC fellows, IoT residents, and M.Sc. candidates alongside faculty mentors.',
    },
  },
  {
    id: 'opensource',
    icon: 'code',
    title: { pt: 'Ciência Aberta & Cultura Maker', en: 'Open Science & Maker Culture' },
    desc: {
      pt: 'Arquitetura modular open-source na organização ROBOLDO-UERN, integrando impressão 3D, firmware Dual-ESP32, CI/CD automatizado e Recursos Educacionais Abertos.',
      en: 'Modular open-source architecture at ROBOLDO-UERN uniting 3D printing, Dual-ESP32 firmware, automated CI/CD, and Open Educational Resources.',
    },
  },
];

export const FOCUS_AREAS: FocusItem[] = [
  {
    id: 'social-robotics',
    code: 'FOCO 01 • ZONA IHR',
    icon: 'bot',
    accent: 'from-cyan-500 to-teal-500',
    glow: 'rgba(6, 182, 212, 0.18)',
    badge: { pt: 'Carro-Chefe LAR', en: 'Flagship Track' },
    title: {
      pt: 'Robótica Social, Afetiva & Interação Humano-Robô',
      en: 'Social, Affective Robotics & Human-Robot Interaction',
    },
    shortDesc: {
      pt: 'Concepção de robôs sociais expressivos como o Roboldo, investigando empatia, confiança pública, persuasão, expressões faciais dinâmicas e gestos não-verbais.',
      en: 'Designing expressive social robots like Roboldo, investigating empathy, public trust, dynamic facial expressions, and non-verbal gestures.',
    },
    deepDesc: {
      pt: 'Exploramos como robôs físicos e agentes interativos se comunicam de forma natural e acolhedora com crianças, estudantes e o público geral. O projeto Roboldo combina telas faciais inteligentes (Nextion/DWIN com lipsync), braços articulados 3-DoF impressos em 3D e coreografias expressivas validadas experimentalmente.',
      en: 'We explore how physical robots and interactive agents communicate naturally and warmly with children, students, and the public. Project Roboldo pairs smart facial displays (Nextion/DWIN with lipsync), 3D-printed 3-DoF articulated arms, and experimentally validated expressive choreographies.',
    },
    highlights: [
      {
        pt: 'Expressões faciais reativas, sincronia labial (lipsync) e gêmeo digital 3D em tempo real',
        en: 'Reactive facial expressions, real-time lipsync, and 3D digital twin simulation',
      },
      {
        pt: 'Estudos empíricos de usabilidade, percepção afetiva e confiança humano-robô',
        en: 'Empirical usability, affective perception, and human-robot trust studies',
      },
    ],
    tags: ['Roboldo', 'IHR / HRI', 'Computação Afetiva', 'Nextion / DWIN', 'Gestos 3-DoF'],
    zoneUrl: 'https://github.com/orgs/ROBOLDO-UERN/projects/2',
    zoneLabel: { pt: 'Zona 2 & 3 • Voz, Expressividade e IHR', en: 'Zone 2 & 3 • Voice, Expressivity & HRI' },
    featuredSpan: true,
  },
  {
    id: 'ai-voice-vision',
    code: 'FOCO 02 • ZONA IA',
    icon: 'brain',
    accent: 'from-violet-500 to-indigo-500',
    glow: 'rgba(139, 92, 246, 0.18)',
    badge: { pt: 'IA & Cognição', en: 'AI & Cognition' },
    title: {
      pt: 'Inteligência Artificial, Voz Neural & Visão Computacional',
      en: 'Artificial Intelligence, Neural Voice & Computer Vision',
    },
    shortDesc: {
      pt: 'Conversação natural com LLMs locais/nuvem, síntese de voz neural offline (Piper TTS pt-BR), detecção visual com YOLO e modelos de Deep Learning.',
      en: 'Natural dialogue with local/cloud LLMs, offline neural speech synthesis (Piper TTS pt-BR), YOLO visual detection, and Deep Learning.',
    },
    deepDesc: {
      pt: 'Desenvolvemos pipelines cognitivos que operam mesmo sem internet em escolas e eventos: reconhecimento de fala (STT), geração de respostas pedagógicas seguras via LLMs, síntese de voz neural em português (ONNX/Piper TTS) e percepção visual inteligente para reconhecimento de cenas e objetos.',
      en: 'We build cognitive pipelines capable of running offline in schools and outreach events: speech recognition (STT), safe pedagogical LLM dialogue, Portuguese neural speech synthesis (ONNX/Piper TTS), and intelligent visual scene perception.',
    },
    highlights: [
      {
        pt: 'Voz neural 100% offline em português brasileiro com baixa latência embarcada',
        en: '100% offline Brazilian Portuguese neural TTS with low embedded latency',
      },
      {
        pt: 'Visão computacional aplicada à robótica assistiva, rastreabilidade e percepção semântica',
        en: 'Computer vision applied to assistive robotics, traceability, and semantic perception',
      },
    ],
    tags: ['LLMs & STT', 'Piper TTS (ONNX)', 'PyTorch', 'YOLO', 'Visão Computacional'],
    zoneUrl: 'https://github.com/orgs/ROBOLDO-UERN/projects/3',
    zoneLabel: { pt: 'Zona 3 • Inteligência Artificial', en: 'Zone 3 • Artificial Intelligence' },
  },
  {
    id: 'slam-navigation',
    code: 'FOCO 03 • ZONA SLAM',
    icon: 'compass',
    accent: 'from-emerald-500 to-teal-500',
    glow: 'rgba(16, 185, 129, 0.18)',
    badge: { pt: 'Autonomia Móvel', en: 'Mobile Autonomy' },
    title: {
      pt: 'Robótica Móvel, SLAM & Navegação Socialmente Consciente',
      en: 'Mobile Robotics, SLAM & Socially Aware Navigation',
    },
    shortDesc: {
      pt: 'Mapeamento probabilístico 2D e 2,5D/3D (Occupancy-Elevation Grid), fusão sensorial (LiDAR, IMU, Estéreo) e navegação segura entre humanos.',
      en: 'Probabilistic 2D and 2.5D/3D mapping (Occupancy-Elevation Grid), sensor fusion (LiDAR, IMU, Stereo), and safe human-aware navigation.',
    },
    deepDesc: {
      pt: 'Unimos tradição em filtragem estocástica (Filtro de Kalman Estendido e Grades de Ocupação-Elevação) às abordagens modernas de Navegação Socialmente Consciente (SAN), permitindo que robôs móveis se localizem, desviem de obstáculos e respeitem a proxêmica humana.',
      en: 'Combining foundational stochastic filtering (Extended Kalman Filter and Occupancy-Elevation Grids) with modern Socially Aware Navigation (SAN), enabling mobile robots to localize, avoid obstacles, and respect human proxemics.',
    },
    highlights: [
      {
        pt: 'Fusão sensorial probabilística com LiDAR, odometria de rodas, câmeras estéreo e IMU',
        en: 'Probabilistic sensor fusion with LiDAR, wheel odometry, stereo vision, and IMU',
      },
      {
        pt: 'Planejamento de trajetórias, POIs interativos e percepção semântica de ambientes',
        en: 'Path planning, interactive POIs, and semantic environment perception',
      },
    ],
    tags: ['SLAM 2D/3D', 'OEG Grid', 'LiDAR & IMU', 'Filtro de Kalman', 'SAN'],
    zoneUrl: 'https://github.com/orgs/ROBOLDO-UERN/projects/1',
    zoneLabel: { pt: 'Zona 1 • SLAM & Navegação', en: 'Zone 1 • SLAM & Navigation' },
  },
  {
    id: 'assistive-edu',
    code: 'FOCO 04 • ZONA EDUCA',
    icon: 'heart',
    accent: 'from-amber-500 to-orange-500',
    glow: 'rgba(245, 158, 11, 0.18)',
    badge: { pt: 'Impacto Social', en: 'Social Impact' },
    title: {
      pt: 'Tecnologias Assistivas, Gamificação & Educação Inclusiva',
      en: 'Assistive Tech, Gamification & Inclusive Education',
    },
    shortDesc: {
      pt: 'Jogos educativos em Flutter, Comunicação Alternativa e Aumentativa (TEA/CAA/PECS), kits CellBots de baixo custo e Lojinha de apps do Roboldo.',
      en: 'Educational Flutter games, Augmentative & Alternative Communication (ASD/AAC/PECS), low-cost CellBots kits, and the Roboldo App Store.',
    },
    deepDesc: {
      pt: 'Criamos tecnologias pensadas para ninguém ficar de fora: pranchas de comunicação alternativa para crianças no espectro autista (TEA), ferramentas de auxílio à locomoção para pessoas com deficiência visual, recursos educacionais abertos (REA) e oficinas em escolas públicas.',
      en: 'We build technologies designed so no learner is left behind: AAC communication boards for autistic children (ASD), mobility guidance tools for visually impaired users, open educational resources (OER), and public-school outreach.',
    },
    highlights: [
      {
        pt: 'Ecossistema Roboldo Educa & Lojinha de jogos acessíveis em Flutter com SDK aberto',
        en: 'Roboldo Educa ecosystem & accessible Flutter game store with an open SDK',
      },
      {
        pt: 'Kits robóticos acessíveis (CellBots) e formação colaborativa em Educação Especial',
        en: 'Low-cost robotic kits (CellBots) and collaborative Special Education training',
      },
    ],
    tags: ['TEA / CAA (PECS)', 'Flutter Games', 'CellBots', 'Educação Especial', 'REA'],
    zoneUrl: 'https://github.com/orgs/ROBOLDO-UERN/projects/5',
    zoneLabel: { pt: 'Zona 5 • Gamificação, Apps & Lojinha', en: 'Zone 5 • Gamification, Apps & Store' },
  },
  {
    id: 'embedded-iot',
    code: 'FOCO 05 • ZONA HARDWARE',
    icon: 'cpu',
    accent: 'from-sky-500 to-blue-600',
    glow: 'rgba(14, 165, 233, 0.18)',
    badge: { pt: 'Hardware & IoT', en: 'Hardware & IoT' },
    title: {
      pt: 'Sistemas Embarcados, IoT, Controle & Prototipagem 3D',
      en: 'Embedded Systems, IoT, Control & 3D Prototyping',
    },
    shortDesc: {
      pt: 'Arquitetura Dual-ESP32 em C/C++, controle PID de motores, Web Serial API, telemetria MQTT, modelagem CAD 3D e automação sustentável.',
      en: 'Dual-ESP32 C/C++ firmware, PID motor control, Web Serial API, MQTT telemetry, 3D CAD modeling, and sustainable automation.',
    },
    deepDesc: {
      pt: 'Do desenho mecânico em CAD e impressão 3D das articulações até as placas eletrônicas, gerenciamento de baterias (BMS), parada de emergência (E-Stop) e firmwares de tempo real: projetamos plataformas robóticas abertas, reparáveis e de baixo custo.',
      en: 'From mechanical 3D CAD modeling and 3D-printed joints to electronics, battery management (BMS), emergency stop (E-Stop) safety, and real-time firmware: we engineer open, repairable, low-cost robotic hardware.',
    },
    highlights: [
      {
        pt: 'RoboControl Studio com Web Serial API para calibração cinemática direta pelo navegador',
        en: 'RoboControl Studio with Web Serial API for direct browser kinematic calibration',
      },
      {
        pt: 'Modelagem mecânica CAD 3D, impressão 3D no laboratório e Tecnologia Verde',
        en: '3D mechanical CAD modeling, in-lab 3D printing, and sustainable Green Tech',
      },
    ],
    tags: ['Dual-ESP32', 'C/C++ PlatformIO', 'Web Serial', 'CAD & Impressão 3D', 'MQTT'],
    zoneUrl: 'https://github.com/orgs/ROBOLDO-UERN/projects/4',
    zoneLabel: { pt: 'Zona 4 • Mecânica, Elétrica & Hardware', en: 'Zone 4 • Mechanics, Electrical & Hardware' },
  },
  {
    id: 'graphics-modeling',
    code: 'FOCO 06 • MODELAGEM',
    icon: 'sparkles',
    accent: 'from-rose-500 to-pink-600',
    glow: 'rgba(244, 63, 94, 0.18)',
    badge: { pt: 'Simulação & Ciência', en: 'Simulation & Science' },
    title: {
      pt: 'Computação Gráfica, Gêmeos Digitais & Modelagem Computacional',
      en: 'Computer Graphics, Digital Twins & Computational Modeling',
    },
    shortDesc: {
      pt: 'Simuladores 3D interativos, processamento digital de imagens, personagens virtuais, neurociência/biologia computacional e replicabilidade científica.',
      en: 'Interactive 3D simulators, digital image processing, virtual characters, computational biology/neuroscience, and scientific replicability.',
    },
    deepDesc: {
      pt: 'Integramos síntese gráfica, gêmeos digitais em OpenGL/Web3D para testar cinemática robótica antes da execução física, processamento avançado de imagens médicas e biológicas e estudos sobre plasticidade neural e percepção visual.',
      en: 'We integrate computer graphics, OpenGL/Web3D digital twins for validating robot kinematics prior to hardware execution, biomedical image processing, and computational models of neural plasticity and visual perception.',
    },
    highlights: [
      {
        pt: 'Simuladores cinemáticos 3D sincronizados com robôs físicos e validação de avatares virtuais',
        en: '3D kinematic simulators synced with physical robots and virtual character validation',
      },
      {
        pt: 'Processamento de imagens, ciência de dados e rigor em replicabilidade computacional',
        en: 'Image processing, data science, and rigorous computational replicability',
      },
    ],
    tags: ['Digital Twins 3D', 'Computação Gráfica', 'Processamento de Imagens', 'Bioinformática'],
    zoneUrl: 'https://github.com/ROBOLDO-UERN',
    zoneLabel: { pt: 'Pesquisa Transversal • DCC / UERN', en: 'Cross-Cutting Research • DCC / UERN' },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  // PROFESSORES
  {
    id: 'raul-paradeda',
    group: 'professor',
    name: 'Prof. Dr. Raul Paradeda',
    fullName: 'Dr. Raul Benites Paradeda',
    initials: 'RP',
    roleBadge: { pt: 'Professor Pesquisador • Robótica Social & IHR', en: 'Faculty Researcher • Social Robotics & HRI' },
    title: {
      pt: 'Professor Adjunto — Departamento de Ciência da Computação (UERN)',
      en: 'Adjunct Professor — Department of Computer Science (UERN)',
    },
    degree: {
      pt: 'Doutor em Eng. Informática e de Computadores • IST / Universidade de Lisboa',
      en: 'Ph.D. in Computer Science & Engineering • IST / University of Lisbon',
    },
    bio: {
      pt: 'Lidera as frentes de Robótica Social, Computação Afetiva e Interação Humano-Robô (IHR) no LAR, coordenando o ecossistema do robô social Roboldo, estudos sobre confiança, persuasão, narrativas interativas e jogos digitais.',
      en: 'Leads the Social Robotics, Affective Computing, and Human-Robot Interaction (HRI) tracks at LAR, coordinating the Roboldo social robot ecosystem and studies on trust, persuasion, and interactive storytelling.',
    },
    specialties: [
      { pt: 'Robótica Social', en: 'Social Robotics' },
      { pt: 'Interação Humano-Robô', en: 'Human-Robot Interaction' },
      { pt: 'Computação Afetiva', en: 'Affective Computing' },
      { pt: 'Jogos & Agentes Virtuais', en: 'Games & Virtual Agents' },
    ],
    accentFrom: '#06b6d4',
    accentTo: '#3b82f6',
    email: 'raulparadeda@uern.br',
    links: [
      { label: 'GitHub', url: 'https://github.com/RParadeda', kind: 'github' },
      { label: 'Lattes', url: 'http://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K4777175U4', kind: 'lattes' },
      { label: 'E-mail', url: 'mailto:raulparadeda@uern.br', kind: 'email' },
    ],
  },
  {
    id: 'anderson-abner',
    group: 'professor',
    name: 'Prof. Dr. Anderson Abner',
    fullName: 'Dr. Anderson Abner de Santana Souza',
    initials: 'AA',
    roleBadge: { pt: 'Coordenador & Fundador do LAR', en: 'LAR Coordinator & Founder' },
    title: {
      pt: 'Professor Adjunto — Departamento de Ciência da Computação (UERN)',
      en: 'Adjunct Professor — Department of Computer Science (UERN)',
    },
    degree: {
      pt: 'Doutor em Engenharia Elétrica e de Computação • UFRN',
      en: 'Ph.D. in Electrical and Computer Engineering • UFRN',
    },
    bio: {
      pt: 'Fundador e coordenador do LAR (institucionalizado em 2019). Atua há mais de duas décadas em Robótica Móvel, Mapeamento Probabilístico 2,5D/3D (Occupancy-Elevation Grid), Visão Computacional Assistiva, Sistemas Embarcados e Robótica Educacional (CellBots e Roboldo).',
      en: 'Founder and coordinator of LAR (established in 2019). Over two decades of research in Mobile Robotics, 2.5D/3D Probabilistic Mapping (Occupancy-Elevation Grid), Assistive Computer Vision, Embedded Systems, and Educational Robotics.',
    },
    specialties: [
      { pt: 'Robótica Móvel & SLAM', en: 'Mobile Robotics & SLAM' },
      { pt: 'Robótica Educacional', en: 'Educational Robotics' },
      { pt: 'Visão Computacional', en: 'Computer Vision' },
      { pt: 'Sistemas Embarcados', en: 'Embedded Systems' },
    ],
    accentFrom: '#0d9488',
    accentTo: '#0284c7',
    email: 'andersonabner@uern.br',
    links: [
      { label: 'Lattes', url: 'http://lattes.cnpq.br/2563070123322776', kind: 'lattes' },
      { label: 'ORCID', url: 'https://orcid.org/0000-0002-7735-5630', kind: 'orcid' },
      { label: 'E-mail', url: 'mailto:andersonabner@uern.br', kind: 'email' },
    ],
  },
  {
    id: 'wilfredo-blanco',
    group: 'professor',
    name: 'Prof. Dr. Wilfredo Blanco',
    fullName: 'Dr. Wilfredo Blanco Figuerola',
    initials: 'WB',
    roleBadge: { pt: 'Professor Pesquisador • Visão & Modelagem', en: 'Faculty Researcher • Vision & Modeling' },
    title: {
      pt: 'Professor Adjunto — Departamento de Ciência da Computação (UERN)',
      en: 'Adjunct Professor — Department of Computer Science (UERN)',
    },
    degree: {
      pt: 'Doutor em Eng. Elétrica (UFRN) • Pós-Doutorado (Florida State University)',
      en: 'Ph.D. in Electrical Eng. (UFRN) • Postdoc (Florida State University)',
    },
    bio: {
      pt: 'Integra a equipe docente do LAR e do Grupo de Inteligência Computacional, pesquisando Computação Gráfica, Processamento Digital de Imagens, Visão Computacional, Deep Learning, Biologia/Neurociência Computacional e Replicabilidade Científica.',
      en: 'Faculty researcher at LAR and the Computational Intelligence Group, focusing on Computer Graphics, Digital Image Processing, Computer Vision, Deep Learning, Computational Biology/Neuroscience, and Replicability.',
    },
    specialties: [
      { pt: 'Computação Gráfica', en: 'Computer Graphics' },
      { pt: 'Processamento de Imagens', en: 'Image Processing' },
      { pt: 'Deep Learning', en: 'Deep Learning' },
      { pt: 'Biologia Computacional', en: 'Computational Biology' },
    ],
    accentFrom: '#6366f1',
    accentTo: '#06b6d4',
    email: 'wilfredoblanco@uern.br',
    links: [
      { label: 'Lattes', url: 'http://lattes.cnpq.br/9912829629195282', kind: 'lattes' },
      { label: 'E-mail', url: 'mailto:wilfredoblanco@uern.br', kind: 'email' },
    ],
  },

  // ALUNOS / PESQUISADORAS
  {
    id: 'artemisia-kimberlly',
    group: 'student',
    name: 'Artemísia Kimberlly',
    fullName: 'Artemísia Kimberlly Marques da Silva',
    initials: 'AK',
    roleBadge: { pt: 'Mestranda & Pesquisadora LAR', en: 'M.Sc. Student & LAR Researcher' },
    title: {
      pt: 'Mestranda em Ciência da Computação (PPgCC UERN/UFERSA) • Bacharela em CC (UERN)',
      en: 'M.Sc. Student in Computer Science (PPgCC UERN/UFERSA) • B.Sc. in CS (UERN)',
    },
    degree: {
      pt: 'Liderança Técnica Full Stack, Embarcados (ESP32), Voz Neural & Roboldo',
      en: 'Technical Lead in Full Stack, Embedded IoT (ESP32), Neural Voice & Roboldo',
    },
    bio: {
      pt: 'Atua na arquitetura de software e hardware do ecossistema Roboldo (RoboControl Studio, voz neural offline Piper TTS, braços articulados 3-DoF e aplicativo assistivo TEA/CAA), além da plataforma de Inventário do LAR e pesquisas em IHR, Visão Computacional e Navegação Social.',
      en: 'Architects software and hardware across the Roboldo ecosystem (RoboControl Studio, offline Piper TTS neural voice, 3-DoF arms, and ASD/AAC assistive apps), LAR Inventory platform, and HRI/Vision research.',
    },
    specialties: [
      { pt: 'Robótica Social & IoT', en: 'Social Robotics & IoT' },
      { pt: 'Full Stack & Flutter', en: 'Full Stack & Flutter' },
      { pt: 'Voz Neural & IA', en: 'Neural TTS & AI' },
      { pt: 'Interação Humano-Robô', en: 'Human-Robot Interaction' },
    ],
    accentFrom: '#22d3ee',
    accentTo: '#818cf8',
    links: [
      { label: 'GitHub', url: 'https://github.com/Misians', kind: 'github' },
      { label: 'ORCID', url: 'https://orcid.org/0009-0000-9724-4930', kind: 'orcid' },
    ],
  },
  {
    id: 'luiziane-paulino',
    group: 'student',
    name: 'Luiziane Paulino',
    fullName: 'Luiziane Paulino dos Santos',
    initials: 'LP',
    roleBadge: { pt: 'Pesquisadora Discente • LAR / UERN', en: 'Student Researcher • LAR / UERN' },
    title: {
      pt: 'Ciência da Computação — Universidade do Estado do Rio Grande do Norte (UERN)',
      en: 'Computer Science — State University of Rio Grande do Norte (UERN)',
    },
    degree: {
      pt: 'Pesquisa em Robótica Social, Tecnologias Assistivas & Extensão Tecnológica',
      en: 'Research in Social Robotics, Assistive Tech & Outreach',
    },
    bio: {
      pt: 'Pesquisadora vinculada aos projetos de robótica social e computação afetiva do LAR/UERN, colaborando no desenvolvimento de experiências interativas, comunicação alternativa, validação com usuários e divulgação científica em eventos de inovação.',
      en: 'Student researcher in LAR/UERN social robotics and affective computing initiatives, contributing to interactive experiences, assistive communication, user studies, and science outreach.',
    },
    specialties: [
      { pt: 'Robótica Social', en: 'Social Robotics' },
      { pt: 'Tecnologias Assistivas', en: 'Assistive Technologies' },
      { pt: 'Interação Humano-Robô', en: 'Human-Robot Interaction' },
      { pt: 'Extensão Científica', en: 'Scientific Outreach' },
    ],
    accentFrom: '#14b8a6',
    accentTo: '#38bdf8',
    links: [
      { label: 'ROBOLDO-UERN', url: 'https://github.com/ROBOLDO-UERN', kind: 'github' },
    ],
  },
  {
    id: 'maria-klara',
    group: 'student',
    name: 'Maria Klara',
    fullName: 'Maria Klara Brito Sena',
    initials: 'MK',
    roleBadge: { pt: 'Pesquisadora Discente • LAR / UERN', en: 'Student Researcher • LAR / UERN' },
    title: {
      pt: 'Ciência da Computação — Universidade do Estado do Rio Grande do Norte (UERN)',
      en: 'Computer Science — State University of Rio Grande do Norte (UERN)',
    },
    degree: {
      pt: 'Pesquisa em Percepção Semântica, Navegação Social & Robótica Educacional',
      en: 'Research in Semantic Perception, Social Navigation & Educational Robotics',
    },
    bio: {
      pt: 'Integra a equipe de pesquisa e desenvolvimento do LAR/ROBOLDO-UERN, atuando em estudos de Navegação Socialmente Consciente (SAN), percepção semântica em robôs móveis, coautoria científica (IEEE SBR) e atividades do ecossistema Roboldo.',
      en: 'Member of the LAR/ROBOLDO-UERN R&D team, researching Socially Aware Navigation (SAN), semantic perception for mobile robots, IEEE SBR scientific co-authorship, and Roboldo modules.',
    },
    specialties: [
      { pt: 'Navegação Social (SAN)', en: 'Socially Aware Navigation' },
      { pt: 'Percepção Semântica', en: 'Semantic Perception' },
      { pt: 'Pesquisa Científica', en: 'Scientific Research' },
      { pt: 'Ecossistema Roboldo', en: 'Roboldo Ecosystem' },
    ],
    accentFrom: '#a855f7',
    accentTo: '#22d3ee',
    links: [
      { label: 'GitHub', url: 'https://github.com/mklaras', kind: 'github' },
    ],
  },
];

export const REPOSITORIES: RepoItem[] = [
  {
    id: 'orbit',
    name: 'Roboldo-Orbit',
    zone: 'core',
    zoneBadge: { pt: 'Núcleo Orquestrador', en: 'Core Orchestrator' },
    description: {
      pt: 'Controlador geral, camada de abstração de hardware (HAL), launcher e SDK central que integra todos os subsistemas do Roboldo.',
      en: 'Master controller, Hardware Abstraction Layer (HAL), shell launcher, and SDK uniting all Roboldo subsystems.',
    },
    stack: ['Python', 'HAL', 'SDK', 'Arquitetura Modular'],
    repoUrl: 'https://github.com/ROBOLDO-UERN/Roboldo-Orbit',
  },
  {
    id: 'robocontrol-studio',
    name: 'RoboControl-Studio',
    zone: 'ihr',
    zoneBadge: { pt: 'IDE Web & Voz Neural', en: 'Web IDE & Neural Voice' },
    description: {
      pt: 'Painel Web Serial Dual-ESP32 para calibração cinemática (braços 3-DoF + cabeça DWIN), simulador 3D, coreografias e voz offline Piper TTS.',
      en: 'Dual-ESP32 Web Serial studio for kinematic calibration (3-DoF arms + DWIN head), 3D twin, choreographies, and offline Piper TTS.',
    },
    stack: ['Web Serial', '3D Twin', 'Piper TTS', 'ESP32'],
    repoUrl: 'https://github.com/ROBOLDO-UERN/RoboControl-Studio',
    liveUrl: 'https://roboldo-uern.github.io/RoboControl-Studio/',
  },
  {
    id: 'roboldo-base',
    name: 'Roboldo-Base',
    zone: 'edu',
    zoneBadge: { pt: 'Jogos, TEA/CAA & Lojinha', en: 'Games, AAC & Store' },
    description: {
      pt: 'Aplicações interativas e jogos educativos em Flutter voltados à inclusão escolar, Comunicação Alternativa (TEA/CAA) e Lojinha do Roboldo.',
      en: 'Interactive Flutter educational games focused on inclusive schooling, Augmentative Communication (ASD/AAC), and the Roboldo Store.',
    },
    stack: ['Flutter', 'Dart', 'TEA / CAA', 'Gamificação'],
    repoUrl: 'https://github.com/ROBOLDO-UERN/Roboldo-Base',
  },
  {
    id: 'ia-movimento',
    name: 'Roboldo-IA-Movimento',
    zone: 'ai',
    zoneBadge: { pt: 'IA, Voz & SLAM', en: 'AI, Voice & SLAM' },
    description: {
      pt: 'Algoritmos em Python de conversação natural (STT/LLM), síntese de voz neural e navegação autônoma com mapeamento SLAM.',
      en: 'Python algorithms for natural dialogue (STT/LLM), neural speech synthesis, and autonomous SLAM navigation.',
    },
    stack: ['Python', 'STT / LLM', 'SLAM', 'Navegação'],
    repoUrl: 'https://github.com/ROBOLDO-UERN/Roboldo-IA-Movimento',
  },
  {
    id: 'iot-firmware',
    name: 'Roboldo-IoT-Firmware',
    zone: 'hw',
    zoneBadge: { pt: 'Firmware Embarcado', en: 'Embedded Firmware' },
    description: {
      pt: 'Firmware embarcado em C/C++ para arquitetura Dual-ESP32 com controle PID de motores, sensores de toque capacitivo, BMS e E-Stop.',
      en: 'C/C++ embedded firmware for Dual-ESP32 featuring PID motor control, capacitive touch sensors, BMS telemetry, and E-Stop safety.',
    },
    stack: ['C / C++', 'PlatformIO', 'Dual-ESP32', 'PID'],
    repoUrl: 'https://github.com/ROBOLDO-UERN/Roboldo-IoT-Firmware',
  },
  {
    id: 'display-nextion',
    name: 'Roboldo-Display-Nextion',
    zone: 'ihr',
    zoneBadge: { pt: 'Expressões Faciais', en: 'Facial Expressions' },
    description: {
      pt: 'Interfaces faciais HMI Nextion/DWIN (.HMI/.TFT), conjunto de emoções dinâmicas e sincronia labial (lipsync) para interação afetiva.',
      en: 'Nextion/DWIN HMI facial interfaces (.HMI/.TFT), dynamic emotional states, and real-time lipsync assets.',
    },
    stack: ['Nextion / DWIN', 'HMI', 'Lipsync', 'Expressividade'],
    repoUrl: 'https://github.com/ROBOLDO-UERN/Roboldo-Display-Nextion',
  },
  {
    id: 'hardware-cad',
    name: 'Roboldo-Hardware-CAD',
    zone: 'hw',
    zoneBadge: { pt: 'Mecânica 3D & Elétrica', en: '3D CAD & Electrical' },
    description: {
      pt: 'Modelagem mecânica CAD 3D para impressão das articulações e carenagem, diagramas elétricos e dimensionamento energético.',
      en: '3D CAD mechanical models for printable joints and chassis, electrical schematics, and power sizing.',
    },
    stack: ['CAD 3D', 'Impressão 3D', 'Elétrica', 'BMS'],
    repoUrl: 'https://github.com/ROBOLDO-UERN/Roboldo-Hardware-CAD',
  },
  {
    id: 'controlador',
    name: 'Controlador-Roboldo',
    zone: 'hw',
    zoneBadge: { pt: 'Cinemática & Gêmeo 3D', en: 'Kinematics & 3D Twin' },
    description: {
      pt: 'Ferramenta em Python/OpenGL para autoria de gestos não-verbais, cinemática e comunicação Serial/Bluetooth com o Roboldo.',
      en: 'Python/OpenGL tool for authoring non-verbal gestures, kinematics, and Serial/Bluetooth robot control.',
    },
    stack: ['Python', 'OpenGL', 'Bluetooth', 'Cinemática'],
    repoUrl: 'https://github.com/ROBOLDO-UERN/Controlador-Roboldo',
  },
];

export const GALLERY_PHOTOS: GalleryItem[] = [
  {
    id: 'lab-team',
    src: './gallery/lar-lab-team.webp',
    category: { pt: 'Bancada & Equipe', en: 'Lab & Team' },
    title: { pt: 'Pesquisadores e Protótipos no LAR', en: 'Researchers & Prototypes at LAR' },
    caption: {
      pt: 'Docentes e estudantes reunidos no Laboratório de Aprendizagem Robótica (UERN Natal) com o Roboldo e plataformas móveis.',
      en: 'Faculty and students inside the Learning and Robotics Laboratory (UERN Natal) alongside Roboldo and mobile platforms.',
    },
  },
  {
    id: 'lab-rovers',
    src: './gallery/lar-lab-rovers.webp',
    category: { pt: 'Protótipos Robóticos', en: 'Robotic Prototypes' },
    title: { pt: 'Plataformas Móveis & Roboldo', en: 'Mobile Rovers & Roboldo' },
    caption: {
      pt: 'Conjunto de robôs móveis autônomos, sensores de profundidade e protótipo social desenvolvidos nas bancadas do LAR.',
      en: 'Autonomous mobile rovers, depth sensors, and social robot prototypes engineered at LAR.',
    },
  },
  {
    id: 'library-team',
    src: './gallery/lar-library-team.webp',
    category: { pt: 'Comunidade UERN', en: 'UERN Community' },
    title: { pt: 'Demonstração Científica no Campus', en: 'Campus Scientific Showcase' },
    caption: {
      pt: 'Integração entre ensino, pesquisa e extensão apresentando os robôs do LAR na biblioteca do Campus Avançado de Natal.',
      en: 'Connecting teaching, research, and outreach by showcasing LAR robots at the UERN Natal library.',
    },
  },
  {
    id: 'studio-3d',
    src: './gallery/roboldo-studio-bracos.png',
    category: { pt: 'Software & Controle', en: 'Software & Control' },
    title: { pt: 'RoboControl Studio & Simulador 3D', en: 'RoboControl Studio & 3D Simulator' },
    caption: {
      pt: 'Interface web reativa para calibração cinemática em tempo real dos braços 3-DoF e expressividade do Roboldo.',
      en: 'Reactive web studio for real-time 3-DoF arm kinematic calibration and Roboldo expressivity.',
    },
  },
  {
    id: 'group-session',
    src: './gallery/lar-group-full.webp',
    category: { pt: 'Orientação', en: 'Mentoring' },
    title: { pt: 'Sessão Colaborativa de Pesquisa', en: 'Collaborative Research Session' },
    caption: {
      pt: 'Trabalho conjunto entre professores orientadores, bolsistas e voluntários no desenvolvimento de hardware e IA.',
      en: 'Hands-on collaboration among faculty advisors, fellows, and student volunteers on hardware and AI.',
    },
  },
  {
    id: 'corridor-demo',
    src: './gallery/lar-corridor.webp',
    category: { pt: 'Extensão', en: 'Outreach' },
    title: { pt: 'Robótica em Movimento na UERN', en: 'Robotics in Motion at UERN' },
    caption: {
      pt: 'Testes práticos de locomoção, teleoperação e kits robóticos educacionais no Departamento de Ciência da Computação.',
      en: 'Field testing locomotion, teleoperation, and educational robotic kits at the Computer Science Department.',
    },
  },
];

export const PUBLICATIONS_HIGHLIGHTS: PublicationItem[] = [
  {
    id: 'springer-2026',
    year: '2026',
    venue: 'Springer • Journal of Intelligent & Robotic Systems (Vol. 112)',
    badge: 'Periódico Internacional',
    title: 'Artificial Intelligence in Broadcasting: Public Trust and Misinformation Detection in Robotic News Presentation',
    authors: 'Equipe LAR / UERN — Raul B. Paradeda, Artemísia K. M. da Silva et al.',
    summary: {
      pt: 'Estudo experimental publicado na Springer Nature investigando confiança pública e percepção de notícias apresentadas pelo robô social Roboldo.',
      en: 'Experimental study in Springer Nature investigating public trust and misinformation detection in news delivered by the Roboldo social robot.',
    },
    url: 'https://doi.org/10.1007/s10846-026-02409-6',
  },
  {
    id: 'sbr-gestures-2026',
    year: '2026',
    venue: 'IEEE • Brazilian Symposium on Robotics (SBR 2026)',
    badge: 'IEEE SBR 2026',
    title: 'Low-Cost Tool for Generating Non-Verbal Gestures in Social Robots: A Case Study with Roboldo',
    authors: 'Artemísia K. M. da Silva, Mateus C. Furtado, Koorosh Aslansefat, Anderson A. S. Souza & Raul B. Paradeda',
    summary: {
      pt: 'Ferramenta aberta com gêmeo digital 3D e controle ESP32 para criação e simulação de gestos expressivos em robôs sociais de baixo custo.',
      en: 'Open low-cost tool featuring a 3D digital twin and ESP32 control for authoring expressive non-verbal gestures in social robots.',
    },
    url: 'https://github.com/ROBOLDO-UERN/Controlador-Roboldo',
  },
  {
    id: 'sbr-san-2026',
    year: '2026',
    venue: 'IEEE • Brazilian Symposium on Robotics (SBR 2026)',
    badge: 'IEEE SBR 2026',
    title: 'Semantic Perception Approaches in Socially Aware Robot Navigation: A Scoping Review',
    authors: 'Artemísia K. M. da Silva, Maria Klara B. Sena, Koorosh Aslansefat, Anderson A. S. Souza & Raul B. Paradeda',
    summary: {
      pt: 'Revisão sistemática de escopo (PRISMA-ScR) mapeando percepção semântica, sensores RGB/LiDAR e proxêmica em navegação robótica socialmente consciente.',
      en: 'PRISMA-ScR scoping review mapping semantic perception, RGB/LiDAR sensing, and proxemics in socially aware robot navigation.',
    },
    url: 'https://osf.io/6vuea/overview',
  },
  {
    id: 'jbcs-2025',
    year: '2025',
    venue: 'Journal of the Brazilian Computer Society (JBCS • SBC)',
    badge: 'JBCS Open Access',
    title: 'The Influence of Age, Gender, and Gaming Experience on Robot Control Interface: An Exploratory Study',
    authors: 'Raul B. Paradeda, Artemísia K. Silva, Mateus C. Furtado & Anderson A. Souza',
    summary: {
      pt: 'Avaliação experimental de usabilidade e desempenho humano em múltiplas interfaces de teleoperação robótica.',
      en: 'Experimental evaluation of usability and human performance across multiple robotic teleoperation interfaces.',
    },
    url: 'https://doi.org/10.5753/jbcs.2025.4991',
  },
];
