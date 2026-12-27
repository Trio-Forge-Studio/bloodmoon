// Decorators on what can have none, with things in them that only mean something to who reads them.
export {};
// ---
@class { x: this }
@(class { x: this }) function f() {}
@dec(class { m(): this; }) const x = 1;
export @dec(class { m(): this; }) let x = 1;
@dec(class extends Missing { m(): Missing<this> {} }) function f() {}
@dec((x: Missing) => x) interface I {}
@dec(class { m(): this; }) export default 1;
@dec(class { m(): this; })
class A { @dec(class { m(): this; }) }
declare const dec: any; @dec export default function f() {}
declare const dec: any; @dec export default async function () {}
declare const dec: any; @dec export default interface I {}
declare const dec: any; @dec export default () => 1;
declare const dec: any; @dec export {};
declare const dec: any; @dec export * from "./x";
declare const dec: any; @dec import x from "./x";
declare const dec: any; @dec export = 1;
declare const dec: any; @dec export default abstract class A {}
declare const dec: any; @dec export @dec default class A {} // differs: the code TypeScript has for decorators on both sides of `export` is another
