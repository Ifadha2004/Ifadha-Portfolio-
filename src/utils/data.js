import { BsCreditCard2FrontFill } from "react-icons/bs";
import { BsDatabaseFillGear } from "react-icons/bs";
import { FaTools } from "react-icons/fa";
import { GiSkills } from "react-icons/gi";

export const SKILLS = [
    {
        title: "Frontend",
        icon: BsCreditCard2FrontFill, // Pass as a component
        skills: [
            { skills: "HTML5", percentage: "90%" },
            { skills: "CSS", percentage: "90%" },
            { skills: "React", percentage: "70%" },
            { skills: "Next.js", percentage: "70%"},
            { skills: "JavaScript", percentage: "60%" },
            { skills: "UI/UX designing", percentage: "70%" },
        ],
    },
    {
        title: "Backend",
        icon: BsDatabaseFillGear, // Pass as a component
        skills: [
            { skills: "C#", percentage: "95%" },
            { skills: "Python", percentage: "70%" },
            { skills: "Java", percentage: "60%" },
            { skills: "PHP", percentage: "90%" },
            { skills: "SQL Server", percentage: "95%" },
            { skills: "MySQL", percentage: "95%" },
        ],
    },
    {
        title: "Tools",
        icon: FaTools, // Pass as a component
        skills: [
            { skills: "Visual Studio", percentage: "95%" },
            { skills: "Visual Studio Code", percentage: "95%" },
            { skills: "pycharm", percentage: "60%" },
            { skills: "git & GitHub", percentage: "65%" },
            { skills: "Microsoft SQL Server Management Studio", percentage: "95%" },
            { skills: "MySQL", percentage: "95%" },
            { skills: "Figma", percentage: "80%" },
            { skills: "Adobe XD", percentage: "80%" },
        ],
    },
    {
        title: "Soft-Skills",
        icon: GiSkills, // Pass as a component
        skills: [
            { skills: "Problem-Solving", percentage: "70%" },
            { skills: "Communication", percentage: "80%" },
            { skills: "Teamwork", percentage: "90%" },
            { skills: "Adaptability", percentage: "90%" },
            { skills: "Critical Thinking", percentage: "80%" },
            { skills: "Creativity", percentage: "90%" },
            { skills: "Leadership", percentage: "80%" },
        ],
    },
];

export const WORK_EXPERIENCE = [
    {
        title: "MSc in Data Science and AI",
        university: "Middlesex University Dubai",
        date: "(January 2026 - Present)",
        description: "Currently pursuing a Master of Science specializing in Data Science and Artificial Intelligence. The program focuses on advanced machine learning algorithms, big data analytics, and neural networks. I am developing expertise in transforming complex data sets into actionable insights and building intelligent systems that solve intricate real-world problems.",
    },
    {
        title: "BEng (Hons) Software Engineering",
        university: "London Metropolitan University",
        date: "(2024 September - 2025 September)",
        description: "Successfully completed my BEng (Hons) degree with a focus on advanced software architecture and AI integration. My final year research project allowed me to apply theoretical concepts to unique software challenges, demonstrating my capability to deliver production-grade code and modern development practices.",
    },
    {
        title: "Pearson BTEC Level 5 HND in Computing (Software Engineering)",
        university: "Esoft Metro Campus",
        date: "(2022 October - 2024 February)", 
        description: "Completed a comprehensive HND program specializing in Software Engineering. Gained in-depth knowledge in Database Design, Security, and the Software Development Lifecycle. The program culminated in a computer research project that solidified my foundation in both theoretical and applied aspects of computing.",
    },
    {
        title: "Diploma in Information Technology",
        university: "Esoft Metro Campus",
        date: "(2021 - 2022 June)", 
        description: "Equipped with fundamental skills in IT, providing the essential groundwork for my journey into software engineering. This program fostered a strong understanding of core computing principles and prepared me for advanced academic and technical challenges.",
    },
];

export const MY_PROJECTS = [
    {
        images: [
            "/AnatomiQ1.png",
            "/AnatomiQ2.png",
            "/AnatomiQ3.png",
            "/AnatomiQ4.png",
            "/AnatomiQ5.png",
            "/AnatomiQ6.png"
        ],

        Pname: "AnatomiQ-AI — Intelligent Anatomical Recognition & Verification",

        Pdescription:
            "An AI-powered medical imaging research prototype developed for Middlesex University Dubai and Shealth.AI HealthHack 2026. The system identifies 10 anatomical classes across X-ray, CT and MRI using ResNet-18 feature extraction and modality-specific machine learning classifiers. It combines image-based recognition, metadata verification, calibrated confidence scores and uncertainty-aware review workflows. Developed as a collaborative project with an interactive medical image viewer, model evaluation dashboard, FastAPI backend and containerised deployment using Docker.",

        tech: [
            "Python",
            "PyTorch",
            "ResNet-18",
            "Scikit-learn",
            "Computer Vision",
            "Pandas",
            "pydicom",
            "SimpleITK",
            "FastAPI",
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Docker"
        ],

        github: "https://github.com/Ifadha2004/AnatomiQ-AI",
        demo: "",
    },
    {
        images: [
            "/AVS1.png",
            "/AVS2.png",
            "/AVS3.png",
            "/AVS4.png",
            "/AVS5.png",
            "/AVS6.png"
        ],

        Pname: "Amara Voss — Photography & Event Booking Platform",

        Pdescription:
            "Designed and developed a full-stack photography and event booking platform featuring an interactive photo gallery, persistent user favourites, session-based authentication and dynamic event reservations. Integrated Stripe Checkout in test mode with server-side pricing, verified payment webhooks, immutable order pricing and event capacity management. Built with a responsive frontend, RESTful API and PostgreSQL database, with cloud deployment across Vercel, Render and Neon.",

        tech: [
            "React 19",
            "JavaScript",
            "Vite",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Better Auth",
            "Stripe",
            "REST API",
            "Neon",
            "Vercel",
            "Render"
        ],

        github: "https://github.com/Ifadha2004/Amara-Voss-Photography",
        demo: "https://amara-voss-photography.vercel.app/",
    },
    {
        images: [
            "/Mulaan1.png",
            "/Mulaan2.png",
            "/Mulaan3.png",
            "/Mulaan4.png",
            "/Mulaan5.png",
            "/Mulaan6.png"
        ],

        Pname: "Mulaan — Luxury Fashion Website",

        Pdescription:
            "Designed and developed a full-stack website for Mulaan, a luxury modest-wear brand. The experience combines an editorial visual style with responsive product browsing, collection showcases, and a digital magazine. Customers can select product variants, manage their cart, and submit order details through WhatsApp. Built with Next.js and TypeScript, with MongoDB-backed product and collection management, Cloudinary image handling, and animated interactions using Framer Motion.",

        tech: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "MongoDB",
            "Mongoose",
            "Cloudinary",
            "Zustand"
        ],

        github: "https://github.com/Ifadha2004/Mulaan",
        demo: "https://mulaan-ebon.vercel.app/",
    },
    {
        images: [
            "/IdealFactory1.png",
            "/IdealFactory2.png",
            "/IdealFactory3.png",
            "/IdealFactory4.png",
            "/IdealFactory5.png",
            "/IdealFactory6.png"
        ],

        Pname: "Ideal Factory Website",

        Pdescription:
            "A modern, fully responsive homepage recreation developed as part of a Frontend Developer technical assessment. The project involved translating a professional Figma design into a production-ready Next.js application with pixel-accurate UI implementation, reusable component architecture, mobile-first responsiveness, and performance-focused frontend development practices. The solution was deployed on Vercel and structured using scalable frontend engineering principles.",

        tech: [
            "Next.js 15",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Lucide React",
            "Responsive Design",
            "Figma",
            "Vercel"
        ],

        github: "https://github.com/Ifadha2004/ideal-factory",
        demo: "https://ideal-factory.vercel.app/",
    },

    {
        images: [
            "/MetabolicHealth1.png",
            "/MetabolicHealth2.png",
            "/MetabolicHealth3.png",
            "/MetabolicHealth4.png",
            "/MetabolicHealth5.png",
            "/MetabolicHealth6.png",
            "/MetabolicHealth7.png"
        ],

        Pname: "Global Metabolic Health Analytics Dashboard",

        Pdescription:
            "An interactive data analytics dashboard analysing global obesity, diabetes, and blood pressure trends using statistical modelling, K-Means clustering, PCA, forecasting, and linked Altair visualisations.",

        tech: [
            "Python",
            "Pandas",
            "NumPy",
            "Altair",
            "Scikit-learn",
            "Matplotlib",
            "Jupyter Notebook",
            "Machine Learning",
            "Data Analytics",
            "PCA",
            "K-Means",
            "Linear Regression"
        ],

        github: "https://github.com/Ifadha2004/health-dashboard",
        demo: "https://health-dashboard-two-mauve.vercel.app/",
    },

    {
        images: ["/MealMinder1.png", "/MealMinder2.png", "/MealMinder3.png", "/MealMinder4.png", "MealMinder5.png", "MealMinder6.png"],
        Pname: "MealMinder",
        Pdescription: "A smart food recognition and nutrition tracking system designed to assist users with dietary management. It uses AI to detect food from images, provides nutritional analysis, and recommends healthier alternatives—especially focused on users with Type 2 Diabetes, Hypertension, or High Cholesterol.",
        tech: ["Python", "TensorFlow", "Flask", "OpenCV", "Scikit-learn", "OAuth 2.0", "MySQL", "React.js", "Food-101 Dataset", "USDA Nutrition API"],
        github: "https://github.com/Ifadha2004/MealMinder",
        demo: "",
    },

    {
        images: ["FinBuddy1.png", "FinBuddy2.png", "FinBuddy3.png"],  // Assuming 'ChatBot.png' is directly inside the 'public' folder
        Pname: "FinBuddy",
        Pdescription: "FinBuddy is an AI-powered banking assistant chatbot developed using Python, Flask, and PyTorch. It leverages Natural Language Processing (NLP) and Machine Learning to provide intelligent, real-time support for common banking queries. Users can interact through a friendly chat interface to receive assistance on topics such as account types, loan information, interest rates, payment methods, and lost card procedures.",
        tech: ["Python", "Flask", "PyTorch", "NLP", "HTML/CSS"],
        github: "https://github.com/Ifadha2004/FinBuddy",
        demo: "",
    },

    {
        images: ["GasByGas1.png", "GasByGas2.png", "GasByGas3.png", "GasByGas4.png"],
        Pname: "GasByGas",
        Pdescription: "GasByGas is a full-stack web and mobile application designed to digitize LP gas distribution across Sri Lanka. The system enables consumers to request gas online, receive digital tokens, and track deliveries in real time. It includes a mobile app for consumers and web portals for outlet managers and head office administrators.",
        tech: ["React Native", "React.js", "Node.js", "Express.js", "MySQL", "JWT", "SMTP"],
        github: "https://github.com/Ifadha2004/GasByGas",
        demo: "",
    },

    {
        images: ["DreamDay1.png", "DreamDay2.png", "DreamDay3.png", "DreamDay4.png", "DreamDay5.png"],
        Pname: "DreamDay",
        Pdescription: "A complete wedding planning web application built using ASP.NET MVC. It allows couples to register, plan events, book vendors, and manage tasks easily. Designed with user roles and a clean admin dashboard for efficient event organization.",
        tech: ["ASP.NET MVC", "C#", "Entity Framework", "MySQL", "Bootstrap"],
        github: "https://github.com/Ifadha2004/WeddingPlanner_DreamDay",
        demo: "",
    },

    {
        images: ["TravelMate1.png", "TravelMate2.png"],
        Pname: "TravelMate", 
        Pdescription: "TravelBuddy is an AI-powered chatbot designed to assist users with travel planning through a conversational interface. It offers personalized destination suggestions, helpful travel tips, and itinerary recommendations based on user preferences. The chatbot provides a smooth, context-aware interaction experience, allowing users to receive accurate and relevant travel guidance in real time. Built as a smart assistant, TravelBuddy aims to simplify the process of trip planning and improve decision-making for travelers.",
        tech: ["Python", "NLP", "Flask", "HTML", "CSS"],
        github: "https://github.com/Ifadha2004/TravelMate",
        demo: "",
    },
    
    {
        images: ["BookHaven1.png", "BookHaven2.png", "BookHaven3.png", "BookHaven4.png", "BookHaven5.png"],
        Pname: "BookHaven",
        Pdescription: "BookHaven is a Windows Forms desktop application developed in C# to manage day-to-day bookstore operations. The system allows administrators and staff to efficiently handle book inventory, sales transactions, order tracking, and supplier management.",
        tech: ["C#", "Windows Forms", "SQL Server", "Entity Framework", "Layerd Architecture"],
        github: "https://github.com/Ifadha2004/BookHaven.git",
        demo: "",
    },

    {
        images: ["FlaskBlog.png", "BlogApplication.png"],
        Pname: "Blogs ByIfi", 
        Pdescription: "A simple and clean blog application built using Flask. It includes user authentication, post creation, and editing features. Designed to showcase core web development skills while offering a responsive and smooth reading experience.",
        tech: ["Python", "Flask", "SQLite", "HTML", "CSS"],
        github: "https://github.com/Ifadha2004/FlaskBlog",
        demo: "",
    },

    {
        images: ["/E-Commerce .png"],
        Pname: "Earth Savior",
        Pdescription: "An e-commerce website dedicated to a social business that sells handmade soaps. The platform allows users to browse and purchase a variety of artisanal soaps, promoting sustainable and ethical products.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
        github: "",
        demo: "",
    },

    {
        images: ["/TaskManager1.png", "/TaskManager2.png", "/TaskManager3.png", "/TaskManager4.png", "/TaskManager5.png", "/TaskManager6.png"],
        Pname: "Full-Stack Task Management System",
        Pdescription: "TaskFlow is a full-stack task management system built with React, TypeScript, Node.js, Express, and PostgreSQL, featuring secure JWT authentication, role-based access control, and a polished admin dashboard. Users can create, assign, update, and track tasks with real-time UI feedback, while admins get full control over user roles, account status, and workload insights visualized through interactive charts. The system is fully typed end-to-end with Prisma ORM and React Query, ensuring reliability, scalability, and a modern, production-ready architecture.",
        tech: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "React Query",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Prisma ORM",
            "JWT Authentication",
            "Recharts"
            ],
        github: "https://github.com/Ifadha2004/Task-Manager",
        demo: "",
    }
];