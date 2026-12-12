import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { FlowHoverButton } from "@/components/ui/flow-hover-button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { CurtainThemeToggle } from "@/components/ui/curtain-theme-toggle";
import { LanguageDropdown } from "@/components/LanguageDropdown";
import { ServicesDropdown } from "@/components/ServicesDropdown";
import { translations } from "@/lib/i18n/translations";
import codevioLogo from "@/components/codevio-logo.png";
import codevioLogoDark from "@/components/codevio-logo.darkmode.png";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const location = useLocation();
    const { language } = useLanguage();
    const navListRef = useRef<HTMLDivElement>(null);
    const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
    const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

    const t = translations.nav;

    const navLinks = [
        { href: "/", label: t.home[language] },
        { href: "/work", label: t.work[language] },
        { href: "/services", label: t.services[language] },
        { href: "/pricing", label: t.pricing[language] },
        { href: "/why", label: t.why[language] },
        { href: "/about", label: t.about[language] },
        { href: "/contact", label: t.contact[language] },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const checkDarkMode = () => {
            setIsDark(document.documentElement.classList.contains("dark"));
        };
        checkDarkMode();
        const observer = new MutationObserver(checkDarkMode);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
        return () => observer.disconnect();
    }, []);

    const measureIndicator = useCallback(() => {
        const list = navListRef.current;
        const active = navLinks.find((link) => link.href === location.pathname);
        const el = active ? linkRefs.current[active.href] : null;
        if (!list || !el) {
            setIndicator(null);
            return;
        }
        const listBox = list.getBoundingClientRect();
        const box = el.getBoundingClientRect();
        setIndicator({ left: box.left - listBox.left, width: box.width });
    }, [location.pathname, language]);

    useLayoutEffect(() => {
        measureIndicator();
    }, [measureIndicator]);

    useEffect(() => {
        const list = navListRef.current;
        if (!list) return;
        const observer = new ResizeObserver(measureIndicator);
        observer.observe(list);
        window.addEventListener("resize", measureIndicator);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", measureIndicator);
        };
    }, [measureIndicator]);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [isMobileMenuOpen]);

    // ── Mobile Menu (rendered via Portal on document.body) ──────
    const mobileMenu = createPortal(
        <div
            className={`lg:hidden fixed inset-0 z-[9998] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                isMobileMenuOpen
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
            }`}
            style={{ backgroundColor: "hsl(var(--background))" }}
        >
            <div className="flex flex-col justify-between h-full pt-24 pb-8 px-6">
                {/* Links */}
                <div className="flex flex-col gap-1">
                    {navLinks.map((link, i) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`group flex items-center gap-4 py-3 px-4 rounded-xl transition-all duration-300 ${
                                location.pathname === link.href
                                    ? "bg-primary text-primary-foreground"
                                    : "text-foreground hover:bg-muted/50"
                            }`}
                            style={{
                                transform: isMobileMenuOpen ? "translateX(0)" : "translateX(-30px)",
                                opacity: isMobileMenuOpen ? 1 : 0,
                                transition: `transform 0.4s cubic-bezier(0.76, 0, 0.24, 1) ${i * 60 + 100}ms, opacity 0.4s ease ${i * 60 + 100}ms`,
                            }}
                        >
                            <span className={`text-xs font-bold tabular-nums w-6 ${
                                location.pathname === link.href ? "text-primary-foreground/50" : "text-primary/50"
                            }`}>
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="text-xl font-semibold tracking-tight">
                                {link.label}
                            </span>
                            {location.pathname === link.href && (
                                <ArrowRight className="h-4 w-4 ml-auto opacity-60" />
                            )}
                        </Link>
                    ))}
                </div>

                {/* Bottom section */}
                <div
                    className="space-y-5"
                    style={{
                        transform: isMobileMenuOpen ? "translateY(0)" : "translateY(20px)",
                        opacity: isMobileMenuOpen ? 1 : 0,
                        transition: "transform 0.5s cubic-bezier(0.76, 0, 0.24, 1) 0.35s, opacity 0.5s ease 0.35s",
                    }}
                >
                    <div className="border-t border-border/30 pt-5 flex items-center justify-between">
                        <div className="flex items-center border border-border/50 rounded-lg">
                            <CurtainThemeToggle buttonSize={38} duration={600} />
                            <div className="w-px h-5 bg-border/50" />
                            <LanguageDropdown />
                        </div>
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            {language === "nl" ? "Beschikbaar" : language === "fr" ? "Disponible" : "Available"}
                        </span>
                    </div>
                    <FlowHoverButton asChild size="lg" variant="default" className="w-full">
                        <Link to="/contact">
                            {t.startProject[language]}
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </FlowHoverButton>
                </div>
            </div>
        </div>,
        document.body
    );

    return (
        <>
            {mobileMenu}
            <header className="fixed inset-x-3 top-3 z-[9999] md:inset-x-5">
                <nav
                    className={`relative mx-auto flex h-[68px] max-w-[1400px] items-center justify-between rounded-lg border px-3 backdrop-blur-xl transition-shadow md:px-4 ${
                        isDark
                            ? isScrolled
                                ? "border-border/70 bg-background/95 shadow-md"
                                : "border-border/70 bg-background/85 shadow-[0_10px_30px_-16px_rgba(0,0,0,0.55)]"
                            : "border-foreground/15 bg-white shadow-[0_10px_28px_-14px_rgba(15,23,42,0.22)]"
                    }`}
                >
                    <Link to="/" className="hover:opacity-70 transition-opacity">
                        <img src={isDark ? codevioLogoDark : codevioLogo} alt="Codevio" className="h-10 w-auto" />
                    </Link>

                    {/* Desktop Navigation */}
                    <div ref={navListRef} className="relative hidden h-9 items-center gap-1 lg:flex">
                        {indicator && (
                            <span
                                aria-hidden
                                className="pointer-events-none absolute left-0 top-0 z-0 h-9 rounded-lg bg-primary"
                                style={{
                                    width: indicator.width,
                                    transform: `translateX(${indicator.left}px)`,
                                    transition: "transform 450ms cubic-bezier(0.22, 1, 0.36, 1), width 450ms cubic-bezier(0.22, 1, 0.36, 1)",
                                }}
                            />
                        )}
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.href;
                            const itemClass = `relative z-10 inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium leading-5 transition-colors duration-300 ${
                                isActive ? "text-primary-foreground" : "text-foreground/75 hover:text-foreground dark:text-muted-foreground dark:hover:text-foreground"
                            }`;

                            if (link.href === "/services") {
                                return (
                                    <ServicesDropdown
                                        key={link.href}
                                        isActive={isActive}
                                        linkRef={(node) => {
                                            linkRefs.current[link.href] = node;
                                        }}
                                    >
                                        {link.label}
                                    </ServicesDropdown>
                                );
                            }

                            return (
                                <Link
                                    key={link.href}
                                    to={link.href}
                                    ref={(node) => {
                                        linkRefs.current[link.href] = node;
                                    }}
                                    className={itemClass}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="hidden lg:flex items-center gap-4">
                        <div className="flex h-9 items-stretch overflow-hidden rounded-lg border border-foreground/15 dark:border-border/50">
                            <CurtainThemeToggle buttonSize={34} duration={600} />
                            <div className="h-4 w-px self-center bg-foreground/15 dark:bg-border/50" />
                            <LanguageDropdown buttonClassName="h-full py-0 text-foreground/75 dark:text-muted-foreground" />
                        </div>
                        <FlowHoverButton asChild variant="default" className="h-9 border-primary/55 px-4 py-0 text-sm font-medium hover:scale-100 dark:border-primary/40">
                            <Link to="/contact">{t.startProject[language]}</Link>
                        </FlowHoverButton>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted/50 transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <div className="relative w-5 h-4">
                            <span className={`absolute left-0 w-full h-[2px] bg-foreground rounded-full transition-all duration-300 ${isMobileMenuOpen ? "top-[7px] rotate-45" : "top-0"}`} />
                            <span className={`absolute left-0 w-full h-[2px] bg-foreground rounded-full transition-all duration-300 top-[7px] ${isMobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100"}`} />
                            <span className={`absolute left-0 w-full h-[2px] bg-foreground rounded-full transition-all duration-300 ${isMobileMenuOpen ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
                        </div>
                    </button>
                </nav>
            </header>
        </>
    );
}