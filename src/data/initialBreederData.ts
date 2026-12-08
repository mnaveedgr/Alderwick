import breederPortraitImg from '../assets/images/breeder_about_portrait_1796719489219.jpg';
import heroPoodleImg from '../assets/images/hero_miniature_poodle_1796719486624.jpg';
import puppyApricotImg from '../assets/images/puppy_apricot_portrait_1796719488539.jpg';
import puppyBlackImg from '../assets/images/puppy_black_portrait_1796719488334.jpg';
import puppyCreamImg from '../assets/images/puppy_cream_portrait_1796719488633.jpg';
import type {
  BreederConfig,
  FAQItem,
  FutureLitter,
  Puppy,
  Testimonial,
} from '../types/breeder';

export const BUILTIN_PUPPY_PHOTOS = [
  {
    label: 'Apricot Puppy (Oatmeal Throw)',
    url: puppyApricotImg,
  },
  {
    label: 'Cream Champagne Puppy (Travertine)',
    url: puppyCreamImg,
  },
  {
    label: 'Raven Black Puppy (Sunroom)',
    url: puppyBlackImg,
  },
  {
    label: 'Adult Apricot Miniature (Living Room)',
    url: heroPoodleImg,
  },
];

export const HERO_IMAGE_URL = heroPoodleImg;

export const BREEDER_PORTRAIT_URL = breederPortraitImg;

export const INITIAL_BREEDER_CONFIG: BreederConfig = {
  kennelName: 'Alderwick Miniature Poodles',
  breederName: 'Claire Bennett',
  location: 'Litchfield County, Connecticut',
  email: 'claire@alderwickpoodles.example',
  phone: '(860) 555-0194',
  consultationHours: 'Tuesday – Saturday, 10:00 AM – 5:00 PM EST',
  googleDocFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSfAlderwickMiniaturePoodleApplication/viewform',
  registrationBody: 'AKC & CKC Registered Lineage',
  kennelRegistryNote:
    'OFA CHIC Health-Tested Parents · Home-Raised in Small Planned Litters',
};

export const INITIAL_PUPPIES: Puppy[] = [
  {
    id: 'pup-winston',
    name: 'Winston',
    sex: 'Male',
    color: 'Deep Apricot',
    birthDate: '2026-10-12',
    readyDate: '2026-12-18',
    estimatedAdultWeight: '14–16 lbs',
    registration: 'AKC Limited Registration (Companion)',
    sire: 'CH Alderwick Copperfield (OFA Good / PRA Clear)',
    dam: 'Lady Clara of Willowbrook (OFA Normal / vWD Clear)',
    healthClearances: 'Clear by parentage for PRA-prcd, vWD, DM & NEWS',
    temperament:
      'Attentive, steady, and affectionate. Settles readily in quiet rooms and shows early enthusiasm for gentle leash and crate routines.',
    fee: '$3,600',
    status: 'Available',
    imageUrl: puppyApricotImg,
  },
  {
    id: 'pup-beatrice',
    name: 'Beatrice',
    sex: 'Female',
    color: 'Cream Champagne',
    birthDate: '2026-10-12',
    readyDate: '2026-12-18',
    estimatedAdultWeight: '13–15 lbs',
    registration: 'AKC Limited Registration (Companion)',
    sire: 'CH Alderwick Copperfield (OFA Good / PRA Clear)',
    dam: 'Lady Clara of Willowbrook (OFA Normal / vWD Clear)',
    healthClearances: 'Clear by parentage for PRA-prcd, vWD, DM & NEWS',
    temperament:
      'Graceful, observant, and deeply people-oriented. Well suited to an adult household or remote-working companion home.',
    fee: '$3,800',
    status: 'Available',
    imageUrl: puppyCreamImg,
  },
  {
    id: 'pup-theodore',
    name: 'Theodore',
    sex: 'Male',
    color: 'Raven Black',
    birthDate: '2026-10-20',
    readyDate: '2026-12-26',
    estimatedAdultWeight: '15–17 lbs',
    registration: 'AKC Limited Registration (Companion)',
    sire: 'Alderwick Midnight Regent (OFA CHIC #194820)',
    dam: 'Briarwood Velvet Rose (OFA Normal / CAER Clear)',
    healthClearances: 'Clear by parentage for PRA-prcd, vWD, DM & NEWS',
    temperament:
      'Bright-eyed, composed, and highly biddable. Excels at puzzle feeders, early grooming table manners, and calm evening settling.',
    fee: '$3,600',
    status: 'Reserved',
    imageUrl: puppyBlackImg,
  },
];

export const INITIAL_FUTURE_LITTERS: FutureLitter[] = [
  {
    id: 'lit-spring-27',
    season: 'Spring 2027 (Expected March)',
    pairing: 'CH Alderwick Copperfield × Lady Clara of Willowbrook',
    expectedColors: 'Deep Apricot & Red Miniature',
    estimatedWeight: '13–16 lbs',
    clearances: 'OFA Hips, Patellas, CAER Eyes & Complete DNA Panel',
    waitlistStatus: 'Waitlist Open',
    notes: 'Repeat pairing prized for soft, low-shedding curls and calm indoor manners.',
  },
  {
    id: 'lit-summer-27',
    season: 'Summer 2027 (Expected June)',
    pairing: 'Alderwick Midnight Regent × Hawthorne Pearl',
    expectedColors: 'Raven Black, Silver Beige & Cream',
    estimatedWeight: '14–17 lbs',
    clearances: 'OFA CHIC Certified Sire & Dam · Annual Ophthalmologist Exam',
    waitlistStatus: 'Limited Spots',
    notes: 'Ideal for active professionals seeking an athletic, trainable travel companion.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Hannah & David Morales',
    roleAndCity: 'Architect & Pediatrician · Brooklyn, NY',
    puppyName: 'Arthur (2024 Litter)',
    year: '2024',
    quote:
      'Before we ever met Arthur, Claire walked us through three generations of OFA eye and patella records. Arthur arrived at nine weeks already comfortable in a crate, unfazed by city street sounds, and remarkably gentle.',
  },
  {
    id: 'test-2',
    author: 'Dr. Jonathan Reid',
    roleAndCity: 'Senior Counsel · Boston, MA',
    puppyName: 'Margot (2025 Litter)',
    year: '2025',
    quote:
      'The transparency around genetic testing and early grooming conditioning set Alderwick apart from every online listing we reviewed. Margot settles quietly under my desk during hearings and charms every neighbor.',
  },
  {
    id: 'test-3',
    author: 'Sophia Lindqvist',
    roleAndCity: 'Creative Director · Greenwich, CT',
    puppyName: 'Oliver (2025 Litter)',
    year: '2025',
    quote:
      'Our veterinarian remarked on Oliver’s structural soundness and calm demeanor at his very first wellness visit. Claire’s ongoing guidance during his first six months gave us complete peace of mind.',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-size',
    question: 'How large do Alderwick miniature poodles grow as adults?',
    answer:
      'Our miniature poodles measure between 11 and 15 inches at the shoulder and typically mature to 13–17 pounds—compact enough for city apartments and cabin travel, yet sturdy enough for weekend trail walks.',
  },
  {
    id: 'faq-health',
    question: 'Which health tests and registrations accompany each puppy?',
    answer:
      'Both parents hold verifiable OFA certifications for patellar luxation, hips, and annual CAER ophthalmologist exams, alongside full Embark/Paw Print DNA clearances for PRA-prcd, vWD Type I, DM, and NEWS. Each puppy leaves with AKC registration paperwork, a 2-year congenital health guarantee, and full veterinary records.',
  },
  {
    id: 'faq-application',
    question: 'Why do you ask families to read your care approach before applying?',
    answer:
      'Miniature poodles are deeply intuitive companions that thrive on consistent grooming, mental enrichment, and thoughtful routines. Reviewing our care standards first ensures our puppies are placed in well-matched, lifelong homes rather than selected impulsively.',
  },
  {
    id: 'faq-visits',
    question: 'Can we meet you and the puppies before making a reservation?',
    answer:
      'Yes. Once your Google Doc application is reviewed, we schedule a live video introduction with Claire and the litter—followed by scheduled private home visits in Litchfield County once puppies have received their initial veterinary wellness checks.',
  },
];
