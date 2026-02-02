import { useLanguage } from '@/contexts/LanguageContext';
import {
  Target,
  Shield,
  TrendingUp,
  Award,
  Crosshair,
  BarChart3,
  Percent,
  Zap,
  Map,
  Users,
  ArrowUpRight,
  Timer,
  Shuffle,
  Activity,
  Navigation,
  Sword,
  Wind,
  AlertTriangle,
  Heart,
  Flame,
  Gauge,
  Home,
  UserCheck,
} from 'lucide-react';
import { ReactNode } from 'react';

interface Metric {
  nameKey: string;
  descKey: string;
  icon: ReactNode;
  category: string;
}

const metrics: Metric[] = [
  { nameKey: 'metric.xg.name', descKey: 'metric.xg.desc', icon: <Target className="w-6 h-6" />, category: 'Attacking' },
  { nameKey: 'metric.xga.name', descKey: 'metric.xga.desc', icon: <Shield className="w-6 h-6" />, category: 'Defending' },
  { nameKey: 'metric.xgd.name', descKey: 'metric.xgd.desc', icon: <TrendingUp className="w-6 h-6" />, category: 'Overall' },
  { nameKey: 'metric.xpts.name', descKey: 'metric.xpts.desc', icon: <Award className="w-6 h-6" />, category: 'Overall' },
  { nameKey: 'metric.npxg.name', descKey: 'metric.npxg.desc', icon: <Crosshair className="w-6 h-6" />, category: 'Attacking' },
  { nameKey: 'metric.shotQuality.name', descKey: 'metric.shotQuality.desc', icon: <BarChart3 className="w-6 h-6" />, category: 'Attacking' },
  { nameKey: 'metric.shotVolume.name', descKey: 'metric.shotVolume.desc', icon: <Zap className="w-6 h-6" />, category: 'Attacking' },
  { nameKey: 'metric.sot.name', descKey: 'metric.sot.desc', icon: <Percent className="w-6 h-6" />, category: 'Attacking' },
  { nameKey: 'metric.bigChances.name', descKey: 'metric.bigChances.desc', icon: <Target className="w-6 h-6" />, category: 'Attacking' },
  { nameKey: 'metric.fieldTilt.name', descKey: 'metric.fieldTilt.desc', icon: <Map className="w-6 h-6" />, category: 'Possession' },
  { nameKey: 'metric.ppda.name', descKey: 'metric.ppda.desc', icon: <Users className="w-6 h-6" />, category: 'Pressing' },
  { nameKey: 'metric.highTurnovers.name', descKey: 'metric.highTurnovers.desc', icon: <ArrowUpRight className="w-6 h-6" />, category: 'Pressing' },
  { nameKey: 'metric.setPieceXg.name', descKey: 'metric.setPieceXg.desc', icon: <Timer className="w-6 h-6" />, category: 'Set Pieces' },
  { nameKey: 'metric.transitionThreat.name', descKey: 'metric.transitionThreat.desc', icon: <Shuffle className="w-6 h-6" />, category: 'Transition' },
  { nameKey: 'metric.possessionValue.name', descKey: 'metric.possessionValue.desc', icon: <Activity className="w-6 h-6" />, category: 'Possession' },
  { nameKey: 'metric.passAccuracy.name', descKey: 'metric.passAccuracy.desc', icon: <Navigation className="w-6 h-6" />, category: 'Passing' },
  { nameKey: 'metric.progressivePasses.name', descKey: 'metric.progressivePasses.desc', icon: <ArrowUpRight className="w-6 h-6" />, category: 'Passing' },
  { nameKey: 'metric.finalThird.name', descKey: 'metric.finalThird.desc', icon: <Map className="w-6 h-6" />, category: 'Attacking' },
  { nameKey: 'metric.duels.name', descKey: 'metric.duels.desc', icon: <Sword className="w-6 h-6" />, category: 'Physical' },
  { nameKey: 'metric.aerials.name', descKey: 'metric.aerials.desc', icon: <Wind className="w-6 h-6" />, category: 'Physical' },
  { nameKey: 'metric.foulRate.name', descKey: 'metric.foulRate.desc', icon: <AlertTriangle className="w-6 h-6" />, category: 'Discipline' },
  { nameKey: 'metric.cardRisk.name', descKey: 'metric.cardRisk.desc', icon: <AlertTriangle className="w-6 h-6" />, category: 'Discipline' },
  { nameKey: 'metric.injury.name', descKey: 'metric.injury.desc', icon: <Heart className="w-6 h-6" />, category: 'Squad' },
  { nameKey: 'metric.fatigue.name', descKey: 'metric.fatigue.desc', icon: <Flame className="w-6 h-6" />, category: 'Squad' },
  { nameKey: 'metric.momentum.name', descKey: 'metric.momentum.desc', icon: <Gauge className="w-6 h-6" />, category: 'Live' },
  { nameKey: 'metric.homeAway.name', descKey: 'metric.homeAway.desc', icon: <Home className="w-6 h-6" />, category: 'Context' },
  { nameKey: 'metric.referee.name', descKey: 'metric.referee.desc', icon: <UserCheck className="w-6 h-6" />, category: 'Context' },
];

export default function MetricsSection() {
  const { t } = useLanguage();

  return (
    <section id="metrics" className="section-luxury">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">{t('metrics.title')}</h2>
          <p className="section-subtitle">{t('metrics.subtitle')}</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {metrics.map((metric) => (
            <div key={metric.nameKey} className="metric-card group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {metric.icon}
                </div>
                <div className="flex-1">
                  <span className="text-xs text-accent uppercase tracking-wide font-medium">
                    {metric.category}
                  </span>
                  <h3 className="font-semibold mt-1 mb-2 leading-tight">
                    {t(metric.nameKey)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(metric.descKey)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
