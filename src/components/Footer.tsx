import type {BreederConfig, PageId} from '../types/breeder';

interface FooterProps {
  config: BreederConfig;
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
  onOpenManager: () => void;
}

export function Footer({config, onNavigate, onOpenManager}: FooterProps) {
  return (
    <footer className="border-t border-[#E5E0D8] bg-[#F4F0E8] text-[#44403C]">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E2DDD4]">
          <div className="md:col-span-5 space-y-3">
            <p className="font-serif text-2xl font-medium text-[#1C1917]">
              {config.kennelName}
            </p>
            <p className="text-sm leading-relaxed text-[#57534E] max-w-md">
              {config.registrationBody}. Home-raised miniature poodles nurtured for
              calm companionship, structural soundness, and lifelong wellbeing in{' '}
              {config.location}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-medium tracking-wider uppercase text-[#78716C]">
              Explore
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('puppies')}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  Available Puppies &amp; Litters
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  About Us &amp; Health Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  Contact &amp; Enquiries
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-medium tracking-wider uppercase text-[#78716C]">
              Direct Contact
            </p>
            <div className="space-y-1.5 text-sm text-[#57534E]">
              <p>{config.breederName}, Breeder</p>
              <p>{config.location}</p>
              <p>{config.email}</p>
              <p className="tabular-nums">{config.phone}</p>
              <p className="pt-1 text-xs text-[#78716C]">{config.consultationHours}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78716C]">
          <p>
            © {new Date().getFullYear()} {config.kennelName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={config.googleDocFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1917] underline underline-offset-4 transition-colors"
            >
              Google Doc Puppy Application
            </a>
            <button
              type="button"
              onClick={onOpenManager}
              className="hover:text-[#1C1917] underline underline-offset-4 transition-colors"
            >
              Manage Puppies &amp; Litters
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
