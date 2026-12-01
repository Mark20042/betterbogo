import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fil', name: 'Filipino', flag: '🇵🇭' },
  { code: 'ceb', name: 'Cebuano / Bisaya', flag: '🇵🇭' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
  };

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 border border-ed-rule px-3 py-2 text-sm font-medium text-ed-ink-2 transition-colors hover:border-ed-navy hover:bg-ed-navy-tint hover:text-ed-navy">
        <Globe size={16} />
        <span>{languages.find(lang => lang.code === i18n.language)?.flag}</span>
        <span className="hidden sm:inline">
          {languages.find(lang => lang.code === i18n.language)?.name}
        </span>
      </button>

      <div className="invisible absolute right-0 z-50 mt-2 w-48 border border-ed-rule bg-ed-paper opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
        <div className="py-1">
          {languages.map(language => (
            <button
              key={language.code}
              onClick={() => changeLanguage(language.code)}
              className={`flex w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors hover:bg-ed-navy-tint hover:text-ed-navy ${
                i18n.language === language.code
                  ? 'bg-ed-navy-tint font-medium text-ed-navy'
                  : 'text-ed-ink-2'
              }`}
            >
              <span>{language.flag}</span>
              <span>{language.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
