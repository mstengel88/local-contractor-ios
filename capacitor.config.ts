import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ghstickets.contractorquotes',
  appName: 'Contractor Quotes',
  webDir: 'www',
  server: {
    url: 'https://contractor.ghstickets.com',
    cleartext: false,
    allowNavigation: ['contractor.ghstickets.com'],
  },
  ios: {
    contentInset: 'automatic',
  },
};

export default config;
