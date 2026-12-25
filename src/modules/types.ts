import type { ComponentType } from 'react';

export type CryptoModuleId = 'asymmetric' | 'symmetric' | 'hybrid' | 'hashing' | 'signatures';

export type CryptoModuleStatus = 'available' | 'coming_soon';

export interface CryptoModuleProps {
  onBack: () => void;
}

export interface CryptoModuleAccent {
  badgeBg: string;
  badgeText: string;
  cardBorder: string;
  iconBg: string;
  buttonBg: string;
  buttonHover: string;
  softBg: string;
}

export interface CryptoModuleDefinition {
  id: CryptoModuleId;
  title: string;
  subtitle: string;
  tagline: string;
  ageLabel: string;
  durationLabel: string;
  status: CryptoModuleStatus;
  accent: CryptoModuleAccent;
  stepsCount: number;
  component?: ComponentType<CryptoModuleProps>;
}
