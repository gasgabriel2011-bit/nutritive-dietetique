import { useState, useEffect } from 'react';
import { getConstancyScore, countSavedDays } from '../lib/trackingStorage';
import AnimatedSection from '../components/ui/AnimatedSection';
import ConstancyRing from '../components/tracking/ConstancyRing';
import DailyTracker from '../components/tracking/DailyTracker';
import WeekChart from '../components/tracking/WeekChart';
import { TrendingUp, CalendarDays } from 'lucide-react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

export default function Tracking() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();
  const tab = searchParams.get('vue') === 'progression' ? 'progress' : 'daily';
  const score = getConstancyScore();
  const savedDays = countSavedDays();

  useEffect(() => {
    if (hash === '#journal-repas' && tab === 'daily') {
      document.getElementById('journal-repas')?.scrollIntoView({ block: 'center' });
    }
  }, [hash, tab]);

  const handleUpdate = () => {
    setRefreshKey(k => k + 1);
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-10">
          <h1 className="font-display text-4xl sm:text-5xl font-light text-foreground mb-4">
            Mon suivi <span className="italic font-semibold text-primary">nutrition</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Retrouvez vos repas et vos habitudes. Vos données restent dans ce navigateur.
          </p>
        </AnimatedSection>

        {/* Constancy Score */}
        <AnimatedSection delay={0.1} className="mb-8">
          {savedDays < 3 ? (
            <div className="bg-muted rounded-3xl p-8 border border-border/50 text-center opacity-60">
              <div className="w-24 h-24 rounded-full bg-muted-foreground/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🔒</span>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Attendre 3 jours pour voir votre constance</p>
              <p className="text-xs text-muted-foreground mt-1">{savedDays}/3 jours enregistrés</p>
            </div>
          ) : (
            <div className="bg-card rounded-3xl p-8 border border-border/50 shadow-sm text-center">
              <ConstancyRing score={score} key={refreshKey} />
              <p className="text-sm text-muted-foreground mt-3">
                Score basé sur les 7 derniers jours
              </p>
            </div>
          )}
        </AnimatedSection>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <Link
            to="/suivi"
            aria-current={tab === 'daily' ? 'page' : undefined}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-medium transition-all ${
              tab === 'daily' ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-foreground/70'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            Aujourd'hui
          </Link>
          <Link
            to="/suivi?vue=progression"
            aria-current={tab === 'progress' ? 'page' : undefined}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-medium transition-all ${
              tab === 'progress' ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-foreground/70'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            Progression
          </Link>
        </div>

        {/* Content */}
        <AnimatedSection delay={0.2}>
          {tab === 'daily' && <DailyTracker onUpdate={handleUpdate} />}
          {tab === 'progress' && <WeekChart />}
        </AnimatedSection>
      </div>
    </div>
  );
}
