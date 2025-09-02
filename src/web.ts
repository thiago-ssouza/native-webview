import { WebPlugin } from '@capacitor/core';

import type { NativeWebViewPlugin } from './definitions';

export class NativeWebViewWeb extends WebPlugin implements NativeWebViewPlugin {
  async echo(options: { value: string }): Promise<{ value: string }> {
    console.log('ECHO', options);
    return options;
  }
}
