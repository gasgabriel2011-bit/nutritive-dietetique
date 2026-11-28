import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Activity, BookOpen, CalendarRange, Download, House, Leaf, Utensils } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useInstalledAppMode } from '@/lib/appMode';

const navLinks = [
  { label: 'Accueil', path: '/', icon: House },
  { label: 'Recettes', path: '/recettes', icon: Utensils },
  { label: 'Mon suivi', path: '/suivi', icon: Activity },
  { label: 'Plans', path: '/plans', icon: CalendarRange },
  { label: 'Blog', path: '/blog', icon: BookOpen },
];

function InstallButton() {
  const isInstalled = useInstalledAppMode();
  const [showInstructions, setShowInstructions] = useState(false);
  const [installed, setInstalled] = useState(false);
  const installEvent = useRef(null);

  useEffect(() => {
    const capturePrompt = (event) => {
      event.preventDefault();
      installEvent.current = event;
    };
    const confirmInstall = () => {
      installEvent.current = null;
      setInstalled(true);
    };

    window.addEventListener('beforeinstallprompt', capturePrompt);
    window.addEventListener('appinstalled', confirmInstall);
    return () => {
      window.removeEventListener('beforeinstallprompt', capturePrompt);
      window.removeEventListener('appinstalled', confirmInstall);
    };
  }, []);

  const install = async () => {
    const prompt = installEvent.current;
    installEvent.current = null;

    if (prompt) {
      try {
        const selection = await prompt.prompt();
        if (selection.outcome === 'accepted') setInstalled(true);
        return;
      } catch {
        // Use the browser menu if the native prompt has expired.
      }
    }

    setShowInstructions(true);
  };

  if (isInstalled || installed) return null;

  return (
    <Dialog open={showInstructions} onOpenChange={setShowInstructions}>
      <button type="button" className="app-install-button" onClick={install}>
        <Download size={16} aria-hidden="true" />
        <span>Installer <span className="hidden sm:inline">l’application</span></span>
      </button>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-md">
        <DialogTitle className="font-display text-3xl">Installer NutriVie</DialogTitle>
        <DialogDescription asChild>
          <div className="space-y-3 text-base">
            <p><strong>Sur iPhone ou iPad</strong><br />Dans Safari, ouvrez Partager, puis choisissez « Sur l’écran d’accueil ».</p>
            <p><strong>Sur Android ou ordinateur</strong><br />Ouvrez le menu du navigateur et choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».</p>
          </div>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}

export default function Navbar() {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Link to="/" className="app-brand" aria-label="NutriVie, accueil">
          <span className="app-brand-icon"><Leaf size={20} aria-hidden="true" /></span>
          <span>NutriVie</span>
        </Link>

        <nav className="app-navigation" aria-label="Navigation principale">
          {navLinks.map(({ label, path, icon: Icon }) => (
            <NavLink end={path === '/'} to={path} key={path}>
              <Icon size={20} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <InstallButton />
      </div>
    </header>
  );
}
