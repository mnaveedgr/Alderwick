import {ExternalLink, X} from 'lucide-react';
import type {Puppy} from '../types/breeder';
import {ResilientImage} from './ResilientImage';

interface PuppyDossierModalProps {
  puppy: Puppy | null;
  googleDocFormUrl: string;
  onClose: () => void;
  onEnquireAboutPuppy: (puppyName: string) => void;
}

export function PuppyDossierModal({
  puppy,
  googleDocFormUrl,
  onClose,
  onEnquireAboutPuppy,
}: PuppyDossierModalProps) {
  if (!puppy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="puppy-dossier-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg overflow-hidden shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close puppy dossier"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#FAF8F4]/90 border border-[#E2DDD4] text-[#1C1917] hover:bg-[#F2EDE4] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#EFECE5]">
            <ResilientImage
              src={puppy.imageUrl}
              alt={`${puppy.name}, ${puppy.color} ${puppy.sex} miniature poodle puppy`}
              fallbackTitle={puppy.name}
              className="w-full h-72 md:h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 md:p-8 space-y-5">
            <div>
              <p className="text-xs text-[#78716C] tracking-wide">
                {puppy.sex} · {puppy.color} · {puppy.status}
              </p>
              <h3
                id="puppy-dossier-title"
                className="font-serif text-3xl font-medium text-[#1C1917] mt-1"
              >
                {puppy.name}
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-[#44403C]">
              {puppy.temperament}
            </p>

            <dl className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Born / Ready</dt>
                <dd className="text-[#1C1917] font-medium tabular-nums text-right">
                  {puppy.birthDate} · Ready {puppy.readyDate}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Est. Adult Weight</dt>
                <dd className="text-[#1C1917] font-medium tabular-nums text-right">
                  {puppy.estimatedAdultWeight}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Registration</dt>
                <dd className="text-[#1C1917] text-right">{puppy.registration}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Sire &amp; Dam</dt>
                <dd className="text-[#1C1917] text-right">
                  {puppy.sire} × {puppy.dam}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Genetic Panel</dt>
                <dd className="text-[#1C1917] text-right">{puppy.healthClearances}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Placement Fee</dt>
                <dd className="text-[#1C1917] font-semibold tabular-nums text-right">
                  {puppy.fee}
                </dd>
              </div>
            </dl>

            <div className="pt-1 flex flex-col sm:flex-row gap-3">
              <a
                href={googleDocFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors whitespace-nowrap"
              >
                <span>Open Google Doc Application</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnquireAboutPuppy(puppy.name);
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#1C1917] border border-[#D6D0C6] rounded-md hover:bg-[#F2EDE4] transition-colors whitespace-nowrap"
              >
                Ask Claire a Question
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
