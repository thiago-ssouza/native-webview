export interface NativeWebViewPlugin {
  echo(options: { value: string }): Promise<{ value: string }>;
}
