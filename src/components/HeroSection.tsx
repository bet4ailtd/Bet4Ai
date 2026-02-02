import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowRight, ChevronDown } from 'lucide-react';
import stadiumHero from '@/assets/stadium-hero.jpg';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="overview" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={stadiumHero}
          alt="Football stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm text-muted-foreground">Advanced Football Analytics Platform</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display mb-6 animate-fade-in-up">
          <span className="gradient-text">{t('hero.title')}</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12 animate-fade-in-delay-1">
          {t('hero.subtitle')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay-2">
          <a
            href="https://t.me/bet4ai_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center gap-2 group"
          >
            {t('hero.cta.primary')}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#analytics"
            className="btn-secondary flex items-center gap-2"
          >
            {t('hero.cta.secondary')}
          </a>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 animate-fade-in-delay-3">
          {[
            { value: '25+', label: 'Analytics Metrics' },
            { value: '99.9%', label: 'Uptime' },
            { value: '150+', label: 'Features per Match' },
            { value: '24/7', label: 'Real-time Updates' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text-gold mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#analytics" className="text-muted-foreground hover:text-foreground transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  );
}
