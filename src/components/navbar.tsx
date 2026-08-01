import { NavLink, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { contactInfo, programs } from "@/lib/data";
import { IoMail } from "react-icons/io5";
import { FaPhoneAlt, FaChevronDown } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    // DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about-us", label: "About Us" },
    { to: "/placement", label: "Placements" },
    { to: "/testimonials", label: "Testimonials" },
    { to: "/faqs", label: "FAQs" },
    { to: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [show, setShow] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setScrolled(currentScrollY > 20);
            if (Math.abs(currentScrollY - lastScrollY) < 10) return;
            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                setShow(false);
                setMobileOpen(false);
            } else {
                setShow(true);
            }
            setLastScrollY(currentScrollY);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <>
            {/* ── Top contact bar ── */}
            <div
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${show ? "translate-y-0" : "-translate-y-full"}`}
            >
                <div className="hidden md:flex items-center justify-center gap-6 bg-gray-950 text-xs px-6 py-1.5 border-b border-white/5">
                    <a
                        href={`mailto:${contactInfo.email}`}
                        className="flex items-center gap-1.5 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    >
                        <IoMail size={13} />
                        {contactInfo.email}
                    </a>
                    <span className="w-px h-3 bg-white/20" />
                    <a
                        href={`tel:${contactInfo.phone}`}
                        className="flex items-center gap-1.5 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    >
                        <FaPhoneAlt size={11} />
                        +91-{contactInfo.phone}
                    </a>
                    <span className="w-px h-3 bg-white/20" />
                    <a
                        href={`https://wa.me/91${contactInfo.phone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    >
                        <IoLogoWhatsapp size={13} />
                        WhatsApp Us
                    </a>
                </div>

                {/* ── Main navbar ── */}
                <nav
                    className={`w-full transition-all duration-300 ${
                        scrolled
                            ? "bg-gray-950/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30"
                            : "bg-gray-950"
                    }`}
                >
                    <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-3">

                        {/* Logo */}
                        <NavLink to="/" className="flex items-center gap-3 flex-shrink-0">
                            <img src="/square logo.png" alt="EchoBrains icon" className="w-9 h-9 object-contain" />
                            <img src="/nav logo.png" alt="EchoBrains" className="h-7 object-contain hidden sm:block" />
                        </NavLink>

                        {/* Desktop nav links */}
                        <div className="hidden lg:flex items-center gap-1">
                            {/* Home */}
                            <NavLink to="/" end>
                                {({ isActive }) => (
                                    <span className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer select-none ${isActive ? "text-primary-foreground bg-primary-foreground/10" : "text-gray-300 hover:text-white hover:bg-white/5"}`}>
                                        Home
                                        {isActive && <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary-foreground rounded-full" />}
                                    </span>
                                )}
                            </NavLink>

                            {/* About Us */}
                            <NavLink to="/about-us">
                                {({ isActive }) => (
                                    <span className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer select-none ${isActive ? "text-primary-foreground bg-primary-foreground/10" : "text-gray-300 hover:text-white hover:bg-white/5"}`}>
                                        About Us
                                        {isActive && <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary-foreground rounded-full" />}
                                    </span>
                                )}
                            </NavLink>

                            {/* Programs dropdown — immediately after About Us */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <span className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all cursor-pointer select-none">
                                        Programs <FaChevronDown size={10} className="opacity-60" />
                                    </span>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    className="!w-56 bg-gray-900/95 backdrop-blur-xl border border-white/10 shadow-2xl rounded-xl p-1"
                                    align="start"
                                    sideOffset={8}
                                >
                                    {programs.map((segment) =>
                                        segment.courses && segment.courses.length > 0 ? (
                                            <DropdownMenuSub key={segment.id}>
                                                <DropdownMenuSubTrigger className="w-full flex items-center justify-between text-gray-200 hover:text-white hover:bg-white/8 rounded-lg px-3 py-2 text-sm cursor-pointer">
                                                    {segment.title}
                                                </DropdownMenuSubTrigger>
                                                <DropdownMenuPortal>
                                                    <DropdownMenuSubContent
                                                        className="!w-72 bg-gray-900/95 backdrop-blur-xl border border-white/10 shadow-2xl rounded-xl p-1"
                                                        sideOffset={6}
                                                    >
                                                        {segment.courses.map((course) => (
                                                            <DropdownMenuItem key={course.id} asChild className="rounded-lg cursor-pointer focus:bg-white/8 focus:text-white">
                                                                <NavLink
                                                                    to={`/programs/${course.slug}`}
                                                                    className="w-full px-3 py-2 text-xs text-gray-300 hover:text-white leading-snug"
                                                                >
                                                                    {course.name}
                                                                </NavLink>
                                                            </DropdownMenuItem>
                                                        ))}
                                                    </DropdownMenuSubContent>
                                                </DropdownMenuPortal>
                                            </DropdownMenuSub>
                                        ) : (
                                            <DropdownMenuItem key={segment.id} asChild className="rounded-lg cursor-pointer focus:bg-white/8 focus:text-white">
                                                <NavLink
                                                    to={`/${segment.slug}`}
                                                    className="w-full px-3 py-2 text-sm text-gray-300 hover:text-white"
                                                >
                                                    {segment.title}
                                                </NavLink>
                                            </DropdownMenuItem>
                                        )
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Remaining links */}
                            {[
                                { to: "/placement", label: "Placements" },
                                { to: "/testimonials", label: "Testimonials" },
                                { to: "/faqs", label: "FAQs" },
                                { to: "/contact", label: "Contact" },
                            ].map(({ to, label }) => (
                                <NavLink key={to} to={to}>
                                    {({ isActive }) => (
                                        <span className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer select-none ${isActive ? "text-primary-foreground bg-primary-foreground/10" : "text-gray-300 hover:text-white hover:bg-white/5"}`}>
                                            {label}
                                            {isActive && <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary-foreground rounded-full" />}
                                        </span>
                                    )}
                                </NavLink>
                            ))}
                        </div>

                        {/* Right CTAs */}
                        <div className="hidden lg:flex items-center gap-3">
                            <Link
                                to="/contact"
                                className="px-5 py-2 text-sm font-semibold text-black bg-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                            >
                                Enroll Now
                            </Link>
                            {/* <Link
                                to="/eligibility-test"
                                className="px-5 py-2 text-sm font-semibold text-black bg-secondary-foreground rounded-lg hover:opacity-90 transition-opacity"
                            >
                                Take Test
                            </Link> */}

                            <a
  href="https://campusdrive.echobrains.in/"
  className="px-5 py-2 text-sm font-semibold text-black bg-secondary-foreground rounded-lg hover:opacity-90 transition-opacity"
>
  Take Test
</a>
                        </div>

                        {/* Mobile hamburger */}
                        <button
                            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
                            onClick={() => setMobileOpen((o) => !o)}
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
                        </button>
                    </div>

                    {/* Mobile menu */}
                    {mobileOpen && (
                        <div className="lg:hidden bg-gray-950 border-t border-white/10 px-6 py-4 space-y-1">
                            {navLinks.map(({ to, label }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    end={to === "/"}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {({ isActive }) => (
                                        <div
                                            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                                isActive
                                                    ? "text-primary-foreground bg-primary-foreground/10"
                                                    : "text-gray-300 hover:text-white hover:bg-white/5"
                                            }`}
                                        >
                                            {label}
                                        </div>
                                    )}
                                </NavLink>
                            ))}
                            <div className="pt-3 flex flex-col gap-2">
                                <Link
                                    to="/contact"
                                    onClick={() => setMobileOpen(false)}
                                    className="w-full text-center px-5 py-2.5 text-sm font-semibold text-black bg-primary-foreground rounded-lg"
                                >
                                    Enroll Now
                                </Link>
                                {/* <Link
                                    to="/eligibility-test"
                                    onClick={() => setMobileOpen(false)}
                                    className="w-full px-5 py-2.5 text-sm font-semibold text-black bg-secondary-foreground rounded-lg hover:opacity-90 transition-opacity"
                                >
                                    Take Test
                                </Link> */}

                                <a
  href="https://campusdrive.echobrains.in/"
  target="_blank"
  rel="noopener noreferrer"
  className="px-5 py-2 text-sm font-semibold text-black bg-secondary-foreground rounded-lg hover:opacity-90 transition-opacity"
>
  Take Test
</a>
                            </div>
                        </div>
                    )}
                </nav>
            </div>
        </>
    );
}
