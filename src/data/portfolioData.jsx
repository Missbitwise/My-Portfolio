import { 
  SiReact, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiRedux, 
  SiSocketdotio, 
  SiTailwindcss, 
  SiNextdotjs, 
  SiGithub, 
  SiCloudinary, 
  SiDocker, 
  SiJavascript,
  SiPostgresql,
  SiPostman,
  SiGit,
  SiTypescript,
  SiPrisma, 
  SiRedis,
  SiGithubactions,
  SiRabbitmq
} from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { Sparkles, MapPin, CreditCard, Code2, Layout, Server, Database, Wrench, Mail, ShieldCheck } from 'lucide-react';

export const DATA = {
  profile: {
    name: "Urmila Rajapurkar",
    firstName: "Urmila",
    title: "Full Stack Developer",
    shortBio: "Building modern web applications with React, Node.js, and MongoDB.",
    summary: "Full Stack Engineer focused on building fast, reliable web applications. I specialize in MERN stack development, RESTful APIs, and clean UI engineering.",
    location: "India",
    email: "urmilarajapurkar953@gmail.com",
    avatar: "/Urmi-image.png",
    status: "Available for opportunities",
    github: "https://github.com/missbitwise",
    linkedin: "https://www.linkedin.com/in/urmila-rajapurkar",
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/missbitwise",
        icon: <SiGithub className="w-4 h-4 text-gray-200" />
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/urmila-rajapurkar",
        icon: <FaLinkedin className="w-4 h-4 text-cyan-400" />
      },
      {
        name: "Email",
        url: "mailto:urmilarajapurkar953@gmail.com",
        icon: <Mail className="w-4 h-4 text-purple-400" />
      }
    ]
  },
  navItems: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  about: {
    badge: "About",
    title: "About Me",
    paragraphs: [
      "I'm Urmila Rajapurkar, a Full Stack Developer passionate about turning complex ideas into clean, efficient web products.",
      "My primary expertise is in frontend & backend JavaScript development using React, Next.js, Node.js, Express, and MongoDB. I focus on writing modular code, optimizing performance, and designing responsive interfaces."
    ],
    highlights: [
      { title: "Backend", desc: "Node.js, Express.js, REST APIs, WebSockets, Socket.IO, JWT, OAuth, Redis" },
      { title: "Frontend", desc: "React.js, Next.js, Tailwind CSS, Bootstrap, Zustand, Framer Motion" },
      { title: "Databases", desc: "PostgreSQL, MongoDB, MySQL, Supabase, node-postgres (pg)" },
      { title: "Cloud & DevOps", desc: "AWS, Docker, CI/CD with GitHub Actions, Render, Netlify" },
      { title: "Tools", desc: "Git, GitHub, VS Code, Postman, Firebase, ImageKit, pgvector, BullMQ" },
    ]
  },
  skills: {
    badge: "Expertise",
    title: "Tech Stack & Skills",
    subtitle: "Technologies and frameworks I work with daily to build production-grade web applications.",
    items: [
      { name: "React.js", category: "Frontend", icon: <SiReact className="w-6 h-6 text-cyan-400" /> },
      { name: "JavaScript", category: "Language", icon: <SiJavascript className="w-6 h-6 text-yellow-400" /> },
      { name: "Node.js", category: "Backend", icon: <SiNodedotjs className="w-6 h-6 text-green-500" /> },
      { name: "Express.js", category: "Backend", icon: <SiExpress className="w-6 h-6 text-gray-200" /> },
      { name: "MongoDB", category: "Database", icon: <SiMongodb className="w-6 h-6 text-green-500" /> },
      { name: "Tailwind CSS", category: "Frontend", icon: <SiTailwindcss className="w-6 h-6 text-cyan-400" /> },
      { name: "PostgreSQL", category: "Database", icon: <SiPostgresql className="w-6 h-6 text-blue-400" /> },
      { name: "Prisma", category: "Database", icon: <SiPrisma className="w-6 h-6 text-cyan-300" /> },
      { name: "Redis", category: "Database", icon: <SiRedis className="w-6 h-6 text-red-400" /> },
      { name: "RabbitMQ", category: "Message Broker", icon: <SiRabbitmq className="w-6 h-6 text-orange-400" /> },
      { name: "OAuth", category: "Authentication", icon: <ShieldCheck className="w-6 h-6 text-emerald-400" /> },
      { name: "Socket.IO", category: "Real-Time", icon: <SiSocketdotio className="w-6 h-6 text-white" /> },
      { name: "Docker", category: "DevOps", icon: <SiDocker className="w-6 h-6 text-blue-500" /> },
      { name: "GitHub Actions", category: "CI/CD", icon: <SiGithubactions className="w-6 h-6 text-blue-400" /> },
      { name: "Git & GitHub", category: "Version Control", icon: <SiGit className="w-6 h-6 text-orange-500" /> },
      { name: "Postman", category: "API Testing", icon: <SiPostman className="w-6 h-6 text-orange-400" /> },
    ]
  },
  experience: {
    badge: "Career",
    title: "Experience",
    items: [
      {
        company: "DEZAI Technologies",
        role: "Full Stack Developer Intern",
        period: "Nov 2026 – Present",
        website: "https://dezai.org/",
        linkedin: "https://www.linkedin.com/company/dezaiai/posts/",
        responsibilities: [
          "Developing Node.js and Express.js APIs for chat functionality, including message CRUD operations, request handling, and database integration.",
          "Working on WebSocket-based real-time communication and streaming to enable data exchange between clients and the server.",
          "Developing PostgreSQL schemas and integrating Supabase using node-postgres (pg) for chat data management.",
          "Developing JWT-based authentication and authorization using middleware, protected API endpoints, role-based access control (RBAC), and multi-role user management."
        ]
      }
    ]
  },
  projects: {
    badge: "Work",
    title: "Things I've Built",
    subtitle: "A few products I've designed, engineered, and shipped.",
    items: [

      {
        id: "yapster",
        title: "Yapster",
        hook: "Real-time messaging, friend management, and location-based discovery in one responsive social app.",
        description: "Full-stack social messaging application built with Next.js, WebSockets, PostgreSQL, and MongoDB.",
        image: "/project-view/yapster.png",
        liveLink: "https://yapster-fe.vercel.app/",
        githubLink: "https://github.com/Missbitwise/yapster-be",
        borderColor: "hover:border-cyan-400/50",
        techItems: [
          { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
          { name: "React", icon: <SiReact className="text-cyan-400" /> },
          { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
          { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
          { name: "Express", icon: <SiExpress className="text-gray-200" /> },
          { name: "WebSockets", icon: <SiSocketdotio className="text-white" /> },
          { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" /> },
          { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
          { name: "JWT", icon: <Code2 className="text-amber-400" /> },
        ],
        details: {
          overview: "Yapster is a full-stack social messaging application that helps users stay connected with friends and discover new people nearby or around the world. It combines real-time chat, friend management, and location-based discovery in one responsive interface.",
          engineeringStory: [
            {
              title: "Real-Time Messaging",
              description: "Built WebSocket messaging with message delivery and read receipts, typing indicators, unread counts, and conversation history."
            },
            {
              title: "Location-Based Discovery",
              description: "Users can save their location and discover people within a chosen distance or explore users from other cities and regions. Location data is retrieved from the backend and shared across the app."
            },
            {
              title: "Friend and Privacy Controls",
              description: "Implemented friend requests, blocking, and privacy rules that restrict messaging and presence visibility between blocked users."
            },
            {
              title: "Authentication and Data Management",
              description: "Added JWT authentication using HTTP-only cookies. PostgreSQL stores user, friendship, and location data; MongoDB stores chat messages."
            }
          ],
          keyFeatures: [
            "Real-time one-to-one messaging",
            "Sent, delivered, and read indicators",
            "Friend requests and contact management",
            "Block and unblock controls",
            "Nearby and global user discovery",
            "Persistent location and user profiles",
            "Online presence and typing indicators",
            "Responsive Next.js interface"
          ]
        }
      },
      {
        id: "legalbuddy",
        title: "Legalbuddy",
        hook: "An AI legal assistant that grounds conversational answers in searchable legal documents and shows its sources.",
        description: "AI-powered legal assistance backend with retrieval-augmented generation and persistent, user-scoped conversations.",
        image: "/project-view/legalbuddy.png",
        liveLink: "https://legalbuddyy.vercel.app/",
        githubLink: "https://github.com/Missbitwise/Legalbuddy-be",
        borderColor: "hover:border-blue-400/50",
        techItems: [
          { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
          { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
          { name: "Express", icon: <SiExpress className="text-gray-200" /> },
          { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" /> },
          { name: "Prisma", icon: <SiPrisma className="text-indigo-400" /> },
          { name: "pgvector", icon: <Database className="text-cyan-400" /> },
          { name: "Gemini", icon: <Sparkles className="text-purple-400" /> },
          { name: "Redis", icon: <SiRedis className="text-red-400" /> },
          { name: "BullMQ", icon: <Wrench className="text-red-400" /> },
          { name: "JWT", icon: <Code2 className="text-amber-400" /> },
          { name: "Docker", icon: <SiDocker className="text-blue-500" /> },
          { name: "GitHub Actions", icon: <SiGithubactions className="text-gray-200" /> },
        ],
        details: {
          overview: "Legalbuddy is an AI-powered legal assistance backend that answers user questions using a searchable collection of legal documents. It combines retrieval-augmented generation (RAG) with conversational history to provide contextual answers and identify the sources used.",
          engineeringStory: [
            {
              title: "Retrieval-Augmented Legal Answers",
              description: "Built a retrieval pipeline that searches legal document chunks and supplies relevant passages to Gemini. Prompts require answers to rely on the provided legal context, avoid invented citations, and acknowledge when the sources do not contain enough information."
            },
            {
              title: "Persistent, User-Scoped Conversations",
              description: "Implemented conversation and message storage with PostgreSQL and Prisma. Users can create and revisit conversations, send follow-up questions, edit and resend messages, and delete conversations."
            },
            {
              title: "Secure Authentication & Background Processing",
              description: "Added account and authentication modules, plus a Redis and BullMQ job pipeline for legal-document processing. The backend also includes a dedicated voice module."
            },
            {
              title: "Containerization & CI/CD",
              description: "Containerized the backend with Docker and configured GitHub Actions to automate the CI/CD workflow for consistent validation and deployment readiness."
            }
          ],
          keyFeatures: [
            "Legal question answering grounded in retrieved documents",
            "Conversation history used to resolve follow-up questions",
            "Source metadata attached to AI responses",
            "User-scoped conversation and message persistence",
            "Legal-document ingestion jobs",
            "Voice-related API module",
            "Docker containerization",
            "Automated CI/CD workflow with GitHub Actions"
          ]
        }
      },
      {
        id: "ai-resume-builder",
        title: "AI Resume Builder",
        hook: "Helping job seekers craft ATS-optimized resumes in minutes — powered by GPT, not guesswork.",
        description: "Full-stack AI-powered resume builder featuring resume parsing, secure JWT authentication, OpenAI integration, and real-time previews.",
        image: "/project-view/AI-Resume-Builder.png",
        liveLink: "https://ai-resume-builder-fronted-yvgr.onrender.com/",
        githubLink: "https://github.com/missbitwise/ai-resume-builder",
        borderColor: "hover:border-cyan-400/50",
        techItems: [
          { name: "React", icon: <SiReact className="text-cyan-400" /> },
          { name: "Redux Toolkit", icon: <SiRedux className="text-purple-400" /> },
          { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
          { name: "Express", icon: <SiExpress className="text-gray-200" /> },
          { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
          { name: "OpenAI API", icon: <Sparkles className="text-emerald-400" /> },
          { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
        ],
        details: {
          overview: "AI Resume Builder is a full-stack web application designed to help job seekers generate, optimize, and export ATS-friendly professional resumes using generative AI.",
          engineeringStory: [
            {
              title: "AI Prompt Engineering & ATS Tuning",
              description: "Integrated OpenAI GPT models with strict system prompts to refine raw user experience statements into keyword-optimized, high-impact bullet points designed for Applicant Tracking Systems."
            },
            {
              title: "Complex Nested State with Redux Toolkit",
              description: "Architected centralized state management to handle multi-section form updates and render synchronized changes instantly across visual preview templates."
            }
          ],
          keyFeatures: [
            "AI Professional Summary & Experience Bullet Enhancer",
            "Real-time synchronized interactive live preview canvas",
            "Vectorized one-click PDF download generation",
            "JWT session security and MongoDB draft persistence"
          ]
        }
      },
      {
        id: "vingo-food-delivery",
        title: "Vingo Food Delivery",
        hook: "End-to-end food delivery platform with live driver tracking on a map — orders placed, paid, and tracked in real time.",
        description: "Developed a full-stack food ordering platform using React, JavaScript, Node.js, Express.js, MongoDB, and Mongoose, with role-based workflows for customers, shop owners, delivery partners, and administrators. Integrated Google OAuth 2.0 for identity verification and sign-in, and Cloudinary for cloud-based storage and delivery of shop and menu images. Implemented city-based restaurant discovery, persistent carts, multi-vendor order processing, and online payments with Razorpay, including payment verification and webhook handling. Built real-time order notifications and delivery tracking using Socket.IO, with live location updates and OTP-based delivery confirmation.",
        image: "/project-view/Vingo-food.png",
        liveLink: "https://vingo-food-delivery-yi6q.onrender.com/home",
        githubLink: "https://github.com/Missbitwise/Vingo-food-delivery",
        borderColor: "hover:border-pink-400/50",
        techItems: [
          { name: "React", icon: <SiReact className="text-cyan-400" /> },
          { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
          { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
          { name: "Express.js", icon: <SiExpress className="text-gray-200" /> },
          { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
          { name: "Mongoose", icon: <Database className="text-emerald-400" /> },
          { name: "Google OAuth 2.0", icon: <ShieldCheck className="text-blue-400" /> },
          { name: "Cloudinary", icon: <SiCloudinary className="text-blue-300" /> },
          { name: "Socket.IO", icon: <SiSocketdotio className="text-white" /> },
          { name: "Razorpay", icon: <CreditCard className="text-blue-500" /> },
        ],
        details: {
          overview: "Vingo is a full-stack food ordering and delivery platform built with React, Node.js, Express.js, and MongoDB. It supports customer, shop owner, delivery partner, and administrator roles, connecting restaurant discovery, ordering, payment, and delivery workflows.",
          engineeringStory: [
            {
              title: "Role-Based Ordering Workflows",
              description: "Built separate workflows for customers, shop owners, delivery partners, and administrators, supporting city-based restaurant discovery, persistent carts, and multi-vendor order processing."
            },
            {
              title: "Payment Processing and Authentication",
              description: "Integrated Razorpay with payment verification and webhook handling, and added Google OAuth 2.0 for authentication."
            },
            {
              title: "Shop and Menu Image Delivery",
              description: "Used Cloudinary to store and deliver restaurant and menu images."
            },
            {
              title: "Live Order and Delivery Updates",
              description: "Implemented real-time order notifications and delivery tracking with Socket.IO, live location updates, and OTP-based delivery confirmation."
            }
          ],
          keyFeatures: [
            "Role-based access for customers, shop owners, delivery partners, and administrators",
            "City-based restaurant discovery and persistent carts",
            "Multi-vendor order processing",
            "Razorpay payments with verification and webhook handling",
            "Google OAuth 2.0 authentication",
            "Cloudinary image storage and delivery",
            "Real-time order notifications and live delivery location tracking",
            "OTP-based delivery confirmation"
          ]
        }
      },
      {
        id: "daymark",
        title: "Daymark",
        hook: "An AI-powered productivity planner for thoughtful task planning, routines, reminders, and shared progress.",
        description: "Built a productivity platform using TypeScript, Express, PostgreSQL, and an Electron desktop app for task planning and reminders. Integrated a Gemini-powered AI assistant with server-side productivity tools; it creates draft task plans that users review and approve before they are added to the planner. Implemented Google OAuth sign-in with Google ID token verification, alongside secure account sessions using JWT access and refresh tokens. Developed recurring routines, timezone-aware reminders, notes, and daily, weekly, and monthly productivity analytics. Added social productivity features, including friend requests, shared productivity summaries, leaderboards, and user blocking.",
        image: "/project-view/Day-mark.png",
        liveLink: "https://daymark-fe.vercel.app/",
        githubLink: "https://github.com/Missbitwise/Daymark-be",
        borderColor: "hover:border-violet-400/50",
        techItems: [
          { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
          { name: "Express", icon: <SiExpress className="text-gray-200" /> },
          { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" /> },
          { name: "Electron", icon: <Layout className="text-cyan-300" /> },
          { name: "Gemini", icon: <Sparkles className="text-purple-400" /> },
          { name: "JWT", icon: <Code2 className="text-amber-400" /> },
          { name: "Google OAuth", icon: <ShieldCheck className="text-emerald-400" /> },
        ],
        details: {
          overview: "Daymark is an AI-powered productivity planner with a desktop app, secure authentication, routines, timezone-aware reminders, and social productivity tools.",
          engineeringStory: [],
          keyFeatures: [
            "AI-generated draft task plans reviewed and approved by users",
            "Google OAuth with JWT access and refresh sessions",
            "Recurring routines, timezone-aware reminders, and notes",
            "Daily, weekly, and monthly productivity analytics",
            "Friend requests, shared summaries, leaderboards, and blocking"
          ]
        }
      }
    ]
  },
  contact: {
    badge: "Contact",
    title: "Get in Touch",
    subtitle: "Looking for a full stack engineer or want to discuss a project? Feel free to reach out."
  }
};
