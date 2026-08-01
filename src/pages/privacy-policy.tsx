import React from "react";
import { motion } from "motion/react";
import Footer from "@/components/footer";

/* ---------------- Types ---------------- */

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

/* ---------------- Animations ---------------- */

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" as const },
    },
};

/* ---------------- Main Component ---------------- */

const PrivacyPolicy: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col w-full mt-22">

            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="max-w-4xl mx-auto p-6 sm:p-10"
            >
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                    Privacy Policy
                </h1>

                <p className="text-gray-700 mb-4">
                    This Privacy Policy describes Our policies and procedures on the
                    collection, use, and disclosure of Your information when You use the
                    Service.
                </p>

                <p className="text-gray-700 mb-8">
                    By using the Service, You agree to the collection and use of
                    information in accordance with this Privacy Policy.
                </p>

                <Section title="Interpretation and Definitions">
                    <SubSection>
                        Words with capitalized initial letters have meanings defined below.
                    </SubSection>
                </Section>

                <Section title="Collecting and Using Your Data">
                    <h3 className="text-lg font-medium text-gray-800 mt-4 mb-2">
                        Personal Data
                    </h3>
                    <List items={["Email address", "Name", "Phone number", "Address"]} />

                    <h3 className="text-lg font-medium text-gray-800 mt-4 mb-2">
                        Usage Data
                    </h3>
                    <List
                        items={[
                            "IP address",
                            "Browser type",
                            "Pages visited",
                            "Time spent on pages",
                        ]}
                    />
                </Section>

                <Section title="Tracking Technologies">
                    <SubSection>
                        We use cookies and similar technologies to improve user experience.
                    </SubSection>
                </Section>

                <Section title="Use of Data">
                    <List
                        items={[
                            "To provide services",
                            "To manage accounts",
                            "To contact users",
                            "To improve performance",
                        ]}
                    />
                </Section>

                <Section title="Security">
                    <SubSection>
                        We strive to use commercially acceptable means to protect your data,
                        but no method is 100% secure.
                    </SubSection>
                </Section>

                <Section title="Contact Us">
                    <SubSection>Email: info@echobrains.in</SubSection>
                    <SubSection>Website: https://www.echobrains.in</SubSection>
                </Section>
            </motion.div>
            <Footer />
        </div>
    );
};

/* ---------------- Reusable Components ---------------- */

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
    <p className="text-gray-700 leading-relaxed">{children}</p>
);

const List: React.FC<ListProps> = ({ items }) => (
    <ul className="list-disc pl-6 space-y-1 text-gray-700">
        {items.map((item, i) => (
            <li key={i}>{item}</li>
        ))}
    </ul>
);

export default PrivacyPolicy;