// rules: @typescript-eslint/prefer-namespace-keyword
module One { export const a = 1; }
export module Two { export module Three { export const a = 1; } }
declare module Four { const a: number; }
export declare module Five.Six { const a: number; }
export /* a */ module /* b */ Seven.Eight.Nine {}
namespace Ten { module Eleven {} }
export namespace module2 {}
declare module "twelve" { const a: number; }
declare namespace Thirteen.Fourteen {}
declare global {}
export const all = [One, Ten];
