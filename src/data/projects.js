import ahinsadhamImg from '../assets/ahinsadham.png';
import quicknestImg from '../assets/sickbed.png';
import shopifyImg from '../assets/shopify.png';
import ahinsadhamimg2 from '../assets/ahinasadham_website.png';
import ramdevImg from '../assets/ramdev.png';

export const projects = [
  {
    id: '01',
    title: 'AHINSADHAM - NGO MANAGEMENT PLATFORM',
    category: 'Full-Stack Web App',
    technologies: ['Django', 'Python', 'PostgreSQL', 'Razorpay'],
    description: 'A comprehensive NGO management platform designed to manage and organize donor, volunteer, donation, and related data through a centralized system. The platform includes secure Razorpay payment integration, structured data management, admin controls, and an intuitive interface for efficiently handling donations, volunteers, donors, and organizational activities.',
    image: ahinsadhamImg,
    layout: 'left-image', // Image left / information right
    link: '#',
    highlights: [
      'Razorpay Payment Gateway Integration',
      'PostgreSQL relational schema & caching',
      'Python backend services'
    ]
  },
    {
    id: '02',
    title: 'AHINSADHAM-WEBSITE',
    category: 'Full-Stack Web App',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'A responsive static website built for Ahinsadham using HTML, CSS, and JavaScript, focused on presenting the organizations animal welfare initiatives, activities, gallery, and information through a clean and engaging user interface.',
    image: ahinsadhamimg2,
    layout: 'right-image', // Image left / information right
    link: '#',
    
  },
  {
    id: '03',
    title: 'QUICKNEST',
    category: 'Property Rental Platform',
    technologies: ['Django', 'Python', 'JavaScript', 'PostgreSQL'],
    description: 'An interactive rental property discovery platform engineered for fast search querying, bookmarking, and streamlined communication between renters and owners.',
    image: quicknestImg,
    layout: 'left-image', // Information left / image right
    link: '#',
    highlights: [
      'Django ORM optimized backend',
      'Real-time filterable property listings',
      'Responsive editorial card layouts'
    ]
  },

  {
    id: '04',
    title: 'SHOPIFY PROJECTS',
    category: 'E-Commerce Storefronts',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    description: 'Custom Shopify e-commerce websites for mens fashion and apparel, featuring products such as formal pants, polo shirts, shirts, and other clothing essentials. Developed responsive product pages, customized Shopify themes, product variants, and user-friendly shopping experiences.',
    image: shopifyImg,
    layout: 'right-image', // Split layout
    link: '#',
    highlights: [
      'Custom Liquid theme development',
      'Performance-optimized store loading',
      'Mobile-first e-commerce UX'
    ]
  },
   {
    id: '05',
    title: 'RAMDEV REAL ESTATE',
    category: 'Property Rental Platform',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'A responsive static website for a real estate property rental business, designed to showcase available properties, provide contact information, and facilitate inquiries through a clean and user-friendly interface.',
    image: ramdevImg,
    layout: 'left-image', // Information left / image right
    link: '#',
    highlights: [
      'HTML/CSS optimized frontend',
      'Real-time filterable property listings',
      'Responsive editorial card layouts'
    ]
  },
];

export const experienceData = [
  {
    role: 'Web Developer',
    company: 'Itegoss',
    duration: '2025 — Present (1+ Year)',
    location: 'India',
    description: 'Engineered full-stack web applications and custom client solutions using Python, Django, React, and PostgreSQL. Focused on backend API efficiency, responsive frontend interfaces, and database optimization.',
    technologies: ['Python', 'Django', 'React', 'JavaScript', 'PostgreSQL', 'REST APIs', 'Shopify', 'Git']
  }
];

export const skillsList = [
  'PYTHON',
  'DJANGO',
  'REACT',
  'JAVASCRIPT',
  'SHOPIFY',
  'POSTGRESQL',
  'REST API',
  'HTML',
  'CSS',
  'GIT'
];

export const servicesData = [
  {
    number: '01',
    title: 'WEB DEVELOPMENT',
    subtitle: 'Modern, Responsive & Interactive Interfaces',
    description: 'Crafting responsive, high-performance web applications using React, modern JavaScript, and semantic HTML/CSS with editorial aesthetic precision.'
  },
  {
    number: '02',
    title: 'BACKEND DEVELOPMENT',
    subtitle: 'Scalable Systems & Robust APIs',
    description: 'Architecting secure backend services, RESTful APIs, and database structures with Python, Django, PostgreSQL, and payment gateways.'
  },
  {
    number: '03',
    title: 'E-COMMERCE DEVELOPMENT',
    subtitle: 'Bespoke Shopify & Retail Solutions',
    description: 'Building custom Shopify Liquid themes, optimizing store checkout conversion paths, and customizing online retail platforms.'
  }
];
