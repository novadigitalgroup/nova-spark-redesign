import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import { Languages } from "lucide-react";

export function LanguageDropdown({ buttonClassName = "" }: { buttonClassName?: string }) {
    const { language, setLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [menuPos, setMenuPos] = useState<{ top: number; right: number } | null>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    const languages = [
        { value: "nl" as const, label: "Nederlands", flag: "🇳🇱" },
        { value: "en" as const, label: "English", flag: "🇬🇧" },
        { value: "fr" as const, label: "Français", flag: "🇫🇷" },
    ];

    const currentLanguage = languages.find((l) => l.value === language) || languages[0];

    useEffect(() => {
        if (!isOpen) return;

        const updatePosition = () => {
            const rect = buttonRef.current?.getBoundingClientRect();
            if (!rect) return;
            setMenuPos({
                top: rect.bottom + 8,
                right: window.innerWidth - rect.right,
            });
        };

        updatePosition();
        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, true);
        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition, true);
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen]);

    const menu =
        isOpen &&
        menuPos &&
        createPortal(
            <>
                <div className="fixed inset-0 z-[100000]" onClick={() => setIsOpen(false)} />
                <div
                    className="fixed z-[100001] w-48 overflow-hidden rounded-lg border border-border bg-background shadow-lg"
                    style={{ top: menuPos.top, right: menuPos.right }}
                    role="listbox"
                    aria-label="Language"
                >
                    {languages.map(({ value, label, flag }) => (
                        <button
                            key={value}
                            type="button"
                            role="option"
                            aria-selected={language === value}
                            onClick={() => {
                                setLanguage(value);
                                setIsOpen(false);
                            }}
                            className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors ${
                                language === value
                                    ? "bg-primary/10 text-primary"
                                    : "text-foreground hover:bg-secondary/50"
                            }`}
                        >
                            <span className="text-lg">{flag}</span>
                            <span>{label}</span>
                            {language === value && (
                                <svg className="ml-auto h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            )}
                        </button>
                    ))}
                </div>
            </>,
            document.body
        );

    return (
        <div className={cn("relative", buttonClassName.includes("h-full") && "h-full")}>
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/50 hover:text-foreground",
                    buttonClassName
                )}
            >
                <Languages className="h-4 w-4" />
                <span className="uppercase">{currentLanguage.value}</span>
                <svg
                    className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {menu}
        </div>
    );
}
