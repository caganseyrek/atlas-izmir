export function pipe(value: string, ...fns: ((value: string) => string)[]): string {
  return fns.reduce((result, fn) => fn(result), value);
}

export function hasContent(value: string | null | undefined): boolean {
  return value ? value.trim().length > 0 : false;
}

export function transformOrNull(value: string | null | undefined, transform: (value: string) => string): string | null {
  return value?.trim() ? transform(value) : null;
}
