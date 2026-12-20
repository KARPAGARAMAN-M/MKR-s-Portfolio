export const PROFILE = {
  name: 'Karpagaraman M',
  nameUpper: 'KARPAGARAMAN M',
  roleLine1: 'JAVA',
  roleLine2: 'DEVELOPER',
  roleTitle: 'Java Developer',
  department: 'Computer Science & Engineering',
  graduationYear: '2027',
  availability: 'OPEN TO INTERNSHIP & FULL-TIME OPPORTUNITIES',
  heroIntro:
    'Building practical web applications with Java and modern web technologies. Focused on writing clean code, solving problems and continuously improving as a developer.',
  heroHighlights: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
  resumePath: '/Karpagaraman-M-Resume.pdf',
  resumeFileName: 'Karpagaraman-M-Resume.pdf',
  photo: '/karpagaraman-photo.jpeg?v=2',
  collegeLogo: '/tkec-logo.jpeg',
  collegeName: 'The Kavery Engineering College',
  aboutParagraphs: [
    "I'm Karpagaraman M, a Computer Science and Engineering student at The Kavery Engineering College, graduating in 2027.",
    'I am interested in Java development and building practical software applications. My current focus is on Core Java, Spring Boot, SQL and modern frontend technologies.',
    'I enjoy learning through hands-on projects, understanding how applications work and improving my problem-solving skills.',
  ],
  aboutDetails: [
    { label: 'Name', value: 'Karpagaraman M' },
    { label: 'Education', value: 'B.E. Computer Science and Engineering' },
    { label: 'Institution', value: 'The Kavery Engineering College' },
    { label: 'Graduation', value: '2027' },
    { label: 'Primary Interest', value: 'Java Full Stack Development' },
  ],
  contact: {
    email: 'karpagaraman1605@gmail.com',
    linkedin: 'https://www.linkedin.com/in/karpagaraman-m',
    github: 'https://github.com/KARPAGARAMAN-M',
    whatsapp: 'https://wa.me/918072871661',
  },
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
]

export const EDUCATION = {
  degree: 'B.E. Computer Science and Engineering',
  institution: 'The Kavery Engineering College',
  location: 'Salem, Tamil Nadu',
  graduation: 'May 2027',
  logo: '/tkec-logo.jpeg',
}

export const QUICK_FACTS = [
  { value: '2027', label: 'B.E. CSE Graduation', icon: 'graduation' },
  { value: 'Java Full Stack', label: 'Primary Interest', icon: 'code' },
  { value: '3 Projects', label: 'Selected Works', icon: 'layers' },
  { value: '2 Internships', label: 'Industry Experience', icon: 'briefcase' },
]

export const SKILL_CATEGORIES = [
  {
    index: 'I',
    title: 'PROGRAMMING',
    icon: 'code',
    items: ['Java', 'JavaScript'],
  },
  {
    index: 'II',
    title: 'BACKEND',
    icon: 'server',
    items: [
      'Core Java',
      'OOP',
      'Collections',
      'Exception Handling',
      'JDBC',
      'Spring Boot',
      'REST APIs',
      'CRUD Operations',
    ],
  },
  {
    index: 'III',
    title: 'DATABASE',
    icon: 'database',
    items: ['MySQL', 'SQL'],
  },
  {
    index: 'IV',
    title: 'FRONTEND & TOOLS',
    icon: 'wrench',
    items: ['HTML', 'CSS', 'React.js', 'Git', 'GitHub', 'Maven', 'Postman (Basic)'],
  },
]

export const PROJECTS = [
  {
    index: '01',
    title: 'CODEJUNC',
    description:
      'An online coding practice platform that allows users to write and execute code directly in the browser without unnecessary distractions.',
    technologies: ['React.js', 'Spring Boot', 'Java', 'Judge0 API'],
    links: [
      {
        label: 'Live Demo',
        href: 'https://code-junc.vercel.app/compiler/python',
        type: 'external',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/KARPAGARAMAN-M',
        type: 'github',
      },
    ],
  },
  {
    index: '02',
    title:
      'INTELLIGENT ACADEMIC SUPPORT SYSTEM THROUGH CONCEPT-LEVEL EVALUATION AND REMEDIAL LEARNING',
    description:
      "An academic project focused on concept-level evaluation, identifying students' learning gaps and providing targeted remedial learning.",
    technologies: ['React.js', 'Python', 'Django', 'PostgreSQL'],
    status: 'IN PROGRESS',
    links: [],
  },
  {
    index: '03',
    title: 'WEATHERHUB',
    description:
      'A responsive weather application that provides users with weather information through a clean and easy-to-use interface.',
    links: [
      {
        label: 'Live Demo',
        href: 'https://weather-hub-sigma.vercel.app/',
        type: 'external',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/KARPAGARAMAN-M/WeatherHub',
        type: 'github',
      },
    ],
  },
]

export const EXPERIENCES = [
  {
    index: 'I',
    company: 'AALAN INFOTECH',
    role: 'MERN Stack Intern',
    duration: 'December 2025 – January 2026',
    location: 'Salem',
  },
  {
    index: 'II',
    company: 'IMAGECON INDIA',
    role: 'Java Intern',
    duration: 'July 2025',
    location: 'Salem',
  },
]
