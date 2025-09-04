import { WebPlugin } from '@capacitor/core';

import type { NativeWebViewPlugin } from './definitions';

export class NativeWebViewWeb extends WebPlugin implements NativeWebViewPlugin {
  async echo(options: { value: string }): Promise<{ value: string }> {
    console.log('ECHO', options);
    return options;
  }

  async open(options: { url: string }): Promise<{ success: boolean }> {
    console.log('NativeWebView.open() called in web environment.');
    window.open(options.url);
    return { success: true };
  }
}
