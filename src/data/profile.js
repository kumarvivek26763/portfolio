const personal = {
  name: 'Vivek Kumar',
  role: 'Java Full Stack Developer',
  professionalTitle: 'Java Developer | Java Full Stack Developer',
  location: 'India',
}

const contact = {
  email: 'kumarvivek26763@gmail.com',
}

const socials = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/kumarvivek26763',
    icon: 'github',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/vivek-kumar-633a5a35a/',
    icon: 'linkedin',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${contact.email}`,
    icon: 'email',
    external: false,
  },
]

const training = {
  role: 'Java Full Stack Developer Trainee',
  organization: 'QSpiders',
  location: 'Noida, Uttar Pradesh',
  status: 'Present',
}

const trainingTechnologies = [
  'Core Java',
  'Object-Oriented Programming',
  'Collections Framework',
  'Exception Handling',
  'SQL',
  'Spring Boot',
  'Hibernate',
  'JDBC',
]

export const PROFILE = {
  ...personal,
  personal,
  contact,
  socials,
  headlineLines: [
    'Building digital',
    'experiences with',
    'code, creativity',
    'and purpose.',
  ],
  description:
    "I'm Vivek Kumar, a Java Full Stack Developer focused on backend development, REST APIs, database-driven applications and modern frontend technologies.",
  summary:
    'B.Tech Computer Science and Engineering student and Java Full Stack Developer Trainee at QSpiders with knowledge of Core Java, object-oriented programming, Collections, exception handling, SQL, Spring Boot, Hibernate, and JDBC. Familiar with REST API concepts and database-driven application development. Practising DSA and problem-solving for coding assessments. Seeking an entry-level Java Developer opportunity.',
  about: {
    eyebrow: '02 / About me',
    heading: 'A little about me.',
    paragraphs: [
      "I'm Vivek Kumar, a Java Full Stack Developer and Computer Science student passionate about building practical software solutions.",
      'I work with Java, Spring Boot, Hibernate, SQL and React, focusing on backend development, REST APIs and database-driven applications.',
      "Currently, I'm strengthening my full-stack development skills through hands-on learning and practical projects at QSpiders.",
    ],
    metadata: [
      {
        id: 'focus',
        label: 'Current focus',
        value: 'Java Full Stack Development',
      },
      {
        id: 'education',
        label: 'Education',
        value: 'B.Tech Computer Science and Engineering',
      },
      { id: 'location', label: 'Location', value: personal.location },
    ],
    technologiesHeading: 'Technologies I work with',
    technologyIcons: [
      { id: 'java', label: 'Java', icon: 'java', library: 'lucide' },
      { id: 'spring-boot', label: 'Spring Boot', icon: 'springboot', library: 'si' },
      { id: 'hibernate', label: 'Hibernate', icon: 'hibernate', library: 'si' },
      { id: 'react', label: 'React', icon: 'react', library: 'si' },
      { id: 'mysql', label: 'MySQL', icon: 'mysql', library: 'si' },
      { id: 'javascript', label: 'JavaScript', icon: 'javascript', library: 'si' },
      { id: 'html5', label: 'HTML5', icon: 'html5', library: 'si' },
      { id: 'tailwind', label: 'Tailwind CSS', icon: 'tailwindcss', library: 'si' },
      { id: 'spring', label: 'Spring Framework', icon: 'spring', library: 'si' },
      { id: 'git', label: 'Git', icon: 'git', library: 'si' },
      { id: 'github', label: 'GitHub', icon: 'github', library: 'si' },
      { id: 'postman', label: 'Postman', icon: 'postman', library: 'si' },
    ],
  },
  expertise: {
    eyebrow: '03 / What I do',
    heading: 'Building the foundation behind digital experiences.',
    categories: [
      {
        id: 'backend',
        number: '01',
        title: 'Backend Development',
        description:
          'Building backend applications using Java, Spring Framework and Spring Boot.',
        technologies: ['Java', 'Spring Boot', 'Hibernate', 'JDBC'],
      },
      {
        id: 'rest-api',
        number: '02',
        title: 'REST API Development',
        description:
          'Understanding and implementing API-based communication and CRUD operations.',
        technologies: ['REST API', 'Spring Boot', 'Postman'],
      },
      {
        id: 'database',
        number: '03',
        title: 'Database Management',
        description: 'Working with relational databases, queries and data operations.',
        technologies: ['SQL', 'MySQL', 'SQL Server', 'Joins'],
      },
      {
        id: 'frontend',
        number: '04',
        title: 'Frontend Development',
        description:
          'Creating responsive user interfaces and integrating frontend applications with backend services.',
        technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
      },
    ],
  },
  technologies: [
    'Java',
    'Spring Boot',
    'Spring Framework',
    'Hibernate',
    'Spring JDBC',
    'REST API',
    'React',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'MySQL',
    'SQL Server',
    'Git',
    'GitHub',
    'Postman',
  ],
  techFocus: [
    'Java',
    'Spring Boot',
    'Hibernate',
    'Spring JDBC',
    'REST APIs',
    'React',
    'MySQL',
  ],
  portrait: {
    src: '/profile%20Images/proffessinal%20images.jpeg',
    alt: 'Vivek Kumar — professional portrait',
    width: 1086,
    height: 1448,
  },
  resume: {
    href: '/resume/Vivek-Kumar-Resume.pdf',
    filename: 'Vivek-Kumar-Resume.pdf',
    note: null,
  },
  education: [
    {
      id: 'btech',
      qualification: 'B.Tech in Computer Science and Engineering',
      institution: 'Swami Vivekananda Subharti University, Meerut',
      duration: '2023–2027',
      resultLabel: 'CGPA',
      result: '8.23/10',
    },
    {
      id: 'class-xii',
      qualification: 'Class XII',
      institution: 'M.J.K. College, BSEB',
      duration: '2021–2023',
      resultLabel: 'Percentage',
      result: '70.69%',
    },
  ],
  training: {
    ...training,
    organization: `${training.organization}, ${training.location}`,
  },
  experience: {
    eyebrow: '04 / PROFESSIONAL JOURNEY',
    heading: 'Building skills through learning and practical experience.',
    description:
      'My journey in software development is focused on strengthening backend engineering, building practical applications and continuously improving my technical skills.',
    records: [
      {
        id: 'qspiders',
        number: '01',
        organization: training.organization,
        role: training.role,
        location: training.location,
        status: training.status,
        description:
          'Strengthening full-stack development skills through hands-on learning and practical projects.',
        technologies: trainingTechnologies,
      },
    ],
  },
  skills: {
    programming: ['Java', 'SQL', 'JavaScript'],
    coreJava: [
      'Object-Oriented Programming',
      'Collections Framework',
      'Exception Handling',
      'Strings',
      'Arrays',
      'Generics',
    ],
    backend: [
      'Spring Framework',
      'Spring Boot',
      'Spring JDBC',
      'Hibernate / ORM',
      'REST API fundamentals',
    ],
    database: [
      'SQL',
      'Joins',
      'Subqueries',
      'Aggregate Functions',
      'CRUD Operations',
      'SQL Server',
    ],
    frontend: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
    dsa: ['Arrays', 'Strings', 'Searching', 'Sorting', 'Basic problem-solving practice'],
    tools: ['Git', 'GitHub', 'Eclipse', 'VS Code', 'Postman'],
  },
  projects: [
    {
      id: 'email-triage',
      name: 'AI-Powered Smart Email Triage System',
      type: 'Hackathon Project',
      details: [
        'Classifies and prioritizes 50+ emails per session.',
        'Uses priority scoring and intelligent routing.',
        'Includes NLP API integration for automated response generation.',
        'Team collaboration, system design, development and API integration.',
      ],
    },
  ],
  certifications: [
    {
      id: 'hci',
      name: 'Human Computer Interaction',
      issuer: 'NPTEL, IIIT Delhi',
      duration: '12 weeks',
      score: '83/100',
      period: 'January–April 2026',
    },
  ],
  hackathons: [
    {
      id: 'shubhshastra-2026',
      name: 'ShubhShastra AI Hackathon — 2026',
      event: 'Vigyanotsav',
      institution: 'Swami Vivekananda Subharti University, Meerut',
    },
  ],
}
