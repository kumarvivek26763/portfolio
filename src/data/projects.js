export const PROJECTS_META = {
  eyebrow: 'Selected projects',
  headingLines: ['Featured', 'Work'],
  description:
    'Selected projects that reflect my learning, problem-solving and full-stack development journey.',
  viewAllLabel: 'View All',
  hint: 'Scroll to scrub · Click project to open',
}

const tentHouseImages = '/project%20images/tent-house%20images/'
const emailTriageImages = '/project%20images/email%20triage/'
const qrGeneratorImages = '/project%20images/QR%20project%20images/'

export const PROJECTS = [
  {
    id: 'tent-house',
    title: 'Vivek Tent House',
    category: 'Event Booking & Management Platform',
    shortDescription:
      'A full-stack platform for browsing and managing event tent bookings.',
    fullDescription:
      'A full-stack event booking and management platform built with a React interface and a Java Spring Boot backend backed by MySQL.',
    overview:
      'The project pairs a React frontend with a Spring Boot service layer for booking and management workflows. Both parts are public repositories and a live frontend deployment is available.',
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Java',
      'Spring Boot',
      'MySQL',
    ],
    thumbnail: `${tentHouseImages}Screenshot%202026-12-07%20125026.webp`,
    showcaseImage: `${tentHouseImages}Screenshot%202026-12-07%20125119.webp`,
    galleryImages: [
      `${tentHouseImages}Screenshot%202026-12-07%20125145.webp`,
      `${tentHouseImages}Screenshot%202026-12-07%20125242.webp`,
      `${tentHouseImages}Screenshot%202026-12-07%20125310.webp`,
      `${tentHouseImages}Screenshot%202026-12-07%20125332.webp`,
      `${tentHouseImages}Screenshot%202026-12-07%20125354.webp`,
    ],
    galleryCaptions: [
      'What we offer — creative designs and memorable celebrations',
      'Why choose us — design, quality, team and reliability',
      'Contact invitation and event booking form',
      'Contact details and event enquiry form',
      'Footer with services, contact details and social links',
    ],
    imageNote:
      'Vivek Tent House — decorated celebration tent and about section',
    keyFeatures: [
      'React-based frontend interface',
      'Java Spring Boot backend service',
      'MySQL persistence and Spring Security with JWT',
    ],
    challenges: null,
    solutions: null,
    githubUrl: 'https://github.com/kumarvivek26763/tent-house',
    backendUrl: 'https://github.com/kumarvivek26763/vivek-tent-house-backend',
    liveUrl: 'https://tent-house-nine.vercel.app',
    status: 'Live demo available',
  },
  {
    id: 'email-triage',
    title: 'AI-Powered Smart Email Triage System',
    category: 'Hackathon Project',
    shortDescription:
      'Classifies and prioritizes emails with intelligent routing and generated responses.',
    fullDescription:
      'A hackathon project that classifies and prioritizes emails, applies priority scoring and intelligent routing, and integrates an NLP API for automated response generation.',
    overview:
      'Built collaboratively during a hackathon, the system covers system design, development and API integration. No public source repository or live demo was provided for this project.',
    technologies: ['NLP API', 'API Integration'],
    thumbnail: `${emailTriageImages}Screenshot%202026-12-07%20130419.webp`,
    showcaseImage: `${emailTriageImages}Screenshot%202026-12-07%20130102.webp`,
    galleryImages: [
      `${emailTriageImages}Screenshot%202026-12-07%20130312.webp`,
      `${emailTriageImages}Screenshot%202026-12-07%20130453.webp`,
      `${emailTriageImages}Screenshot%202026-12-07%20130525.webp`,
      `${emailTriageImages}Screenshot%202026-12-07%20130601.webp`,
      `${emailTriageImages}Screenshot%202026-12-07%20130640.webp`,
    ],
    galleryCaptions: [
      'Powerful features and single-email analysis',
      'Classified order confirmation with categories and priority levels',
      'Dashboard statistics and classification overview',
      'About Mail-Shield and how it works',
      'Four-step workflow and key features',
    ],
    imageNote:
      'Mail-Shield — AI-powered email classification homepage',
    keyFeatures: [
      'Classifies and prioritizes 50+ emails per session',
      'Priority scoring and intelligent routing',
      'NLP API integration for automated response generation',
      'Team collaboration, system design, development and API integration',
    ],
    challenges: null,
    solutions: null,
    githubUrl: null,
    liveUrl:'https://smart-email-trai-age.vercel.app/',
    status: 'Live demo available',
   
  },
  {
    id: 'qr-generator',
    title: 'Daily Dynamic QR Code Generator',
    category: 'Web Utility / PWA',
    shortDescription:
      'A browser-based app for generating dynamic QR codes.',
    fullDescription:
      'A React and TypeScript progressive web app that generates QR codes, with a small Express service and ZIP handling in its toolchain. A live deployment is available.',
    overview:
      'The public repository shows a React/Vite/TypeScript frontend using the qrcode library, JSZip, Express and a Google GenAI integration, packaged as a PWA. No further product claims are made beyond these verified implementation details.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'QRCode',
      'JSZip',
      'PWA',
    ],
    thumbnail: `${qrGeneratorImages}Screenshot%202026-12-07%20124430.webp`,
    showcaseImage: `${qrGeneratorImages}Screenshot%202026-12-07%20124610.webp`,
    galleryImages: [
      `${qrGeneratorImages}Screenshot%202026-12-07%20124702.webp`,
    ],
    galleryCaptions: [
      'Template and string builder with Java desktop automation script',
    ],
    imageNote:
      "Daily Dynamic QR Generator — today's live QR code and dynamic payload",
    keyFeatures: [
      'QR code generation',
      'Progressive web app setup',
    ],
    challenges: null,
    solutions: null,
    githubUrl: 'https://github.com/kumarvivek26763/daily-dynamic-qr-generator',
    liveUrl: 'https://daily-dynamic-qr-generator.vercel.app',
    status: 'Live demo available',
  },
]
