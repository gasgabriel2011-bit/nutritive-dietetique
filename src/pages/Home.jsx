import { Activity, BookOpen, CalendarDays, CalendarRange, Droplet, Moon, Plus, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';
import { calcSleepDuration, getLocalDateKey, getWeekEntries } from '../lib/trackingStorage';
import { getPlanPath, getSelectedPlan } from '../lib/mealPlans';
import './home.css';

const journalPath = '/suivi#journal-repas';
const numberFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });

function waterInLitres(value) {
  return `${numberFormat.format(value / 1000)} L`;
}

function HydrationChart({ week }) {
  const highest = Math.max(2000, ...week.map(day => Number(day.water) || 0));
  const scale = Math.ceil(highest / 1000) * 1000;
  const levels = [scale, scale / 2, 0];
  const filledDays = week.filter(day => day.saved).length;
  const hasWater = week.some(day => Number(day.water) > 0);

  return (
    <section className="home-panel" aria-labelledby="hydration-heading">
      <div className="home-panel-header">
        <div className="home-panel-title">
          <span className="home-icon"><Droplet size={19} aria-hidden="true" /></span>
          <div>
            <h3 id="hydration-heading">Hydratation</h3>
            <p>Eau enregistrée sur 7 jours</p>
          </div>
        </div>
        <span className="home-panel-stat"><strong>{filledDays}/7</strong> jours saisis</span>
      </div>

      <div className="home-chart">
        <div className="home-chart-axis" aria-hidden="true">
          {levels.map(level => <span key={level}>{waterInLitres(level)}</span>)}
        </div>
        <div className="home-chart-body">
          <div className="home-chart-grid" aria-hidden="true"><i /><i /><i /></div>
          <ul className="home-chart-days" aria-label="Hydratation par jour">
            {week.map((day, index) => {
              const water = Number(day.water) || 0;
              const hasValue = day.water != null;
              const detail = `${day.fullLabel}, ${hasValue ? waterInLitres(water) : 'sans saisie'}`;
              return (
                <li key={day.date} className={index === week.length - 1 ? 'home-chart-today' : undefined} title={detail}>
                  <span className="sr-only">{detail}</span>
                  <span className="home-chart-bar-area" aria-hidden="true">
                    <span
                      className={water > 0 ? 'home-chart-bar' : 'home-chart-marker'}
                      style={water > 0 ? { height: `${water / scale * 100}%` } : undefined}
                    />
                  </span>
                  <span className="home-chart-day" aria-hidden="true">{day.dayLabel.replace('.', '')}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <p className="home-chart-note">{hasWater ? 'Les mesures proviennent de votre journal.' : 'Ajoutez de l’eau dans votre suivi pour voir les premières mesures.'}</p>
    </section>
  );
}

function TodayJournal({ today }) {
  const meals = typeof today.meals === 'string' ? today.meals.trim() : '';
  const sleep = calcSleepDuration(today.sleep?.bedtime, today.sleep?.waketime);

  return (
    <section className="home-panel home-journal" aria-labelledby="journal-heading">
      <div className="home-panel-header">
        <div className="home-panel-title">
          <span className="home-icon home-icon-warm"><Utensils size={19} aria-hidden="true" /></span>
          <div>
            <h3 id="journal-heading">Journal du jour</h3>
            <p>{today.saved ? 'Journée enregistrée' : 'Journée en cours'}</p>
          </div>
        </div>
      </div>
      <div className="home-journal-meals">
        <h4>Mes repas</h4>
        <p className={meals ? 'home-meal-preview' : undefined}>{meals || 'Aucun repas noté aujourd’hui.'}</p>
      </div>
      <dl className="home-journal-stats">
        <div>
          <dt><Droplet size={15} aria-hidden="true" /> Eau</dt>
          <dd>{today.water == null ? '—' : waterInLitres(today.water)}</dd>
        </div>
        <div>
          <dt><Moon size={15} aria-hidden="true" /> Sommeil</dt>
          <dd>{sleep == null ? '—' : `${numberFormat.format(Number(sleep))} h`}</dd>
        </div>
      </dl>
      <Link to={journalPath} className="home-text-link">
        {meals ? 'Ouvrir mon journal' : 'Noter mes repas'}
      </Link>
    </section>
  );
}

export default function Home() {
  const now = new Date();
  const week = getWeekEntries(now);
  const today = week[week.length - 1];
  const plan = getSelectedPlan();

  return (
    <div className="home-dashboard">
      <div className="home-inner">
        <div className="home-date">
          <CalendarDays size={16} aria-hidden="true" />
          <time dateTime={getLocalDateKey(now)}>
            {now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
        </div>

        <section className="home-hero" aria-labelledby="home-heading">
          <div className="home-hero-copy">
            <h1 id="home-heading">Votre nutrition,<br /><em>au quotidien.</em></h1>
            <p>Notez vos repas, suivez vos habitudes et trouvez l’inspiration pour vos prochains menus.</p>
            <div className="home-hero-actions">
              <Link to={journalPath} className="home-hero-action">
                <Plus size={19} aria-hidden="true" /> Noter mes repas
              </Link>
              <Link to="/recettes" className="home-hero-action home-hero-action-secondary">
                Voir les recettes
              </Link>
            </div>
          </div>
          <img
            className="home-hero-image"
            src="/nutrivie-accueil.webp"
            alt="Bowl de quinoa, courge rôtie, pois chiches et herbes fraîches"
            width="1300"
            height="867"
            fetchPriority="high"
          />
        </section>

        <section className="home-section" aria-labelledby="overview-heading">
          <div className="home-section-header">
            <h2 id="overview-heading">Vue d’ensemble</h2>
            <Link to="/suivi?vue=progression" className="home-text-link">
              <Activity size={17} aria-hidden="true" /> Voir mon suivi
            </Link>
          </div>
          <div className="home-overview">
            <HydrationChart week={week} />
            <TodayJournal today={today} />
          </div>
        </section>

        <section className="home-section" aria-labelledby="explore-heading">
          <div className="home-section-header">
            <h2 id="explore-heading">À explorer</h2>
          </div>
          <div className="home-explore">
            <Link to="/recettes" className="home-explore-item">
              <span className="home-icon home-icon-warm"><Utensils size={20} aria-hidden="true" /></span>
              <h3>Recettes</h3>
              <p>Des idées à cuisiner selon vos envies.</p>
              <span className="home-text-link">Voir les recettes</span>
            </Link>
            <Link to={plan ? getPlanPath(plan.id) : '/plans'} className="home-explore-item">
              <span className="home-icon"><CalendarRange size={20} aria-hidden="true" /></span>
              <h3>Mon plan</h3>
              <p>{plan ? plan.title : 'Choisissez un programme adapté à votre quotidien.'}</p>
              <span className="home-text-link">{plan ? 'Ouvrir mon plan' : 'Découvrir les plans'}</span>
            </Link>
            <Link to="/blog" className="home-explore-item">
              <span className="home-icon home-icon-stone"><BookOpen size={20} aria-hidden="true" /></span>
              <h3>Blog</h3>
              <p>Des articles pour mieux comprendre la nutrition.</p>
              <span className="home-text-link">Lire les articles</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
