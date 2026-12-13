import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { Language } from "@/lib/i18n/translations";

interface LanguageSelectorProps {
    open: boolean;
    onSelect: (lang: Language) => void;
}

export function LanguageSelector({ open, onSelect }: LanguageSelectorProps) {
    useEffect(() => {
        if (!open) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [open]);

    if (!open || typeof document === "undefined") return null;

    return createPortal(
        <div
            className="fixed inset-0 z-[100000] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="language-selector-title"
        >
            <div className="w-full max-w-md rounded-lg border border-border/50 bg-background p-6 shadow-2xl animate-scale-in sm:p-8">
                <div className="flex flex-col items-center gap-4 sm:gap-6">
                    <div className="flex items-center gap-2 text-primary">
                        <Globe className="h-7 w-7 sm:h-8 sm:w-8" />
                    </div>

                    <div className="space-y-1.5 text-center sm:space-y-2">
                        <h2 id="language-selector-title" className="text-lg font-semibold text-foreground sm:text-xl">
                            Kies je taal / Choose your language / Choisissez votre langue
                        </h2>
                        <p className="text-xs text-muted-foreground sm:text-sm">
                            Selecteer je voorkeurstaal / Select your preferred language / Sélectionnez votre langue préférée
                        </p>
                    </div>

                    <div className="mt-2 flex w-full flex-col gap-3">
                        <Button type="button" onClick={() => onSelect("nl")} className="w-full gap-2" size="lg">
                            🇳🇱 Nederlands
                        </Button>
                        <Button type="button" onClick={() => onSelect("en")} variant="outline" className="w-full gap-2" size="lg">
                            🇬🇧 English
                        </Button>
                        <Button type="button" onClick={() => onSelect("fr")} variant="outline" className="w-full gap-2" size="lg">
                            🇫🇷 Français
                        </Button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}