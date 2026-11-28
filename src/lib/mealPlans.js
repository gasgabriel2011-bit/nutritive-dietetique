const PLAN_ROUTES = {
  '1': '/plans/seche-progressive',
  '2': '/plans/reequilibrage-alimentaire',
  '3': '/plans/prise-masse-propre',
  '4': '/plans/confort-digestif',
  '5': '/plans/anti-fatigue',
  '6': '/plans/menu-etudiant',
  '7': '/plans/emploi-charge',
  '8': '/plans/repas-famille',
  '9': '/plans/petit-budget',
};

export const PLANS_DATA = [
  { id: '1', title: 'Programme Sèche Progressive', description: 'Un plan alimentaire pour perdre du gras progressivement tout en préservant la masse musculaire. Approche douce et durable.', category: 'seche', duration_weeks: 8, calories_target: 1800, benefits: ['Perte de gras progressive (0.5-1% du poids/semaine)', 'Maintien de la masse musculaire', 'Pas de frustration ni de fringales', "Amélioration de l'énergie"], tips: 'Déficit modéré de 300-500 kcal. Protéines à 1.6g/kg pour préserver le muscle.' },
  { id: '2', title: 'Rééquilibrage Alimentaire', description: "Renouer avec une alimentation saine sans compter les calories. Basé sur l'écoute du corps et la qualité des aliments.", category: 'reequilibrage', duration_weeks: 12, calories_target: 2000, benefits: ['Rééducation des sensations alimentaires', 'Amélioration du transit', 'Stabilisation du poids', 'Meilleure énergie au quotidien'], tips: "Pas de restriction, pas d'interdits. L'objectif est de retrouver une relation saine avec la nourriture." },
  { id: '3', title: 'Prise de Masse Propre', description: 'Gagner du muscle avec un surplus calorique contrôlé et des aliments de qualité.', category: 'prise-de-muscle', duration_weeks: 12, calories_target: 2800, benefits: ['Gain de masse musculaire de 0.5-1kg par mois', 'Amélioration de la force', 'Récupération optimisée', 'Prise de gras minimisée'], tips: "Surplus de +300-500 kcal. Protéines à 1.8-2g/kg. Entraînement régulier indispensable." },
  { id: '4', title: 'Confort Digestif', description: 'Un plan spécifique pour améliorer le confort digestif : ballonnements, transit, sensibilités alimentaires.', category: 'sante-digestive', duration_weeks: 6, calories_target: 1900, benefits: ['Réduction des ballonnements', 'Amélioration du transit', 'Identification des intolérances', 'Meilleur confort au quotidien'], tips: 'Réintroduction progressive des aliments fermentescibles. Tenez un journal alimentaire.' },
  { id: '5', title: 'Plan Anti-Fatigue', description: 'Retrouvez votre énergie grâce à une alimentation ciblée : fer, vitamines B, magnésium.', category: 'fatigue', duration_weeks: 4, calories_target: 2000, benefits: ['Énergie stable toute la journée', 'Meilleure concentration', 'Réduction de la fatigue chronique', 'Amélioration du sommeil'], tips: 'Privilégiez les aliments riches en fer (lentilles, épinards) et en vitamine C pour l\'absorption.' },
  { id: '6', title: 'Menu Étudiant Malin', description: 'Manger équilibré avec un budget et un temps limité. Recettes rapides et batch cooking.', category: 'etudiants', duration_weeks: 4, calories_target: 2100, benefits: ['Budget courses <30€/semaine', 'Préparation rapide (<20min/repas)', 'Equilibre nutritionnel garanti', 'Liste de courses optimisée'], tips: 'Le batch cooking du dimanche est votre meilleur allié.' },
  { id: '7', title: 'Programme Emploi Chargé', description: 'Des repas rapides et équilibrés pour ceux qui manquent de temps.', category: 'emploi-charge', duration_weeks: 4, calories_target: 2000, benefits: ['Repas prêts en <15 minutes', 'Préparation le dimanche pour la semaine', 'Pas de compromis sur la nutrition', 'Fini les repas sautés'], tips: 'Préparez 3-4 lunch boxes le dimanche soir.' },
  { id: '8', title: 'Repas Famille Sains', description: 'Des menus qui plaisent à toute la famille : enfants, ados et adultes.', category: 'famille', duration_weeks: 4, calories_target: 2200, benefits: ['Repas appréciés par tous', 'Introduction douce des légumes', 'Moments de partage en cuisine', 'Moins de plats industriels'], tips: 'Impliquez les enfants dans la préparation.' },
  { id: '9', title: 'Alimentation Petit Budget', description: 'Manger sainement sans se ruiner. Privilégier les aliments de base et cuisiner maison.', category: 'budget-serre', duration_weeks: 4, calories_target: 2000, benefits: ['Budget <25€/semaine/personne', 'Plats rassasiants et nutritifs', 'Réduction du gaspillage', 'Cuisine simple et savoureuse'], tips: 'Les légumineuses sèches coûtent 3x moins cher que la viande pour autant de protéines.' },
];

const STORAGE_KEY = 'nutrivie_selected_plan';

export function getPlanPath(planId) {
  return PLAN_ROUTES[planId];
}

export function getSelectedPlan() {
  try {
    const id = localStorage.getItem(STORAGE_KEY);
    return PLANS_DATA.find(plan => plan.id === id) || null;
  } catch {
    return null;
  }
}

export function saveSelectedPlan(planId) {
  if (planId) {
    localStorage.setItem(STORAGE_KEY, planId);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}
