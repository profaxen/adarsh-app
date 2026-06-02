export const PROFILE = {
  name: 'ADARSH TIWARI',
  role: 'Full Stack Developer | AI Engineer | React Native Developer',
  location: 'Mumbai, Maharashtra, India',
  email: 'profaxen@gmail.com',
  phone: '8999853267',
  github: 'github.com/profaxen',
  avatar: require('../assets/profile.png'),
  bio: 'Full Stack and AI Developer with hands-on experience in building scalable web applications, AI-powered systems, mobile applications, automation platforms, and computer vision solutions. Skilled in designing end-to-end software architectures, developing responsive frontend systems, building optimized backend APIs, and implementing intelligent AI workflows for real-world applications.',
  stats: {
    projects: '15+',
    technologies: '20+',
    aiSolutions: '10+',
    mobileApps: '5+',
  },
};

export const TECH_STACK = [
  { name: 'Python', icon: 'code' },
  { name: 'JavaScript', icon: 'code' },
  { name: 'TypeScript', icon: 'code' },
  { name: 'React.js', icon: 'atom' },
  { name: 'Next.js', icon: 'layers' },
  { name: 'React Native', icon: 'smartphone' },
  { name: 'Node.js', icon: 'server' },
  { name: 'FastAPI', icon: 'zap' },
  { name: 'TensorFlow', icon: 'brain' },
  { name: 'Firebase', icon: 'flame' },
  { name: 'MongoDB', icon: 'database' },
  { name: 'OpenCV', icon: 'eye' },
];

export const PROJECTS = [
  {
    id: '1',
    title: 'DiagnosticHub AI',
    subtitle: 'Advanced Medical Image Screening System',
    description: 'Developed an AI-powered medical image screening platform for Chest X-rays, Brain MRI scans, and Skin Lesion images. Engineered a multi-stage safety pipeline including image validation, modality detection, quality assessment, and confidence-based classification. Implemented medically safe reporting workflows using Deep Learning and Computer Vision techniques.',
    tech: ['Python', 'FastAPI', 'TensorFlow', 'PyTorch', 'OpenCV', 'React', 'MongoDB'],
    category: 'AI / ML',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop',
    github: 'https://github.com/profaxen/DiagnosticHub-AI',
    demo: 'https://diagnostichub.ai',
    year: '2025',
  },
  {
    id: '2',
    title: 'ResumeForge AI',
    subtitle: 'Telegram-Based AI Resume Builder',
    description: 'Developed an AI-powered Telegram bot capable of generating ATS-friendly, modern, and professional resumes within seconds. Built a high-speed PDF generation workflow capable of producing multiple resume formats in under 10 seconds. Automated template rendering, formatting, styling, and document generation pipelines.',
    tech: ['Python', 'FastAPI', 'Telegram Bot API', 'PDF Automation'],
    category: 'AI / ML',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1000&auto=format&fit=crop',
    github: 'https://github.com/profaxen/ResumeForge-AI',
    demo: 'https://t.me/ResumeForgeBot',
    year: '2025',
  },
  {
    id: '3',
    title: 'Satellite-Based Illegal Waste Detection System',
    subtitle: 'Deep Learning & Satellite Imagery',
    description: 'Developed a Deep Learning-based satellite image analysis system for identifying illegal waste burning activity. Engineered image processing workflows, detection logic, visualization systems, and AI-based monitoring concepts for real-time environmental protection.',
    tech: ['Python', 'Deep Learning', 'Computer Vision', 'PyTorch'],
    category: 'AI / ML',
    image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=1000&auto=format&fit=crop',
    github: 'https://github.com/profaxen/waste-detection',
    demo: null,
    year: '2025',
  },
  {
    id: '4',
    title: 'FoodLink',
    description: 'Food donation platform connecting donors with NGOs to reduce food waste and help the needy. Built with Flutter and Firebase.',
    tech: ['Flutter', 'Firebase'],
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop',
    github: 'https://github.com/profaxen/FoodLink',
    demo: null,
  },
  {
    id: '5',
    title: 'Muscle Factory',
    description: 'Gym attendance app using QR code and geolocation verification for secure check-ins. Built with Flutter and Firebase.',
    tech: ['Flutter', 'Firebase'],
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
    github: 'https://github.com/profaxen/MuscleFactory',
    demo: null,
  },
  {
    id: '6',
    title: 'Labor Connect',
    description: 'Worker hiring platform with geolocation and skill-based matching for real-time job connections. Built with MERN, Socket.io, and Maps API.',
    tech: ['MERN', 'Socket.io', 'Google Maps'],
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1000&auto=format&fit=crop',
    github: 'https://github.com/profaxen/LaborConnect',
    demo: null,
  },
];

export const SKILLS = {
  technical: [
    {
      category: 'Languages',
      skills: [
        { name: 'Python', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 90 },
        { name: 'HTML5/CSS3', level: 95 },
      ],
    },
    {
      category: 'Frontend',
      skills: [
        { name: 'React.js', level: 95 },
        { name: 'Next.js', level: 90 },
        { name: 'Vite', level: 85 },
        { name: 'Tailwind CSS', level: 90 },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 85 },
        { name: 'FastAPI', level: 90 },
        { name: 'REST API', level: 95 },
      ],
    },
    {
      category: 'Mobile Development',
      skills: [
        { name: 'React Native', level: 90 },
        { name: 'Flutter', level: 85 },
        { name: 'Expo', level: 90 },
        { name: 'Firebase', level: 90 },
      ],
    },
    {
      category: 'AI & Computer Vision',
      skills: [
        { name: 'Deep Learning', level: 90 },
        { name: 'TensorFlow/PyTorch', level: 85 },
        { name: 'OpenCV', level: 85 },
        { name: 'CNN', level: 80 },
      ],
    },
    {
      category: 'Database & Cloud',
      skills: [
        { name: 'Firebase Firestore', level: 90 },
        { name: 'MongoDB', level: 85 },
        { name: 'MySQL', level: 80 },
      ],
    },
  ],
  professional: [
    { name: 'Problem Solving', level: 95 },
    { name: 'Communication', level: 90 },
    { name: 'Teamwork', level: 90 },
    { name: 'Adaptability', level: 85 },
    { name: 'Time Management', level: 90 },
    { name: 'Leadership', level: 90 },
    { name: 'Creativity', level: 85 },
  ],
};

export const EXPERIENCE = [
  {
    title: 'Self-Learner & Independent Software Developer',
    company: 'Remote',
    period: '2023 - Present',
    duration: '2+ years',
    description: [
      'Independently built Full Stack, AI, Computer Vision, and Mobile applications through hands-on real-world projects.',
      'Designed scalable frontend and backend systems using React, FastAPI, Node.js, Firebase, and MongoDB.',
      'Worked on AI-powered applications involving medical image analysis, automation systems, PDF generation, and validation workflows.',
    ],
    type: 'current',
    icon: 'briefcase',
  },
  {
    title: 'Freelance & Project-Based Developer',
    company: 'Remote',
    period: '2024 - Present',
    duration: '1+ years',
    description: [
      'Developed web and mobile applications focused on AI systems, automation workflows, and scalable backend architecture.',
      'Built responsive user interfaces using React, Next.js, Tailwind CSS, Vite, and React Native.',
      'Implemented backend workflows and API systems using FastAPI, Express.js, Firebase, and RESTful architecture principles.',
    ],
    type: 'freelance',
    icon: 'user',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Multiple Hackathon Winner',
    description: 'Consistently recognized for building innovative solutions in high-pressure development environments.',
    icon: 'trophy',
  },
  {
    title: 'AI Solutions Developed',
    description: 'Engineered production-ready AI systems for medical diagnostics and automation.',
    icon: 'brain',
  },
  {
    title: 'Full Stack Applications Built',
    description: 'Delivered end-to-end web and mobile platforms with scalable architectures.',
    icon: 'layout',
  },
  {
    title: 'Automation Platforms Created',
    description: 'Developed high-performance automation workflows and document generation pipelines.',
    icon: 'zap',
  },
  {
    title: 'Real-World Software Solutions',
    description: 'Built and deployed systems focused on solving complex technical challenges.',
    icon: 'briefcase',
  },
];
