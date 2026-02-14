import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

export function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!name || !email || !message) {
            setError('Please fill in all fields.');
            return;
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email address.');
            return;
        }

        setStatus('sending');

        try {
            // ✅ Replace these with your actual IDs from EmailJS
            const serviceId = 'service_l5lwjwl';
            const templateId = 'template_d1w3kli';
            const publicKey = '8xh5AZnLvHuxxfjDA';

            await emailjs.send(
                serviceId,
                templateId,
                {
                    from_name: name,
                    from_email: email,
                    message: message,
                    to_name: 'Susanta Maity',
                    to_email: 'maitysusanta822@gmail.com', // Added to ensure recipient is defined
                    reply_to: email, // Standard practice for contact forms
                },
                publicKey
            );

            setStatus('success');
            setName('');
            setEmail('');
            setMessage('');
        } catch (err) {
            console.error('EmailJS Error:', err);
            setError('Failed to send message. Please try again later or email me directly.');
            setStatus('idle');
        }
    };

    return (
        <motion.section
            id="contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="py-12"
        >
            <div className="bento-card max-w-4xl mx-auto md:p-12 overflow-hidden">
                <AnimatePresence mode="wait">
                    {status === 'success' ? (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                        >
                            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center text-accent">
                                <CheckCircle2 size={40} />
                            </div>
                            <h2 className="text-3xl font-bold">Message Sent!</h2>
                            <p className="text-foreground/60 max-w-sm">
                                Thank you for reaching out. I'll get back to you as soon as possible.
                            </p>
                            <button
                                onClick={() => setStatus('idle')}
                                className="mt-6 px-8 py-3 glass rounded-xl font-bold hover:bg-foreground/5 transition-all"
                            >
                                Send another message
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid md:grid-cols-2 gap-12"
                        >
                            <div className="space-y-6">
                                <h2 className="text-4xl font-bold">Let's build something <span className="text-accent decoration-accent/30 underline-offset-8">extraordinary</span>.</h2>
                                <p className="text-foreground/60 leading-relaxed">
                                    Have a project in mind? Or just want to say hi?
                                    Drop me a message and I'll get back to you as soon as possible.
                                </p>
                                <div className="space-y-2">
                                    <div className="text-sm font-medium text-foreground/40 uppercase tracking-widest">Email me at</div>
                                    <div className="text-xl font-bold">maitysusanta2003@gmail.com</div>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-xl"
                                    >
                                        {error}
                                    </motion.div>
                                )}
                                <div className="space-y-2">
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        disabled={status === 'sending'}
                                        className="w-full px-6 py-4 glass rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all disabled:opacity-50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        disabled={status === 'sending'}
                                        className="w-full px-6 py-4 glass rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all disabled:opacity-50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <textarea
                                        placeholder="Message"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        disabled={status === 'sending'}
                                        rows={4}
                                        className="w-full px-6 py-4 glass rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none disabled:opacity-50"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="w-full flex items-center justify-center space-x-2 px-8 py-4 bg-accent hover:bg-accent/90 text-white rounded-2xl font-bold transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {status === 'sending' ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" />
                                            <span>Sending...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Send Message</span>
                                            <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.section>
    );
}
