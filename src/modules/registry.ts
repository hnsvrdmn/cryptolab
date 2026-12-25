import { lazy } from 'react';
import type { CryptoModuleDefinition } from './types';

const AsymmetricModule = lazy(() => import('./asymmetric/AsymmetricModule'));
const SymmetricModule = lazy(() => import('./symmetric/SymmetricModule'));
const HybridModule = lazy(() => import('./hybrid/HybridModule'));
const HashingModule = lazy(() => import('./hashing/HashingModule'));
const SignaturesModule = lazy(() => import('./signatures/SignaturesModule'));

/**
 * Centrale lijst met alle cryptografie-modules in CryptoLab.
 * Elke module wordt lazy geladen zodat de app snel blijft op mobiel en desktop.
 */
export const CRYPTO_MODULES: CryptoModuleDefinition[] = [
  {
    id: 'asymmetric',
    title: 'Asymmetrische cryptografie',
    subtitle: 'Publiek slot, privésleutel',
    tagline:
      'Eerst helder uitgelegd met een hangslot en sleutel, daarna stap voor stap met simpele cijfers op een klok van 33.',
    ageLabel: '12+',
    durationLabel: '± 6 min',
    status: 'available',
    accent: {
      badgeBg: 'bg-emerald-50',
      badgeText: 'text-emerald-700',
      cardBorder: 'border-slate-200',
      iconBg: 'bg-slate-50',
      buttonBg: 'bg-slate-900',
      buttonHover: 'hover:bg-slate-800',
      softBg: 'from-white to-slate-50',
    },
    stepsCount: 7,
    component: AsymmetricModule,
  },
  {
    id: 'symmetric',
    title: 'Symmetrische cryptografie',
    subtitle: 'Eén gedeelde sleutel',
    tagline:
      'Zender en ontvanger gebruiken dezelfde sleutel. Ontdek op het alfabetwiel hoe snel dat is en wat het sleutel-deelprobleem is.',
    ageLabel: '12+',
    durationLabel: '± 5 min',
    status: 'available',
    accent: {
      badgeBg: 'bg-sky-50',
      badgeText: 'text-sky-700',
      cardBorder: 'border-slate-200',
      iconBg: 'bg-slate-50',
      buttonBg: 'bg-slate-900',
      buttonHover: 'hover:bg-slate-800',
      softBg: 'from-white to-slate-50',
    },
    stepsCount: 5,
    component: SymmetricModule,
  },
  {
    id: 'hybrid',
    title: 'Hybride encryptie',
    subtitle: 'Het beste van twee werelden',
    tagline:
      'Combineer asymmetrisch en symmetrisch precies zoals HTTPS dat doet: een kleine sessiesleutel veilig inpakken en grote data razendsnel versleutelen.',
    ageLabel: '12+',
    durationLabel: '± 5 min',
    status: 'available',
    accent: {
      badgeBg: 'bg-amber-50',
      badgeText: 'text-amber-700',
      cardBorder: 'border-slate-200',
      iconBg: 'bg-slate-50',
      buttonBg: 'bg-slate-900',
      buttonHover: 'hover:bg-slate-800',
      softBg: 'from-white to-slate-50',
    },
    stepsCount: 6,
    component: HybridModule,
  },
  {
    id: 'hashing',
    title: 'Hashing',
    subtitle: 'Digitale vingerafdruk',
    tagline:
      'Elke tekst wordt omgezet in een vaste code van gelijke lengte die je niet kunt terugrekenen. Ideaal voor wachtwoorden en bestandscontroles.',
    ageLabel: '12+',
    durationLabel: '± 5 min',
    status: 'available',
    accent: {
      badgeBg: 'bg-violet-50',
      badgeText: 'text-violet-700',
      cardBorder: 'border-slate-200',
      iconBg: 'bg-slate-50',
      buttonBg: 'bg-slate-900',
      buttonHover: 'hover:bg-slate-800',
      softBg: 'from-white to-slate-50',
    },
    stepsCount: 5,
    component: HashingModule,
  },
  {
    id: 'signatures',
    title: 'Digitale handtekeningen',
    subtitle: 'Afzender controleren',
    tagline:
      'Combineer hashing en asymmetrische cryptografie om zeker te weten dat een bericht echt van de juiste afzender komt en niet is gewijzigd.',
    ageLabel: '12+',
    durationLabel: '± 5 min',
    status: 'available',
    accent: {
      badgeBg: 'bg-rose-50',
      badgeText: 'text-rose-700',
      cardBorder: 'border-slate-200',
      iconBg: 'bg-slate-50',
      buttonBg: 'bg-slate-900',
      buttonHover: 'hover:bg-slate-800',
      softBg: 'from-white to-slate-50',
    },
    stepsCount: 6,
    component: SignaturesModule,
  },
];
