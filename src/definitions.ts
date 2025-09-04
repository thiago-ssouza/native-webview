export interface NativeWebViewPlugin {
  echo(options: { value: string }): Promise<{ value: string }>;

  open(options: { url: string }): Promise<{ success: boolean }>;
}
