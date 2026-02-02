import { useLanguage } from '@/contexts/LanguageContext';
import { Database, Cog, Layers, BarChart2, Lightbulb, Info, Target } from 'lucide-react';

const steps = [
  { key: 'step1', icon: <Database className="w-8 h-8" /> },
  { key: 'step2', icon: <Cog className="w-8 h-8" /> },
  { key: 'step3', icon: <Layers className="w-8 h-8" /> },
  { key: 'step4', icon: <BarChart2 className="w-8 h-8" /> },
  { key: 'step5', icon: <Lightbulb className="w-8 h-8" /> },
];

export default function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="section-luxury bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">{t('how.title')}</h2>
          <p className="section-subtitle">{t('how.subtitle')}</p>
        </div>

        {/* Pipeline Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 mb-20">
            {steps.map((step, index) => (
              <div key={step.key} className="relative text-center">
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center z-10">
                  {index + 1}
                </div>
                
                {/* Icon */}
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  {step.icon}
                </div>
                
                {/* Content */}
                <h3 className="font-semibold mb-3">{t(`how.${step.key}.title`)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(`how.${step.key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Concept Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* EV Card */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-accent/20 text-accent">
                <Info className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold">{t('how.ev.title')}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('how.ev.desc')}
            </p>
          </div>

          {/* Kelly Card */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/20 text-primary">
                <BarChart2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold">{t('how.kelly.title')}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('how.kelly.desc')}
            </p>
          </div>

          {/* pwin Card */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-green-500/20 text-green-500">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold">{t('how.pwin.title')}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('how.pwin.desc')}
            </p>
          </div>

          {/* PA Score Card */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-500">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold">{t('how.pascore.title')}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('how.pascore.desc')}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground">STI</span>
              <span className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground">MMI</span>
              <span className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground">BAS</span>
              <span className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground">GPS</span>
            </div>
          </div>
        </div>

        {/* Feature Detail */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            {t('how.step2.detail')}
          </p>
        </div>
      </div>
    </section>
  );
}
