export type Language = 'pt' | 'en';

export interface BiText {
  pt: string;
  en: string;
}

export const tr = (item: BiText, lang: Language): string => item[lang];

export interface FocusItem {
  id: string;
  visualType: 'edu' | 'ai' | 'rover' | 'inclusion' | 'maker' | 'graphics';
  theme: 'blue' | 'yellow' | 'sky' | 'amber' | 'indigo' | 'gold';
  badge: BiText;
  title: BiText;
  tagline: BiText;
  metrics: BiText;
  tags: BiText[];
}

export interface TeamMember {
  id: string;
  group: 'professor' | 'student';
  name: string;
  fullName: string;
  initials: string;
  photo?: string;
  roleBadge: BiText;
  headline: BiText;
  tags: BiText[];
  email?: string;
  links: {
    label: string;
    url: string;
    kind: 'github' | 'lattes' | 'orcid';
  }[];
}

export interface GalleryItem {
  id: string;
  src: string;
  tag: BiText;
  title: BiText;
}

export const HERO_METRICS: { value: string; label: BiText; accent: 'blue' | 'yellow' }[] = [
  { value: '2019', label: { pt: 'Fundação na UERN', en: 'Founded at UERN' }, accent: 'blue' },
  { value: '6', label: { pt: 'Focos de Pesquisa', en: 'Research Tracks' }, accent: 'yellow' },
  { value: 'DCC', label: { pt: 'Campus Natal / RN', en: 'Natal Campus' }, accent: 'blue' },
  { value: '100%', label: { pt: 'Ciência Aberta', en: 'Open Science' }, accent: 'yellow' },
];

export const ABOUT_VISUAL_CARDS: {
  id: string;
  icon: 'cap' | 'flask' | 'heart' | 'cpu';
  tone: 'blue' | 'yellow';
  title: BiText;
  caption: BiText;
}[] = [
  {
    id: 'ensino',
    icon: 'cap',
    tone: 'blue',
    title: { pt: 'Ensino na Prática', en: 'Hands-on Learning' },
    caption: {
      pt: 'Aulas vivas onde teoria da computação vira movimento, sensores e protótipos.',
      en: 'Living classrooms turning computing theory into motion, sensors, and prototypes.',
    },
  },
  {
    id: 'pesquisa',
    icon: 'flask',
    tone: 'yellow',
    title: { pt: 'Pesquisa Científica', en: 'Scientific Research' },
    caption: {
      pt: 'Artigos, iniciação científica e mestrado com reconhecimento nacional e internacional.',
      en: 'Publications, undergraduate research, and graduate studies recognized worldwide.',
    },
  },
  {
    id: 'inclusao',
    icon: 'heart',
    tone: 'blue',
    title: { pt: 'Extensão & Inclusão', en: 'Outreach & Inclusion' },
    caption: {
      pt: 'Oficinas em escolas públicas e tecnologias acessíveis pensadas para todos.',
      en: 'Public school workshops and accessible technologies designed for everyone.',
    },
  },
  {
    id: 'maker',
    icon: 'cpu',
    tone: 'yellow',
    title: { pt: 'Cultura Maker Aberta', en: 'Open Maker Culture' },
    caption: {
      pt: 'Impressão 3D, robôs de baixo custo e código livre compartilhado no GitHub.',
      en: '3D printing, low-cost kits, and open-source code shared on GitHub.',
    },
  },
];

export const FOCUS_AREAS: FocusItem[] = [
  {
    id: 'edu-social',
    visualType: 'edu',
    theme: 'blue',
    badge: { pt: 'Educação & Interação', en: 'Education & HRI' },
    title: { pt: 'Robótica Educacional & Social', en: 'Educational & Social Robotics' },
    tagline: {
      pt: 'Kits robóticos acessíveis e robôs interativos que tornam o aprendizado mais lúdico, afetivo e próximo dos estudantes.',
      en: 'Accessible robotic kits and interactive robots making classroom learning playful and engaging.',
    },
    metrics: { pt: 'Escolas • Kits de Baixo Custo • IHR', en: 'Schools • Low-Cost Kits • HRI' },
    tags: [
      { pt: 'Robótica na Escola', en: 'Classroom Robotics' },
      { pt: 'Interação Humano-Robô', en: 'Human-Robot Interaction' },
      { pt: 'Computação Afetiva', en: 'Affective Computing' },
    ],
  },
  {
    id: 'ai-vision',
    visualType: 'ai',
    theme: 'yellow',
    badge: { pt: 'Cognição & Visão', en: 'Cognition & Vision' },
    title: { pt: 'Inteligência Artificial & Visão', en: 'Artificial Intelligence & Vision' },
    tagline: {
      pt: 'Reconhecimento de imagens em tempo real, aprendizado profundo, síntese de voz natural e tomada de decisão inteligente.',
      en: 'Real-time visual recognition, deep learning, natural voice synthesis, and smart decision-making.',
    },
    metrics: { pt: 'Deep Learning • Visão • Voz', en: 'Deep Learning • Vision • Voice' },
    tags: [
      { pt: 'Visão Computacional', en: 'Computer Vision' },
      { pt: 'Machine Learning', en: 'Machine Learning' },
      { pt: 'Processamento de Voz', en: 'Speech Processing' },
    ],
  },
  {
    id: 'mobile-rovers',
    visualType: 'rover',
    theme: 'sky',
    badge: { pt: 'Autonomia', en: 'Autonomy' },
    title: { pt: 'Robótica Móvel & Navegação', en: 'Mobile Robotics & Navigation' },
    tagline: {
      pt: 'Rovers autônomos que mapeiam ambientes em 2D/3D, fundem sensores e se locomovem com segurança entre pessoas.',
      en: 'Autonomous rovers mapping 2D/3D spaces, fusing sensors, and navigating safely around people.',
    },
    metrics: { pt: 'Mapeamento 2D/3D • Sensores • SLAM', en: '2D/3D Mapping • Sensors • SLAM' },
    tags: [
      { pt: 'Mapeamento Robótico', en: 'Robotic Mapping' },
      { pt: 'Fusão Sensorial', en: 'Sensor Fusion' },
      { pt: 'Navegação Social', en: 'Social Navigation' },
    ],
  },
  {
    id: 'inclusion',
    visualType: 'inclusion',
    theme: 'amber',
    badge: { pt: 'Impacto Social', en: 'Social Impact' },
    title: { pt: 'Tecnologias Assistivas & Inclusão', en: 'Assistive Tech & Inclusion' },
    tagline: {
      pt: 'Jogos educativos acessíveis, apoio à locomoção de pessoas com deficiência visual e comunicação inclusiva.',
      en: 'Accessible educational games, mobility tools for the visually impaired, and inclusive communication.',
    },
    metrics: { pt: 'Acessibilidade • Jogos • Inclusão', en: 'Accessibility • Games • Inclusion' },
    tags: [
      { pt: 'Educação Inclusiva', en: 'Inclusive Education' },
      { pt: 'Jogos Sérios', en: 'Serious Games' },
      { pt: 'Acessibilidade', en: 'Accessibility' },
    ],
  },
  {
    id: 'embedded-maker',
    visualType: 'maker',
    theme: 'indigo',
    badge: { pt: 'Hardware & IoT', en: 'Hardware & IoT' },
    title: { pt: 'Sistemas Embarcados & Maker 3D', en: 'Embedded Systems & 3D Maker' },
    tagline: {
      pt: 'Do desenho 3D e impressão de peças nas bancadas até microcontroladores, automação IoT e tecnologia verde.',
      en: 'From 3D modeling and in-lab printing to microcontrollers, IoT automation, and green tech.',
    },
    metrics: { pt: 'Impressão 3D • ESP32/Arduino • IoT', en: '3D Printing • Microcontrollers • IoT' },
    tags: [
      { pt: 'Prototipagem 3D', en: '3D Prototyping' },
      { pt: 'Internet das Coisas', en: 'Internet of Things' },
      { pt: 'Automação Verde', en: 'Green Automation' },
    ],
  },
  {
    id: 'graphics-sim',
    visualType: 'graphics',
    theme: 'gold',
    badge: { pt: 'Simulação & Dados', en: 'Simulation & Data' },
    title: { pt: 'Computação Gráfica & Modelagem', en: 'Computer Graphics & Modeling' },
    tagline: {
      pt: 'Ambientes virtuais 3D, gêmeos digitais, processamento de imagens científicas e modelos computacionais.',
      en: 'Virtual 3D environments, digital twins, scientific image processing, and computational modeling.',
    },
    metrics: { pt: 'Simulação 3D • Imagens • Ciência', en: '3D Simulation • Imaging • Science' },
    tags: [
      { pt: 'Simuladores 3D', en: '3D Simulators' },
      { pt: 'Processamento de Imagens', en: 'Image Processing' },
      { pt: 'Biologia Computacional', en: 'Computational Biology' },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  // PROFESSORES
  {
    id: 'raul-paradeda',
    group: 'professor',
    name: 'Raul Paradeda',
    fullName: 'Prof. Dr. Raul Benites Paradeda',
    initials: 'RP',
    roleBadge: { pt: 'Professor • DCC / UERN', en: 'Professor • DCC / UERN' },
    headline: {
      pt: 'Doutor pelo IST / Univ. de Lisboa • Robótica Social, Computação Afetiva & Jogos',
      en: 'Ph.D. (IST / Univ. of Lisbon) • Social Robotics, Affective Computing & Games',
    },
    tags: [
      { pt: 'Robótica Social', en: 'Social Robotics' },
      { pt: 'Computação Afetiva', en: 'Affective Computing' },
      { pt: 'IHR', en: 'HRI' },
    ],
    email: 'raulparadeda@uern.br',
    links: [
      { label: 'Lattes', url: 'http://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K4777175U4', kind: 'lattes' },
      { label: 'GitHub', url: 'https://github.com/RParadeda', kind: 'github' },
    ],
  },
  {
    id: 'anderson-abner',
    group: 'professor',
    name: 'Anderson Abner',
    fullName: 'Prof. Dr. Anderson Abner de S. Souza',
    initials: 'AA',
    roleBadge: { pt: 'Coordenador do LAR', en: 'LAR Coordinator' },
    headline: {
      pt: 'Doutor pela UFRN • Robótica Móvel, Visão Computacional & Robótica Educacional',
      en: 'Ph.D. (UFRN) • Mobile Robotics, Computer Vision & Educational Robotics',
    },
    tags: [
      { pt: 'Robótica Móvel', en: 'Mobile Robotics' },
      { pt: 'Visão Computacional', en: 'Computer Vision' },
      { pt: 'Embarcados', en: 'Embedded' },
    ],
    email: 'andersonabner@uern.br',
    links: [
      { label: 'Lattes', url: 'http://lattes.cnpq.br/2563070123322776', kind: 'lattes' },
      { label: 'ORCID', url: 'https://orcid.org/0000-0002-7735-5630', kind: 'orcid' },
    ],
  },
  {
    id: 'wilfredo-blanco',
    group: 'professor',
    name: 'Wilfredo Blanco',
    fullName: 'Prof. Dr. Wilfredo Blanco Figuerola',
    initials: 'WB',
    roleBadge: { pt: 'Professor • DCC / UERN', en: 'Professor • DCC / UERN' },
    headline: {
      pt: 'Doutor pela UFRN & Pós-Doc (FSU) • Computação Gráfica, Deep Learning & Imagens',
      en: 'Ph.D. (UFRN) & Postdoc (FSU) • Computer Graphics, Deep Learning & Imaging',
    },
    tags: [
      { pt: 'Computação Gráfica', en: 'Computer Graphics' },
      { pt: 'Deep Learning', en: 'Deep Learning' },
      { pt: 'Bioinformática', en: 'Bioinformatics' },
    ],
    email: 'wilfredoblanco@uern.br',
    links: [
      { label: 'Lattes', url: 'http://lattes.cnpq.br/9912829629195282', kind: 'lattes' },
    ],
  },

  // ALUNAS
  {
    id: 'artemisia',
    group: 'student',
    name: 'Artemísia Kimberlly',
    fullName: 'Artemísia Kimberlly Marques da Silva',
    initials: 'AK',
    roleBadge: { pt: 'Mestranda & Pesquisadora', en: 'M.Sc. Researcher' },
    headline: {
      pt: 'Mestranda em Ciência da Computação • IA, Sistemas Embarcados, Full Stack & HRI',
      en: 'M.Sc. Student in CS • AI, Embedded IoT, Full Stack & HRI',
    },
    tags: [
      { pt: 'IA & Voz', en: 'AI & Speech' },
      { pt: 'IoT & Robótica', en: 'IoT & Robotics' },
      { pt: 'Full Stack', en: 'Full Stack' },
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/Misians', kind: 'github' },
      { label: 'ORCID', url: 'https://orcid.org/0009-0000-9724-4930', kind: 'orcid' },
    ],
  },
  {
    id: 'luiziane',
    group: 'student',
    name: 'Luiziane Paulino',
    fullName: 'Luiziane Paulino dos Santos',
    initials: 'LP',
    roleBadge: { pt: 'Pesquisadora Discente', en: 'Student Researcher' },
    headline: {
      pt: 'Ciência da Computação (UERN) • Interação Humano-Robô, Acessibilidade & Extensão',
      en: 'Computer Science (UERN) • Human-Robot Interaction, Accessibility & Outreach',
    },
    tags: [
      { pt: 'Robótica Social', en: 'Social Robotics' },
      { pt: 'Acessibilidade', en: 'Accessibility' },
      { pt: 'Extensão', en: 'Outreach' },
    ],
    links: [
      { label: 'LAR GitHub', url: 'https://github.com/ROBOLDO-UERN', kind: 'github' },
    ],
  },
  {
    id: 'klara',
    group: 'student',
    name: 'Maria Klara',
    fullName: 'Maria Klara Brito Sena',
    initials: 'MK',
    roleBadge: { pt: 'Pesquisadora Discente', en: 'Student Researcher' },
    headline: {
      pt: 'Ciência da Computação (UERN) • Navegação Social, Percepção Semântica & Pesquisa',
      en: 'Computer Science (UERN) • Social Navigation, Semantic Perception & Research',
    },
    tags: [
      { pt: 'Navegação Social', en: 'Social Navigation' },
      { pt: 'Percepção Visual', en: 'Visual Perception' },
      { pt: 'Robótica', en: 'Robotics' },
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/mklaras', kind: 'github' },
    ],
  },
];

export const GALLERY_PHOTOS: GalleryItem[] = [
  {
    id: 'lab-team',
    src: './gallery/lar-lab-team.webp',
    tag: { pt: 'Equipe no LAR', en: 'Team at LAR' },
    title: { pt: 'Bancada de Pesquisa & Protótipos', en: 'Research Bench & Prototypes' },
  },
  {
    id: 'lab-rovers',
    src: './gallery/lar-lab-rovers.webp',
    tag: { pt: 'Robôs Móveis', en: 'Mobile Robots' },
    title: { pt: 'Rovers Autônomos & Sensores', en: 'Autonomous Rovers & Sensors' },
  },
  {
    id: 'library-team',
    src: './gallery/lar-library-team.webp',
    tag: { pt: 'Campus Natal', en: 'Natal Campus' },
    title: { pt: 'Ciência & Educação na UERN', en: 'Science & Education at UERN' },
  },
  {
    id: 'group-session',
    src: './gallery/lar-group-full.webp',
    tag: { pt: 'Orientação', en: 'Mentoring' },
    title: { pt: 'Integração Docentes & Alunos', en: 'Faculty & Student Collaboration' },
  },
  {
    id: 'corridor-demo',
    src: './gallery/lar-corridor.webp',
    tag: { pt: 'Experimentação', en: 'Field Tests' },
    title: { pt: 'Testes Práticos no Departamento', en: 'Hands-on Department Demonstrations' },
  },
  {
    id: 'library-wide',
    src: './gallery/lar-library-wide.webp',
    tag: { pt: 'Comunidade', en: 'Community' },
    title: { pt: 'Pesquisadores do LAR Reunidos', en: 'LAR Research Group' },
  },
];
