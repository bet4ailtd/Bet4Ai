import { useState, useRef, useEffect } from 'react';
import { useLanguage, languages } from '@/contexts/LanguageContext';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import logo from '@/assets/bet4ai-logo.png';

const navLinks = [
  { key: 'nav.overview', href: '#overview' },
  { key: 'nav.analytics', href: '#analytics' },
  { key: 'nav.metrics', href: '#metrics' },
  { key: 'nav.howItWorks', href: '#how-it-works' },
  { key: 'nav.contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = languages.find(l => l.code === language);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <img src={logo} alt="Bet4AI" className="h-10 sm:h-12 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="nav-link"
              >
                {t(link.key)}
              </a>
            ))}
          </div>

          {/* Language Switcher + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors border border-border/50 hover:border-primary/50"
              >
                <Globe className="w-4 h-4" />
                <span>{currentLang?.label}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-2 py-2 min-w-[160px] glass-card rounded-lg shadow-lg border border-border/50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangOpen(false);
                      }}
                      className={`flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        language === lang.code
                          ? 'text-primary bg-primary/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                    >
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Button */}
            <a
              href="https://t.me/bet4ai_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm px-6 py-2"
            >
              {t('hero.cta.primary')}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="nav-link text-base py-2"
                >
                  {t(link.key)}
                </a>
              ))}
              
              {/* Language Switcher Mobile - Dropdown style */}
              <div className="pt-4 border-t border-border">
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMobileLangOpen(!mobileLangOpen);
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors border border-border/50 w-full justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      <span>{currentLang?.label}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileLangOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileLangOpen && (
                    <div className="mt-2 py-2 glass-card rounded-lg shadow-lg border border-border/50">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={(e) => {
                            e.stopPropagation();
                            setLanguage(lang.code);
                            setMobileLangOpen(false);
                          }}
                          className={`flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm transition-colors ${
                            language === lang.code
                              ? 'text-primary bg-primary/10'
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                          }`}
                        >
                          <span>{lang.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* CTA Button Mobile */}
              <a
                href="https://t.me/bet4ai_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center mt-4"
              >
                {t('hero.cta.primary')}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
