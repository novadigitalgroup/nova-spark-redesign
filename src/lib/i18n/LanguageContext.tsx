import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Language } from "./translations";
import { LanguageSelector } from "@/components/LanguageSelector";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
    children,
    promptOnFirstVisit = true,
}: {
    children: ReactNode;
    promptOnFirstVisit?: boolean;
}) {
    const [language, setLanguageState] = useState<Language>("nl");
    const [showSelector, setShowSelector] = useState(false);

    const safeGet = (key: string) => {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    };

    const safeSet = (key: string, value: string) => {
        try {
            localStorage.setItem(key, value);
        } catch {
            // ignore (storage may be blocked)
        }
    };

    useEffect(() => {
        const savedLang = safeGet("language");
        const hasVisited = safeGet("hasVisitedBefore");

        if (savedLang === "nl" || savedLang === "en" || savedLang === "fr") {
            setLanguageState(savedLang);
            setShowSelector(false);
            return;
        }

        // Als user al eerder is geweest, niet opnieuw vragen
        if (hasVisited === "true") {
            setShowSelector(false);
            return;
        }

        // Eerste bezoek → toon selector
        setShowSelector(promptOnFirstVisit);
    }, [promptOnFirstVisit]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        safeSet("language", lang);
        safeSet("hasVisitedBefore", "true");
    };

    const handleLanguageSelect = (lang: Language) => {
        setLanguage(lang);
        setShowSelector(false);
    };

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage }}>
            <LanguageSelector open={showSelector} onSelect={handleLanguageSelect} />
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage(): LanguageContextType {
    const context = useContext(LanguageContext);

    if (!context) {
        if (import.meta.env.DEV) {
            console.warn("useLanguage used outside LanguageProvider; falling back to nl.");
        }
        return {
            language: "nl",
            setLanguage: () => { },
        };
    }
    return context;
}