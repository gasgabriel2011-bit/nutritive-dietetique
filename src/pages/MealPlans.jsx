import { useState } from 'react';
import { Bookmark, Clock, Flame, ChevronRight, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { PLANS_DATA, getPlanPath, getSelectedPlan, saveSelectedPlan } from '../lib/mealPlans';
import AnimatedSection from '../components/ui/AnimatedSection';

const PLAN_CATEGORIES = [
  { value: '', label: 'Tous', icon: '🍽️' },
  { value: 'seche', label: 'Sèche', icon: '🔥' },
  { value: 'reequilibrage', label: 'Rééquilibrage', icon: '⚖️' },
  { value: 'prise-de-muscle', label: 'Prise de muscle', icon: '💪' },
  { value: 'sante-digestive', label: 'Santé digestive', icon: '🌿' },
  { value: 'fatigue', label: 'Anti-fatigue', icon: '⚡' },
  { value: 'etudiants', label: 'Étudiants', icon: '📚' },
  { value: 'emploi-charge', label: 'Emploi chargé', icon: '⏰' },
  { value: 'famille', label: 'Famille', icon: '👨‍👩‍👧‍👦' },
  { value: 'budget-serre', label: 'Petit budget', icon: '💰' },
];

export default function MealPlans() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [expandedPlan, setExpandedPlan] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(getSelectedPlan);

  const choosePlan = (plan) => {
    try {
      saveSelectedPlan(plan?.id);
      setSelectedPlan(plan);
      if (plan) toast.success('Plan ajouté à votre accueil.');
    } catch {
      toast.error('Impossible de mémoriser ce choix dans ce navigateur.');
    }
  };

  const filtered = PLANS_DATA.filter(p => !selectedCategory || p.category === selectedCategory);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-4">
            Plans <span className="italic font-semibold text-primary">alimentaires</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Des programmes adaptés à chaque objectif et chaque mode de vie. 
            Flexibles, progressifs et fondés sur les preuves.
          </p>
        </AnimatedSection>

        {selectedPlan && (
          <section aria-label="Mon plan" className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-5">
            <div className="flex items-center gap-3">
              <Bookmark className="h-5 w-5 text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-primary">Mon plan</p>
                <h2 className="font-display text-2xl font-semibold">{selectedPlan.title}</h2>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to={getPlanPath(selectedPlan.id)} className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                Ouvrir mon plan
              </Link>
              <button type="button" onClick={() => choosePlan(null)} className="text-sm underline underline-offset-4">
                Retirer de mon accueil
              </button>
            </div>
          </section>
        )}

        <AnimatedSection delay={0.1} className="mb-10">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {PLAN_CATEGORIES.map(cat => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === cat.value
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                    : 'bg-card border border-border text-foreground/70 hover:border-primary/30'
                }`}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((plan, i) => {
            const catInfo = PLAN_CATEGORIES.find(c => c.value === plan.category);
            return (
              <AnimatedSection key={plan.id} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-card rounded-3xl p-6 border border-border/50 shadow-sm hover:shadow-xl transition-all duration-500 group"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedPlan(expandedPlan === plan.id ? null : plan.id)}
                    aria-expanded={expandedPlan === plan.id}
                    className="block w-full text-left"
                  >
                    <span className="flex items-start justify-between mb-4">
                      <span className="text-3xl">{catInfo?.icon || '🍽️'}</span>
                      <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${expandedPlan === plan.id ? 'rotate-90' : ''}`} />
                    </span>
                    <span className="mb-2 block font-display text-xl font-semibold text-foreground group-hover:text-primary">
                      {plan.title}
                    </span>
                    {plan.description && (
                      <span className="text-sm text-muted-foreground mb-4 line-clamp-2">{plan.description}</span>
                    )}
                    <span className="flex items-center gap-3 text-xs text-muted-foreground">
                      {plan.duration_weeks && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {plan.duration_weeks} sem.
                        </span>
                      )}
                      {plan.calories_target && (
                        <span className="flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5" />
                          {plan.calories_target} kcal/j
                        </span>
                      )}
                    </span>
                  </button>

                  {expandedPlan === plan.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 pt-4 border-t border-border overflow-hidden"
                    >
                      {plan.benefits?.length > 0 && (
                        <div className="mb-3">
                          <h4 className="text-sm font-semibold mb-2 flex items-center gap-1">
                            <Target className="w-4 h-4 text-primary" />
                            Bénéfices
                          </h4>
                          <ul className="space-y-1">
                            {plan.benefits.map((b, j) => (
                              <li key={j} className="text-xs text-muted-foreground flex items-start gap-2">
                                <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                                {b}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {plan.tips && (
                        <p className="text-xs text-muted-foreground bg-primary/5 rounded-xl p-3">
                          💡 {plan.tips}
                        </p>
                      )}
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Link
                          to={getPlanPath(plan.id)}
                          className="flex-1 rounded-xl bg-primary px-3 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                        >
                          Ouvrir le plan
                        </Link>
                        <button
                          type="button"
                          onClick={() => choosePlan(plan)}
                          disabled={selectedPlan?.id === plan.id}
                          className="flex-1 rounded-xl border border-border px-3 py-2.5 text-sm font-semibold enabled:hover:bg-muted disabled:text-primary"
                        >
                          {selectedPlan?.id === plan.id ? 'Mon plan actuel' : 'Choisir ce plan'}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">Aucun plan disponible pour cette catégorie</p>
          </div>
        )}
      </div>
    </div>
  );
}