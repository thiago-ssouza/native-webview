import { registerPlugin } from '@capacitor/core';

import type { NativeWebViewPlugin } from './definitions';

const NativeWebView = registerPlugin<NativeWebViewPlugin>('NativeWebView', {
  web: () => import('./web').then((m) => new m.NativeWebViewWeb()),
});

export * from './definitions';
export { NativeWebView };
