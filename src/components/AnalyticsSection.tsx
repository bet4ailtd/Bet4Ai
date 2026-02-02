import { useLanguage } from '@/contexts/LanguageContext';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

// Sample data for demonstration
const kpiData = [
  { key: 'kpi.xg', value: '1.87', trend: 'up' },
  { key: 'kpi.xga', value: '0.92', trend: 'down' },
  { key: 'kpi.xpts', value: '2.14', trend: 'up' },
  { key: 'kpi.evScore', value: '+0.23', trend: 'up', highlight: true },
  { key: 'kpi.aiConfidence', value: '78%', trend: 'neutral', highlight: true },
  { key: 'kpi.ppda', value: '7.8', trend: 'up' },
  { key: 'kpi.sotPercent', value: '42%', trend: 'up' },
  { key: 'kpi.setPiece', value: 'High', trend: 'up' },
  { key: 'kpi.cardRisk', value: 'Medium', trend: 'neutral' },
];

const comparisonData = [
  { metric: 'xG per 90', teamA: '1.87', teamB: '1.42', avg: '1.35' },
  { metric: 'xGA per 90', teamA: '0.92', teamB: '1.18', avg: '1.35' },
  { metric: 'Possession %', teamA: '58%', teamB: '52%', avg: '50%' },
  { metric: 'PPDA', teamA: '7.8', teamB: '11.2', avg: '10.5' },
  { metric: 'Big Chances', teamA: '3.2', teamB: '2.1', avg: '2.4' },
  { metric: 'Field Tilt', teamA: '62%', teamB: '48%', avg: '50%' },
];

const xgTrendData = [
  { match: 1, xg: 1.2, xga: 0.8 },
  { match: 2, xg: 2.1, xga: 1.1 },
  { match: 3, xg: 1.6, xga: 0.5 },
  { match: 4, xg: 0.9, xga: 1.4 },
  { match: 5, xg: 1.87, xga: 0.92 },
];

const formData = ['W', 'W', 'D', 'W', 'W'];

export default function AnalyticsSection() {
  const { t } = useLanguage();

  const TrendIcon = ({ trend }: { trend: string }) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-emerald-500" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  return (
    <section id="analytics" className="section-luxury bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">{t('analytics.title')}</h2>
          <p className="section-subtitle">{t('analytics.subtitle')}</p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3 mb-12">
          {kpiData.map((kpi) => (
            <div
              key={kpi.key}
              className={`kpi-tile ${kpi.highlight ? 'border-primary/30' : ''}`}
            >
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendIcon trend={kpi.trend} />
              </div>
              <div className={`text-xl font-bold ${kpi.highlight ? 'text-primary' : ''}`}>
                {kpi.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{t(kpi.key)}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Comparison Table */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-6">{t('analytics.comparison')}</h3>
            <div className="overflow-x-auto">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th className="text-primary">{t('analytics.teamA')}</th>
                    <th>{t('analytics.teamB')}</th>
                    <th className="text-muted-foreground">{t('analytics.leagueAvg')}</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row) => (
                    <tr key={row.metric}>
                      <td className="font-medium">{row.metric}</td>
                      <td className="text-primary font-semibold">{row.teamA}</td>
                      <td>{row.teamB}</td>
                      <td className="text-muted-foreground">{row.avg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Charts */}
          <div className="space-y-6">
            {/* xG Trend Chart */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">{t('analytics.xgTrend')}</h3>
              <div className="h-40 flex items-end justify-between gap-2">
                {xgTrendData.map((data, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div className="relative w-full flex flex-col items-center gap-1">
                      {/* xG Bar */}
                      <div
                        className="w-full max-w-8 bg-gradient-to-t from-primary to-cyan-glow rounded-t"
                        style={{ height: `${data.xg * 50}px` }}
                      />
                      {/* xGA Bar */}
                      <div
                        className="w-full max-w-8 bg-gradient-to-t from-red-500/60 to-red-400/60 rounded-t"
                        style={{ height: `${data.xga * 50}px` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">M{data.match}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-primary" />
                  <span className="text-xs text-muted-foreground">xG</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-red-500/60" />
                  <span className="text-xs text-muted-foreground">xGA</span>
                </div>
              </div>
            </div>

            {/* Form Trend */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">{t('analytics.formTrend')}</h3>
              <div className="flex justify-center gap-3">
                {formData.map((result, i) => (
                  <div
                    key={i}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${
                      result === 'W'
                        ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30'
                        : result === 'D'
                        ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30'
                        : 'bg-red-500/20 text-red-500 border border-red-500/30'
                    }`}
                  >
                    {result}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
