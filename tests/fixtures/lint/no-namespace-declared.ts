// rules: @typescript-eslint/no-namespace [{ "allowDeclarations": true }]
namespace A {}
export namespace B { export const x = 1; namespace C {} export namespace D.E {} }
declare namespace F { namespace G {} const x: number; }
export declare namespace H {}
namespace I.J.K { export const y = 1; }
module L {}
declare global { namespace M {} interface N {} }
declare module "x" { namespace O {} }
/** what it is */ export /* a */ namespace P { export type Q = 1; }
export {};
