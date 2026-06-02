export const PROFILE = {
  name: 'ADARSH',
  role: 'Full Stack Developer | AI Engineer | React Native Developer',
  location: 'Mumbai, Maharashtra, India',
  email: 'codewithadarshh@gmail.com',
  phone: '8999853267',
  avatar: require('../assets/profile.png'),
  bio: 'Expert Full Stack and AI Developer dedicated to engineering high-performance software systems. Specializing in architecting scalable web platforms, intelligent AI workflows, and cross-platform mobile applications. My approach combines technical precision with a product-driven mindset to deliver production-ready solutions that solve complex real-world challenges.',
  stats: {
    projects: '15+',
    technologies: '20+',
    aiSolutions: '10+',
    mobileApps: '5+',
  },
};

export const SERVICES = [
  {
    id: 's1',
    title: 'Custom AI Integration',
    description: 'Developing intelligent systems using LLMs, Computer Vision, and Predictive Analytics to automate complex business processes.',
    icon: 'brain',
  },
  {
    id: 's2',
    title: 'Full Stack Architecture',
    description: 'Designing and building scalable web applications with modern stacks like MERN and Next.js, focused on performance and security.',
    icon: 'layers',
  },
  {
    id: 's3',
    title: 'Mobile App Engineering',
    description: 'Crafting high-fidelity, cross-platform mobile experiences using React Native and Flutter with seamless backend integration.',
    icon: 'smartphone',
  },
  {
    id: 's4',
    title: 'Backend & API Design',
    description: 'Engineering robust, high-throughput APIs using FastAPI, Node.js, and cloud-native databases for reliable data management.',
    icon: 'server',
  },
];

export const PHILOSOPHY = [
  {
    title: 'Scalability First',
    description: 'Every line of code is written with future growth in mind, ensuring systems remain performant under heavy load.',
  },
  {
    title: 'User-Centric Design',
    description: 'Technology should be invisible; I focus on creating intuitive interfaces that solve real-world problems effectively.',
  },
  {
    title: 'AI-Driven Innovation',
    description: 'Leveraging cutting-edge AI to provide competitive advantages and automate repetitive tasks for maximum efficiency.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Tech Visionaries',
    role: 'Innovation Hub',
    content: 'Adarsh delivered an AI solution that transformed our data processing speed by 40%. His technical precision is unmatched.',
  },
  {
    id: 't2',
    name: 'Global Solutions',
    role: 'Enterprise Partner',
    content: 'The mobile application developed by Adarsh exceeded our expectations in both performance and user experience design.',
  },
];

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
    github: null,
    demo: null,
    year: '2025',
  },
  {
    id: '2',
    title: 'ResumeForge AI',
    subtitle: 'AI Document Generation Platform',
    description: 'Intelligent resume builder that leverages AI to optimize content for ATS (Applicant Tracking Systems). Features dynamic templates, AI-powered content suggestions, and real-time formatting.',
    tech: ['React.js', 'OpenAI API', 'Node.js', 'PostgreSQL'],
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1000&auto=format&fit=crop',
    github: null,
    demo: null,
    year: '2024',
  },
  {
    id: '3',
    title: 'WebBurn AI',
    subtitle: 'Deep Learning & Satellite Imagery',
    description: 'Advanced illegal waste burning detection system using deep learning and satellite image analysis. Developed highly optimized image processing workflows to identify environmental hazards with high precision.',
    tech: ['Python', 'Deep Learning', 'Computer Vision', 'PyTorch'],
    category: 'AI / ML',
    image: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=1000&auto=format&fit=crop',
    github: null,
    demo: null,
    year: '2025',
  },
  {
    id: '4',
    title: 'FoodLink',
    subtitle: 'Community Food Sharing Platform',
    description: 'A social impact platform connecting surplus food from donors (restaurants, events) to NGOs and community centers. Optimized logistics and real-time matching algorithms to reduce food waste.',
    tech: ['React Native', 'Firebase', 'Google Maps API'],
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1000&auto=format&fit=crop',
    github: null,
    demo: null,
    year: '2024',
  },
  {
    id: '5',
    title: 'TitanFit',
    description: 'Advanced gym management and attendance system using dynamic QR code verification and geolocation for secure, contactless check-ins.',
    tech: ['Flutter', 'Firebase'],
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
    github: null,
    demo: null,
  },
  {
    id: '6',
    title: 'LaborConnect',
    subtitle: 'Skilled Labor Marketplace',
    description: 'Hyper-local marketplace connecting skilled daily-wage workers with contractors and homeowners. Features real-time job posting, rating systems, and direct communication channels.',
    tech: ['MERN Stack', 'Socket.io', 'Redux'],
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop',
    github: null,
    demo: null,
    year: '2024',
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
