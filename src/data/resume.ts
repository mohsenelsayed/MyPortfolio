import { Code2, Globe, LayoutDashboard, Database, Terminal, Server } from "lucide-react";

export const RESUME_DATA = {
    name: "Mohsen ElSayed",
    title: "Frontend Engineer",
    email: "mohsenalsayed4@gmail.com",
    social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
    },
    skills: [
        "Interactive Dashboards",
        "Real-time Data Visualization",
        "Complex Admin Panels",
        "Pixel-Perfect Implementation",
        "SEO",
        "Accessibility",
        "High Performance Apps",
        "Secure Client Portals",
        "SaaS Architecture",
        "Responsive Design",
        "System Integration",
        "Clean Code"
    ],
    experience: [
        {
            company: "DB Investing",
            role: "Full-Stack Engineer",
            period: "July 2025 - Present",
            location: "Cairo, Egypt",
            description: "Delivering internal tools to ease communication and track task progress.",
            highlights: [
                "Led development of an internal ticketing system serving 50+ users and 30k+ daily requests.",
                "Integrated Azure AI Translator for automated article translation.",
                "Built an AI-driven chatbot for knowledge management.",
                "Developed an external support portal integrated with the internal ticketing system.",
            ],
            tech: ["Next.js", "PostgreSQL", "Javascript", "AI Integration"]
        },
        {
            company: "Buguard",
            role: "Front-End Engineer",
            period: "Jan 2023 - Apr 2025",
            location: "Cairo, Egypt",
            description: "Building security platforms to monitor breached data.",
            highlights: [
                "Led platform development for 50+ organizations, 280+ users.",
                "Integrated advanced data visualization (graphs, tables) with dynamic filters.",
                "Implemented personalized dashboards and multi-language support (i18n).",
                "Optimized complex data tables and Kanban board views.",
            ],
            tech: ["React.js", "TypeScript", "Nx Monorepo", "Data Viz"]
        }
    ],
    projects: [
        {
            title: "Threat Intelligence Platform",
            description: "Real-time global threat visualization dashboard used by security analysts to monitor active risks.",
            tech: ["React", "TypeScript", "Tailwind", "Vite", "Nx"],
            link: "#",
            type: "Commercial",
            icon: Globe,
            image: "/dark-atlas.png"
        },
        {
            title: "Enterprise Workflow Engine",
            description: "Scalable task management infrastructure processing 30k+ daily request for internal teams.",
            tech: ["Next.js", "Tailwind", "Supabase"],
            link: "#",
            type: "Internal Tool",
            icon: LayoutDashboard,
            image: "/ticketing.png"
        },
        {
            title: "Client Support Portal",
            description: "Customer-facing help center with automated routing and instant knowledge base search.",
            tech: ["Next.js", "Tailwind", "Supabase"],
            link: "#",
            type: "Client Portal",
            icon: Code2,
            image: "/support-portal.png"
        },
        {
            title: "Code Guesser",
            description: "A fun, interactive mini-game testing hex code knowledge for developers.",
            tech: ["React.js", "Javascript"],
            link: "https://codeguess.vercel.app/",
            type: "Personal",
            icon: Terminal,
            image: "/code-guesser.png"
        }
    ]
};
