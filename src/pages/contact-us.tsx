import { motion, useInView } from 'motion/react';
import { useRef, useState } from "react";
import { contactInfo } from '@/lib/data';
import Footer from '@/components/footer';

const ContactUs = () => {
    const heroRef = useRef(null);
    const formRef = useRef(null);

    const isHeroInView = useInView(heroRef, { once: true });
    const isFormInView = useInView(formRef, { once: true });

    const emptyForm = {
        name: '',
        email: '',
        phone: '',
        course: '',
        message: '',
        website: ''
    };

    const [formData, setFormData] = useState(emptyForm);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus(null);

        try {
            const response = await fetch('/contact.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const result = await response.json().catch(() => null);

            if (!response.ok) {
                throw new Error(result?.error ?? 'Something went wrong. Please try again.');
            }

            setStatus({ type: 'success', text: 'Thank you for your inquiry! We will get back to you within 24 hours.' });
            setFormData(emptyForm);
        } catch (error) {
            setStatus({
                type: 'error',
                text: error instanceof Error
                    ? error.message
                    : `We could not send your message. Please email us at ${contactInfo.email}.`
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="min-h-screen bg-background pt-20 w-full">
            {/* Hero Section */}
            <motion.section
                ref={heroRef}
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="py-24 px-8 text-center"
            >
                <div className="flex items-center gap-2 bg-card/50 px-5 border-2 border-border p-2 rounded-sm mb-8 mx-auto w-fit">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                    <span className="text-foreground text-sm font-bold">GET IN TOUCH</span>
                </div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
                    Let's Start Your
                    <br />
                    <span className="bg-gradient-to-r from-amber-300 to-orange-400 text-transparent bg-clip-text">
                        Learning Journey
                    </span>
                </h1>

                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                    Have questions about our courses? Want to know more about placements?
                    We're here to help you every step of the way.
                </p>
            </motion.section>

            {/* Contact Info Cards */}
            <section className="py-12 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-cyan-100 border-2 border-border rounded-2xl p-8 text-center hover:border-primary/50 transition-all"
                        >
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-3xl">📞</span>
                            </div>
                            <h3 className="font-bold text-foreground mb-2">Call Us</h3>
                            <p className="text-muted-foreground text-sm mb-2">Mon-Sat: 9:00 AM - 6:00 PM</p>
                            <a href={`tel:${contactInfo.phone}`} className="text-amber-500 font-semibold hover:underline">
                                {contactInfo.phone}
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-cyan-100 border-2 border-border rounded-2xl p-8 text-center hover:border-primary/50 transition-all"
                        >
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-3xl">✉️</span>
                            </div>
                            <h3 className="font-bold text-foreground mb-2">Email Us</h3>
                            <p className="text-muted-foreground text-sm mb-2">We'll respond within 24 hours</p>
                            <a href={`mailto:${contactInfo.email}`} className="text-amber-500 font-semibold hover:underline">
                                {contactInfo.email}
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="bg-cyan-100 border-2 border-border rounded-2xl p-8 text-center hover:border-primary/50 transition-all"
                        >
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-3xl">📍</span>
                            </div>
                            <h3 className="font-bold text-foreground mb-2">Visit Us</h3>
                            <p className="text-muted-foreground text-sm">
                                {contactInfo.address.line1}<br />
                                {contactInfo.address.line2}<br />
                                {contactInfo.address.city}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Contact Form & Map Section */}
            <motion.section
                ref={formRef}
                initial={{ opacity: 0 }}
                animate={isFormInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8 }}
                className="py-24 px-8"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                Send Us a <span className="text-primary">Message</span>
                            </h2>
                            <p className="text-muted-foreground mb-8">
                                Fill out the form below and we'll get back to you as soon as possible.
                            </p>

                            <form onSubmit={handleSubmit} className="relative space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-card border-2 border-border rounded-xl focus:border-primary focus:outline-none transition-colors"
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-card border-2 border-border rounded-xl focus:border-primary focus:outline-none transition-colors"
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-card border-2 border-border rounded-xl focus:border-primary focus:outline-none transition-colors"
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="course" className="block text-sm font-semibold text-foreground mb-2">
                                        Interested Course
                                    </label>
                                    <select
                                        id="course"
                                        name="course"
                                        value={formData.course}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-card border-2 border-border rounded-xl focus:border-primary focus:outline-none transition-colors"
                                    >
                                        <option value="">Select a course</option>
                                        <option value="java-fullstack">Full Stack Java</option>
                                        <option value="python-fullstack">Full Stack Python</option>
                                        <option value="data-science">Data Science & AI/ML</option>
                                        <option value="embedded-systems">Embedded Systems</option>
                                        <option value="internship">Internship Program</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={4}
                                        className="w-full px-4 py-3 bg-card border-2 border-border rounded-xl focus:border-primary focus:outline-none transition-colors resize-none"
                                        placeholder="Tell us about your goals and how we can help..."
                                    />
                                </div>

                                {/* Hidden from real users; only bots fill this in. */}
                                <div className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden" aria-hidden="true">
                                    <label htmlFor="website">Website</label>
                                    <input
                                        type="text"
                                        id="website"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleChange}
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    whileHover={isSubmitting ? undefined : { scale: 1.02 }}
                                    whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                                    className="w-full px-8 py-4 bg-primary text-black font-bold rounded-xl hover:opacity-90 transition-all text-lg disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {isSubmitting ? 'Sending…' : 'Send Message 🚀'}
                                </motion.button>

                                {status && (
                                    <p
                                        role="status"
                                        aria-live="polite"
                                        className={`rounded-xl border-2 px-4 py-3 text-sm font-semibold ${status.type === 'success'
                                            ? 'border-green-500/40 bg-green-500/10 text-green-700'
                                            : 'border-red-500/40 bg-red-500/10 text-red-700'
                                            }`}
                                    >
                                        {status.text}
                                    </p>
                                )}
                            </form>
                        </div>

                        {/* Map & Additional Info */}
                        <div className="space-y-8">
                            <div className="bg-card border-2 border-border rounded-2xl overflow-hidden h-96">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8066438655355!2d77.60794317465896!3d12.920145616005122!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15b65e53a077%3A0xb6de64ac94cf0447!2sEcho%20Brains%20Technologies%20Private%20Limited%20%7C%7C%20Java%20Full%20Stack%20Training%20Institute%20%7C%20Software%20Testing%20%7C%20Embedded%20%26%20Automotive!5e0!3m2!1sen!2sin!4v1778080340510!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="EchoBrains Location" />
                            </div>

                            <div className="bg-card border-2 border-border rounded-2xl p-8">
                                <h3 className="text-2xl font-bold mb-6">Office Hours</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center pb-3 border-b border-border">
                                        <span className="text-muted-foreground">Monday - Friday</span>
                                        <span className="font-semibold">9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-3 border-b border-border">
                                        <span className="text-muted-foreground">Saturday</span>
                                        <span className="font-semibold">10:00 AM - 5:00 PM</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-muted-foreground">Sunday</span>
                                        <span className="font-semibold text-red-500">Closed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>
            <Footer />
        </div>
    );
};

export default ContactUs;
