import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-background/80 backdrop-blur-md border-b border-foreground/5"
        >
            <div className="text-xl font-bold tracking-tighter">PORTFOLIO.</div>

            <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-foreground/60">
                <a href="#work" className="hover:text-foreground transition-colors">Work</a>
                <a href="#about" className="hover:text-foreground transition-colors">About</a>
                <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
                <a href="/" className="hover:text-foreground transition-colors">Home</a>
            </div>

            <div className="flex items-center space-x-2 md:space-x-4">
                <div className="w-px h-4 bg-foreground/10 hidden sm:block" />
                <a href="https://github.com/susantacemk" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-foreground/5 rounded-full transition-colors"><Github size={18} /></a>
                <a href="https://www.linkedin.com/in/susanta-maity-b4b4b4b4b/" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-foreground/5 rounded-full transition-colors"><Linkedin size={18} /></a>
            </div>
        </motion.nav>
    );
}
