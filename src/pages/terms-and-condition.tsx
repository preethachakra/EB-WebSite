import React from "react";
import { motion } from "motion/react";
import Footer from "@/components/footer";

/* ---------------- Animation ---------------- */

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" as const },
    },
};

/* ---------------- Main Component ---------------- */

const TermsAndConditions: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col w-full mt-22">

            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="max-w-4xl mx-auto p-6 sm:p-10"
            >
                {/* Title */}
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                    Terms & Conditions
                </h1>

                <p className="text-gray-700 mb-4">
                    Welcome to EchoBrains! These terms and conditions outline the rules
                    and regulations for the use of our website and services.
                </p>

                <p className="text-gray-700 mb-8">
                    By accessing this website, we assume you accept these terms. Do not
                    continue to use the website if you do not agree to all terms stated.
                </p>

                {/* Sections */}
                <Section title="Interpretation and Definitions">
                    <SubSection>
                        Capitalized words have meanings defined under these conditions.
                    </SubSection>
                </Section>

                <Section title="Cookies">
                    <SubSection>
                        We employ cookies to improve user experience. By using our website,
                        you agree to the use of cookies in accordance with our policy.
                    </SubSection>
                </Section>

                <Section title="License & Usage Rights">
                    <List
                        items={[
                            "You may access content for personal use only",
                            "You must not republish or redistribute content",
                            "You must not sell or sub-license materials",
                            "You must not duplicate website content",
                        ]}
                    />
                </Section>

                <Section title="User Comments">
                    <SubSection>
                        Users may post comments, but EchoBrains is not responsible for user-generated content.
                    </SubSection>
                </Section>

                <Section title="Content Liability">
                    <SubSection>
                        We are not responsible for content appearing on external websites linking to us.
                    </SubSection>
                </Section>

                <Section title="Hyperlinking to Our Website">
                    <SubSection>
                        Certain organizations may link to our website without prior approval,
                        provided it is not misleading or harmful to our reputation.
                    </SubSection>
                </Section>

                <Section title="iFrames">
                    <SubSection>
                        You may not create frames around our webpages without written permission.
                    </SubSection>
                </Section>

                <Section title="Reservation of Rights">
                    <SubSection>
                        We reserve the right to request removal of any links to our website at any time.
                    </SubSection>
                </Section>

                <Section title="Disclaimer">
                    <SubSection>
                        We do not guarantee accuracy, completeness, or availability of the website content.
                    </SubSection>
                </Section>

                <Section title="Contact Us">
                    <SubSection>Email: info@echobrains.in</SubSection>
                    <SubSection>
                        Address: BTM 1st Stage, Bengaluru, Karnataka, India
                    </SubSection>
                </Section>
            </motion.div>
            <Footer />
        </div>
    );
};

/* ---------------- Reusable Components ---------------- */

interface SectionProps {
    title: string;
    children: React.ReactNode;
}

interface ListProps {
    items: string[];
}

interface SubSectionProps {
    children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, children }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-8"
    >
        <h2 className="text-xl font-semibold text-gray-900 mb-3">
            {title}
        </h2>
        {children}
    </motion.div>
);

const SubSection: React.FC<SubSectionProps> = ({ children }) => (
    <p className="text-gray-700 leading-relaxed">
        {children}
    </p>
);

const List: React.FC<ListProps> = ({ items }) => (
    <ul className="list-disc pl-6 space-y-1 text-gray-700">
        {items.map((item, i) => (
            <li key={i}>{item}</li>
        ))}
    </ul>
);

export default TermsAndConditions;