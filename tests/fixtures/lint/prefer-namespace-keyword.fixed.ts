// rules: @typescript-eslint/prefer-namespace-keyword
namespace One { export const a = 1; }
export namespace Two { export namespace Three { export const a = 1; } }
declare namespace Four { const a: number; }
export declare namespace Five.Six { const a: number; }
export /* a */ namespace /* b */ Seven.Eight.Nine {}
namespace Ten { namespace Eleven {} }
export namespace module2 {}
declare module "twelve" { const a: number; }
declare namespace Thirteen.Fourteen {}
declare global {}
export const all = [One, Ten];
