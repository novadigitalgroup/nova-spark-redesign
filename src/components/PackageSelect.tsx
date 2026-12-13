import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import { formatPackageLabel, packages, type PackageId } from "@/data/packages";

type PackageSelectProps = {
  value: PackageId | "";
  onChange: (value: PackageId | "") => void;
  id?: string;
};

export function PackageSelect({ value, onChange, id }: PackageSelectProps) {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number; width: number } | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const noneLabel =
    language === "nl"
      ? "Nog niet gekozen / weet ik niet"
      : language === "fr"
        ? "Pas encore choisi / je ne sais pas"
        : "Not chosen yet / not sure";

  const selected = packages.find((pack) => pack.id === value);
  const label = selected ? formatPackageLabel(selected, language) : noneLabel;

  useEffect(() => {
    if (!open) return;

    const updatePosition = () => {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (!rect) return;
      setMenuPos({
        top: rect.bottom + 6,
        left: rect.left,
        width: rect.width,
      });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const options: { id: PackageId | ""; label: string }[] = [
    { id: "", label: noneLabel },
    ...packages.map((pack) => ({
      id: pack.id,
      label: formatPackageLabel(pack, language),
    })),
  ];

  const menu =
    open &&
    menuPos &&
    createPortal(
      <>
        <div
          className="fixed inset-0 z-[100050]"
          onMouseDown={(e) => {
            e.preventDefault();
            setOpen(false);
          }}
        />
        <div
          id={listId}
          role="listbox"
          className="fixed z-[100051] overflow-hidden rounded-md border border-border bg-background shadow-lg"
          style={{ top: menuPos.top, left: menuPos.left, width: menuPos.width }}
          onMouseDown={(e) => e.stopPropagation()}
        >
          {options.map((option) => {
            const isActive = option.id === value;
            return (
              <button
                key={option.id || "none"}
                type="button"
                role="option"
                aria-selected={isActive}
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onChange(option.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-muted/60"
                )}
              >
                <span className="flex-1">{option.label}</span>
                {isActive && <Check className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      </>,
      document.body
    );

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        className={cn(
          "flex h-12 w-full items-center justify-between rounded-md border border-border bg-muted/30 px-4 text-left text-sm text-foreground transition-all",
          "hover:bg-muted/50 focus-visible:border-primary/50 focus-visible:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
        )}
      >
        <span className={cn("truncate", !selected && "text-muted-foreground")}>{label}</span>
        <ChevronDown className={cn("ml-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      {menu}
    </div>
  );
}
