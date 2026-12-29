// rules: @typescript-eslint/adjacent-overload-signatures [{ "ignoreAccessors": true }]
export interface One { get a(): number; b(): void; set a(c: number); b(c: 1): void; d: 1; b(c: 2): void }
export class Two { get a() { return 1; } b() {} set a(c: number) {} }
