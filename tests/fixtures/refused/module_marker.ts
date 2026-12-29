// `__esModule` among what a module exports. In a pattern TypeScript looks at the first name alone.
declare const o: { __esModule: number; a: number; b: number[] };
// ---
export const __esModule = 1;
export let a = 1, __esModule = 2;
export const { __esModule } = o;
export const { a: __esModule } = o;
export const { b: [__esModule] } = o;
export const [, __esModule] = [1, 2];
export const { ...__esModule } = { a: 1 };
export const { __esModule = 1 } = {} as { __esModule?: number };
export const { __esModule: { x } } = { __esModule: { x: 1 } }, [__esModule] = [1];
export const __esModule;
export const [__esModule];
export let __esModule!;
namespace N { export const __esModule = 1; }
declare global { export const __esModule: 1; }
declare namespace N { export const __esModule: 1; namespace M { export const __esModule: 2; } }
export declare const __esModule: 1;
export const { a, __esModule } = o; print(a, __esModule);
export const { __esModule: marker } = o; print(marker);
const { __esModule } = o; print(__esModule);
export function __esModule() {}
const __esModule = 1; export { __esModule };
