import React from 'react';
import { motion } from 'motion/react';

interface TimelineItem {
    year: string;
    title: string;
    description: string;
    icon?: string;
}

interface TimelineProps {
    items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
    return (
        <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-foreground via-secondary-foreground to-primary-foreground opacity-50"></div>

            <div className="space-y-12">
                {items.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        className="relative flex items-start gap-8"
                    >
                        {/* Timeline Dot */}
                        <div className="relative z-10 flex-shrink-0">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-foreground to-secondary-foreground flex items-center justify-center border-4 border-card">
                                {item.icon ? (
                                    <span className="text-2xl">{item.icon}</span>
                                ) : (
                                    <span className="text-foreground font-bold text-sm">{item.year}</span>
                                )}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 pb-8">
                            <div className="bg-card/50 border border-border rounded-2xl p-6 backdrop-blur-sm">
                                <div className="flex items-center gap-4 mb-3">
                                    <span className="text-primary-foreground font-bold text-lg">{item.year}</span>
                                    <div className="h-px bg-gradient-to-r from-primary-foreground to-transparent flex-1"></div>
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Timeline;
