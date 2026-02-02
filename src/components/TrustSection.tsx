import { useLanguage } from '@/contexts/LanguageContext';
import { CheckCircle, FileText, Shield, AlertTriangle, TrendingUp, Target, Activity, Zap, Calendar, MapPin, Users, BarChart3 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const trustPoints = [
  { key: 'method', icon: <CheckCircle className="w-6 h-6" /> },
  { key: 'transparent', icon: <FileText className="w-6 h-6" /> },
  { key: 'responsible', icon: <Shield className="w-6 h-6" /> },
];

export default function TrustSection() {
  const { t } = useLanguage();

  return (
    <section id="trust" className="section-luxury">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">{t('trust.title')}</h2>
          <p className="section-subtitle">{t('trust.subtitle')}</p>
        </div>

        {/* Trust Points */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {trustPoints.map((point) => (
            <div key={point.key} className="metric-card text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                {point.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4">
                {t(`trust.${point.key}.title`)}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(`trust.${point.key}.desc`)}
              </p>
            </div>
          ))}
        </div>

        {/* Premium Sample Report */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Glow effect behind card */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 blur-3xl opacity-30" />
            
            <Card className="relative border-0 bg-gradient-to-br from-card via-card to-muted/20 shadow-2xl overflow-hidden">
              {/* Report Header */}
              <div className="relative bg-gradient-to-r from-primary/10 via-transparent to-accent/10 border-b border-border">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
                <div className="relative px-6 md:px-8 py-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-cyan-glow flex items-center justify-center shadow-lg shadow-primary/30">
                        <BarChart3 className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl font-bold font-display">{t('trust.sample.title')}</h3>
                        <p className="text-sm text-muted-foreground">{t('trust.sample.date')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
                      <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                      <span className="text-sm font-medium text-accent">AI Analysis Complete</span>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 md:p-8">
                {/* Match Info Banner */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-8 p-4 rounded-2xl bg-muted/30 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-sm font-bold">ARS</span>
                    </div>
                    <span className="font-semibold">Arsenal</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Premier League</span>
                    <span className="text-2xl font-bold text-primary">VS</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold">Man City</span>
                    <div className="w-10 h-10 rounded-full bg-cyan-glow/20 flex items-center justify-center">
                      <span className="text-sm font-bold">MCI</span>
                    </div>
                  </div>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-primary" />
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">xG Diff</span>
                    </div>
                    <p className="text-2xl font-bold text-primary">+0.42</p>
                    <p className="text-xs text-muted-foreground">Home advantage</p>
                  </div>
                  <div className="p-4 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-accent" />
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">EV Score</span>
                    </div>
                    <p className="text-2xl font-bold text-accent">1.18</p>
                    <p className="text-xs text-muted-foreground">Above threshold</p>
                  </div>
                  <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-glow/10 to-cyan-glow/5 border border-cyan-glow/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-cyan-glow" />
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">Form</span>
                    </div>
                    <p className="text-2xl font-bold text-cyan-glow">W-W-D</p>
                    <p className="text-xs text-muted-foreground">Last 3 matches</p>
                  </div>
                  <div className="p-4 rounded-xl bg-gradient-to-br from-muted to-muted/50 border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-foreground" />
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">Momentum</span>
                    </div>
                    <p className="text-2xl font-bold">High</p>
                    <p className="text-xs text-muted-foreground">+12% vs avg</p>
                  </div>
                </div>

                {/* AI Insight Box */}
                <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-muted/50 to-muted/30 border border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-2">AI-Generated Insight</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {t('trust.sample.insight')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Confidence & Safety Meters */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {/* Model Confidence */}
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent border border-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-primary" />
                        <span className="font-medium">{t('trust.sample.confidence')}</span>
                      </div>
                      <span className="text-2xl font-bold text-primary">72%</span>
                    </div>
                    <Progress value={72} className="h-3 bg-muted" />
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                      <span>{t('trust.sample.low')}</span>
                      <span>{t('trust.sample.moderate')}</span>
                      <span>{t('trust.sample.high')}</span>
                      <span>{t('trust.sample.veryHigh')}</span>
                    </div>
                  </div>

                  {/* Safety Score */}
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-green-500/5 to-transparent border border-green-500/20">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-green-500" />
                        <span className="font-medium">{t('trust.sample.safety')}</span>
                      </div>
                      <span className="text-2xl font-bold text-green-500">82/100</span>
                    </div>
                    <Progress value={82} className="h-3 bg-muted [&>div]:bg-green-500" />
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                      <span>{t('trust.sample.risky')}</span>
                      <span>{t('trust.sample.normal')}</span>
                      <span>{t('trust.sample.safe')}</span>
                      <span>{t('trust.sample.verySafe')}</span>
                    </div>
                  </div>
                </div>

                {/* Probability Rating */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {/* Estimated Probability */}
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent border border-accent/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-accent" />
                      <span className="text-sm text-muted-foreground">{t('trust.sample.probability')}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-accent">63.70%</span>
                      <span className="px-3 py-1.5 rounded-full bg-green-500/20 text-green-500 text-sm font-semibold">
                        {t('trust.sample.probRating.good')}
                      </span>
                    </div>
                  </div>

                  {/* Value Level */}
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-glow/5 to-transparent border border-cyan-glow/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-cyan-glow" />
                      <span className="text-sm text-muted-foreground">{t('trust.sample.valueLevel')}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-cyan-glow">1.18</span>
                      <span className="px-3 py-1.5 rounded-full bg-cyan-glow/20 text-cyan-glow text-sm font-semibold">
                        {t('trust.sample.probRating.veryGood')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Data Sources */}
                <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>Last 10 H2H</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>Venue Analysis</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />
                    <span>Squad Data</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 text-xs text-muted-foreground">
                    <BarChart3 className="w-3 h-3" />
                    <span>50+ Metrics</span>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/20">
                  <AlertTriangle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground italic">
                    {t('trust.sample.note')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
