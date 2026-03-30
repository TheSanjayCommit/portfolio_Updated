export const portfolioData = {
    personal: {
        name: "Sanjay Nalamasa",
        headline: "Engineering Intelligence into Reality.",
        subHeadline: "Architecting scalable AI systems and full-stack solutions for the next generation of tech.",
        role: "AI Engineer | Full Stack Developer | DRDO Research Intern",
        location: "Warangal, Telangana",
        email: "sanjaynalamasa07@gmail.com",
        phone: "+91 8919753387",
        github: "https://github.com/TheSanjayCommit?tab=repositories",
        linkedin: "https://www.linkedin.com/in/sanjay-nalamasa/",
    },
    about: {
        summary: "I am a final-year Computer Science engineer specializing in Artificial Intelligence and Data Science, driven by a passion for solving complex problems through code. My expertise lies in building production-grade AI applications, securing digital ecosystems, and optimizing large-scale systems. Currently, I am a Research Intern at DRDO (Defense Research & Development Organization), working on cutting-edge electronic warfare systems and radar signal processing. My background spans full-stack development (MERN), AI-driven SaaS products, and cybersecurity analytics. I don’t just write code; I engineer solutions that are scalable, secure, and impactful.",
        metrics: [
            { label: "CGPA", value: "9.62/10" },
            { label: "Projects", value: "6+" },
            { label: "Hackathons", value: "Finalist" },
        ]
    },
    experience: [
        {
            company: "Defense Research & Development Organization (DRDO) - DLRL",
            role: "Research Intern (Defense Electronics)",
            date: "Aug 2025 – Feb 2026",
            location: "Hyderabad, India",
            description: "Engineered advanced signal processing algorithms for defense applications, focusing on radar security and electronic warfare.",
            achievements: [
                "Designed and deployed a PDW de-interleaving system using DBSCAN, K-Means, and HDBSCAN.",
                "Implemented real-time radar emitter clustering and classification algorithms.",
                "Built automated pipelines for anomaly detection in signal data."
            ]
        },
        {
            company: "Koder Spark Pvt Ltd",
            role: "Junior Software Developer (Intern)",
            date: "Oct 2025 – Jan 2026",
            location: "Hyderabad/Vijayawada (Onsite)",
            description: "Contributed to the development and maintenance of full-stack web applications.",
            achievements: [
                "Collaborated on UI/UX improvements and responsive design implementations.",
                "Utilized React, Node.js, and MongoDB to build scalable web solutions.",
                "Participated in code reviews and assisted with testing and documentation."
            ]
        },
        {
            company: "EY Global Delivery Services and AICTE",
            role: "MERN Stack Intern",
            date: "March 2025 – April 2025",
            location: "Hyderabad, India",
            description: "Developed a modern online auction platform with secure authentication and real-time features.",
            achievements: [
                "Implemented secure user authentication and bidding workflows.",
                "Designed a mobile-first, responsive UI using React and Tailwind CSS.",
                "Optimized application performance for seamless user experience."
            ]
        }
    ],
    projects: [
        {
            title: "AI Interview Simulator",
            description: "A production-grade, adaptive technical interview platform designed to simulate real-world hiring scenarios.",
            tech: ["React", "Node.js", "Groq SDK", "Tailwind CSS", "Vercel"],
            features: [
                "Role-based intelligent interview tracks",
                "Adaptive difficulty using prompt chaining",
                "Real-time AI conversation engine",
                "JSON-mode structured scoring reports"
            ],
            links: {
                live: "https://ai-interview-simulator-end-to-end.vercel.app/",
                github: "https://github.com/TheSanjayCommit/ai-interview-simulator"
            }
        },
        {
            title: "PrepSmart",
            description: "AI-powered interview preparation platform dynamically generating personalized technical questions.",
            tech: ["Streamlit", "Python", "Groq API", "Firebase"],
            features: [
                "Random DSA & CS question generation",
                "Biased 'I'm Feeling Lucky' smart mode",
                "Personalized user history tracking",
                "Secure Firebase authentication"
            ],
            links: {
                live: "https://prepsmartdb-sanjaynalamasa.streamlit.app/",
                github: "https://github.com/TheSanjayCommit/PrepSmart"
            }
        },
        {
            title: "ML Hub",
            description: "Full-stack AI services platform offering chat, summarization, analysis, and processing utilities.",
            tech: ["React", "Tailwind CSS", "Groq API", "Firebase"],
            features: [
                "Modular AI micro-services architecture",
                "Image content analysis & text summarization",
                "Secure environment-based API handling",
                "Dark mode & fully responsive UI"
            ],
            links: {
                live: "https://sanjaynalamasa-mlsummariser.netlify.app/",
                github: "https://github.com/TheSanjayCommit/ML-Hub"
            }
        },
        {
            title: "Predictive Risk Scoring Assessment",
            description: "Advanced insider threat detection system using ML-based anomaly detection.",
            tech: ["React", "FastAPI", "Scikit-learn", "Python"],
            features: [
                "Real-time insider threat detection",
                "Dynamic risk scoring engine using Isolation Forest",
                "Cybersecurity dashboard with visual analytics",
                "Dual-service architecture (Node + Python)"
            ],
            links: {
                github: "https://github.com/TheSanjayCommit/The_Predictive_Risk_Scoring_Assessment"
            },
            badge: "IBM Sponsored"
        },
        {
            title: "AI Web Scraper & Intelligence App",
            description: "Intelligent web automation tool for live search, scraping, and citation-backed summarization.",
            tech: ["React", "Express", "Puppeteer", "OpenAI API"],
            features: [
                "Smart search via SerpAPI",
                "Headless browser scraping with Puppeteer",
                "AI-generated structured answers",
                "Citation-based output generation"
            ],
            links: {
                live: "https://ai-web-scraper-roan.vercel.app/",
                github: "https://github.com/TheSanjayCommit/Ai-WebScraper"
            }
        },
        {
            title: "Placement Portal",
            description: "Cloud-based system to automate job postings, student applications, and tracking.",
            tech: ["React", "Firebase", "Google Sheets API"],
            features: [
                "Secure RBAC (Role-Based Access Control)",
                "Automated job synchronization pipeline",
                "Real-time cloud database system",
                "Student application tracking dashboard"
            ],
            links: {
                live: "https://placement-portal0.web.app/",
                github: "https://github.com/TheSanjayCommit/Placement-Portal"
            }
        },
        {
            title: "Wonderlust – Travel Planning Application",
            description: "A full-stack travel planning platform that allows users to explore destinations, create itineraries, and share travel experiences.",
            tech: ["Node.js", "React", "Express", "MongoDB"],
            features: [
                "Destination discovery & Itinerary planning",
                "Community sharing & Favorites system",
                "Full CRUD operations & RESTful APIs",
                "Real-world SaaS architecture"
            ],
            links: {
                github: "https://github.com/TheSanjayCommit/wonderlust"
            }
        },
        {
            title: "AI Financial Assistant & Expense Tracker (Premium Edition)",
            description: "An AI-powered financial management platform that combines real-time expense tracking with a context-aware LLM assistant to deliver personalized financial insights and smart budgeting guidance.",
            tech: [
                "Next.js 14",
                "TypeScript",
                "Firebase",
                "Firestore",
                "Groq API",
                "Llama3-70B",
                "Tailwind CSS",
                "Framer Motion",
                "Recharts"
            ],
            features: [
                "Context-aware AI assistant that analyzes user expense data and provides personalized financial insights",
                "Voice and manual expense tracking with structured data extraction",
                "Advanced temporal filtering (Day, Week, Month, Year, Total) with high-performance UI updates",
                "Real-time AI insights using Groq LLM with low-latency responses",
                "Interactive dashboards with category-wise and time-based visualizations",
                "Secure user authentication and per-user data isolation using Firebase",
                "Premium glassmorphism UI with smooth animations and modern fintech design system"
            ],
            links: {
                live: "https://ai-expensive-tracker-9xj1.vercel.app/",
                github: "https://github.com/TheSanjayCommit/AI-Expensive-Tracker"
            }
        },
        {
            title: "MongoDB for Beginners (Open Source)",
            description: "A comprehensive, beginner-friendly guide to mastering MongoDB, featuring simplified concepts, practical examples, and personal engineering insights.",
            tech: ["MongoDB", "Documentation", "Open Source", "Education"],
            features: [
                "Simplified explanation of NoSQL concepts",
                "Practical queries & aggregation examples",
                "Beginner-focused learning path",
                "Community-driven knowledge sharing"
            ],
            links: {
                github: "https://github.com/TheSanjayCommit/mongoDB"
            }
        }
    ],
    skills: [
        "Python", "JavaScript (ES6+)", "C++", "SQL", "React.js", "Next.js", "Tailwind CSS",
        "Node.js", "Express.js", "FastAPI", "Scikit-learn", "Pandas", "NumPy", "OpenCV", "Groq SDK", "Git/GitHub", "MongoDB", "Firebase"
    ],
    achievements: [
        {
            title: "Finalist, IBM Expert Labs National Hackathon 2025",
            description: "Recognized among top teams nationally for innovative AI solutions in cybersecurity.",
            date: "2025"
        },
        {
            title: "Technical Event Lead (350+ participants)",
            description: "Orchestrated a major technical symposium, managing Startup pitch Desk and challenges for over 350 attendees.",
            date: "2024"
        },
        {
            title: "Top Performer: Microsoft HDAC Event",
            description: "Demonstrated excellence in cloud computing concepts and implementation.",
            date: "2024"
        },
        {
            title: "LeetCode 100 Days of Code",
            description: "Completed a rigorous 100-day coding challenge, solving 300+ problems in DSA.",
            date: "2024"
        }
    ],
    certifications: [
        {
            title: "IBM Python for Data Science",
            issuer: "IBM",
            date: "2024",
            link: "#"
        },
        {
            title: "IBM Java Programming",
            issuer: "IBM",
            date: "2024",
            link: "#"
        },
        {
            title: "IBM RDBMS & SQL",
            issuer: "IBM",
            date: "2024",
            link: "#"
        }
    ]
};
