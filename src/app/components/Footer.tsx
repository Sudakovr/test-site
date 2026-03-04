import { useLanguage, translations } from "../lib/translations";

export function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;

  return (
    <footer className="border-t border-gray-200 py-12 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center text-gray-600">
        <p className="text-sm">
          {t.copyright}
        </p>
        <p className="text-xs mt-2">
          {t.subtitle}
        </p>
      </div>
    </footer>
  );
}
