export const APP_CONFIG = {
  name: 'Apna Blinkit',
  tagline: 'Apni dukaan, ab aapke ghar!',
  defaultTown: 'Kannauj',
  serviceableTowns: ['Kannauj', 'Bilhaur'] as const,
} as const;

export const STORAGE_KEYS = {
  authToken: 'apna_blinkit_auth_token',
  selectedTown: 'apna_blinkit_selected_town',
} as const;
