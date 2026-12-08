import {useEffect, useState} from 'react';
import {AboutPage} from './components/AboutPage';
import {BreederManagerModal} from './components/BreederManagerModal';
import {ContactPage} from './components/ContactPage';
import {Footer} from './components/Footer';
import {HomePage} from './components/HomePage';
import {Navbar} from './components/Navbar';
import {PuppiesPage} from './components/PuppiesPage';
import {PuppyDossierModal} from './components/PuppyDossierModal';
import {
  INITIAL_BREEDER_CONFIG,
  INITIAL_FUTURE_LITTERS,
  INITIAL_PUPPIES,
} from './data/initialBreederData';
import type {
  BreederConfig,
  FutureLitter,
  PageId,
  Puppy,
} from './types/breeder';

const STORAGE_KEYS = {
  config: 'alderwick_breeder_config_v1',
  puppies: 'alderwick_puppies_v1',
  litters: 'alderwick_future_litters_v1',
};

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const PAGE_SEO_META: Record<PageId, {title: string; description: string}> = {
  home: {
    title: 'Alderwick Miniature Poodles – Registered & Health-Tested Puppies',
    description:
      'Discover home-raised, AKC-registered miniature poodle puppies from OFA and DNA health-tested parents. Explore our care philosophy, litters, and application.',
  },
  puppies: {
    title: 'Available Puppies & Future Litters | Alderwick Miniature Poodles',
    description:
      'View available registered miniature poodle puppies, planned future litters, OFA genetic clearances, and apply online via our Google Doc questionnaire.',
  },
  about: {
    title: 'About Claire Bennett – Care & Registration | Alderwick Poodles',
    description:
      'Meet Claire Bennett and learn about our AKC registration, OFA patella and hip testing, DNA panels, and 10-week home socialization curriculum.',
  },
  contact: {
    title: 'Contact & Puppy Enquiries | Alderwick Miniature Poodles',
    description:
      'Connect with Claire Bennett in Litchfield County, CT to ask about miniature poodle coat care, health clearances, or upcoming litters.',
  },
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [contactSubject, setContactSubject] = useState('');
  const [selectedPuppy, setSelectedPuppy] = useState<Puppy | null>(null);
  const [managerOpen, setManagerOpen] = useState(false);

  const [config, setConfig] = useState<BreederConfig>(() =>
    readStored(STORAGE_KEYS.config, INITIAL_BREEDER_CONFIG),
  );
  const [puppies, setPuppies] = useState<Puppy[]>(() =>
    readStored(STORAGE_KEYS.puppies, INITIAL_PUPPIES),
  );
  const [futureLitters, setFutureLitters] = useState<FutureLitter[]>(() =>
    readStored(STORAGE_KEYS.litters, INITIAL_FUTURE_LITTERS),
  );

  // Sync dynamic document title & meta description for SPA SEO
  useEffect(() => {
    const meta = PAGE_SEO_META[activePage];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [activePage]);

  const handleSaveConfig = (next: BreederConfig) => {
    setConfig(next);
    window.localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(next));
  };

  const handleSavePuppies = (next: Puppy[]) => {
    setPuppies(next);
    window.localStorage.setItem(STORAGE_KEYS.puppies, JSON.stringify(next));
  };

  const handleSaveLitters = (next: FutureLitter[]) => {
    setFutureLitters(next);
    window.localStorage.setItem(STORAGE_KEYS.litters, JSON.stringify(next));
  };

  const handleResetDefaults = () => {
    handleSaveConfig(INITIAL_BREEDER_CONFIG);
    handleSavePuppies(INITIAL_PUPPIES);
    handleSaveLitters(INITIAL_FUTURE_LITTERS);
  };

  const handleNavigate = (page: PageId, scrollTargetId?: string) => {
    setActivePage(page);
    if (page !== 'contact') {
      setContactSubject('');
    }
    window.setTimeout(() => {
      if (scrollTargetId) {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
          return;
        }
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    }, 30);
  };

  const handleEnquireAboutPuppy = (puppyName: string) => {
    setContactSubject(puppyName);
    setActivePage('contact');
    window.setTimeout(() => {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }, 30);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            config={config}
            puppies={puppies}
            futureLitters={futureLitters}
            onNavigate={handleNavigate}
            onSelectPuppy={setSelectedPuppy}
          />
        )}

        {activePage === 'puppies' && (
          <PuppiesPage
            config={config}
            puppies={puppies}
            futureLitters={futureLitters}
            onSelectPuppy={setSelectedPuppy}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'about' && (
          <AboutPage config={config} onNavigate={handleNavigate} />
        )}

        {activePage === 'contact' && (
          <ContactPage
            config={config}
            initialSubject={contactSubject}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        config={config}
        onNavigate={handleNavigate}
        onOpenManager={() => setManagerOpen(true)}
      />

      <PuppyDossierModal
        puppy={selectedPuppy}
        googleDocFormUrl={config.googleDocFormUrl}
        onClose={() => setSelectedPuppy(null)}
        onEnquireAboutPuppy={handleEnquireAboutPuppy}
      />

      <BreederManagerModal
        isOpen={managerOpen}
        onClose={() => setManagerOpen(false)}
        config={config}
        puppies={puppies}
        futureLitters={futureLitters}
        onSaveConfig={handleSaveConfig}
        onSavePuppies={handleSavePuppies}
        onSaveLitters={handleSaveLitters}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
