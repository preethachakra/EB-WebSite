import { motion, useInView } from 'motion/react';
import { useRef } from "react";
import { FlipCard } from "@/components/animate-ui/components/community/flip-card";
import Timeline from "@/components/animate-ui/components/timeline";
import { stats, timelineItems, values, teamMembers } from "@/lib/data";
import { NavLink } from 'react-router-dom';
import Footer from '@/components/footer';

const AboutUs = () => {
    const ref1 = useRef(null);
    const ref2 = useRef(null);
    const ref3 = useRef(null);
    const ref4 = useRef(null);
    const ref5 = useRef(null);
    const isInView1 = useInView(ref1, { once: true });
    const isInView2 = useInView(ref2, { once: true });
    const isInView3 = useInView(ref3, { once: true });
    const isInView4 = useInView(ref4, { once: true });
    const isInView5 = useInView(ref5, { once: true });

    return (
        <div className="flex flex-col justify-center bg-background w-full">
            <motion.div
                ref={ref1}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="min-h-screen flex flex-col items-center justify-center px-8 text-center relative z-10 pt-20"
            >
                <div className="flex items-center gap-2 bg-card/50 px-5 border-2 border-border p-2 rounded-sm mb-8">
                    <span className="w-2 h-2 bg-primary-foreground rounded-full"></span>
                    <span className="text-foreground text-sm font-bold">ABOUT ECHOBRAINS</span>
                </div>

                <h1 className="text-7xl font-bold text-foreground mb-6">
                    Architecting <span className="text-primary-foreground">Intelligence</span>,
                    <br />
                    Forging the <span className="text-secondary-foreground">Future</span>
                </h1>

                <p className="text-xl text-muted-foreground max-w-4xl leading-relaxed mb-12">
                    Welcome to EchoBrains, where innovation meets expertise! As a premier technical training institute,
                    we're on a mission to fuel your success in the dynamic world of technology. We're more than just
                    educators; we're architects of opportunity, providing cutting-edge courses tailored to equip you
                    with the skills needed to thrive in today's fast-paced tech ecosystem.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={isInView1 ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                                {stat.number}
                            </div>
                            <div className="text-muted-foreground text-sm uppercase tracking-wide">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <motion.div
                ref={ref2}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="w-full px-8 py-24 relative z-10"
            >
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-5xl font-bold text-foreground text-center mb-16">
                        Vision & <span className="text-primary-foreground">Mission</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView2 ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="bg-card border-2 border-border rounded-2xl p-8 h-full hover:border-primary-foreground/50 transition-all"
                            >
                                <div className="text-4xl mb-4">{value.icon}</div>
                                <h3 className="text-2xl font-bold text-foreground mb-4">{value.title}</h3>
                                <p className="text-muted-foreground leading-relaxed text-sm">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>

            <motion.div
                ref={ref3}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView3 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="w-full px-8 py-24 relative z-10"
            >
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-5xl font-bold text-foreground text-center mb-4">
                        Our <span className="text-secondary-foreground">Journey</span>
                    </h2>
                    <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
                        From humble beginnings to becoming a leading technical training institute,
                        discover the milestones that shaped EchoBrains.
                    </p>

                    <Timeline items={timelineItems} />
                </div>
            </motion.div>

            <motion.div
                ref={ref4}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView4 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="w-full px-8 py-24 relative z-10"
            >
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-5xl font-bold text-foreground text-center mb-4">
                        Meet Our <span className="text-secondary-foreground">Expert Team</span>
                    </h2>
                    <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
                        Our team of industry veterans and thought leaders who bring decades of
                        real-world experience to transform your career.
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={isInView4 ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <FlipCard data={member} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>

            <motion.div
                ref={ref5}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView5 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="w-full px-8 py-24 mb-20 relative z-10"
            >
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-5xl font-bold text-foreground mb-8">
                        Ready to Shape the <span className="text-primary-foreground">Future</span>?
                    </h2>
                    <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
                        Join thousands of successful professionals who have transformed their careers
                        with EchoBrains. Your journey to tech excellence starts here.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <NavLink to={'/contact'}>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 bg-primary-foreground text-black font-bold rounded-xl hover:opacity-90 transition-all text-lg"
                            >
                                Start Your Journey
                            </motion.button>
                        </NavLink>
                         
                    </div>
                </div>
            </motion.div>
            <Footer />
        </div>
    );
};

export default AboutUs;