import {useState} from 'react';
import {Check, Copy, Plus, RotateCcw, Trash2, X} from 'lucide-react';
import {BUILTIN_PUPPY_PHOTOS} from '../data/initialBreederData';
import type {
  BreederConfig,
  FutureLitter,
  Puppy,
  PuppyStatus,
} from '../types/breeder';

interface BreederManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BreederConfig;
  puppies: Puppy[];
  futureLitters: FutureLitter[];
  onSaveConfig: (next: BreederConfig) => void;
  onSavePuppies: (next: Puppy[]) => void;
  onSaveLitters: (next: FutureLitter[]) => void;
  onResetDefaults: () => void;
}

type ManagerTab = 'puppies' | 'litters' | 'settings' | 'seo';

export function BreederManagerModal({
  isOpen,
  onClose,
  config,
  puppies,
  futureLitters,
  onSaveConfig,
  onSavePuppies,
  onSaveLitters,
  onResetDefaults,
}: BreederManagerModalProps) {
  const [activeTab, setActiveTab] = useState<ManagerTab>('puppies');
  const [copiedSeo, setCopiedSeo] = useState(false);

  // Add Puppy State
  const [newName, setNewName] = useState('');
  const [newSex, setNewSex] = useState<'Male' | 'Female'>('Female');
  const [newColor, setNewColor] = useState('Deep Apricot');
  const [newReadyDate, setNewReadyDate] = useState('2027-01-15');
  const [newWeight, setNewWeight] = useState('13–15 lbs');
  const [newFee, setNewFee] = useState('$3,600');
  const [newPhotoUrl, setNewPhotoUrl] = useState(BUILTIN_PUPPY_PHOTOS[0].url);
  const [newTemperament, setNewTemperament] = useState(
    'Calm, affectionate, and responsive during early crate and grooming introductions.',
  );

  // Add Future Litter State
  const [litterSeason, setLitterSeason] = useState('Autumn 2027 (Expected October)');
  const [litterPairing, setLitterPairing] = useState(
    'CH Alderwick Copperfield × Hawthorne Pearl',
  );
  const [litterColors, setLitterColors] = useState('Apricot & Cream Champagne');
  const [litterWeight, setLitterWeight] = useState('13–16 lbs');
  const [litterStatus, setLitterStatus] =
    useState<FutureLitter['waitlistStatus']>('Waitlist Open');

  if (!isOpen) return null;

  const handleAddPuppy = () => {
    if (!newName.trim()) return;
    const created: Puppy = {
      id: `pup-${Date.now()}`,
      name: newName.trim(),
      sex: newSex,
      color: newColor.trim() || 'Apricot',
      birthDate: '2026-11-10',
      readyDate: newReadyDate.trim() || '2027-01-15',
      estimatedAdultWeight: newWeight.trim() || '14–16 lbs',
      registration: 'AKC Limited Registration (Companion)',
      sire: 'CH Alderwick Copperfield (OFA Good / PRA Clear)',
      dam: 'Lady Clara of Willowbrook (OFA Normal / vWD Clear)',
      healthClearances: 'Clear by parentage for PRA-prcd, vWD, DM & NEWS',
      temperament: newTemperament.trim(),
      fee: newFee.trim() || '$3,600',
      status: 'Available',
      imageUrl: newPhotoUrl.trim() || BUILTIN_PUPPY_PHOTOS[0].url,
    };
    onSavePuppies([created, ...puppies]);
    setNewName('');
  };

  const handleStatusChange = (id: string, status: PuppyStatus) => {
    onSavePuppies(puppies.map((p) => (p.id === id ? {...p, status} : p)));
  };

  const handleDeletePuppy = (id: string) => {
    onSavePuppies(puppies.filter((p) => p.id !== id));
  };

  const handleAddLitter = () => {
    if (!litterSeason.trim() || !litterPairing.trim()) return;
    const created: FutureLitter = {
      id: `lit-${Date.now()}`,
      season: litterSeason.trim(),
      pairing: litterPairing.trim(),
      expectedColors: litterColors.trim() || 'Apricot & Cream',
      estimatedWeight: litterWeight.trim() || '14–16 lbs',
      clearances: 'OFA Hips, Patellas, CAER Eyes & Complete DNA Panel',
      waitlistStatus: litterStatus,
      notes: 'Planned home-raised litter with early socialization protocol.',
    };
    onSaveLitters([...futureLitters, created]);
  };

  const handleDeleteLitter = (id: string) => {
    onSaveLitters(futureLitters.filter((l) => l.id !== id));
  };

  const seoBlueprintText = `SEO & ELEMENTOR PAGE STRUCTURE (${config.kennelName})
1. HOME PAGE
- SEO Title (58 chars): ${config.kennelName} – Registered & Health-Tested Puppies
- Meta Description (148 chars): Discover home-raised, AKC-registered miniature poodle puppies from OFA and DNA health-tested parents. Explore our care philosophy, litters, and application.
- H1: Thoughtfully raised miniature poodles for discerning homes.
- H2 Sections: Why transparency comes before an application / Puppies from our Autumn litter / Voices From Alderwick Homes

2. PUPPIES PAGE
- SEO Title: Available Miniature Poodle Puppies & Future Litters | ${config.kennelName}
- Meta Description: View available registered miniature poodle puppies, planned future litters, OFA genetic clearances, and apply online via our Google Doc questionnaire.
- H1: Registered miniature poodle puppies, raised for calm companionship.
- Google Doc Form URL: ${config.googleDocFormUrl}

3. ABOUT US PAGE
- SEO Title: About ${config.breederName} – Care Philosophy & Registration | ${config.kennelName}
- Meta Description: Meet ${config.breederName} and learn about our AKC registration, OFA patella & hip testing, DNA panels, and 10-week home socialization curriculum.
- H1: Preserving the poised temperament and longevity of the miniature poodle.

4. CONTACT PAGE
- SEO Title: Contact & Puppy Enquiries | ${config.kennelName}
- Meta Description: Connect with ${config.breederName} in ${config.location} to ask about miniature poodle care, health clearances, or upcoming litters.`;

  const handleCopySeoBlueprint = async () => {
    try {
      await navigator.clipboard.writeText(seoBlueprintText);
      setCopiedSeo(true);
      setTimeout(() => setCopiedSeo(false), 2000);
    } catch {
      setCopiedSeo(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="breeder-manager-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5E0D8] flex items-center justify-between gap-4">
          <div>
            <h2
              id="breeder-manager-title"
              className="font-serif text-2xl font-medium text-[#1C1917]"
            >
              Breeder Content &amp; Listing Manager
            </h2>
            <p className="text-xs text-[#78716C] mt-0.5">
              Changes save automatically in your browser so you can preview
              updates immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close manager"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E2DDD4] text-[#1C1917] hover:bg-[#F2EDE4]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 py-3 bg-[#F4F0E8] border-b border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['puppies', `Puppies (${puppies.length})`],
                ['litters', `Future Litters (${futureLitters.length})`],
                ['settings', 'Google Doc & Contact Info'],
                ['seo', 'SEO & Elementor Blueprint'],
              ] as const
            ).map(([tabId, label]) => (
              <button
                key={tabId}
                type="button"
                onClick={() => setActiveTab(tabId)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === tabId
                    ? 'bg-[#1B4332] text-[#FAF8F4]'
                    : 'text-[#44403C] hover:bg-[#E8E2D6]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs text-[#78716C] hover:text-[#1C1917]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Sample Data</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'puppies' && (
            <div className="space-y-8">
              {/* Add New Puppy */}
              <div className="bg-[#F4F0E8] border border-[#E2DDD4] rounded-lg p-5 space-y-4">
                <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                  Add Available Puppy
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Puppy Name (e.g. Sophie)"
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                  <select
                    value={newSex}
                    onChange={(e) =>
                      setNewSex(e.target.value as 'Male' | 'Female')
                    }
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                  <input
                    type="text"
                    value={newColor}
                    onChange={(e) => setNewColor(e.target.value)}
                    placeholder="Coat Color (e.g. Deep Apricot)"
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                  <input
                    type="text"
                    value={newReadyDate}
                    onChange={(e) => setNewReadyDate(e.target.value)}
                    placeholder="Ready Date (YYYY-MM-DD)"
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                  <input
                    type="text"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    placeholder="Est. Weight (e.g. 13–15 lbs)"
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                  <input
                    type="text"
                    value={newFee}
                    onChange={(e) => setNewFee(e.target.value)}
                    placeholder="Fee (e.g. $3,600)"
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  >
                    {BUILTIN_PUPPY_PHOTOS.map((photo) => (
                      <option key={photo.url} value={photo.url}>
                        Preset Photo: {photo.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="url"
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    placeholder="Or paste custom photo URL"
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                </div>

                <textarea
                  rows={2}
                  value={newTemperament}
                  onChange={(e) => setNewTemperament(e.target.value)}
                  placeholder="Temperament & socialization note"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                />

                <button
                  type="button"
                  onClick={handleAddPuppy}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326]"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Puppy to Website</span>
                </button>
              </div>

              {/* Existing Puppies */}
              <div className="space-y-3">
                <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                  Current Listings
                </h3>
                {puppies.map((pup) => (
                  <div
                    key={pup.id}
                    className="p-4 bg-white border border-[#E2DDD4] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-medium text-[#1C1917]">
                        {pup.name}{' '}
                        <span className="text-xs font-normal text-[#78716C]">
                          · {pup.sex} · {pup.color} · {pup.fee}
                        </span>
                      </p>
                      <p className="text-xs text-[#57534E] tabular-nums">
                        Ready {pup.readyDate} · {pup.estimatedAdultWeight}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={pup.status}
                        onChange={(e) =>
                          handleStatusChange(
                            pup.id,
                            e.target.value as PuppyStatus,
                          )
                        }
                        aria-label={`Status for ${pup.name}`}
                        className="px-3 py-1.5 text-xs bg-[#FAF8F4] border border-[#D6D0C6] rounded-md"
                      >
                        <option value="Available">Available</option>
                        <option value="Reserved">Reserved</option>
                        <option value="Placed">Placed</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDeletePuppy(pup.id)}
                        aria-label={`Remove ${pup.name}`}
                        className="p-2 text-[#78716C] hover:text-[#991B1B] rounded-md hover:bg-[#FDF2F2]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'litters' && (
            <div className="space-y-8">
              <div className="bg-[#F4F0E8] border border-[#E2DDD4] rounded-lg p-5 space-y-4">
                <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                  Add Planned Future Litter
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={litterSeason}
                    onChange={(e) => setLitterSeason(e.target.value)}
                    placeholder="Season (e.g. Autumn 2027)"
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                  <input
                    type="text"
                    value={litterPairing}
                    onChange={(e) => setLitterPairing(e.target.value)}
                    placeholder="Sire × Dam Pairing"
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                  <input
                    type="text"
                    value={litterColors}
                    onChange={(e) => setLitterColors(e.target.value)}
                    placeholder="Expected Colors"
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                  <select
                    value={litterStatus}
                    onChange={(e) =>
                      setLitterStatus(
                        e.target.value as FutureLitter['waitlistStatus'],
                      )
                    }
                    className="px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  >
                    <option value="Waitlist Open">Waitlist Open</option>
                    <option value="Limited Spots">Limited Spots</option>
                    <option value="Reservation List Full">
                      Reservation List Full
                    </option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={handleAddLitter}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326]"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Future Litter</span>
                </button>
              </div>

              <div className="space-y-3">
                {futureLitters.map((lit) => (
                  <div
                    key={lit.id}
                    className="p-4 bg-white border border-[#E2DDD4] rounded-lg flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#1B4332]">
                        {lit.season} · {lit.waitlistStatus}
                      </p>
                      <p className="font-medium text-[#1C1917]">{lit.pairing}</p>
                      <p className="text-xs text-[#57534E]">
                        {lit.expectedColors} · {lit.estimatedWeight}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteLitter(lit.id)}
                      aria-label={`Remove ${lit.pairing}`}
                      className="p-2 text-[#78716C] hover:text-[#991B1B] rounded-md hover:bg-[#FDF2F2]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-4 max-w-2xl">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#44403C]">
                  Google Doc / Form Puppy Application URL
                </label>
                <input
                  type="url"
                  value={config.googleDocFormUrl}
                  onChange={(e) =>
                    onSaveConfig({...config, googleDocFormUrl: e.target.value})
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D0C6] rounded-md"
                />
                <p className="text-xs text-[#78716C]">
                  All “Apply for a Puppy” and “Open Google Doc Application”
                  buttons across the site point directly to this URL.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#44403C]">
                    Kennel Name
                  </label>
                  <input
                    type="text"
                    value={config.kennelName}
                    onChange={(e) =>
                      onSaveConfig({...config, kennelName: e.target.value})
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#44403C]">
                    Breeder Name
                  </label>
                  <input
                    type="text"
                    value={config.breederName}
                    onChange={(e) =>
                      onSaveConfig({...config, breederName: e.target.value})
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#44403C]">
                    Location
                  </label>
                  <input
                    type="text"
                    value={config.location}
                    onChange={(e) =>
                      onSaveConfig({...config, location: e.target.value})
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#44403C]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={config.email}
                    onChange={(e) =>
                      onSaveConfig({...config, email: e.target.value})
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#D6D0C6] rounded-md"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'seo' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                    SEO Titles, Meta Descriptions &amp; Elementor Structure
                  </h3>
                  <p className="text-xs text-[#57534E]">
                    Ready-to-paste page headings, SEO titles, and meta
                    descriptions aligned with Google search best practices for
                    your Bluehost / Elementor setup.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopySeoBlueprint}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] whitespace-nowrap shrink-0"
                >
                  {copiedSeo ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied Blueprint</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy SEO Blueprint</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-4 bg-white border border-[#E2DDD4] rounded-lg text-xs text-[#292524] whitespace-pre-wrap leading-relaxed font-mono">
                {seoBlueprintText}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
