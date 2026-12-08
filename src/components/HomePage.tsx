import {ArrowRight} from 'lucide-react';
import {
  HERO_IMAGE_URL,
  TESTIMONIALS,
} from '../data/initialBreederData';
import type {
  BreederConfig,
  FutureLitter,
  PageId,
  Puppy,
} from '../types/breeder';
import {ResilientImage} from './ResilientImage';

interface HomePageProps {
  config: BreederConfig;
  puppies: Puppy[];
  futureLitters: FutureLitter[];
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
  onSelectPuppy: (puppy: Puppy) => void;
}

export function HomePage({
  config,
  puppies,
  futureLitters,
  onNavigate,
  onSelectPuppy,
}: HomePageProps) {
  const availableCount = puppies.filter((p) => p.status === 'Available').length;

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E5E0D8]">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs tracking-[0.16em] uppercase text-[#57534E]">
                {config.registrationBody} · {config.location}
              </p>

              <h1 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] font-medium tracking-tight text-[#1C1917]">
                Thoughtfully raised miniature poodles for discerning homes.
              </h1>

              <p className="text-base md:text-[17px] leading-relaxed text-[#44403C] max-w-xl">
                At {config.kennelName}, every litter is planned years in advance
                around verifiable OFA health clearances, gentle household
                socialization, and the calm intelligence that makes the
                miniature poodle an extraordinary lifelong companion.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Understand Our Care Approach</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('puppies')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1917] underline underline-offset-4 decoration-[#A8A29E] hover:decoration-[#1B4332] hover:text-[#1B4332] transition-colors whitespace-nowrap py-2"
                >
                  View {availableCount > 0 ? `${availableCount} Available Puppies` : 'Puppies & Litters'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] lg:min-h-[460px] rounded-lg overflow-hidden border border-[#E2DDD4] bg-[#EFECE5]">
                <ResilientImage
                  src={HERO_IMAGE_URL}
                  alt="Groomed deep apricot miniature poodle sitting calmly beside a linen armchair in a sunlit living room"
                  fallbackTitle="Alderwick Miniature Poodles"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Standards Strip */}
          <div className="mt-12 pt-10 border-t border-[#E5E0D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1.5">
              <p className="font-serif text-xl font-medium text-[#1C1917]">
                OFA &amp; DNA Tested
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Patellas, hips, annual CAER eyes, and full genetic panels verified
                prior to every pairing.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-serif text-xl font-medium text-[#1C1917]">
                Home-Raised ENS
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Born in our quiet study with Early Neurological Stimulation and
                household sound conditioning.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-serif text-xl font-medium text-[#1C1917]">
                Registered Lineage
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">
                AKC-registered pedigrees selected for balanced conformation and
                non-shedding fleece coats.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-serif text-xl font-medium text-[#1C1917]">
                Lifetime Partnership
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Direct breeder guidance on grooming, nutrition, and transition
                routines long after homecoming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Enquiry Breeding Philosophy (01 - 03) */}
      <section className="py-16 md:py-24 border-b border-[#E5E0D8]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
              Before You Enquire
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917]">
              Why transparency comes before an application.
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">
              Finding a miniature poodle online should never feel opaque. We invite
              prospective families to review how our dogs are tested, raised, and
              matched before requesting a placement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article className="bg-[#F4F0E8] border border-[#E2DDD4] rounded-lg p-7 space-y-4">
              <p className="text-xs font-medium tracking-wider text-[#1B4332]">
                01. Health &amp; Registration
              </p>
              <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                Documented genetic clarity
              </h3>
              <p className="text-sm leading-relaxed text-[#44403C]">
                Every sire and dam holds public Orthopedic Foundation for Animals
                (OFA) records alongside full DNA clearance for PRA-prcd, vWD Type
                I, and Degenerative Myelopathy—paired with AKC pedigree registration.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('about', 'health-standards')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4"
              >
                <span>Review testing standards</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>

            <article className="bg-[#F4F0E8] border border-[#E2DDD4] rounded-lg p-7 space-y-4">
              <p className="text-xs font-medium tracking-wider text-[#1B4332]">
                02. Early Home Rearing
              </p>
              <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                Prepared for modern life
              </h3>
              <p className="text-sm leading-relaxed text-[#44403C]">
                From week three, puppies experience calm crate familiarity,
                clipper-hum desensitization, nail handling, and everyday home
                sounds so they settle smoothly into busy urban or suburban homes.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('about', 'care-curriculum')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4"
              >
                <span>See our 10-week curriculum</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>

            <article className="bg-[#F4F0E8] border border-[#E2DDD4] rounded-lg p-7 space-y-4">
              <p className="text-xs font-medium tracking-wider text-[#1B4332]">
                03. Thoughtful Placement
              </p>
              <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                Temperament-first matching
              </h3>
              <p className="text-sm leading-relaxed text-[#44403C]">
                Rather than first-come deposits, we evaluate each puppy’s natural
                confidence and energy level at seven weeks to pair them with your
                work schedule, home rhythm, and travel habits.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('puppies', 'puppy-application')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4"
              >
                <span>Explore application steps</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Featured Puppies & Upcoming Litters */}
      <section className="py-16 md:py-24 border-b border-[#E5E0D8]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
                Current &amp; Upcoming Companions
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917]">
                Puppies from our Autumn litter
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('puppies')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 self-start md:self-auto"
            >
              <span>See all puppies &amp; {futureLitters.length} planned litters</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {puppies.slice(0, 3).map((puppy) => (
              <article
                key={puppy.id}
                className="group bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFECE5]">
                  <ResilientImage
                    src={puppy.imageUrl}
                    alt={`${puppy.name}, ${puppy.color} ${puppy.sex} miniature poodle puppy`}
                    fallbackTitle={puppy.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs text-[#78716C] tabular-nums">
                      {puppy.sex} · {puppy.color} · {puppy.status}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                      {puppy.name}
                    </h3>
                    <p className="text-sm text-[#44403C] leading-relaxed line-clamp-3">
                      {puppy.temperament}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E0D8] flex items-center justify-between gap-4">
                    <span className="text-xs text-[#57534E] tabular-nums">
                      Ready {puppy.readyDate} · {puppy.estimatedAdultWeight}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectPuppy(puppy)}
                      className="text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      View Dossier
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Claim-to-Proof Social Proof */}
      <section className="py-16 md:py-24 bg-[#F4F0E8] border-b border-[#E5E0D8]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
              Voices From Alderwick Homes
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917]">
              Confidence verified years after homecoming.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg p-7 flex flex-col justify-between space-y-6"
              >
                <p className="text-sm leading-relaxed text-[#292524]">
                  “{item.quote}”
                </p>
                <footer className="pt-4 border-t border-[#E5E0D8] space-y-0.5">
                  <p className="text-sm font-medium text-[#1C1917]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#78716C]">{item.roleAndCity}</p>
                  <p className="text-xs text-[#57534E] pt-0.5">
                    Companion: {item.puppyName}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Final Pre-Enquiry Invitation */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-5">
          <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
            Begin the Conversation
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917]">
            Ready to learn if an Alderwick miniature poodle fits your home?
          </h2>
          <p className="text-base text-[#57534E] max-w-2xl mx-auto leading-relaxed">
            Read about Claire’s breeding philosophy, view our current litter and
            upcoming pairings, or complete our Google Doc puppy questionnaire to
            schedule an introductory conversation.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('puppies', 'puppy-application')}
              className="px-6 py-3 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors whitespace-nowrap"
            >
              Go to Puppies &amp; Application
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 text-sm font-medium text-[#1C1917] border border-[#D6D0C6] rounded-md hover:bg-[#F2EDE4] transition-colors whitespace-nowrap"
            >
              Ask a Question First
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
