# NutriVie

NutriVie est une application web de suivi nutritionnel avec un journal des repas, des recettes, des plans alimentaires et des articles. Elle fonctionne sans compte. Le journal, le plan choisi et les nouvelles photos de progression sont enregistrés dans le navigateur.

## Lancer le projet

```sh
npm install
npm run dev
```

## Tester l’installation et le mode hors ligne

```sh
npm run build
npm run preview
```

Ouvrez l’adresse locale indiquée et visitez l’accueil une première fois en ligne. Le bouton **Installer l’application** ouvre le dialogue du navigateur ou affiche les instructions d’installation. L’hébergement de production doit utiliser HTTPS et servir `index.html` pour les routes de l’application. La configuration Vercel incluse prévoit ce routage.

Le suivi et les contenus intégrés restent utilisables hors ligne après le premier chargement. Les photos externes des recettes et des articles dépendent du cache du navigateur. Les données personnelles restent dans le navigateur qui les a enregistrées.
