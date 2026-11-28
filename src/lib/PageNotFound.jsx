import { Link } from 'react-router-dom';

export default function PageNotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 pb-20 pt-44 text-center">
      <h1 className="mb-4 text-5xl font-semibold">Page introuvable</h1>
      <p className="mb-8 text-muted-foreground">Cette adresse ne mène à aucune page de NutriVie.</p>
      <Link to="/" className="inline-block rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground">
        Revenir à l’accueil
      </Link>
    </div>
  );
}
