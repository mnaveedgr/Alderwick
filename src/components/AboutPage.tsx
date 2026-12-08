import {ArrowRight} from 'lucide-react';
import {BREEDER_PORTRAIT_URL} from '../data/initialBreederData';
import type {BreederConfig, PageId} from '../types/breeder';
import {ResilientImage} from './ResilientImage';

interface AboutPageProps {
  config: BreederConfig;
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
}

const CARE_MILESTONES = [
  {
    step: '01. Days 3 – 16',
    title: 'Early Neurological Stimulation & Scent Conditioning',
    description:
      'Gentle daily handling exercises alongside controlled scent introductions support stress resilience, cardiovascular steadiness, and early curiosity.',
  },
  {
    step: '02. Weeks 3 – 5',
    title: 'Sensory Surfaces & Household Acoustics',
    description:
      'Puppies explore natural hardwood, travertine, grass, and woven wool while acclimating gradually to kitchen appliances, doorbells, and recorded city sounds.',
  },
  {
    step: '03. Weeks 6 – 8',
    title: 'Grooming Table Manners & Crate Familiarity',
    description:
      'Because miniature poodles require lifelong coat care, each puppy experiences calm brushing, warm bath blow-drying, face and paw tidy-ups, and individual cozy crate rest.',
  },
  {
    step: '04. Weeks 8 – 10',
    title: 'Veterinary Clearance & Personalized Transition',
    description:
      'Comprehensive licensed veterinary exam, microchip registration, temperament evaluation, and a curated welcome kit with transition food and scent blanket.',
  },
];

const HEALTH_TESTS = [
  {
    test: 'OFA Patellar Luxation',
    standard: 'Certified Normal · Both Parents',
    detail: 'Physical orthopedic evaluation ensuring sound stifle alignment for lifelong agility.',
  },
  {
    test: 'OFA Hip Dysplasia',
    standard: 'Good / Excellent Radiographs',
    detail: 'Board-certified veterinary radiologist grading completed after 24 months of age.',
  },
  {
    test: 'Annual CAER Eye Exam',
    standard: 'Cleared Yearly by Ophthalmologist',
    detail: 'ACVO board-certified screening for juvenile cataracts and retinal wellness.',
  },
  {
    test: 'Complete Poodle DNA Panel',
    standard: 'PRA-prcd, vWD Type I, DM & NEWS Clear',
    detail: 'Laboratory-verified genetic profiles preventing hereditary vision, clotting, and neurological disorders.',
  },
];

export function AboutPage({config, onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* Breeder Biography Split */}
      <section className="border-b border-[#E5E0D8] py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] rounded-lg overflow-hidden border border-[#E2DDD4] bg-[#EFECE5]">
                <ResilientImage
                  src={BREEDER_PORTRAIT_URL}
                  alt={`${config.breederName}, miniature poodle breeder, holding an adult deep apricot miniature poodle in a garden courtyard`}
                  fallbackTitle={config.breederName}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs font-serif italic text-[#78716C]">
                {config.breederName} with CH Alderwick Copperfield in{' '}
                {config.location}.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
                About {config.kennelName}
              </p>
              <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[1.1] font-medium text-[#1C1917]">
                Preserving the poised temperament and longevity of the miniature
                poodle.
              </h1>

              <div className="space-y-4 text-base leading-relaxed text-[#44403C]">
                <p>
                  Hello, I’m {config.breederName}. When I established{' '}
                  {config.kennelName} over a decade ago, my goal was simple: to
                  raise registered miniature poodles in a quiet, attentive home
                  environment—dogs with the classic poise, emotional sensitivity,
                  and structural soundness that busy professionals and young
                  families can rely on for fifteen years or more.
                </p>
                <p>
                  Unlike high-volume kennels, our dogs live indoors as cherished
                  housemates. We plan just two or three litters each year,
                  allowing me to know every puppy’s personality intimately and to
                  support every adoptive household personally.
                </p>
              </div>

              <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-[#E5E0D8]">
                <div>
                  <p className="font-serif text-3xl font-medium text-[#1C1917] tabular-nums">
                    11+ Years
                  </p>
                  <p className="text-xs text-[#78716C] mt-0.5">
                    Dedicated Miniature Poodle Breeding
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-medium text-[#1C1917] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-[#78716C] mt-0.5">
                    OFA &amp; DNA Tested Breeding Stock
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-medium text-[#1C1917] tabular-nums">
                    2–3 Litters
                  </p>
                  <p className="text-xs text-[#78716C] mt-0.5">
                    Planned Annually in Home Care
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration & Health Testing Standards */}
      <section
        id="health-standards"
        className="py-14 md:py-20 bg-[#F4F0E8] border-b border-[#E5E0D8]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
              Registration &amp; Health Transparency
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917]">
              Verifiable credentials behind every pedigree.
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">
              Registration papers alone never guarantee health. Both AKC pedigree
              documentation and public, third-party veterinary screenings form
              the foundation of our program.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HEALTH_TESTS.map((item) => (
              <div
                key={item.test}
                className="bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg p-7 space-y-2.5"
              >
                <p className="text-xs font-medium text-[#1B4332]">
                  {item.standard}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                  {item.test}
                </h3>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Puppy Care & Socialization Curriculum */}
      <section
        id="care-curriculum"
        className="py-14 md:py-20 border-b border-[#E5E0D8]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
              Our Puppy Care Approach
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917]">
              Ten intentional weeks before homecoming.
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">
              Early developmental experiences shape how confidently a dog
              navigates city sidewalks, grooming salons, and quiet evenings at
              home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CARE_MILESTONES.map((milestone) => (
              <div
                key={milestone.step}
                className="border-t border-[#D6D0C6] pt-6 space-y-2"
              >
                <p className="text-xs font-medium text-[#1B4332] tabular-nums">
                  {milestone.step}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                  {milestone.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#44403C]">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[#E5E0D8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <p className="font-serif text-2xl font-medium text-[#1C1917]">
                Ready to see current puppies and planned pairings?
              </p>
              <p className="text-sm text-[#57534E]">
                View individual profiles or proceed directly to our Google Doc
                application form.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('puppies')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Available Puppies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
