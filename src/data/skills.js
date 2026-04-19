export const skills = [
  { label: 'Python', level: 95 },
  { label: 'AI/ML', level: 90 },
  { label: 'Web Development', level: 88 },
  { label: 'MySQL', level: 85 },
  { label: 'UX Design', level: 80 },
]

export const skillCategories = [
  {
    category: 'Languages',
    icon: 'Code',
    items: ['Java', 'Python', 'C', 'C++', 'JavaScript'],
  },
  {
    category: 'Backend',
    icon: 'Server',
    items: ['Node.js', 'MySQL', 'REST APIs', 'Linux', 'PHP', 'Concurrent Request Handling'],
  },
  {
    category: 'Mobile & Web',
    icon: 'Smartphone',
    items: ['Flutter', 'React', 'HTML/CSS', 'Tailwind CSS', 'Firebase'],
  },
  {
    category: 'Infrastructure',
    icon: 'Cloud',
    items: ['Docker', 'Cloudflare Tunnel', 'VPS Hosting', 'PM2', 'Apache', 'Self-hosted Analytics'],
  },
  {
    category: 'AI & ML',
    icon: 'Brain',
    items: ['Machine Learning', 'Deep Learning (CNN)', 'ML Kit', 'PyTorch', 'Image Segmentation'],
  },
]

export const education = [
  {
    level: 'B.Tech in CS (AI & ML)',
    institution: 'Bharati Vidyapeeth Deemed University, Navi Mumbai',
    score: 'GPA: 9.26',
  },
  {
    level: 'Higher Secondary',
    institution: 'New Horizon Scholars School, Airoli',
    score: '80%',
  },
  {
    level: 'Secondary',
    institution: 'Smt. Sulochanadevi Singhania, Thane',
    score: '93.4%',
  },
]

export const philosophy = [
  {
    title: 'Production first.',
    description: 'I optimize for systems that survive real users, not just demos.',
  },
  {
    title: 'Clarity over cleverness.',
    description: "If future-me can't understand it at 2 AM, it's not done.",
  },
  {
    title: 'Systems, not features.',
    description: 'I think in flows, states, and failure modes — not isolated code.',
  },
  {
    title: 'UX is an engineering problem.',
    description: 'If it feels wrong, it probably is.',
  },
]

export const leadership = [
  {
    role: 'Technical Secretary',
    org: 'Bharati Vidyapeeth Student Council',
    period: '2024 – 2025',
    description: 'Led technical event organization including the annual college fest. Coordinated cross-department tech initiatives.',
  },
  {
    role: 'Co-Secretary (Tech Committee)',
    org: 'Bharati Vidyapeeth Student Council',
    period: '2023 – 2024',
    description: 'Assisted in planning and executing technical events, workshops, and inter-college competitions.',
  },
  {
    role: 'Member (Tech Committee)',
    org: 'Bharati Vidyapeeth Student Council',
    period: '2022 – 2023',
    description: 'Active member contributing to event logistics, technical support, and student engagement activities.',
  },
  {
    role: 'Founder President',
    org: 'Catalyst Club',
    period: '2022 – 2024',
    description: 'Founded a peer-to-peer learning club focused on collaborative skill-building, hosting events and hackathons to foster a culture of hands-on learning.',
  },
]

export const bio = {
  heading: "Hi, I'm Sumeet 👋",
  text: 'Software Engineer specialized in building production-grade backend systems and intelligent AI-driven applications. I focus on creating scalable, resilient architectures that solve real-world problems while delivering thoughtful, intuitive user experiences.',
  focus:
    'Specializing in backend development (APIs, databases) and machine learning–driven systems. Prioritizing production-ready engineering and real-world scalability over toy projects.',
  philosophyIntro:
    'I believe in engineering that prioritizes clarity over complexity and impact over output. My approach combines deep technical rigor in backend systems with a pragmatic focus on user needs.',
}

export const contact = {
  address: 'Kisan Nagar-1, Thane, Maharashtra, India',
  phones: ['+91 9769796120', '+91 8369810883'],
  email: 'Sumeetdube7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sumeetdube/',
  github: 'https://github.com/dsumeet14',
  resumeUrl:
    'https://drive.google.com/file/d/1rS1PBWYy0Ztyd5voViOP-OVMaGgFbo9Z/view?usp=sharing',
  formAction: 'https://formsubmit.co/sumeetdube7@gmail.com',
  formSubject: 'New Message from Portfolio!',
  formRedirect: 'https://sumeetdube.in/contact?submitted=true',
}

export const hero = {
  typewriterText:
    "Hi, I'm Sumeet — Building reliable backend systems for real-world workflows.     From multi-tenant services to self-hosted products.",
  tagline: 'Backend engineer. Systems thinker. AI builder.',
  role: 'Jr. Software Developer at Parkomate Solutions',
}

export const games = [
  {
    id: 'neon-maze',
    name: 'Neon Maze',
    emoji: '🔮',
    description:
      'A procedurally generated 3D labyrinth. Uses physics simulation, dynamic lighting, and device tilt controls.',
    src: '/games/marble-maze.html',
    theme: 'neon',
  },
  {
    id: 'endless-runner',
    name: 'Endless Runner',
    emoji: '🚀',
    description:
      'Infinite flight challenge. Dodge obstacles, set high scores, and compete on the local leaderboard!',
    src: '/games/floppy-bird.html',
    theme: 'runner',
  },
]

export const workspace = [
  {
    icon: '/assets/icons/laptop.svg',
    label: 'Laptop',
    action: 'Check this secret repo!',
    umamiItem: 'Laptop',
  },
  {
    icon: '/assets/icons/mug.svg',
    label: 'Coffee',
    action: 'Why do programmers hate nature? It has too many bugs.',
    umamiItem: 'Coffee Mug',
  },
  {
    icon: '/assets/icons/whiteboard.svg',
    label: 'Whiteboard',
    action: 'Brainstorm: AI Mood Detector',
    umamiItem: 'Whiteboard',
  },
]

export const interviewConfig = {
  /** Relative API endpoint — same backend as old portfolio */
  apiEndpoint: '/api/interview',
  modes: [
    { value: 'Professional', label: 'Interview' },
    { value: 'Casual', label: 'Friendly' },
    { value: 'Technical', label: 'Tech' },
  ],
  defaultGreeting:
    "Hey! I'm AI Sumeet 😄 Ask me anything!\nI might get stuff wrong sometimes — I'm not the real Sumeet, just here to help you know him better.",
  historyKey: 'sumeet_ai_history',
  uiStateKey: 'sumeet_ai_ui_state',
  maxHistory: 20,
}

export const analytics = {
  umamiSrc: 'https://stats.sumeetdube.in/script.js',
  websiteId: '25c88532-c668-48c6-b194-371974e6d1c7',
}
