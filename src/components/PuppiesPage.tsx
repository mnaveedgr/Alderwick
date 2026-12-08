import {useState} from 'react';
import {Check, ChevronDown, Copy, ExternalLink} from 'lucide-react';
import {FAQ_ITEMS} from '../data/initialBreederData';
import type {
  BreederConfig,
  FutureLitter,
  PageId,
  Puppy,
} from '../types/breeder';
import {ResilientImage} from './ResilientImage';

interface PuppiesPageProps {
  config: BreederConfig;
  puppies: Puppy[];
  futureLitters: FutureLitter[];
  onSelectPuppy: (puppy: Puppy) => void;
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
}

type ListingFilter = 'all' | 'available' | 'upcoming';

export function PuppiesPage({
  config,
  puppies,
  futureLitters,
  onSelectPuppy,
  onNavigate,
}: PuppiesPageProps) {
  const [filter, setFilter] = useState<ListingFilter>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const [copiedLink, setCopiedLink] = useState(false);

  const displayedPuppies =
    filter === 'available'
      ? puppies.filter((p) => p.status === 'Available')
      : filter === 'upcoming'
        ? []
        : puppies;

  const showLittersSection = filter === 'all' || filter === 'upcoming';

  const handleCopyFormUrl = async () => {
    try {
      await navigator.clipboard.writeText(config.googleDocFormUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#E5E0D8] py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
              Available Puppies &amp; Planned Litters
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.1] font-medium text-[#1C1917]">
              Registered miniature poodle puppies, raised for calm companionship.
            </h1>
            <p className="text-base leading-relaxed text-[#44403C]">
              Every Alderwick puppy goes home at 9–10 weeks with AKC pedigree
              registration, veterinarian wellness certification, age-appropriate
              immunizations, microchipping, and a written two-year congenital
              health guarantee. Before submitting our Google Doc questionnaire, we
              encourage reading{' '}
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-[#1B4332] font-medium underline underline-offset-4 hover:text-[#143326]"
              >
                our breeder background &amp; care standards
              </button>
              .
            </p>
          </div>

          {/* Interactive Segmented Filter Tabs */}
          <div className="mt-8 inline-flex items-center gap-1 p-1 bg-[#EFECE5] border border-[#E2DDD4] rounded-lg">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filter === 'all'
                  ? 'bg-[#FAF8F4] text-[#1C1917] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              All Puppies &amp; Litters
            </button>
            <button
              type="button"
              onClick={() => setFilter('available')}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filter === 'available'
                  ? 'bg-[#FAF8F4] text-[#1C1917] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Available Now ({puppies.filter((p) => p.status === 'Available').length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('upcoming')}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filter === 'upcoming'
                  ? 'bg-[#FAF8F4] text-[#1C1917] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Future Litters ({futureLitters.length})
            </button>
          </div>
        </div>
      </section>

      {/* Current Litter Gallery */}
      {filter !== 'upcoming' && (
        <section className="py-14 md:py-20 border-b border-[#E5E0D8]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 space-y-1">
              <h2 className="font-serif text-3xl font-medium text-[#1C1917]">
                Current Litter Profiles
              </h2>
              <p className="text-sm text-[#57534E]">
                Select any puppy to inspect parentage, OFA health clearances, and
                temperament observations.
              </p>
            </div>

            {displayedPuppies.length === 0 ? (
              <div className="p-10 bg-[#F4F0E8] border border-[#E2DDD4] rounded-lg text-center space-y-3">
                <p className="font-serif text-2xl text-[#1C1917]">
                  All current puppies are currently reserved or placed.
                </p>
                <p className="text-sm text-[#57534E] max-w-md mx-auto">
                  We welcome applications for our upcoming Spring and Summer
                  litters below.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {displayedPuppies.map((puppy) => (
                  <article
                    key={puppy.id}
                    className="bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/3] bg-[#EFECE5] overflow-hidden">
                      <ResilientImage
                        src={puppy.imageUrl}
                        alt={`${puppy.name}, ${puppy.color} ${puppy.sex} miniature poodle puppy`}
                        fallbackTitle={puppy.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2.5">
                        <p className="text-xs text-[#78716C] tabular-nums">
                          {puppy.sex} · {puppy.color} · {puppy.status}
                        </p>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                            {puppy.name}
                          </h3>
                          <span className="text-sm font-medium text-[#1C1917] tabular-nums">
                            {puppy.fee}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-[#44403C]">
                          {puppy.temperament}
                        </p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-[#E5E0D8]">
                        <dl className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <dt className="text-[#78716C]">Ready Date</dt>
                            <dd className="text-[#1C1917] font-medium tabular-nums">
                              {puppy.readyDate}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#78716C]">Est. Adult Weight</dt>
                            <dd className="text-[#1C1917] font-medium tabular-nums">
                              {puppy.estimatedAdultWeight}
                            </dd>
                          </div>
                        </dl>

                        <button
                          type="button"
                          onClick={() => onSelectPuppy(puppy)}
                          className="w-full py-2.5 px-4 text-sm font-medium text-[#1B4332] border border-[#1B4332] rounded-md hover:bg-[#1B4332] hover:text-[#FAF8F4] transition-colors"
                        >
                          View Full Dossier &amp; Pedigree
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Google Doc Puppy Application Section */}
      <section
        id="puppy-application"
        className="py-14 md:py-20 bg-[#F4F0E8] border-b border-[#E5E0D8]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
                Placement &amp; Questionnaire
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917]">
                Apply via our Google Doc Puppy Questionnaire
              </h2>
              <p className="text-base leading-relaxed text-[#44403C]">
                Our questionnaire takes roughly five minutes and helps us
                understand your daily routine, living environment, grooming plans,
                and temperament preferences before matching you with a puppy or
                reserving a place on an upcoming litter waitlist.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                <div className="bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg p-5 space-y-1.5">
                  <p className="text-xs font-medium text-[#1B4332]">Step 01</p>
                  <p className="font-serif text-lg font-medium text-[#1C1917]">
                    Read Our Approach
                  </p>
                  <p className="text-xs leading-relaxed text-[#57534E]">
                    Confirm our care routines and health guarantee align with your
                    expectations.
                  </p>
                </div>
                <div className="bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg p-5 space-y-1.5">
                  <p className="text-xs font-medium text-[#1B4332]">Step 02</p>
                  <p className="font-serif text-lg font-medium text-[#1C1917]">
                    Submit Google Doc
                  </p>
                  <p className="text-xs leading-relaxed text-[#57534E]">
                    Share your household details securely via our online Google
                    application form.
                  </p>
                </div>
                <div className="bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg p-5 space-y-1.5">
                  <p className="text-xs font-medium text-[#1B4332]">Step 03</p>
                  <p className="font-serif text-lg font-medium text-[#1C1917]">
                    Personal Call
                  </p>
                  <p className="text-xs leading-relaxed text-[#57534E]">
                    We respond within 24 hours to arrange a video introduction or
                    kennel visit.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg p-7 md:p-8 space-y-5">
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                  Alderwick Puppy Application Form
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Opens our hosted Google Doc / Form questionnaire in a new tab.
                  No reservation fee is requested until after our introductory
                  conversation.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={config.googleDocFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors"
                >
                  <span>Open Google Doc Application Form</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyFormUrl}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium text-[#44403C] border border-[#D6D0C6] rounded-md hover:bg-[#F2EDE4] transition-colors"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                      <span>Form Link Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Google Doc Form Link</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-[#78716C] pt-2 border-t border-[#E5E0D8]">
                Have specific questions before applying?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-[#1B4332] font-medium underline underline-offset-4"
                >
                  Send us a private message
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Litters Schedule */}
      {showLittersSection && (
        <section className="py-14 md:py-20 border-b border-[#E5E0D8]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl space-y-2 mb-10">
              <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
                Waitlist Calendar
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#1C1917]">
                Planned Future Litters
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                We raise only two to three carefully spaced litters per year so
                every mother and puppy receives undivided daily attention.
              </p>
            </div>

            <div className="space-y-4">
              {futureLitters.map((litter) => (
                <div
                  key={litter.id}
                  className="bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <p className="text-xs font-medium text-[#1B4332]">
                      {litter.season}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                      {litter.pairing}
                    </h3>
                  </div>

                  <div className="lg:col-span-5 space-y-1.5 text-sm text-[#44403C]">
                    <p>
                      <span className="text-[#78716C]">Expected Coats:</span>{' '}
                      {litter.expectedColors} ·{' '}
                      <span className="tabular-nums">{litter.estimatedWeight}</span>
                    </p>
                    <p>
                      <span className="text-[#78716C]">Clearances:</span>{' '}
                      {litter.clearances}
                    </p>
                    <p className="text-xs text-[#57534E]">{litter.notes}</p>
                  </div>

                  <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
                    <span className="text-xs font-medium text-[#1C1917]">
                      {litter.waitlistStatus}
                    </span>
                    <a
                      href={config.googleDocFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>Join Waitlist via Google Doc</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SEO FAQ Accordion */}
      <section className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-2 mb-10">
            <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
              Common Questions
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#1C1917]">
              Miniature Poodle Care, Health &amp; Registration FAQ
            </h2>
          </div>

          <div className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-xl font-medium text-[#1C1917]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#57534E] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#44403C] max-w-3xl">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
