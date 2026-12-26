import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'ao.quebracabeca.angola',
  appName: 'Quebra-Cabeça Angola',
  webDir: 'www',
  bundledWebRuntime: false,
  android: { allowMixedContent: false },
  ios: { contentInset: 'automatic' }
};
export default config;
