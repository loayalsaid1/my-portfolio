export const portfolioData = {
  profileImage: "https://i.postimg.cc/QCWP2jSP/profile.jpg",
  hero: {
    name: "Loay Al-Said",
    title: "Full-Stack Software Engineer",
    subtitle: "Creator of Axonelix, ProLearningHub, RemindMe, NowTrack, and a few others, pursuing a bit of impact along the way. I'm a Muslim, an ALX SE alum, a genuine tech lover, and a car enthusiast. More about me just below...   🙂",
    backgroundImage: "https://placehold.co/1920x1080/1E293B/334155?text=DoHardThings",
    meta: [
      { label: "AXONELIX", value: "300+ USERS" },
      { label: "CART-BUNDLES", value: "SALLA APP" },
      { label: "ALX SE", value: "'23" },
      { label: "FOCUS", value: "SAAS & EDTECH" }
    ]
  },
  about: {
    paragraphs: [
      "I bridge the gap between business goals and technical execution; designing performant, scalable software from the ground up. My focus is mostly balancing future readiness with real-world performance and cost-efficiency, without over-engineering or adding unneeded complexity.",
      "And honestly, I just love planning this. So much.",
      "I'm an Egyptian software engineer, and without buzzwords, my goal has always been simple: build purposeful products and bring ideas to life. That conviction is why I suspended my bachelor's studies to dedicate myself fully to Software Engineering, starting with ALX in early 2023 and growing through real production systems ever since."
    ],
    whatMakesMeTick: {
      title: "What makes me tick?",
      points: [
        "I like owning a project from the first architectural sketch to the final deployment: shaping the system design, keeping the codebase clean, making it fast under load, and making sure it still holds up when it grows. I’m not satisfied until it’s something I’d trust myself."
      ]
    },
    conclusion: [
      "Over the past couple of years, that mindset has taken me from low-level C shells and early full-stack apps to architecting multi-tenant SaaS products, event-driven analytics pipelines, and platforms used daily by hundreds of students, doctors, and educators.",
      "Beyond the code, I care deeply about the people around it. Whether collaborating in agile, cross-cultural teams or spending hours helping someone debug a broken environment on their machine, a small push can shape someone’s future impact ... and being part of that ...  is its own reward.",
      "I’m a firm believer in continuous learning (I even took McMaster University's \"Learning How to Learn\" just to get better at mastering hard things about 6 years ago). Always open to building impactful products, talking system architecture, or collaborating on meaningful engineering challenges."
    ]
  },
  skills: [
    {
      category: "Back-End",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="skills-genre-icon"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /><line x1="2" y1="12" x2="22" y2="12" /></svg>,
      items: ["Node.js", "NestJS", "Express", "Python", "Flask", "REST APIs", "WebSockets", "BullMQ", "Zod", "Drizzle", "Prisma", "SQLAlchemy", "Supabase", "OAuth", "Microservices", "Event-Driven Architecture", "AWS Serverless"],
      color: "bg-gradient-to-br-emerald-600"
    },
    {
      category: "Front-End",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="skills-genre-icon"><path d="M12 11.55C12 10.63 12.29 10.03 12.81 9.73C13.33 9.42 14.24 9.26 15.5 9.26C17.22 9.26 18.5 9.86 18.5 11.55C18.5 12.91 17.59 13.5 16.25 13.5C15.13 13.5 14.4 13.13 14.08 12.81C13.76 12.5 13.6 12.17 13.6 11.55H12Z" /><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" /><path d="M7 7h.01" /></svg>,
      items: ["Next.js", "React", "Redux", "TypeScript", "Tailwind CSS", "TanStack Query", "React Hook Form", "Shadcn", "SEO", "HTML5", "CSS3", "Vite", "Webpack", "jQuery", "Ajax"],
      color: "bg-gradient-to-br-sky-600"
    },
    {
      category: "DevOps & Deployment",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="skills-genre-icon"><path d="M21.5 12c0-5.25-4.25-9.5-9.5-9.5S2.5 6.75 2.5 12s4.25 9.5 9.5 9.5c.99 0 1.94-.16 2.82-.45" /><path d="m12 18-3.5-3.5C10.66 12.4 12.79 12 15 12v0c2.21 0 4.34.4 6.5 2.5L18 18" /><path d="M12 12v6" /><path d="m15 9-3-3-3 3" /></svg>,
      items: ["Docker", "Nginx", "Load Balancing", "Reverse Proxy", "CI/CD", "GitHub Actions", "Server Deployment", "Prometheus", "Grafana", "Sentry"],
      color: "bg-gradient-to-br-indigo-600"
    },
    {
      category: "Databases",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="skills-genre-icon"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>,
      items: ["PostgreSQL", "MySQL", "Redis", "DynamoDB", "NoSQL", "Replication", "Indexing & Querying"],
      color: "bg-gradient-to-br-amber-600"
    },
    {
      category: "Programming & Tools",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="skills-genre-icon"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>,
      items: ["C Programming", "Linux System Calls", "Shell Scripting", "Git & GitHub", "TDD", "DSA", "GenAI", "Github Copilot"],
      color: "bg-gradient-to-br-rose-600"
    },
    // {
    //   category: "DSA",
    //   icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="skills-genre-icon"><circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="12" r="2"/><line x1="8" y1="6" x2="16" y2="11"/><line x1="8" y1="18" x2="16" y2="13"/></svg>,
    //   items: ["Problem-Solving", "Linked Lists", "Stacks & Queues", "Hash Tables", "Trees & Graphs", "Sorting & Searching"],
    //   color: "bg-gradient-to-br-violet-600"
    // },
    // {
    //   category: "Tools & Practices",
    //   icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="skills-genre-icon"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
    //   items: ["Test-Driven Development", "Git & GitHub", "GitHub Copilot", "GenAI"],
    //   color: "bg-gradient-to-br-orange-600"
    // },
    {
      category: "Soft Skills",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="skills-genre-icon"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
      items: ["Pair Programming", "Team Collaboration", "Leadership", "Conflict Resolution", "Communication", "Problem-Solving", "Agile Collaboration", "Growth Mindset"],
      color: "bg-gradient-to-br-teal-600"
    }
  ],
  featuredProjects: [
    {
      title: "Axonelix Medical-Hub",
      description: "Competing with global platforms for Med Students. Tailored for Egyption doctors with all they need. Smooth and helping experience. Very affordable price",
      tech: "NestJS, PostgreSQL, Drizzle, Clerk, NextJS, Typescript,.... Still growing",
      imageUrl: "https://i.postimg.cc/NjbcJ782/Screenshot-27-11-2026-05215-axonelix-vercel-app.jpg",
      link: "https://axonelix.vercel.app"
    },
    {
      title: "Mosta2baly ('My Future')",
      description: "Hands-on professional training platform combining live interactive bootcamps, structured milestone evaluations, and verified proof-of-work portfolios.",
      tech: "{Only Contributed to few core features & few bug fixes. Invistigated 2 down times}. NextJS & Supabase mainly",
      imageUrl: "https://i.postimg.cc/Z5yK5YQD/mosta2baly-hero-screenshot.png",
      link: "https://mosta2baly.com"
    },
    {
      title: "ProLearningHub",
      description: "E-learning portal builder with a Harvard-inspired learning experience. Built for educators to provide everything students need in one place.",
      tech: "React, Redux, WebSockets, Node.js, Express, MySQL, OAuth2",
      imageUrl: "https://i.postimg.cc/rwWm7Pb9/new-prolearninghub-hero.png",
      link: "http://prolearninghub.vercel.app"
    },
    {
      title: "RemindMe",
      description: "Social media-like app for storing and sharing reminders, Whys, goals, and favourite quotes.",
      tech: "Python, Flask, SQLAlchemy, jQuery, Ajax, HTML, CSS",
      imageUrl: "https://i.postimg.cc/gJnkrxyY/remindme-medium-card.jpg",
      link: "https://remindme-e-wall.vercel.app/"
    },
    {
      title: "The Fog Is Lifting",
      description: "A collection of documentaries, books, and series, guiding curious minds Exploring Islam with clarity and depth.",
      tech: "HTML, CSS, JavaScript",
      imageUrl: "https://i.postimg.cc/xdfVGVTQ/Screenshot-11-5-2025-4234-the-fog-is-lifting-pages-dev.jpg",
      link: "http://the-fog-is-lifting.pages.dev"
    },
    {
      title: "Now Track",
      description: "A web application designed for time tracking easily and efficiently.",
      tech: "NextJS & TailwindCSS [V0], PostgreSQL [Supabase]",
      imageUrl: "https://i.postimg.cc/Bv6TL7L6/nowtrack-preview-card.png",
      link: "http://nowtrack.vercel.app"
    },
    {
      title: "React Hooks Simplified",
      description: "An application simplifying the understanding and usage of React Hooks.",
      tech: "React, JavaScript, CSS",
      imageUrl: "https://i.postimg.cc/rwCLtwTg/Screenshot-11-5-2025-31932-react-hooks-simplified-vercel-app.jpg",
      link: "http://react-hooks-simplified.vercel.app"
    },
    {
      title: "The Youtube Downloader",
      description: "Serverless Event-Driven YT downloader. Parallel download vidoes in (mp4, mp3, txt and srt) with an intuitive and attractive UI",
      tech: "Next.js, TypeScript, Tailwind CSS (ChadCN), WebSockets, AWS Serverless tools (i.e Lambda, SNS, SQS, S3, DynamoDB)",
      imageUrl: "https://i.postimg.cc/WtRgMXkr/localhost-3000-index-html.png",
      link: "https://nice-yt-downloader.vercel.app/"
    },
    {
      title: "El-Fouad Schools Academic System",
      description: "A comprehensive platform for managing student records and academic results across multiple school branches.",
      tech: "NextJS & TailwindCSS, PostgreSQL [Supabase]",
      imageUrl: "https://i.postimg.cc/ZYNbXT4n/Screenshot-27-6-2025-62033.jpg",
      link: "https://elfouadgradesportal.vercel.app"
    },

  ],
  experience: [
    {
      title: "Cart-Bundles (Salla App) – Full-Stack SE",
      subtitle: "Uteer · Contract | 9/2026",
      points: [
        "Architected and built a multi-tenant upsell and cross-sell app on Salla, a major e-commerce platform in the GCC. Stack: NestJS, BullMQ, Redis, PostgreSQL, TypeScript, Next.js, Zod, and TanStack Query, with embedded-iframe authentication inside the Salla admin.",
        "Moved high-throughput analytics writes off the database hot path with a lightweight event-driven pipeline: storefront events are buffered and aggregated in Redis, then flushed to PostgreSQL in batches, so traffic volume no longer drives database load.",
        "Solved order attribution by matching Salla order webhooks to the offers that influenced them, with a low error margin.",
        "Received direct management recognition for end-to-end product ownership, from the initial plan through a successful store QA review.",
        "Set up observability with Prometheus, Grafana, and Sentry.",
        "In progress: a centralized SSO across Uteer’s app suite, using asymmetric JWTs and JWKS key rotation on a shared domain, with a secure ticket handoff from Salla’s embedded iframe into a unified multi-app dashboard that can later collect data from the apps."
      ]
    },
    {
      title: "Auditelligence Marketing Website – Front-End SE",
      subtitle: "Freelance Project | 6/2026 - 7/2026",
      points: [
        "Built a 13-section marketing site for a B2B SaaS audit platform using Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
        "Engineered animated components including scroll-driven section stacking, canvas particle effects, and interactive feature cards with modal deep-dives.",
        "Improved discoverability and inclusivity with JSON-LD and Open Graph for SEO, plus semantic HTML, ARIA, keyboard navigation, and Radix UI focus trapping."
      ]
    },
    {
      title: "Axonelix Medical-Hub – Full-Stack SE",
      subtitle: "Personal product / Freelance | 2/2026 - 4/2026",
      points: [
        "Supporting 300+ doctors and medical students in one-university pilot now, Axonelix Basically brings together curriculum hierarchy (Tailored to Egypt universities), question banks & generated quizzes, and progress tracking & analytics into one focused platform with all the other complementary tools for your learning as a medical student. All with a very affordable price compared to global platforms.",
        "Built a comprehensive curriculum-based medical learning platform (Next.js + NestJS + PostgreSQL/Drizzle) for Egyptian medical students with comprehensive, unique experience with prioritized optimization for scale at each level as feasible.",
        "Delivered QBank, old exams, quiz generation, session tracking, and progress history, plus an admin dashboard for full content and user operations.",
        "Supporting 300+ doctors and medical students in one-university pilot, with curriculum-tailored content; now focused on analytics and intelligent caching.",
        "Optimized as possible the code and the architecture to reduce the costs and provide the most smooth experience for students"
      ]
    },
    {
      title: "The Youtube Downloader – Full-Stack SE",
      subtitle: "Personal Project | 9/2025",
      points: [
        "Designed and implemented a serverless Event-Driven, real-time YouTube Downloader with an intuitive Next.js frontend, using TypeScript, Tailwind CSS, and ChadCN for a modern UX.",
        "Built real-time communication using WebSockets, ensuring seamless status updates and progress tracking for active downloads.",
        "Architected a serverless backend with AWS Lambda layers (yt-dlp, ffmpeg, ffprobe), SNS for fan-out notifications, SQS for queuing, S3 for storage, and DynamoDB for managing jobs and WebSocket connections.",
        "Optimized the system for scalability, handling large payloads and concurrent jobs effectively through AWS services."
      ]
    },
    {
      title: "YouTube Downloader API – Backend SE",
      subtitle: "Personal Project | 08/2025",
      points: [
        "Architected and deployed a highly concurrent API for YouTube video and audio (MP4/MP3) downloads, solving complex streaming and resilience challenges under load.",
        "Engineered a custom, high-performance streaming architecture using Node.js Streams and a passthrough mechanism to simultaneously pipe media to client and cache, reducing latency and enabling zero-wait responses.",
        "Implemented concurrency controls using an in_progress map and rate-limiting queues to manage simultaneous requests, prevent redundant processing, and optimize bandwidth across many users.",
        "Designed multi-step resilience logic with auto-retry and FFmpeg-based fallback audio extraction to handle dynamic upstream changes and ensure media reliability."
      ]
    },
    {
      title: "Dr.Amr Adly Website – Front-End SE",
      subtitle: "Freelance Project | 07/2025",
      points: [
        "Built a professional medical website with Next.js, TypeScript, and Tailwind CSS focusing on performance and accessibility (SSR/SSG, Core Web Vitals, semantic HTML, ARIA).",
        "Implemented technical SEO and optimized keyboard navigation and ARIA attributes for improved accessibility.",
        "Integrated an AI assistant to handle patient FAQs and guide users toward services and bookings."
      ]
    },
    {
      title: "El-Fouad Academic Management System – Full-Stack SE",
      subtitle: "El-Fouad International Schools | 6/2025",
      points: [
        "Architected a comprehensive multi-school academic management platform using Next.js, TypeScript, and Supabase, serving 1,200+ concurrent users across multiple branches  with peak loads of 40,000+ daily backend calls and lightning-fast performance.",
        "Engineered sophisticated multi-level authorization with role-based access control (super admin, school admin), enabling secure multi-school management, administrative dashboards, audit trails, and data reconciliation tools.",
        "Implemented robust security through PL/pgSQL triggers & RPC functions, CSV upload/validation, and parent-custody passwords, delivering responsive UI with Arabic-enabled PDF reports while leveraging GenAI to accelerate development and maintain code quality.",
      ]
    },
    {
      title: "Now-Track – Full-Stack Dev",
      subtitle: "personal project / ALX AI Starter Kit project | 4/2025",
      points: [
        "Built a time and productivity tracking application using Next.js, TypeScript, and Supabase, creating a practical tool for personal workflow management.",
        "Implemented a clean, intuitive UI with Tailwind CSS and Chadcn components for a modern, responsive interface.",
        "Successfully completed my first full project using vibecoding approach, delivering a functional productivity tool.",
      ]
    },
    {
      title: "ProLearningHub – Full-Stack SE",
      subtitle: "Final webstack project at ALX SE | Sep 2024 - Present",
      points: [
        "Built and designed a scalable e-learning platform helping with digitalizing Education with React, Redux, and Socket.IO, ensuring real-time updates and efficient state management.",
        "Designed and implemented a robust backend with a RESTful API and WebSocket using Node.js, Express, and MySQL-incorporating dynamic content syncing mechanism, offline-first strategies.",
        "Led production deployment and DevOps setup, configuring servers, reverse proxies (Nginx), database backups, and CI/CD pipelines for scalability and reliability.",
        "Gained valuable team experience both as lead & member, especially effectively suppressing ego & constructively addressing issues.",
        "Eventually, created a unique experience akin to Harvard Courses to students + ensuring collaboration."
      ]
    },
    {
      title: "Elzero System (Management Dashboard) – Front-End Dev",
      subtitle: "Personal Project | Feb 2025",
      points: [
        "Built a fully responsive, multi-page management system with a dedicated dashboard featuring various widgets and other pages for profile, settings, courses, profiles, friends, files, and more.",
        "Built an intuitive UI with structured navigation for a smooth user experience everywhere.",
        "Developed using modern front-end techniques, incorporating clean, maintainable CSS and interactive components for a professional and scalable design."
      ]
    },
    {
      title: "Elzero World Landing page – Front-End Dev",
      subtitle: "Personal Project | Jan 2025",
      points: [
        "Developed a fully responsive, 14-section landing page, built with modern, high-quality CSS for a professional design.",
        "Implemented fluid animations, smooth hover effects, and well-structured layouts using CSS Grid, Flexbox, and advanced styling techniques to enhance interactivity and visual appeal."
      ]
    },
    {
      title: "RemindMe – Full-Stack Developer",
      subtitle: "Final ALX SE foundations/Personal project | May 2024 - Jun 2024",
      points: [
        "Designed and built the architecture for a social Media-like app that enables users to store reminders of their whys, goals, and favorite quotes, while engaging with others' public reminders.",
        "Console, DB engine, file-storage engine, SQLAlchemy ORM, REST API & Application server with Flask-these formed the app's backend.",
        "Created a responsive front end using Ajax, jQuery, JavaScript, CSS, and HTML, hopefully creating an intuitive user experience."
      ]
    },
    {
      title: "AirBnB Clone – Back-End Dev",
      subtitle: "ALX SE project, Remote | Feb 2024 - Apr 2024",
      points: [
        "Applying Test-Driven development principles, Collaborated across five development stages to build a robust backend, including a console, file-storage engine, DB engine, ORM setup, REST API, and Flask application server.",
        "Built a minimal dynamic front-end to serve the application, integrating it with backend services.",
        "Configured and automated server deployment, implementing Nginx setup, load balancing, and CI/CD pipelines for scalability and reliability."
      ]
    },
    {
      title: "C Interpreter for Monty Bytecode – C Developer",
      subtitle: "ALX SE Project | Nov 2023",
      points: [
        "Built an interpreter for Monty Bytecode, a stack-based scripting language, as part of a great collaborative group project.",
        "Implemented core stack and queue operations (push, pop, swap, add, sub, div, mul, stack, queue, and more), adhering to LIFO and FIFO principles.",
        "Ensured memory safety, error handling, and compliance with strict Betty coding standards."
      ]
    },
    {
      title: "Simple-Shell – C Developer",
      subtitle: "ALX SE Project | Apr 2023",
      points: [
        "Contributed to building a custom UNIX command-line interpreter in C, implementing command execution, argument handling, and user input processing using execve and system calls.",
        "Implemented handling arguments and PATH resolution, optimizing input handling with a custom getline() for efficient command execution.",
        "Ensured high code quality by strictly adhering to Betty coding standards, writing maintainable and efficient C code."
      ]
    }
  ],
  moreProjects: [
    {
      title: "Elzero System Dashboard",
      description: "Fully responsive, multi-page management system dashboard.",
      tech: "HTML, CSS, JavaScript",
      imageUrl: "https://i.postimg.cc/vBHJxJLK/Untitled.png",
      link: "http://elzero-system.netlify.app"
    },
    {
      title: "Elzero World Landing Page",
      description: "A 14-section responsive landing page with modern CSS, some fluid animations, smooth hover effects.",
      tech: "HTML, CSS, JavaScript",
      imageUrl: "https://i.postimg.cc/76hTtLnn/Untitled2.png",
      link: "https://el-zero-world-landing-page-with-js.netlify.app/"
    },
    {
      title: "Kasper Agency Template",
      description: "A responsive agency website template demonstrating CSS layout skills.",
      tech: "HTML, CSS",
      imageUrl: "https://i.postimg.cc/j2SDrJRF/kasper-agency-netlify-app.png",
      link: "http://kasper-agency.netlify.app"
    },
    {
      title: "Leon Agency Template",
      description: "A creative agency portfolio template showcasing modern CSS techniques.",
      tech: "HTML, CSS",
      imageUrl: "https://i.postimg.cc/j5dxW0BW/Screenshot-11-5-2025-7228-leon-agency-netlify-app.jpg",
      link: "http://leon-agency.netlify.app"
    }
  ],
  education: [
    {
      title: "ALX AI Starter Kit Program",
      institution: "ALX Africa",
      link: "https://savanna.alxafrica.com/certificates/7Y2Pp39HRX",
      linkText: "View Certificate"
    },
    {
      title: "ALX Software Engineering Program",
      institution: "ALX Africa",
      link: "https://intranet.alxswe.com/certificates/5hnyesjhxp",
      linkText: "View Certificate"
    },
    {
      title: "CS50: Introduction to Computer Science",
      institution: "Harvard University",
      link: "https://cs50.harvard.edu/certificates/06e65826-4ea8-4de3-a38c-a0b3585019e5",
      linkText: "View Certificate"
    },
    {
      title: "Blockchain Development Bootcamp",
      institution: "Blokkat with ChainLink & Scroll (Not completed)",
    },
    {
      title: "Learning How to Learn",
      institution: "McMaster University - Coursera",
      link: "https://www.coursera.org/learn/learning-how-to-learn",
      linkText: "View Course"
    },
    {
      title: "Learning How to Learn for Youth",
      institution: "Arizona State University - Coursera",
      link: "https://coursera.org/share/b971648b2380777f0b968db8225f3b20",
      linkText: "View Certificate"
    }
  ],
  contact: {
    email: "loayalsaid555@gmail.com",
    intro: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of something impactful. Feel free to reach out!",
    cvLink: "https://docs.google.com/document/d/1hY0msLinccIVjYGmrTQvhGwj4G1LAgOf2i4ie3QPis0/edit?usp=sharing",
    socialLinks: [
      { name: "GitHub", url: "https://github.com/loayalsaid1", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg> },
      { name: "LinkedIn", url: "https://linkedin.com/in/loay-alsaid", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg> },
      { name: "X (Twitter)", url: "https://x.com/loayalsaid1", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> },
      { name: "Medium", url: "https://medium.com/@loayalsaid1", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M5.683 4.396c0-.413.336-.749.749-.749.412 0 .748.336.748.749v15.208c0 .413-.336.749-.748.749-.413 0-.749-.336-.749-.749zm6.504 0c0-.413.336-.749.749-.749.412 0 .748.336.748.749v15.208c0 .413-.336.749-.748.749-.413 0-.749-.336-.749-.749zm6.299 1.479c-.413 0-.749.336-.749.749v10.73c0 .413.336.749.749.749s.749-.336.749-.749v-10.73c0-.413-.336-.749-.749-.749zm-16.285-.73c-.413 0-.749.336-.749.749v5.228c0 .413.336.749.749.749s.749-.336.749-.749v-5.228c0-.413-.336-.749-.749-.749z" /></svg> },
      { name: "WhatsApp", url: "https://wa.me/+201026936162", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.89-5.451 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg> }
    ]
  }
};
