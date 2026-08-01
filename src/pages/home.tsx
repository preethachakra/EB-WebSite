import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { stats, programs, testimonials, partners, why_choose_us, placedStudentsUrl } from '@/lib/data';
import CompanyCarousel from '@/components/company-carousel';
import Footer from '@/components/footer';
import { FaGraduationCap, FaIndustry, FaLaptopCode, FaBriefcase, FaChalkboardTeacher, FaTools, FaArrowRight, FaQuoteLeft, FaTrophy } from 'react-icons/fa';
import { MdOutlineVerified, MdSchool, MdWork, MdTrendingUp, MdGroups, MdWorkspacePremium } from 'react-icons/md';
import { IoRocketSharp, IoCheckmarkCircle } from 'react-icons/io5';
import { HiSparkles } from 'react-icons/hi2';
import { Trophy, Users, TrendingUp, Building2 } from 'lucide-react';

const programIcons: Record<number, React.ReactNode> = {
    1: <FaGraduationCap size={26} />,
    2: <FaLaptopCode size={26} />,
    3: <FaChalkboardTeacher size={26} />,
    4: <FaTools size={26} />,
    5: <FaBriefcase size={26} />,
    6: <FaIndustry size={26} />,
};

const cardGradients = [
    { border: 'border-orange-500/30', bg: 'from-orange-500/15 to-transparent', glow: 'bg-orange-500/10', icon: 'text-orange-400' },
    { border: 'border-blue-500/30',   bg: 'from-blue-500/15 to-transparent',   glow: 'bg-blue-500/10',   icon: 'text-blue-400'   },
    { border: 'border-purple-500/30', bg: 'from-purple-500/15 to-transparent', glow: 'bg-purple-500/10', icon: 'text-purple-400' },
    { border: 'border-emerald-500/30',bg: 'from-emerald-500/15 to-transparent',glow: 'bg-emerald-500/10',icon: 'text-emerald-400'},
    { border: 'border-pink-500/30',   bg: 'from-pink-500/15 to-transparent',   glow: 'bg-pink-500/10',   icon: 'text-pink-400'   },
    { border: 'border-cyan-500/30',   bg: 'from-cyan-500/15 to-transparent',   glow: 'bg-cyan-500/10',   icon: 'text-cyan-400'   },
];

/*const courses = [
    { label: 'Data Science, Generative AI & Machine Learning', emoji: '🤖', color: 'from-orange-500/20 to-orange-500/5 border-orange-500/40',   tag: 'Most Popular',  slug: '/programs/data_science_gen_ai_and_ml'           },
    { label: 'Full Stack Python Development with AI',          image: 'python.', color: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/40', tag: 'Trending',       slug: '/programs/full_stack_python_development_with_ai' },
    { label: 'Java Full Stack & Cloud Development',            emoji: '☕', color: 'from-blue-500/20 to-blue-500/5 border-blue-500/40',           tag: 'High Demand',    slug: '/programs/java_full_stack_cloud_development'    },
    { label: 'Embedded Systems, IoT & Edge AI',                emoji: '🔌', color: 'from-purple-500/20 to-purple-500/5 border-purple-500/40',     tag: 'Industry Pick',  slug: '/programs/embedded_systems_iot_edge_ai'         },
    { label: 'Data Analytics',                                 emoji: '📊', color: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/40',           tag: 'Fast Track',     slug: '/programs/data-analytics'                       },
    { label: 'Power BI',                                       emoji: '📈', color: 'from-yellow-500/20 to-yellow-500/5 border-yellow-500/40',     tag: 'Job-Ready',      slug: '/programs/power-bi'                             },    
    { label: 'AI & Machine Learning',                          emoji: '🧠', color: 'from-indigo-500/20 to-indigo-500/5 border-indigo-500/40',     tag: 'Future-Ready',   slug: '/programs/ai_machine_learning'                  },
];*/

const courses = [
  {
    label: "Data Science, Generative AI & Machine Learning",
    image: "/Data science with ai ml.png",
    color: "from-orange-500/20 to-orange-500/5 border-orange-500/40",
    tag: "Most Popular",
    slug: "/programs/data_science_gen_ai_and_ml",
  },

  {
    label: "Full Stack Python Development with AI",
    image: "/python.jpeg",
    color: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/40",
    tag: "Trending",
    slug: "/programs/full_stack_python_development_with_ai",
  },

  {
    label: "Java Full Stack & Cloud Development",
    image: "/java.png",
    color: "from-blue-500/20 to-blue-500/5 border-blue-500/40",
    tag: "High Demand",
    slug: "/programs/java_full_stack_cloud_development",
  },

  {
    label: "Embedded Systems, IoT & Edge AI",
    image: "/embedded.png",
    color: "from-purple-500/20 to-purple-500/5 border-purple-500/40",
    tag: "Industry Pick",
    slug: "/programs/embedded_systems_iot_edge_ai",
  },

  {
    label: "Data Analytics",
    image: "/Data analytics.png",
    color: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/40",
    tag: "Fast Track",
    slug: "/programs/data-analytics",
  },

  {
    label: "Power BI",
    image: "/power bi.png",
    color: "from-yellow-500/20 to-yellow-500/5 border-yellow-500/40",
    tag: "Job Ready",
    slug: "/programs/power-bi",
  },

  {
    label: "AI & Machine Learning",
    image: "/ai & machine learning.png",
    color: "from-indigo-500/20 to-indigo-500/5 border-indigo-500/40",
    tag: "Future Ready",
    slug: "/programs/ai_machine_learning",
  },
];

// ── Spotlight carousel state hook ────────────────────────────────────────────
// Returns [activeIndex, goTo, prev, next].
// Auto-advances every `interval` ms. Accepts total item count.
function useSpotlightCarousel(count: number, interval = 2500) {
    const [active, setActive] = useState(0);
    const timer = useRef<ReturnType<typeof setInterval> | null>(null);

    const go = useCallback((idx: number) => {
        setActive(((idx % count) + count) % count);
    }, [count]);

    const prev = useCallback(() => go(active - 1), [active, go]);
    const next = useCallback(() => go(active + 1), [active, go]);

    // restart timer whenever active changes
    useEffect(() => {
        if (timer.current) clearInterval(timer.current);
        timer.current = setInterval(() => setActive(a => (a + 1) % count), interval);
        return () => { if (timer.current) clearInterval(timer.current); };
    }, [active, count, interval]);

    return { active, go, prev, next };
}


const steps = [
    { n: '01', icon: '📋', label: 'Enroll',      desc: 'Pick your program' },
    { n: '02', icon: '🎓', label: 'Learn',        desc: 'Expert-led hands-on training' },
    { n: '03', icon: '💻', label: 'Build',        desc: 'Real projects & mock interviews' },
    { n: '04', icon: '🏆', label: 'Get Placed',   desc: '200+ hiring partners' },
];

export default function Home() {
    const heroRef        = useRef(null);
    const statsRef       = useRef(null);
    const programsRef    = useRef(null);
    const whyRef         = useRef(null);
    const companiesRef   = useRef(null);
    const placementRef   = useRef(null);
    const testimonialsRef= useRef(null);
    const ctaRef         = useRef(null);

    const heroInView         = useInView(heroRef,         { once: true });
    const statsInView        = useInView(statsRef,        { once: true });
    const programsInView     = useInView(programsRef,     { once: true });
    const whyInView          = useInView(whyRef,          { once: true });
    const companiesInView    = useInView(companiesRef,    { once: true });
    const placementInView    = useInView(placementRef,    { once: true });
    const testimonialsInView = useInView(testimonialsRef, { once: true });
    const ctaInView          = useInView(ctaRef,          { once: true });

    const [lightbox, setLightbox]   = useState<string | null>(null);

    // ── Spotlight carousels ───────────────────────────────────────────────────
    const courseSC    = useSpotlightCarousel(courses.length, 2500);
    const placementSC = useSpotlightCarousel(placedStudentsUrl.length, 2800);
    const reviewSC    = useSpotlightCarousel(testimonials.length, 3000);

    return (
        <div className="flex flex-col bg-background w-full overflow-x-hidden">

            {/* ════════════════════════════════════════════════
                HERO
            ════════════════════════════════════════════════ */}
            <section
                ref={heroRef}
                className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-16 text-center pt-36 pb-20 overflow-hidden"
            >
                {/* Layered background */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(252,128,38,0.12)_0%,transparent_60%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(0,162,232,0.10)_0%,transparent_50%)]" />
                    {/* Grid lines */}
                    <div className="absolute inset-0 opacity-[0.04]"
                        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
                </div>

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/30 px-4 py-1.5 rounded-full mb-8"
                >
                    <HiSparkles className="text-primary-foreground" size={14} />
                    <span className="text-primary-foreground text-xs font-bold tracking-widest uppercase">India's #1 Tech Career Training Institute</span>
                </motion.div>

               <div
    className="relative inline-block bg-cover bg-center bg-no-repeat px-10 py-8 rounded-2xl"
    style={{
        backgroundImage: "url('/hero-title-image.jpeg')",
        backgroundSize: "100% 100%",
    }}
>
    <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={heroInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] max-w-5xl"
    >
        Launch Your <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-300 to-white">
            Dream Tech
        </span>{" "}
        Career
    </motion.h1>
</div>

                <motion.p
                    initial={{ opacity: 0, y: 30 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.25 }}
                    className="text-base md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10"
                >
                    Industry-driven training in Data Science, Full Stack, Embedded Systems & AI.
                    Hands-on projects. Expert mentors. <span className="text-foreground font-semibold">94% placement rate.</span>
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.35 }}
                    className="flex flex-col sm:flex-row gap-4 mb-16"
                >
                    <NavLink to="/contact">
                        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-8 py-4 bg-primary-foreground text-black font-bold rounded-xl text-base shadow-lg shadow-primary-foreground/20 hover:shadow-primary-foreground/40 transition-all"
                        >
                            <IoRocketSharp size={18} /> Start Learning Today
                        </motion.button>
                    </NavLink>
                    <NavLink to="/placement">
                        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-8 py-4 bg-card/60 backdrop-blur border border-border text-foreground font-bold rounded-xl text-base hover:border-primary-foreground/40 hover:bg-card transition-all"
                        >
                            View Placements <FaArrowRight size={13} />
                        </motion.button>
                    </NavLink>
                </motion.div>

                {/* ── Course spotlight carousel ─────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }} animate={heroInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.45 }}
                    className="relative w-full"
                >
                    {/* Left arrow */}
                    <button onClick={courseSC.prev}
                        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 border border-border text-foreground hover:bg-primary-foreground hover:text-black transition-all backdrop-blur"
                        aria-label="Previous course"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><path d="M15 18l-6-6 6-6"/></svg>
                    </button>

                    {/* Viewport */}
                    <div className="relative overflow-hidden w-full h-85 md:h-96 rounded-2xl"
                        style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)' }}
                    >
                        {/* Virtual window of 7 items — circular, active always at slot 3 */}
                        <div
                            className="absolute top-0 flex items-center gap-6 py-10"
                            style={{
                                left: '50%',
                                transform: `translateX(calc(-${3 * (250 + 24)}px - 100px))`,
                                transition: 'transform 0.55s cubic-bezier(0.4,0,0.2,1)',
                            }}
                        >
                            {[-3,-2,-1,0,1,2,3].map((rel) => {
                                const idx = ((courseSC.active + rel) % courses.length + courses.length) % courses.length;
                                const c   = courses[idx];
                                const isCenter = rel === 0;
                                return (
                                    <NavLink key={rel} to={c.slug}
                                        onClick={(e) => { if (!isCenter) { e.preventDefault(); courseSC.go(idx); } }}
                                        className={`flex-shrink-0 relative bg-gradient-to-br ${c.color} border rounded-2xl p-5 text-left cursor-pointer overflow-hidden min-h-[340px]`}
                                        style={{
                                            width: '250px',
                                            transform: isCenter
                                                ? 'scale(1.22)'
                                                : `scale(${Math.max(0.75, 0.86 - (Math.abs(rel) - 1) * 0.04)})`,
                                            opacity: isCenter ? 1 : Math.max(0.35, 0.72 - Math.abs(rel) * 0.12),
                                            zIndex: isCenter ? 10 : 6 - Math.abs(rel),
                                            transition: 'transform 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.55s ease',
                                            boxShadow: isCenter ? '0 0 40px rgba(252,128,38,0.25), 0 8px 32px rgba(0,0,0,0.5)' : 'none',
                                        }}
                                    >
                                        <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-white/70 whitespace-nowrap">{c.tag}</span>
                                        <img src={`/public/${c.image}`}    alt={c.label}    className="w-full h-44 object-contain rounded-lg mb-3" />
                                        <p className="text-foreground font-bold text-sm leading-snug">{c.label}</p>
                                        <p className="text-muted-foreground text-xs mt-2 flex items-center gap-1">
                                            <IoCheckmarkCircle className="text-emerald-400 flex-shrink-0" size={12} /> Placement-Ready
                                        </p>
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>

                    {/* Dot indicators */}
                    <div className="flex justify-center gap-1.5 mt-2">
                        {courses.map((_, i) => (
                            <button key={i} onClick={() => courseSC.go(i)}
                                className={`rounded-full transition-all duration-300 ${i === courseSC.active ? 'w-5 h-1.5 bg-primary-foreground' : 'w-1.5 h-1.5 bg-white/25 hover:bg-white/50'}`}
                                aria-label={`Go to course ${i + 1}`}
                            />
                        ))}
                    </div>

                    {/* Right arrow */}
                    <button onClick={courseSC.next}
                        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 border border-border text-foreground hover:bg-primary-foreground hover:text-black transition-all backdrop-blur"
                        aria-label="Next course"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><path d="M9 18l6-6-6-6"/></svg>
                    </button>
                </motion.div>

                {/* Floating trust pill */}
               {/* <motion.div
                    initial={{ opacity: 0 }} animate={heroInView ? { opacity: 1 } : {}} transition={{ delay: 0.9 }}
                    className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground"
                >
                    {['10,000+ Students Trained', '50+ Hiring Partners', '70% Placement Rate', '20+ Years Experience'].map((t, i) => (
                        <span key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />
                            {t}
                        </span>
                    ))}
                </motion.div> */}
            </section>

            {/* ════════════════════════════════════════════════
                STATS
            ════════════════════════════════════════════════ */}
            <section ref={statsRef} className="relative w-full px-6 md:px-16 py-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stats.map((stat, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, y: 30 }} animate={statsInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="relative bg-card border border-border rounded-2xl p-7 text-center overflow-hidden group hover:border-primary-foreground/40 transition-all"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-primary-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className={`text-4xl md:text-5xl font-black ${stat.color} mb-1`}>{stat.number}</div>
                                <div className="text-muted-foreground text-xs uppercase tracking-widest font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                PROGRAMS — Bento-style grid
            ════════════════════════════════════════════════ */}
            <section ref={programsRef} className="w-full px-6 md:px-16 py-24">
                <div className="max-w-7xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={programsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }} className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 bg-card/60 border border-border px-4 py-1.5 rounded-full mb-5">
                            <MdSchool className="text-secondary-foreground" size={15} />
                            <span className="text-foreground text-xs font-bold tracking-widest uppercase">Our Programs</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-foreground mb-4">
                            Programs Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground to-orange-300">Industry</span>
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Every program is designed with direct input from hiring companies — so you learn exactly what employers need.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {programs.map((program, i) => {
                            const g = cardGradients[i % cardGradients.length];
                            return (
                                <motion.div key={program.id}
                                    initial={{ opacity: 0, y: 30 }} animate={programsInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    className={`relative group bg-gradient-to-br ${g.bg} border ${g.border} rounded-2xl p-7 hover:scale-[1.02] transition-all overflow-hidden cursor-pointer`}
                                >
                                    {/* Glow blob */}
                                    <div className={`absolute -top-6 -right-6 w-24 h-24 ${g.glow} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
                                    <div className={`${g.icon} mb-5 relative`}>{programIcons[program.id]}</div>
                                    <h3 className="text-foreground font-bold text-lg mb-4 relative">{program.title}</h3>
                                    {program.courses?.length ? (
                                        <ul className="space-y-2 relative">
                                            {program.courses.slice(0, 4).map(course => (
                                                <li key={course.id}>
                                                    <NavLink to={`/programs/${course.slug}`}
                                                        className="flex items-start gap-2 text-muted-foreground text-xs hover:text-foreground transition-colors group/link"
                                                    >
                                                        <FaArrowRight size={9} className="mt-0.5 flex-shrink-0 opacity-50 group-hover/link:opacity-100 transition-opacity" />
                                                        {course.name}
                                                    </NavLink>
                                                </li>
                                            ))}
                                            {program.courses.length > 4 && (
                                                <li className="text-xs text-muted-foreground/60 pl-3.5">+{program.courses.length - 4} more</li>
                                            )}
                                        </ul>
                                    ) : (
                                        <NavLink to={`/${program.slug}`}
                                            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            Learn more <FaArrowRight size={9} />
                                        </NavLink>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                WHY ECHOBRAINS
            ════════════════════════════════════════════════ */}
            <section ref={whyRef} className="w-full px-6 md:px-16 py-24 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(0,162,232,0.06)_0%,transparent_60%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={whyInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }} className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 bg-card/60 border border-border px-4 py-1.5 rounded-full mb-5">
                            <MdTrendingUp className="text-primary-foreground" size={15} />
                            <span className="text-foreground text-xs font-bold tracking-widest uppercase">Why EchoBrains</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-foreground mb-4">
                            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-foreground to-blue-300">Competitive Edge</span>
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{why_choose_us.missionStatement}</p>
                    </motion.div>

                    {/* Value cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
                        {why_choose_us.valueProposition.map((item, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, y: 20 }} animate={whyInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                                className="bg-card border border-border rounded-2xl p-7 hover:border-secondary-foreground/40 transition-all group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-secondary-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative w-11 h-11 rounded-xl bg-secondary-foreground/10 flex items-center justify-center mb-5 group-hover:bg-secondary-foreground/20 transition-colors">
                                    <MdOutlineVerified size={22} className="text-secondary-foreground" />
                                </div>
                                <h3 className="text-foreground font-bold text-base mb-2 relative">{item.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed relative">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Placement journey */}
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={whyInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="bg-card border border-border rounded-3xl p-10 md:p-14"
                    >
                        <h3 className="text-2xl md:text-3xl font-black text-foreground text-center mb-12">
                            Your Path to <span className="text-primary-foreground">Placement</span>
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {steps.map((s, i) => (
                                <div key={i} className="text-center relative">
                                    {i < 3 && (
                                        <div className="hidden md:block absolute top-8 left-[58%] right-[-42%] h-px bg-gradient-to-r from-primary-foreground/50 to-transparent" />
                                    )}
                                    <div className="relative w-16 h-16 mx-auto mb-4">
                                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-foreground/20 to-secondary-foreground/20 blur-md" />
                                        <div className="relative w-full h-full rounded-full bg-card border-2 border-border flex items-center justify-center text-2xl">
                                            {s.icon}
                                        </div>
                                    </div>
                                    <p className="text-primary-foreground text-[10px] font-black tracking-widest mb-1">STEP {s.n}</p>
                                    <p className="text-foreground font-bold text-sm mb-1">{s.label}</p>
                                    <p className="text-muted-foreground text-xs">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                HIRING PARTNERS
            ════════════════════════════════════════════════ */}
            <section ref={companiesRef} className="w-full py-24">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={companiesInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }} className="text-center mb-12 px-6"
                >
                    <div className="inline-flex items-center gap-2 bg-card/60 border border-border px-4 py-1.5 rounded-full mb-5">
                        <MdWork className="text-secondary-foreground" size={15} />
                        <span className="text-foreground text-xs font-bold tracking-widest uppercase">Hiring Partners</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                        200+ Companies <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground to-orange-300">Actively Hiring</span>
                    </h2>
                    <p className="text-muted-foreground text-base max-w-xl mx-auto">
                        From startups to Fortune 500s — our graduates are placed across every major tech domain.
                    </p>
                </motion.div>
                <CompanyCarousel companies={partners} speed={50} gap={48} />
            </section>

            {/* ════════════════════════════════════════════════
                PLACEMENT RECORDS
            ════════════════════════════════════════════════ */}
            <section ref={placementRef} className="w-full px-6 md:px-16 py-24 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,158,11,0.07)_0%,transparent_60%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative">

                    {/* Section header */}
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={placementInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }} className="text-center mb-14"
                    >
                        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full mb-5">
                            <FaTrophy className="text-amber-400" size={13} />
                            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Placement Records</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-foreground mb-4">
                            Our Students,{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                                Their Success
                            </span>
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            From classrooms to boardrooms — real students, real placements, real impact.
                        </p>
                    </motion.div>

                    {/* Placement stat strip */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={placementInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
                    >
                        {[
                            { icon: Users,      label: 'Students Placed', value: '100+',  color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20' },
                            { icon: Building2,  label: 'Hiring Partners', value: '50+',  color: 'text-blue-400',    bg: 'bg-blue-500/10',    border: 'border-blue-500/20'  },
                            { icon: TrendingUp, label: 'Avg Package',     value: '6 LPA', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20'},
                            { icon: Trophy,     label: 'Top Package',     value: '18 LPA',color: 'text-orange-400',  bg: 'bg-orange-500/10',  border: 'border-orange-500/20'},
                        ].map(({ icon: Icon, label, value, color, bg, border }, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, scale: 0.9 }} animate={placementInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                                className={`flex flex-col items-center gap-3 rounded-2xl border ${border} ${bg} px-4 py-6 hover:scale-[1.02] transition-all`}
                            >
                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${bg}`}>
                                    <Icon className={`h-5 w-5 ${color}`} />
                                </div>
                                <span className={`text-3xl font-black ${color}`}>{value}</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">{label}</span>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* ── Placement image spotlight carousel ────────────────── */}
                    <div className="relative w-full mb-10">
                        {/* Left arrow */}
                        <button onClick={placementSC.prev}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 border border-amber-500/30 text-amber-400 hover:bg-amber-500 hover:text-black transition-all backdrop-blur"
                            aria-label="Previous placement"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><path d="M15 18l-6-6 6-6"/></svg>
                        </button>

                        <div className="relative overflow-hidden w-full h-72"
                            style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)' }}
                        >
                            {/* Virtual window of 7 items around active — ensures circular loop */}
                            <div
                                className="absolute top-0 flex items-center gap-6 py-8"
                                style={{
                                    left: '50%',
                                    /* active slot is always at position 3 (0-indexed),
                                       so we shift left by 3 strides + half card width */
                                    transform: `translateX(calc(-${3 * (220 + 24)}px - 110px))`,
                                    transition: 'transform 0.55s cubic-bezier(0.4,0,0.2,1)',
                                }}
                            >
                                {[-3,-2,-1,0,1,2,3].map((rel) => {
                                    const idx = ((placementSC.active + rel) % placedStudentsUrl.length + placedStudentsUrl.length) % placedStudentsUrl.length;
                                    const url = placedStudentsUrl[idx];
                                    const isCenter = rel === 0;
                                    return (
                                        <div key={rel}
                                            onClick={() => { if (isCenter) setLightbox(url); else placementSC.go(idx); }}
                                            className="flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl border transition-[border-color]"
                                            style={{
                                                width: '220px',
                                                borderColor: isCenter ? 'rgba(245,158,11,0.6)' : 'rgba(255,255,255,0.07)',
                                                transform: isCenter
                                                    ? 'scale(1.18)'
                                                    : `scale(${Math.max(0.75, 0.86 - (Math.abs(rel) - 1) * 0.04)})`,
                                                opacity: isCenter ? 1 : Math.max(0.3, 0.72 - Math.abs(rel) * 0.12),
                                                zIndex: isCenter ? 10 : 6 - Math.abs(rel),
                                                transition: 'transform 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.55s ease, border-color 0.4s ease',
                                                boxShadow: isCenter ? '0 0 40px rgba(245,158,11,0.20), 0 8px 32px rgba(0,0,0,0.5)' : 'none',
                                            }}
                                        >
                                            <img src={url} alt={`Placed student ${idx + 1}`} className="w-full h-44 object-cover block" />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Dot indicators */}
                        <div className="flex justify-center gap-1 mt-1 flex-wrap max-w-xs mx-auto">
                            {placedStudentsUrl.map((_, i) => (
                                <button key={i} onClick={() => placementSC.go(i)}
                                    className={`rounded-full transition-all duration-300 ${i === placementSC.active ? 'w-4 h-1.5 bg-amber-400' : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'}`}
                                    aria-label={`Go to placement ${i + 1}`}
                                />
                            ))}
                        </div>

                        {/* Right arrow */}
                        <button onClick={placementSC.next}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 border border-amber-500/30 text-amber-400 hover:bg-amber-500 hover:text-black transition-all backdrop-blur"
                            aria-label="Next placement"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><path d="M9 18l6-6-6-6"/></svg>
                        </button>
                    </div>

                    {/* View all button */}
                    <div className="text-center">
                        <NavLink to="/placement">
                            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold rounded-xl text-sm shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all"
                            >
                                <MdWorkspacePremium size={18} /> View All Placement Records <FaArrowRight size={12} />
                            </motion.button>
                        </NavLink>
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {lightbox && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setLightbox(null)}
                >
                    <div className="relative max-h-[90vh] max-w-2xl w-full overflow-hidden rounded-2xl shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        <img src={lightbox} alt="Placement" className="w-full h-auto object-contain" />
                        <button onClick={() => setLightbox(null)}
                            className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white text-lg font-bold hover:bg-black/80 transition-colors"
                        >✕</button>
                    </div>
                </div>
            )}

            {/* ════════════════════════════════════════════════
                TESTIMONIALS — tab switcher
            ════════════════════════════════════════════════ */}
            <section ref={testimonialsRef} className="w-full px-6 md:px-16 py-24 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(252,128,38,0.05)_0%,transparent_60%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }} className="text-center mb-14"
                    >
                        <div className="inline-flex items-center gap-2 bg-card/60 border border-border px-4 py-1.5 rounded-full mb-5">
                            <MdGroups className="text-primary-foreground" size={15} />
                            <span className="text-foreground text-xs font-bold tracking-widest uppercase">Student Reviews</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                            Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-foreground to-blue-300">15,000+</span> Students
                        </h2>
                        <p className="text-muted-foreground text-base max-w-xl mx-auto">
                            Real reviews from students who built real careers.
                        </p>
                    </motion.div>

                    {/* ── Reviews spotlight carousel ────────────────────────── */}
                    <div className="relative w-full mb-10">
                        {/* Left arrow */}
                        <button onClick={reviewSC.prev}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 border border-border text-foreground hover:bg-primary-foreground hover:text-black transition-all backdrop-blur"
                            aria-label="Previous review"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><path d="M15 18l-6-6 6-6"/></svg>
                        </button>

                        <div className="relative overflow-hidden w-full h-96"
                            style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)' }}
                        >
                            {/* Virtual window of 7 items — circular, active slot always at position 3 */}
                            <div
                                className="absolute top-0 flex items-stretch gap-6 py-10"
                                style={{
                                    left: '50%',
                                    transform: `translateX(calc(-${3 * (300 + 24)}px - 150px))`,
                                    transition: 'transform 0.55s cubic-bezier(0.4,0,0.2,1)',
                                }}
                            >
                                {[-3,-2,-1,0,1,2,3].map((rel) => {
                                    const idx = ((reviewSC.active + rel) % testimonials.length + testimonials.length) % testimonials.length;
                                    const t   = testimonials[idx];
                                    const isCenter = rel === 0;
                                    return (
                                        <div key={rel}
                                            onClick={() => reviewSC.go(idx)}
                                            className="flex-shrink-0 bg-card border rounded-2xl p-5 flex flex-col gap-3 cursor-pointer"
                                            style={{
                                                width: '300px',
                                                minHeight: '220px',
                                                borderColor: isCenter ? 'rgba(252,128,38,0.5)' : 'rgba(255,255,255,0.08)',
                                                transform: isCenter
                                                    ? 'scale(1.15)'
                                                    : `scale(${Math.max(0.75, 0.86 - (Math.abs(rel) - 1) * 0.04)})`,
                                                opacity: isCenter ? 1 : Math.max(0.3, 0.72 - Math.abs(rel) * 0.12),
                                                zIndex: isCenter ? 10 : 6 - Math.abs(rel),
                                                transition: 'transform 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.55s ease, border-color 0.4s ease',
                                                boxShadow: isCenter ? '0 0 40px rgba(252,128,38,0.15), 0 8px 32px rgba(0,0,0,0.5)' : 'none',
                                                transformOrigin: 'center center',
                                            }}
                                        >
                                            <FaQuoteLeft className="text-primary-foreground/30 flex-shrink-0" size={18} />
                                            <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                                                {t.review.length > 160 ? t.review.slice(0, 160) + '…' : t.review}
                                            </p>
                                            <div className="flex gap-0.5 flex-shrink-0">
                                                {Array.from({ length: 5 }).map((_, s) => (
                                                    <svg key={s} className="w-3 h-3 fill-yellow-400" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>
                                            <div className="flex items-center gap-3 pt-2 border-t border-border flex-shrink-0">
                                                <img src={t.image} alt={t.name} className="w-8 h-8 rounded-full object-cover border border-border flex-shrink-0" />
                                                <div className="min-w-0">
                                                    <p className="text-foreground font-bold text-sm leading-tight truncate">{t.name}</p>
                                                    <p className="text-primary-foreground text-xs truncate">{t.role}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Dot indicators */}
                        <div className="flex justify-center gap-1 mt-1 flex-wrap max-w-sm mx-auto">
                            {testimonials.map((_, i) => (
                                <button key={i} onClick={() => reviewSC.go(i)}
                                    className={`rounded-full transition-all duration-300 ${i === reviewSC.active ? 'w-4 h-1.5 bg-primary-foreground' : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'}`}
                                    aria-label={`Go to review ${i + 1}`}
                                />
                            ))}
                        </div>

                        {/* Right arrow */}
                        <button onClick={reviewSC.next}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 border border-border text-foreground hover:bg-primary-foreground hover:text-black transition-all backdrop-blur"
                            aria-label="Next review"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><path d="M9 18l6-6-6-6"/></svg>
                        </button>
                    </div>

                    <div className="text-center">
                        <NavLink to="/testimonials">
                            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center gap-2 px-8 py-3 bg-card border border-border text-foreground font-semibold rounded-xl hover:border-primary-foreground/40 transition-all"
                            >
                                Read All {testimonials.length} Reviews <FaArrowRight size={12} />
                            </motion.button>
                        </NavLink>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                CTA — Final call to action
            ════════════════════════════════════════════════ */}
            <section ref={ctaRef} className="w-full px-6 md:px-16 py-28 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(252,128,38,0.10)_0%,transparent_65%)]" />
                    <div className="absolute inset-0 opacity-[0.03]"
                        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
                </div>

                <div className="max-w-4xl mx-auto relative text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/30 px-4 py-1.5 rounded-full mb-8">
                            <HiSparkles className="text-primary-foreground" size={14} />
                            <span className="text-primary-foreground text-xs font-bold tracking-widest uppercase">Start Your Journey</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black text-foreground leading-[1.05] mb-6">
                            Build Your<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground via-orange-300 to-primary-foreground">
                                Dream Tech Career
                            </span>
                        </h2>

                        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                            Join 10,000+ students who have transformed their careers through
                            EchoBrains' industry-driven training programs. Your future starts today.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
                            <NavLink to="/contact">
                                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                    className="flex items-center gap-2 px-10 py-4 bg-primary-foreground text-black font-bold rounded-xl text-base shadow-lg shadow-primary-foreground/20 hover:shadow-primary-foreground/40 transition-all"
                                >
                                    <IoRocketSharp size={18} /> Enroll Today
                                </motion.button>
                            </NavLink>
                            <NavLink to="/faqs">
                                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                    className="flex items-center gap-2 px-10 py-4 bg-card border border-border text-foreground font-bold rounded-xl text-base hover:border-primary-foreground/40 transition-all"
                                >
                                    Have Questions? <FaArrowRight size={13} />
                                </motion.button>
                            </NavLink>
                        </div>

                        {/* Trust badges */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                            {[
                                { icon: '🎓', label: 'Industry Certificate' },
                                { icon: '💼', label: '3-Year Placement Support' },
                                { icon: '🧑‍💻', label: 'Live Industry Projects' },
                                { icon: '🤝', label: '200+ Hiring Partners' },
                            ].map((b, i) => (
                                <motion.div key={i}
                                    initial={{ opacity: 0, y: 15 }} animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                                    className="bg-card/50 border border-border rounded-xl p-4 flex flex-col items-center gap-2 hover:border-primary-foreground/30 transition-colors"
                                >
                                    <span className="text-2xl">{b.icon}</span>
                                    <p className="text-foreground text-xs font-semibold text-center">{b.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
