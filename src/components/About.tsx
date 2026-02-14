import { motion } from 'framer-motion';
import { GraduationCap, Award, Briefcase, Calendar } from 'lucide-react';

const qualifications = {
    education: [
        {
            title: "Bachelor of Technology in Computer Science",
            institution: "Maulana Abul Kalam Azad University of Technology",
            duration: "2021 - 2025",
            description: "Specializing in software engineering and web technologies."
        },
        {
            title: "Master of Technology in Computer Science",
            institution: "Maulana Abul Kalam Azad University of Technology",
            duration: "2025 - 2027",
            description: "Specializing in Cyber Security"
        }
    ],
    experience: [
        {
            title: "Full-Stack Developer",
            institution: "Freelance",
            duration: "2023 - Present",
            description: "Building modern web applications using React, Node.js, and Three.js."
        },
        {
            title: "Web Development Intern",
            institution: "Tech Solutions",
            duration: "2022 - 2023",
            description: "Developed and maintained several client websites using modern frontend frameworks."
        }
    ],
    certifications: [
        {
            title: "Advanced React & Three.js",
            institution: "Frontend Masters",
            duration: "2024",
            description: "Mastering 3D web experiences and complex UI animations."
        },
        {
            title: "Full Stack Web Development",
            institution: "Meta (Coursera)",
            duration: "2023",
            description: "Comprehensive training on modern web technologies and best practices."
        }
    ]
};

export function About() {
    return (
        <section id="about" className="py-20 space-y-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4 text-center md:text-left"
            >
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                    My <span className="text-accent">Qualifications</span>
                </h2>
                <p className="text-foreground/60 max-w-2xl">
                    A snapshot of my educational background, professional experience, and continuous learning journey.
                </p>
            </motion.div>

            <div className="space-y-20">
                {/* Experience Section */}
                <div className="space-y-8">
                    <div className="flex items-center space-x-3 mb-6">
                        <Briefcase className="text-accent" />
                        <h3 className="text-2xl font-bold">Experience</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {qualifications.experience.map((item, i) => (
                            <QualificationCard key={i} item={item} index={i} />
                        ))}
                    </div>
                </div>

                {/* Education Section */}
                <div className="space-y-8">
                    <div className="flex items-center space-x-3 mb-6">
                        <GraduationCap className="text-accent" />
                        <h3 className="text-2xl font-bold">Education</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {qualifications.education.map((item, i) => (
                            <QualificationCard key={i} item={item} index={i} />
                        ))}
                    </div>
                </div>

                {/* Certifications Section */}
                <div className="space-y-8">
                    <div className="flex items-center space-x-3 mb-6">
                        <Award className="text-accent" />
                        <h3 className="text-2xl font-bold">Certifications</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {qualifications.certifications.map((item, i) => (
                            <QualificationCard key={i} item={item} index={i} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function QualificationCard({ item, index }: { item: any; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-3xl relative overflow-hidden group hover:border-accent/30 transition-colors"
        >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Calendar size={48} />
            </div>

            <div className="space-y-3 relative z-10">
                <div className="text-accent text-sm font-semibold tracking-wider uppercase">
                    {item.duration}
                </div>
                <div>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <div className="text-foreground/80 font-medium">{item.institution}</div>
                </div>
                <p className="text-sm text-foreground/60 leading-relaxed">
                    {item.description}
                </p>
            </div>
        </motion.div>
    );
}
