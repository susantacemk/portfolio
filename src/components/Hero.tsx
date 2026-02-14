import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TechSphere } from './TechSphere';

export function Hero() {
    return (
        <section className="relative min-h-[80vh] flex flex-col md:flex-row items-center justify-between gap-10 py-10">
            {/* Left Side: 3D Tech Sphere */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2 flex justify-center"
            >
                <TechSphere />
            </motion.div>

            {/* Right Side: Content & Profile */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-8"
            >
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent to-blue-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden glass"
                    >
                        <img
                            src="/profile.png"
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full border border-accent"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Susanta&background=3b82f6&color=fff&size=200";
                            }}
                        />
                    </motion.div>
                </div>

                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="px-4 py-1.5 rounded-full border border-accent/20 bg-accent/10 text-accent text-xs font-semibold tracking-wider uppercase"
                >
                    Available for freelance
                </motion.div>

                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl md:text-6xl font-bold tracking-tight"
                >
                    Crafting <span className="text-accent decoration-accent/30 decoration-wavy">digital experiences
                    </span> that matter.
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg text-foreground/60 max-w-xl"
                >
                    I'm Susanta, a full-stack developer focused on building beautiful,
                    functional, and user-centric web applications.
                </motion.p>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto"
                >
                    <button className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent/90 text-white rounded-2xl font-bold transition-all transform hover:scale-105 shadow-lg shadow-accent/20">
                        <span>View My Work</span>
                        <ArrowRight size={20} />
                    </button>
                    <a href="#contact" className="w-full sm:w-auto bg-green-500  px-8 py-4 glass hover:bg-accent/10 rounded-2xl font-bold transition-all">
                        Contact Me
                    </a>
                </motion.div>
            </motion.div>
        </section>
    );
}
