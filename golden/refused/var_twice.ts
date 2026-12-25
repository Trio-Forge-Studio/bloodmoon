// A variable that `var` declares twice is one, of the type it has first.
// ---
declare var a: 1; declare var a: 2;
declare var a: { b: number }; declare var a: { b: number }; declare var a: { b: string }; a.b = "x";
declare var a: string; declare var a;
declare var a; declare var a: string; const b: number = a; const c: string = a; const d: never = a;
declare var a: string, a: number, a: string;
declare var a: 1; declare let a: 1;
declare let a: 1; declare var a: 1;
var a = 1; var a = 2;
var a = 1; var a = "x"; a = 3;
var a: number; var a: number = "x";
declare namespace N { var a: 1; var a: 2; } export const b: 2 = N.a;
declare global { var a: 1; var a: 2; } export const b: 2 = a;
