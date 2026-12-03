import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'az.ringalo.app',
  appName: 'Ringalo',
  webDir: 'www',
  android: {
    allowMixedContent: false,
    captureInput: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#0b172e',
      showSpinner: false
    },
    StatusBar: {
      backgroundColor: '#0b172e',
      style: 'DARK'
    }
  }
};

export default config;
