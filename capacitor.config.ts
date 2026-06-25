import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kyara.gpsbackground',
  appName: 'gps-background-ionic',
  webDir: 'www',
  android: {
    useLegacyBridge: true,
  },
};

export default config;
