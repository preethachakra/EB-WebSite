import Footer from "@/components/footer";
import { NavLink } from "react-router-dom";
import { industry_hands_on_projects } from '@/lib/data'
import { Separator } from "@/components/ui/separator";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    Clock,
    BookOpen,
    Trophy,
    Layers,
    CheckCircle2,
    Briefcase,
    Zap,
    MonitorPlay,
    Star,
    Users,
    GraduationCap,
    ArrowRight,
} from "lucide-react";
import {
    motion,
    useInView,
    useScroll,
    useTransform,
} from "framer-motion";
import { useRef } from "react";

/* ─── Scroll-triggered section wrapper ─────────────────────────── */

function RevealSection({
    children,
    className,
    delay = 0,
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={delay}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/* ─── StatCard ──────────────────────────────────────────────────── */

function StatCard({
    icon: Icon,
    label,
    value,
    index,
}: {
    icon: React.ElementType;
    label: string;
    value: string;
    index: number;
}) {
    return (
        <motion.div
            custom={index}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 backdrop-blur-sm"
        >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                <Icon className="h-5 w-5" />
            </div>
            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-base font-medium text-foreground">{value}</p>
            </div>
        </motion.div>
    );
}

/* ─── SegmentBadge ──────────────────────────────────────────────── */

function SegmentBadge({ index }: { index: number }) {
    return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-amber-500/20 text-sm font-semibold text-amber-400">
            {index}
        </span>
    );
}

/* ─── Main component ────────────────────────────────────────────── */

function IndustryHandsOnProjects() {
    const course = industry_hands_on_projects;

    const totalHours = course.segments.reduce(
        (acc, s) => acc + parseInt(s.duration),
        0
    );

    /* Parallax on hero background */
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

    return (
        <div className="flex flex-col bg-background w-full pt-28">
            {/* ── Hero ──────────────────────────────────────────── */}
            <section ref={heroRef} className="relative overflow-hidden">
                {/* Parallax ambient glow */}
                <motion.div
                    style={{ y: bgY }}
                    className="pointer-events-none absolute inset-0 -z-10"
                >
                    <div className="absolute -top-32 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-amber-500/[0.04] blur-3xl" />
                    <div className="absolute top-20 right-0 h-[400px] w-[500px] rounded-full bg-violet-500/[0.04] blur-3xl" />
                </motion.div>

                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        className="grid gap-12 lg:grid-cols-[1fr_360px]"
                    >
                        {/* Left column */}
                        <div className="space-y-6">
                            <motion.h1
                                custom={0}
                                className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                            >
                                {course.programTitle}
                            </motion.h1>

                            <motion.p
                                custom={1}
                                className="max-w-2xl text-lg leading-relaxed text-muted-foreground"
                            >
                                {course.programOverview}
                            </motion.p>

                            {/* Social proof */}
                            <motion.div
                                custom={2}
                                className="flex flex-wrap items-center gap-4 text-base text-muted-foreground"
                            >
                                <span className="flex items-center gap-1">
                                    <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                                    <strong className="text-foreground">4.9</strong>
                                    &nbsp;(1,500+ ratings)
                                </span>
                                <span className="flex items-center gap-1">
                                    <Users className="h-5 w-5 text-amber-400" />
                                    <strong className="text-foreground">8,000+</strong>
                                    &nbsp;projects completed
                                </span>
                                <span className="flex items-center gap-1">
                                    <GraduationCap className="h-5 w-5 text-amber-400" />
                                    Certificate on completion
                                </span>
                            </motion.div>

                            {/* Stats grid */}
                            <motion.div
                                custom={3}
                                className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                            >
                                <motion.div
                                    initial="hidden"
                                    animate="visible"
                                    className="contents"
                                >
                                    <StatCard icon={Clock} label="Duration" value={course.duration} index={0} />
                                    <StatCard icon={Layers} label="Level" value={course.level} index={1} />
                                    <StatCard icon={MonitorPlay} label="Format" value={course.format} index={2} />
                                    <StatCard icon={BookOpen} label="Total Hours" value={`${totalHours} Hrs`} index={3} />
                                </motion.div>
                            </motion.div>
                        </div>

                        {/* Right — Sticky CTA card */}
                        <motion.div
                            custom={2}
                            className="relative lg:sticky lg:top-24 lg:self-start"
                        >
                            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-md shadow-2xl shadow-black/30">
                                {/* Animated accent line */}
                                <motion.div
                                    initial={{ scaleX: 0, originX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                    className="mb-5 h-1 w-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-violet-600"
                                />

                                <NavLink to={"/contact"} className="w-full">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-base font-semibold text-black transition-colors hover:bg-amber-400 active:scale-[0.98]"
                                    >
                                        Start Your Project
                                        <motion.span
                                            animate={{ x: [0, 4, 0] }}
                                            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                                        >
                                            <ArrowRight className="h-5 w-5" />
                                        </motion.span>
                                    </motion.button>
                                </NavLink>

                                <motion.button
                                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.06)" }}
                                    whileTap={{ scale: 0.97 }}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-5 py-3.5 text-base font-medium text-foreground transition-all"
                                >
                                    View Project Catalog
                                </motion.button>

                                <Separator className="my-5 bg-white/[0.06]" />

                                <ul className="space-y-3">
                                    {[
                                        [Zap, `${course.segments.length} project phases`],
                                        [Trophy, "Portfolio development"],
                                        [BookOpen, "Industry mentorship"],
                                        [Users, "Real-world experience"],
                                    ].map(([Icon, text], i) => (
                                        <motion.li
                                            key={i}
                                            custom={i + 4}
                                            className="flex items-center gap-2.5 text-base text-muted-foreground"
                                        >
                                            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-500/25">
                                                <Icon className="h-4 w-4 text-amber-400" />
                                            </span>
                                            {text as string}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            <Separator className="bg-white/[0.06]" />

            {/* ── Content area ──────────────────────────────────── */}
            <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-16 lg:grid-cols-[1fr_360px]">
                    <div className="space-y-16">

                        {/* ── Highlights ── */}
                        <RevealSection>
                            <div className="mb-6 flex items-center gap-3">
                                <motion.div
                                    whileHover={{ rotate: 10, scale: 1.1 }}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/20"
                                >
                                    <Zap className="h-5 w-5 text-amber-400" />
                                </motion.div>
                                <h2 className="text-2xl font-semibold text-foreground">
                                    Program Highlights
                                </h2>
                            </div>

                            <OutcomeGrid outcomes={course.highlights} />
                        </RevealSection>

                        {/* ── Outcomes ── */}
                        <RevealSection>
                            <div className="mb-6 flex items-center gap-3">
                                <motion.div
                                    whileHover={{ rotate: 10, scale: 1.1 }}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/20"
                                >
                                    <CheckCircle2 className="h-5 w-5 text-amber-400" />
                                </motion.div>
                                <h2 className="text-2xl font-semibold text-foreground">
                                    Project Outcomes
                                </h2>
                            </div>

                            <OutcomeGrid outcomes={course.projectOutcomes} />
                        </RevealSection>

                        {/* ── Curriculum ── */}
                        <RevealSection>
                            <div className="mb-2 flex items-center gap-3">
                                <motion.div
                                    whileHover={{ rotate: 10, scale: 1.1 }}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/20"
                                >
                                    <Layers className="h-5 w-5 text-amber-400" />
                                </motion.div>
                                <h2 className="text-2xl font-semibold text-foreground">
                                    Project Phases
                                </h2>
                            </div>
                            <p className="mb-6 pl-12 text-base text-muted-foreground">
                                {course.segments.length} phases · {totalHours}+ hours of development
                            </p>

                            <CurriculumAccordion segments={course.segments} />
                        </RevealSection>

                        {/* ── Career Benefits ── */}
                        {course.careerBenefits && (
                            <RevealSection>
                                <div className="mb-6 flex items-center gap-3">
                                    <motion.div
                                        whileHover={{ rotate: 10, scale: 1.1 }}
                                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/20"
                                    >
                                        <Briefcase className="h-5 w-5 text-amber-400" />
                                    </motion.div>
                                    <h2 className="text-2xl font-semibold text-foreground">
                                        Career Benefits
                                    </h2>
                                </div>

                                <OutcomeGrid outcomes={course.careerBenefits} />
                            </RevealSection>
                        )}
                    </div>

                    {/* ── Right sidebar ── */}
                    <SidebarSection course={course} />
                </div>
            </section>

            <Footer />
        </div>
    );
}

/* ─── Outcomes grid (staggered on scroll) ───────────────────────── */

function OutcomeGrid({ outcomes }: { outcomes: string[] }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
            className="grid gap-3 sm:grid-cols-2"
        >
            {outcomes?.map((outcome, i) => (
                <motion.div
                    key={i}
                    variants={{
                        hidden: { opacity: 0, x: -16 },
                        visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                    }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-4 py-3"
                >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <span className="text-base leading-snug text-muted-foreground">{outcome}</span>
                </motion.div>
            ))}
        </motion.div>
    );
}

/* ─── Curriculum accordion (staggered on scroll) ────────────────── */

function CurriculumAccordion({ segments }: { segments: any[] }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
        >
            <Accordion type="multiple" className="space-y-2">
                {segments.map((segment, i) => (
                    <motion.div
                        key={segment.id}
                        variants={{
                            hidden: { opacity: 0, y: 18 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                        }}
                    >
                        <AccordionItem
                            value={`segment-${segment.id}`}
                            className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 data-[state=open]:border-amber-500/20 data-[state=open]:bg-amber-500/[0.03] transition-colors duration-300"
                        >
                            <AccordionTrigger className="py-4 hover:no-underline [&>svg]:text-muted-foreground">
                                <div className="flex items-center gap-3 text-left">
                                    <SegmentBadge index={i + 1} />
                                    <div>
                                        <p className="text-base font-medium text-foreground leading-none mb-1">
                                            {segment.title}
                                        </p>
                                        <p className="text-sm text-muted-foreground">{segment.duration}</p>
                                    </div>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="pb-4 pt-0">
                                <motion.div
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                >
                                    <p className="mb-3 text-base text-muted-foreground pl-10">
                                        {segment.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2 pl-10">
                                        {segment.topics.map((topic: string, ti: number) => (
                                            <motion.span
                                                key={topic}
                                                initial={{ opacity: 0, scale: 0.88 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ duration: 0.25, delay: ti * 0.04 }}
                                                className="inline-flex items-center rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1 text-sm text-muted-foreground"
                                            >
                                                {topic}
                                            </motion.span>
                                        ))}
                                    </div>
                                </motion.div>
                            </AccordionContent>
                        </AccordionItem>
                    </motion.div>
                ))}
            </Accordion>
        </motion.div>
    );
}

/* ─── Sidebar (project domains + career paths) ────────────────────────── */

function SidebarSection({ course }: { course: any }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="space-y-6 lg:sticky lg:top-24 lg:self-start"
        >
            {/* Project Domains */}
            {course.projectDomains && (
                <motion.div
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
                >
                    <div className="mb-5 flex items-center gap-3">
                        <motion.div
                            whileHover={{ rotate: 8, scale: 1.1 }}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/20"
                        >
                            <Layers className="h-5 w-5 text-violet-400" />
                        </motion.div>
                        <h3 className="text-lg font-semibold text-foreground">Project Domains</h3>
                    </div>

                    <ul className="space-y-2">
                        {course.projectDomains.map((domain: string, i: number) => (
                            <motion.li
                                key={i}
                                variants={{
                                    hidden: { opacity: 0, x: 14 },
                                    visible: { opacity: 1, x: 0, transition: { duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] } },
                                }}
                                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-base text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground cursor-default"
                            >
                                <motion.span
                                    animate={{ scale: [1, 1.4, 1] }}
                                    transition={{ duration: 2, delay: i * 0.15, repeat: Infinity, ease: "easeInOut" }}
                                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                                />
                                {domain}
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            )}

            {/* Career Paths */}
            {course.careerPaths && (
                <motion.div
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
                >
                    <div className="mb-5 flex items-center gap-3">
                        <motion.div
                            whileHover={{ rotate: 8, scale: 1.1 }}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/20"
                        >
                            <Briefcase className="h-5 w-5 text-violet-400" />
                        </motion.div>
                        <h3 className="text-lg font-semibold text-foreground">Career Paths</h3>
                    </div>

                    <ul className="space-y-2">
                        {course.careerPaths.map((path: string, i: number) => (
                            <motion.li
                                key={i}
                                variants={{
                                    hidden: { opacity: 0, x: 14 },
                                    visible: { opacity: 1, x: 0, transition: { duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] } },
                                }}
                                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-base text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground cursor-default"
                            >
                                <motion.span
                                    animate={{ scale: [1, 1.4, 1] }}
                                    transition={{ duration: 2, delay: i * 0.15, repeat: Infinity, ease: "easeInOut" }}
                                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                                />
                                {path}
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            )}

            {/* Mini CTA */}
            <motion.div
                whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
                className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-6"
            >
                {/* Animated ambient blur */}
                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.4, 0.7, 0.4],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-500/10 blur-2xl"
                />

                <motion.div
                    initial={{ rotate: -10, scale: 0.8, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <GraduationCap className="mb-3 h-9 w-9 text-amber-400" />
                </motion.div>

                <p className="mb-1 text-base font-semibold text-foreground">Build Your Portfolio</p>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    Complete real-world projects and earn industry-recognized certification.
                </p>

                <NavLink to={"/contact"} className="w-full">
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-amber-400"
                    >
                        Get Started
                        <motion.span
                            animate={{ x: [0, 4, 0] }}
                            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                        >
                            <ArrowRight className="h-4 w-4" />
                        </motion.span>
                    </motion.button>
                </NavLink>
            </motion.div>
        </motion.div>
    );
}

export default IndustryHandsOnProjects;
