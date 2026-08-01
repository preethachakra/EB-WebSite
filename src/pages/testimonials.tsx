import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { testimonials } from '@/lib/data';
import Footer from '@/components/footer';

const CARDS_PER_PAGE = 9; // 3 columns × 3 rows

/* ── Shared Pagination UI ──────────────────────────────────────────────────── */
function Pagination({
    page,
    total,
    onChange,
}: {
    page: number;
    total: number;
    onChange: (p: number) => void;
}) {
    if (total <= 1) return null;

    const pages: (number | '…')[] = [];
    if (total <= 7) {
        for (let i = 1; i <= total; i++) pages.push(i);
    } else {
        pages.push(1);
        if (page > 3) pages.push('…');
        for (let i = Math.max(2, page - 1); i <= Math.min(total - 1, page + 1); i++) pages.push(i);
        if (page < total - 2) pages.push('…');
        pages.push(total);
    }

    return (
        <div className="flex items-center justify-center gap-2 mt-10 flex-wrap">
            {/* Prev */}
            <button
                onClick={() => onChange(page - 1)}
                disabled={page === 1}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:border-primary-foreground/50 hover:text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Previous page"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                    <path d="M15 18l-6-6 6-6" />
                </svg>
            </button>

            {/* Page numbers */}
            {pages.map((p, i) =>
                p === '…' ? (
                    <span key={`ellipsis-${i}`} className="text-muted-foreground px-1 select-none">…</span>
                ) : (
                    <button
                        key={p}
                        onClick={() => onChange(p as number)}
                        className={`h-9 min-w-[36px] px-2 rounded-lg border text-sm font-semibold transition-all ${
                            p === page
                                ? 'border-primary-foreground bg-primary-foreground text-black'
                                : 'border-border bg-card text-foreground hover:border-primary-foreground/50 hover:text-primary-foreground'
                        }`}
                    >
                        {p}
                    </button>
                )
            )}

            {/* Next */}
            <button
                onClick={() => onChange(page + 1)}
                disabled={page === total}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:border-primary-foreground/50 hover:text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Next page"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                    <path d="M9 18l6-6-6-6" />
                </svg>
            </button>
        </div>
    );
}

/* ── Page component ─────────────────────────────────────────────────────────── */
function Testimonials() {
    const heroRef  = useRef(null);
    const cardsRef = useRef(null);
    const isHeroInView  = useInView(heroRef,  { once: true });
    const isCardsInView = useInView(cardsRef, { once: true });

    const [page, setPage] = useState(1);

    const totalPages  = Math.ceil(testimonials.length / CARDS_PER_PAGE);
    const pagedCards  = testimonials.slice((page - 1) * CARDS_PER_PAGE, page * CARDS_PER_PAGE);

    const handlePage = (p: number) => {
        setPage(p);
        document.getElementById('testimonials-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="flex flex-col bg-background w-full">

            {/* ── Hero ──────────────────────────────────────────────────────── */}
            <motion.div
                ref={heroRef}
                initial={{ opacity: 0, y: 50 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="min-h-[40vh] flex flex-col items-center justify-center px-8 text-center relative z-10 pt-24 pb-12"
            >
                <div className="flex items-center gap-2 bg-card/50 px-5 border-2 border-border p-2 rounded-sm mb-8">
                    <span className="w-2 h-2 bg-primary-foreground rounded-full" />
                    <span className="text-foreground text-sm font-bold">STUDENT SUCCESS STORIES</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
                    Voices of{' '}
                    <span className="text-primary-foreground">Success</span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
                    Thousands of students have transformed their careers through EchoBrains.
                    Here's what they have to say about their journey with us.
                </p>
            </motion.div>

            {/* ── Testimonial Cards ─────────────────────────────────────────── */}
            <motion.div
                ref={cardsRef}
                initial={{ opacity: 0, y: 40 }}
                animate={isCardsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="px-6 md:px-16 py-20"
            >
                <div id="testimonials-grid" className="text-center mb-14 scroll-mt-24">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                        What Our <span className="text-secondary-foreground">Students Say</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Real reviews from real students who've built their careers with EchoBrains.
                    </p>
                </div>

                {/* Cards grid — 9 per page */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {pagedCards.map((t, index) => (
                        <motion.div
                            key={`${page}-${t.id}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.04 }}
                            className="bg-card/60 border border-border rounded-xl p-6 flex flex-col gap-4 hover:border-primary-foreground/40 transition-colors duration-300"
                        >
                            {/* Stars */}
                            <div className="flex gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <svg key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Review text */}
                            <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                                "{t.review}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-2 border-t border-border">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    className="w-10 h-10 rounded-full object-cover border border-border flex-shrink-0"
                                />
                                <div className="min-w-0">
                                    <p className="text-foreground font-semibold text-sm truncate">{t.name}</p>
                                    <p className="text-primary-foreground text-xs truncate">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Pagination */}
                <Pagination page={page} total={totalPages} onChange={handlePage} />

                {/* Page info */}
                {totalPages > 1 && (
                    <p className="text-center text-xs text-muted-foreground mt-4">
                        {/* Showing {(page - 1) * CARDS_PER_PAGE + 1}–{Math.min(page * CARDS_PER_PAGE, testimonials.length)} of {testimonials.length} reviews */}
                        
                        <a href="https://www.google.com/search?q=echobrains+technologies&rlz=1C1CHBF_enIN1188IN1188&oq=echo&gs_lcrp=EgZjaHJvbWUqBggCEEUYOzIGCAAQRRg8MgYIARBFGDkyBggCEEUYOzIHCAMQABiABDIGCAQQRRg9MgYIBRBFGD0yBggGEEUYPTIGCAcQRRhB0gEIMzUzNmowajeoAgiwAgHxBQRtYjJNCkbS&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3bae15b65e53a077:0xb6de64ac94cf0447,1,,,," className="underline hover:text-primary-foreground transition-colors">
                           <span className="text-xl font-bold text-orange-400">Click</span> Here for More Reviews
                        </a>
                    </p>
                )}
            </motion.div>

            {/* ── CTA Banner ────────────────────────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mx-6 md:mx-16 mb-20 rounded-2xl bg-gradient-to-r from-primary-foreground/10 via-card to-secondary-foreground/10 border border-border p-12 text-center"
            >
                <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    Ready to Write Your <span className="text-primary-foreground">Success Story</span>?
                </h3>
                <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
                    Join thousands of students who've launched their tech careers with EchoBrains.
                </p>
                <a
                    href="/contact"
                    className="inline-block bg-primary-foreground text-black font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity"
                >
                    Get Started Today
                </a>
            </motion.div>

            <Footer />
        </div>
    );
}

export default Testimonials;
