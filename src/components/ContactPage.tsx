import {type FormEvent, useState} from 'react';
import {CheckCircle2, ExternalLink, Mail, MapPin, Phone} from 'lucide-react';
import type {BreederConfig, PageId} from '../types/breeder';

interface ContactPageProps {
  config: BreederConfig;
  initialSubject?: string;
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  householdSummary: string;
  timeline: string;
  message: string;
}

export function ContactPage({
  config,
  initialSubject = '',
  onNavigate,
}: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    householdSummary: '',
    timeline: 'Available Litter (Immediate)',
    message: initialSubject
      ? `I would like to ask a question regarding ${initialSubject}.`
      : '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.fullName.trim()) {
      setErrorMsg('Please provide your name.');
      return;
    }
    if (!emailPattern.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!form.message.trim()) {
      setErrorMsg('Please include a brief note about your household or question.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <section className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs tracking-[0.16em] uppercase text-[#78716C]">
            Contact &amp; Consultations
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[1.1] font-medium text-[#1C1917]">
            Speak directly with {config.breederName}.
          </h1>
          <p className="text-base leading-relaxed text-[#44403C]">
            Whether you have questions about miniature poodle coat care, health
            documentation, or an upcoming litter, we welcome thoughtful enquiries
            before or alongside our formal Google Doc application.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Details & Google Doc Reminder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F4F0E8] border border-[#E2DDD4] rounded-lg p-7 space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
                Private Kennel Office
              </h2>

              <dl className="space-y-4 text-sm text-[#44403C]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#1C1917]">Location</dt>
                    <dd>{config.location} (Private home visits by appointment)</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#1C1917]">Email</dt>
                    <dd>{config.email}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#1C1917]">Telephone</dt>
                    <dd className="tabular-nums">{config.phone}</dd>
                    <dd className="text-xs text-[#78716C] mt-0.5">
                      {config.consultationHours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg p-7 space-y-3">
              <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
                Ready to submit an application?
              </h2>
              <p className="text-sm leading-relaxed text-[#57534E]">
                For formal placement consideration on our current or Spring 2027
                litters, please complete our Google Doc questionnaire first.
              </p>
              <div className="pt-1 flex flex-col gap-2.5">
                <a
                  href={config.googleDocFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors"
                >
                  <span>Open Google Doc Application</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-xs font-medium text-[#1B4332] hover:underline underline-offset-4 text-left pt-1"
                >
                  Review our breeding &amp; health standards first →
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Pre-Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#E2DDD4] rounded-lg p-7 md:p-9">
            {submitted ? (
              <div className="py-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-[#1B4332]">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  <h2 className="font-serif text-3xl font-medium text-[#1C1917]">
                    Enquiry Received
                  </h2>
                </div>
                <p className="text-base text-[#44403C] leading-relaxed">
                  Thank you, {form.fullName}. {config.breederName} reviews all
                  personal messages personally and responds within 24 business
                  hours.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={config.googleDocFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors"
                  >
                    <span>Proceed to Google Doc Form</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        householdSummary: '',
                        timeline: 'Available Litter (Immediate)',
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 text-sm font-medium text-[#1C1917] border border-[#D6D0C6] rounded-md hover:bg-[#F2EDE4] transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
                    Send a Direct Enquiry
                  </h2>
                  <p className="text-sm text-[#57534E]">
                    Tell us a little about your home and what questions we can
                    answer.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-md bg-[#FDF2F2] border border-[#E5BABA] text-sm text-[#7F1D1D]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#44403C]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, fullName: e.target.value}))
                      }
                      placeholder="Claire & Julian Vance"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D0C6] rounded-md text-[#1C1917] placeholder:text-[#A8A29E]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#44403C]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, email: e.target.value}))
                      }
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D0C6] rounded-md text-[#1C1917] placeholder:text-[#A8A29E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#44403C]"
                    >
                      Telephone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, phone: e.target.value}))
                      }
                      placeholder="(212) 555-0148"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D0C6] rounded-md text-[#1C1917] placeholder:text-[#A8A29E]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-timeline"
                      className="block text-xs font-medium text-[#44403C]"
                    >
                      Preferred Timing
                    </label>
                    <select
                      id="contact-timeline"
                      value={form.timeline}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, timeline: e.target.value}))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D0C6] rounded-md text-[#1C1917]"
                    >
                      <option>Available Litter (Immediate)</option>
                      <option>Spring 2027 Litter</option>
                      <option>Summer 2027 Litter</option>
                      <option>General Breed Research</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-household"
                    className="block text-xs font-medium text-[#44403C]"
                  >
                    City &amp; Living Setting (Optional)
                  </label>
                  <input
                    id="contact-household"
                    type="text"
                    value={form.householdSummary}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        householdSummary: e.target.value,
                      }))
                    }
                    placeholder="e.g., Hybrid work schedule, quiet apartment in Boston"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D0C6] rounded-md text-[#1C1917] placeholder:text-[#A8A29E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#44403C]"
                  >
                    Questions or Notes *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, message: e.target.value}))
                    }
                    placeholder="Share any questions about our parents, genetic clearances, coat care, or scheduling a video call..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D0C6] rounded-md text-[#1C1917] placeholder:text-[#A8A29E]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors"
                >
                  Send Pre-Enquiry Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
