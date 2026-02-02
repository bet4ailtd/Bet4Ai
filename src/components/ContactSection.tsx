import { useLanguage } from '@/contexts/LanguageContext';
import { Send, ArrowRight, MessageCircle, Zap, Clock, Headphones } from 'lucide-react';

export default function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="section-luxury">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Header */}
        <h2 className="section-title mb-4">{t('contact.title')}</h2>
        <p className="section-subtitle mb-12">{t('contact.subtitle')}</p>

        {/* Contact Card */}
        <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative z-10">
            {/* Telegram Icon */}
            <div className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-primary to-cyan-glow flex items-center justify-center shadow-lg glow-cyan">
              <Send className="w-10 h-10 text-primary-foreground" />
            </div>

            {/* Handle */}
            <div className="mb-8">
              <span className="text-sm text-muted-foreground uppercase tracking-wide">
                {t('contact.telegram')}
              </span>
              <h3 className="text-3xl font-bold gradient-text mt-2">
                {t('contact.handle')}
              </h3>
            </div>

            {/* CTA Button */}
            <a
              href="https://t.me/bet4ai_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 group"
            >
              {t('contact.cta')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Customer Support - Separate line below CTA */}
            <div className="mt-6 mb-8">
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-muted/30 border border-border/50">
                <Headphones className="w-5 h-5 text-primary" />
                <span className="text-foreground font-medium">
                  {t('contact.support')}: <a href="https://t.me/Bet4Ai_Support" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">@Bet4Ai_Support</a>
                </span>
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>{t('contact.instantResponses')}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-primary" />
                <span>{t('contact.premiumAnalytics')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
