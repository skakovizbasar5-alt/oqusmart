// React типтері офлайн ортада орнатылмағандықтан – жеңіл декларация
declare module 'react' {
  export function useState<T>(init: T | (() => T)): [T, (v: T) => void];
  export function useEffect(fn: () => void | (() => void), deps?: unknown[]): void;
  export function useMemo<T>(fn: () => T, deps: unknown[]): T;
  const React: unknown; export default React;
}
declare module 'react-dom/client' { export function createRoot(el: Element): { render(n: unknown): void }; }
declare module 'react/jsx-runtime' { export const jsx: unknown; export const jsxs: unknown; export const Fragment: unknown; }
declare namespace JSX { interface IntrinsicElements { [k: string]: any } interface Element {} interface IntrinsicAttributes { key?: string | number } }
