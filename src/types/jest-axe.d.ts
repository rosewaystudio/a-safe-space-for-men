// Types for jest-axe (the package ships none and @types/jest-axe isn't installed).
// Lives in src/types so tsc and next build see it; a .d.ts under __tests__ would be picked up as a test file.
declare module 'jest-axe' {
  import type { AxeResults, RunOptions } from 'axe-core'
  export function axe(html: Element | string, options?: RunOptions): Promise<AxeResults>
  export const toHaveNoViolations: {
    toHaveNoViolations(results: AxeResults): { pass: boolean; message(): string }
  }
}

declare namespace jest {
  interface Matchers<R> {
    toHaveNoViolations(): R
  }
}
