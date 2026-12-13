import type { Language } from "@/lib/i18n/translations";

export type PackageId = "starter" | "professional" | "business" | "custom";

export type PackageInfo = {
  id: PackageId;
  name: Record<Language, string>;
  price: Record<Language, string>;
};

export const packages: PackageInfo[] = [
  {
    id: "starter",
    name: { nl: "Starter", en: "Starter", fr: "Starter" },
    price: { nl: "€199", en: "€199", fr: "199 €" },
  },
  {
    id: "professional",
    name: { nl: "Professional", en: "Professional", fr: "Professionnel" },
    price: { nl: "€399", en: "€399", fr: "399 €" },
  },
  {
    id: "business",
    name: { nl: "Business", en: "Business", fr: "Business" },
    price: { nl: "€799", en: "€799", fr: "799 €" },
  },
  {
    id: "custom",
    name: { nl: "Op Maat", en: "Custom", fr: "Sur Mesure" },
    price: {
      nl: "Prijs op aanvraag",
      en: "Price on request",
      fr: "Prix sur demande",
    },
  },
];

export function getPackageById(id: string | null | undefined): PackageInfo | undefined {
  if (!id) return undefined;
  return packages.find((pack) => pack.id === id);
}

export function formatPackageLabel(pack: PackageInfo, language: Language): string {
  return `${pack.name[language]} — ${pack.price[language]}`;
}
