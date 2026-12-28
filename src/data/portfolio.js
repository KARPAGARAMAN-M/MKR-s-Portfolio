export const PROFILE = {
  brandMark: 'KARPAGARAMAN',
  name: 'Karpagaraman M',
  nameUpper: 'KARPAGARAMAN M',
  subtitle: 'CSE Student  |  Aspiring Java Full Stack Developer',
  roleTitle: 'Java Full Stack Developer',
  availability: 'Available for Opportunities',
  heroIntro:
    'Building practical web applications with Java and modern web technologies. Focused on clean code, problem-solving and continuous learning.',
  resumePath: '/Karpagaraman-M-Resume.pdf',
  resumeFileName: 'Karpagaraman-M-Resume.pdf',
  photo: '/karpagaraman-photo.jpeg?v=3',
  collegeLogo: '/tkec-logo.jpeg',
  collegeName: 'The Kavery Engineering College',
  location: 'Salem, Tamil Nadu, India',
  aboutParagraphs: [
    "I'm Karpagaraman M, a Computer Science and Engineering student at The Kavery Engineering College, graduating in 2027.",
    'I am interested in Java development and building practical software applications. My current focus is on Core Java, Spring Boot, SQL and modern frontend technologies.',
    'I enjoy learning through hands-on projects, understanding how applications work and improving my problem-solving skills.',
  ],
  aboutInfoCards: [
    { label: 'Name', value: 'Karpagaraman M', icon: 'user' },
    { label: 'Email', value: 'karpagaraman1605@gmail.com', icon: 'mail' },
    { label: 'Location', value: 'Salem, Tamil Nadu, India', icon: 'location' },
    { label: 'Career Interest', value: 'Java Full Stack Development', icon: 'graduation' },
  ],
  contact: {
    email: 'karpagaraman1605@gmail.com',
    linkedin: 'https://www.linkedin.com/in/karpagaraman-m',
    github: 'https://github.com/KARPAGARAMAN-M',
    whatsapp: 'https://wa.me/918072871661',
  },
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const SKILL_PANELS = [
  {
    title: 'JAVA & BACKEND',
    badge: 'CORE FOCUS',
    items: [
      { name: 'Java / Core Java', detail: 'OOP · Collections · JDBC' },
      { name: 'Spring Boot & REST APIs', detail: 'CRUD Operations' },
      { name: 'Exception Handling', detail: 'Core Java' },
      { name: 'MySQL & SQL', detail: 'Relational DB' },
    ],
  },
  {
    title: 'FRONTEND & TOOLS',
    badge: 'WEB STACK',
    items: [
      { name: 'HTML & CSS', detail: 'Responsive UI' },
      { name: 'JavaScript & React.js', detail: 'Frontend' },
      { name: 'Git & GitHub', detail: 'Version Control' },
      { name: 'Maven & Postman (Basic)', detail: 'Build & API Testing' },
    ],
  },
]

export const PROJECTS = [
  {
    index: '01',
    title: 'CODEJUNC',
    category: 'Full Stack Platform',
    icon: 'code',
    description:
      'An online coding practice platform that allows users to write and execute code directly in the browser without unnecessary distractions.',
    highlights: [
      'Frontend: React.js',
      'Spring Boot, Java, Judge0 API',
      'Deployed on Vercel & Render',
    ],
    links: [
      {
        label: 'Live Demo',
        href: 'https://code-junc.vercel.app/compiler/python',
        type: 'external',
      },
      {
        label: 'View Code',
        href: 'https://github.com/KARPAGARAMAN-M',
        type: 'github',
      },
    ],
  },
  {
    index: '02',
    title: 'Intelligent Academic Support System',
    category: 'Academic Project',
    status: 'IN PROGRESS',
    icon: 'file',
    description:
      "An academic project focused on concept-level evaluation, identifying students' learning gaps and providing targeted remedial learning.",
    highlights: [
      'React.js, Python & Django',
      'PostgreSQL database',
      'Targeted remedial learning flows',
    ],
    links: [],
  },
  {
    index: '03',
    title: 'WEATHERHUB',
    category: 'Web Application',
    icon: 'cloud',
    description:
      'A responsive weather application that provides users with weather information through a clean and easy-to-use interface.',
    highlights: ['Responsive UI', 'Deployed on Vercel'],
    spanFull: true,
    links: [
      {
        label: 'Live Demo',
        href: 'https://weather-hub-sigma.vercel.app/',
        type: 'external',
      },
      {
        label: 'View Code',
        href: 'https://github.com/KARPAGARAMAN-M/WeatherHub',
        type: 'github',
      },
    ],
  },
]

export const EDUCATION = {
  degree: 'B.E. Computer Science and Engineering',
  institution: 'The Kavery Engineering College',
  status: 'Pursuing Undergraduate Degree',
  duration: '2023 – 2027',
  logo: '/tkec-logo.jpeg',
}

export const EXPERIENCES = [
  {
    role: 'MERN Stack Intern',
    company: 'Aalan Infotech',
    location: 'Salem',
    duration: 'Dec 2025 – Jan 2026',
  },
  {
    role: 'Java Intern',
    company: 'Imagecon India',
    location: 'Salem',
    duration: 'July 2025',
  },
]
