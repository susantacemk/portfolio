import { motion } from 'framer-motion';
import { Code2, Palette, Terminal, Zap, ExternalLink, Github } from 'lucide-react';
import { cn } from '../lib/utils';

const projects = [
    {
        title: "Shopcart",
        description: "A robust e-commerce platform featuring a secure checkout system, product management, and a high-performance shopping experience. Focuses on clean architecture and modern UI/UX principles.",
        icon: <Zap className="text-yellow-400" />,
        className: "md:col-span-2 md:row-span-2",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000",
        github: "https://github.com/susantacemk/Shopcart",
        tech: ["React", "Express", "Node.js", "Stripe"]
    },
    {
        title: "DSA Patterns (Java)",
        description: "Mastery of 28 fundamental DSA patterns implemented in Java. Includes Sliding Window, Two Pointers, and Graph traversal techniques essential for high-level technical interviews.",
        icon: <Terminal className="text-blue-400" />,
        className: "md:col-span-1 md:row-span-1 text-sm",
        github: "https://github.com/susantacemk/DSA_Last_2025",
        tech: ["Java", "DSA", "Algorithms"]
    },
    {
        title: "Blog Application",
        description: "A complete publishing platform with markdown support, user authentication, and reactive CRUD operations. Built to demonstrate state management and data persistence in modern web apps.",
        icon: <Palette className="text-purple-400" />,
        className: "md:col-span-1 md:row-span-1",
        github: "https://github.com/susantacemk/Blog-Application",
        tech: ["Next.js", "Firebase", "Tailwind"]
    },
    {
        title: "Project Final",
        description: "Strategic final-year capstone project focused on scalable system design. Implements complex business logic and robust database schemas for real-world application.",
        icon: <Code2 className="text-green-400" />,
        className: "md:col-span-1 md:row-span-2",
        github: "https://github.com/susantacemk/ProjectFinal",
        tech: ["Python", "Flask", "PostgreSQL"]
    },
    {
        title: "75 DSA Challenges",
        description: "Intensive collection of 75 curated coding problems covering everything from arrays to advanced recursion. Designed for thorough interview preparation and algorithmic expertise.",
        icon: <Zap className="text-orange-400" />,
        className: "md:col-span-2 md:row-span-1",
        github: "https://github.com/susantacemk/practice75",
        tech: ["C++", "Competitive Programming"]
    },
];

export function BentoGrid() {
    return (
        <section id="work" className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[18rem]">
            {projects.map((project, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className={cn(
                        "bento-card group flex flex-col justify-between relative overflow-hidden",
                        project.className
                    )}
                >
                    {project.image && (
                        <div
                            className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 bg-cover bg-center"
                            style={{ backgroundImage: `url(${project.image})` }}
                        />
                    )}

                    <div className="relative z-10">
                        <div className="mb-4 p-3 glass w-fit rounded-2xl group-hover:scale-110 transition-transform">
                            {project.icon}
                        </div>
                        <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                        <p className="text-foreground/60 line-clamp-3 md:line-clamp-none text-sm leading-relaxed">
                            {project.description}
                        </p>
                        {project.tech && (
                            <div className="flex flex-wrap gap-2 mt-4">
                                {project.tech.map((t, j) => (
                                    <span key={j} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-foreground/5 border border-foreground/10 text-foreground/40">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="relative z-10 flex items-center space-x-4 mt-4">
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 hover:bg-foreground/5 rounded-xl transition-colors"
                        >
                            <Github size={18} />
                        </a>
                        <button className="p-2 hover:bg-foreground/5 rounded-xl transition-colors">
                            <ExternalLink size={18} />
                        </button>
                    </div>
                </motion.div>
            ))}
        </section>
    );
}
