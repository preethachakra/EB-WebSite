import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Trophy, Users, TrendingUp, Building2 } from "lucide-react";
import { placedStudentsUrl, partners } from "@/lib/data";
import Footer from "@/components/footer";
import CompanyCarousel from "@/components/company-carousel";

const placementImages: string[] = placedStudentsUrl;

const stats = [
    { icon: Users,      label: "Students Placed", value: "500+" },
    { icon: Building2,  label: "Hiring Partners",  value: "80+"  },
    { icon: TrendingUp, label: "Avg Package",       value: "6 LPA"  },
    { icon: Trophy,     label: "Top Package",       value: "18 LPA" },
];

const IMAGES_PER_PAGE = 12;

/* ── Pagination UI ─────────────────────────────────────────────────────────── */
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

    // Build page number list with ellipsis
    const pages: (number | "…")[] = [];
    if (total <= 7) {
        for (let i = 1; i <= total; i++) pages.push(i);
    } else {
        pages.push(1);
        if (page > 3) pages.push("…");
        for (let i = Math.max(2, page - 1); i <= Math.min(total - 1, page + 1); i++) pages.push(i);
        if (page < total - 2) pages.push("…");
        pages.push(total);
    }

    return (
        <div className="flex items-center justify-center gap-2 mt-10 flex-wrap">
            {/* Prev */}
            <button
                onClick={() => onChange(page - 1)}
                disabled={page === 1}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:border-amber-500/50 hover:text-amber-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Previous page"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                    <path d="M15 18l-6-6 6-6" />
                </svg>
            </button>

            {/* Page numbers */}
            {pages.map((p, i) =>
                p === "…" ? (
                    <span key={`ellipsis-${i}`} className="text-muted-foreground px-1 select-none">…</span>
                ) : (
                    <button
                        key={p}
                        onClick={() => onChange(p as number)}
                        className={`h-9 min-w-[36px] px-2 rounded-lg border text-sm font-semibold transition-all ${
                            p === page
                                ? "border-amber-500 bg-amber-500 text-black"
                                : "border-border bg-card text-foreground hover:border-amber-500/50 hover:text-amber-400"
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
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:border-amber-500/50 hover:text-amber-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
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
function Placements() {
    const [selected, setSelected]   = useState<string | null>(null);
    const [imagePage, setImagePage] = useState(1);

    const totalImagePages = Math.ceil(placementImages.length / IMAGES_PER_PAGE);
    const pagedImages     = placementImages.slice(
        (imagePage - 1) * IMAGES_PER_PAGE,
        imagePage * IMAGES_PER_PAGE,
    );

    const handleImagePage = (p: number) => {
        setImagePage(p);
        // scroll to the top of the highlights section smoothly
        document.getElementById("placement-highlights")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <>
            <section className="relative w-full overflow-hidden pt-24 mt-20">

                {/* Ambient glows */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute left-1/3 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-amber-500/[0.05] blur-3xl" />
                    <div className="absolute right-0 bottom-0 h-[300px] w-[400px] rounded-full bg-violet-600/[0.04] blur-3xl" />
                </div>

                {/* Partners carousel */}
                <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-4 text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                            Our{" "}
                            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                                Partners
                            </span>
                        </h2>
                    </div>
                    <CompanyCarousel companies={partners} />
                </div>

                {/* ── Placement Highlights ──────────────────────────────────────── */}
                <div id="placement-highlights" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 scroll-mt-28">

                    <div className="mb-4 flex justify-center">
                        <Badge
                            variant="outline"
                            className="border-amber-500/30 bg-amber-500/10 text-amber-600 text-sm px-4 py-1"
                        >
                            🏆 Placement Highlights
                        </Badge>
                    </div>

                    <div className="mb-4 text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                            Our Students,{" "}
                            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                                Their Success
                            </span>
                        </h2>
                    </div>

                    <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-muted-foreground">
                        From classrooms to boardrooms — real students, real placements, real impact.
                    </p>

                    {/* Stat strip */}
                    <div className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
                        {stats.map(({ icon: Icon, label, value }) => (
                            <div
                                key={label}
                                className="flex flex-col items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-5"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20">
                                    <Icon className="h-5 w-5 text-amber-400" />
                                </div>
                                <span className="text-2xl font-bold text-foreground">{value}</span>
                                <span className="text-sm text-muted-foreground">{label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Image Grid — paginated (12 per page) */}
                    <div className="columns-1 gap-8 sm:columns-2 lg:columns-3 xl:columns-4">
                        {pagedImages.map((url, i) => (
                            <div
                                key={`${imagePage}-${i}`}
                                onClick={() => setSelected(url)}
                                className="group mb-8 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-all duration-300 hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/[0.07] hover:-translate-y-1"
                            >
                                <img
                                    src={url}
                                    alt={`Placement ${(imagePage - 1) * IMAGES_PER_PAGE + i + 1}`}
                                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Pagination — only shown when there's more than 1 page */}
                    <Pagination
                        page={imagePage}
                        total={totalImagePages}
                        onChange={handleImagePage}
                    />

                    {/* Page info */}
                    {totalImagePages > 1 && (
                        // <p className="text-center text-xs text-muted-foreground mt-4">
                        //     Showing {(imagePage - 1) * IMAGES_PER_PAGE + 1}–{Math.min(imagePage * IMAGES_PER_PAGE, placementImages.length)} of {placementImages.length} placements
                        // </p>
                        <p className="text-center text-xs text-muted-foreground mt-4">
                        {/* Showing {(page - 1) * CARDS_PER_PAGE + 1}–{Math.min(page * CARDS_PER_PAGE, testimonials.length)} of {testimonials.length} reviews */}
                        
                        <a href="https://www.google.com/search?q=echobrains+technologies&rlz=1C1CHBF_enIN1188IN1188&oq=echo&gs_lcrp=EgZjaHJvbWUqBggCEEUYOzIGCAAQRRg8MgYIARBFGDkyBggCEEUYOzIHCAMQABiABDIGCAQQRRg9MgYIBRBFGD0yBggGEEUYPTIGCAcQRRhB0gEIMzUzNmowajeoAgiwAgHxBQRtYjJNCkbS&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3bae15b65e53a077:0xb6de64ac94cf0447,1,,,," className="underline hover:text-primary-foreground transition-colors">
                           <span className="text-xl font-bold text-orange-400">Click</span> Here for More Reviews
                        </a>
                    </p>
                    )}
                </div>

                {/* All Partners logos */}
                <div className="mx-auto px-4 sm:px-6 lg:px-8 my-10">
                    <div className="mb-10 text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                            ALL OUR{" "}
                            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                                PARTNERS
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 gap-10 place-items-center w-[80%] mx-auto">
                        {partners.map((partner) => (
                            <img
                                key={partner.id}
                                src={partner.logo}
                                alt={partner.name}
                                className="w-20 h-20 object-contain hover:scale-110 transition"
                            />
                        ))}
                    </div>
                </div>

                <Footer />
            </section>

            {/* Lightbox */}
            {selected && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setSelected(null)}
                >
                    <div
                        className="relative max-h-[90vh] max-w-2xl w-full overflow-hidden rounded-2xl shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img src={selected} alt="Placement" className="w-full h-auto object-contain" />
                        <button
                            onClick={() => setSelected(null)}
                            className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white text-lg font-bold hover:bg-black/80 transition-colors"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

export default Placements;
