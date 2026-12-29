// rules: @typescript-eslint/no-unused-vars
import def, { one, two as three, type Four, five } from "a";
import * as space from "b";
import type { Only, Both } from "c";
import type Whole from "c";
import old = require("d");
import alias = space.inner;
import { asType, asSpace, exported, asValue } from "e";
declare function use(...args: Array<unknown>): number;
declare const list: Array<Array<number>>;
declare const obj: { a: number; b: number; c: { d: number }; e: number };

// Variables.
const never = 1;
let written = 1;
written = 2;
let later: number;
later = 3;
let bumped = 0;
bumped++;
++bumped;
let added = 0;
added += 1;
let itself = 1;
itself = itself + 1;
let twice = 1;
twice = twice + twice, use();
let kept = 1;
kept = use(kept);
let given = 1;
use(given++);
let givenToo = 1;
const taken = (givenToo += 1);
use(taken);
let logical: number | undefined;
logical ??= 1;
let sequence = 1;
use(), sequence++;
let last = 1;
use((use(), last++));
let dropped = 1;
(dropped++, use());
(use(), dropped++);
let inLoop = 1;
while (use()) {
	inLoop = inLoop + 1;
}
let inFor = 1;
for (let i = 0; i < 3; i++) {
	inFor = inFor * i;
}
let counter = 0;
for (let i = 0; use() > 1; i++) counter = counter + 1;
let typed: number, two2 = 2, three3: string = "";
let annotated: { a: number } = { a: 1 };
annotated = { a: 2 };
let parens = 1;
(parens) = (parens) + 1;
((parens))++;
let asserted = 1;
(asserted as number) = 2;
let notNull: number | undefined = 1;
notNull! += 1;

// Something in the value may keep the function that reads the name.
let handler = () => {};
handler = () => handler();
let stored = 1;
stored = use(() => stored);
let called = 1;
called = (() => called)();
let nested = 1;
nested = use((use(), () => nested));
let nestedToo = 1;
nestedToo = use((() => nestedToo, 1));
let inStatement = 1;
inStatement = (() => {
	const read = () => inStatement;
	return read();
})();
let inObject = {};
inObject = { read: () => inObject };
let inMethod = {};
inMethod = { read() { return inMethod; } };
let inNew = {};
inNew = new Map([[1, () => inNew]]);
let assignedInside = {};
let other: unknown;
assignedInside = (other = () => assignedInside);
use(other);

// Writes elsewhere.
let fromInside = 1;
function writes() {
	fromInside = 2;
	fromInside = fromInside + 1;
}
use(writes);
let outside = 1;
const changes = () => {
	outside = 5;
};
use(changes);

// Functions.
function alone() {}
function recursive() {
	recursive();
}
const arrow = () => {
	arrow();
};
const expression = function () {
	expression();
};
const wrapped = (() => {
	wrapped();
});
const named = function own() {
	return 1;
};
use(function ownToo() {});
function overloaded(a: number): void;
function overloaded(a: string): void;
function overloaded(a: unknown) {}
overloaded(1);
function ping() {
	pong();
}
function pong() {
	ping();
}
export function outer() {
	function inner() {}
	const x = 1;
	return () => {
		const x = 2;
	};
}

// Classes, enums, namespaces.
class Alone {}
class SelfUse {
	static make() {
		return new SelfUse();
	}
}
class Used {
	field = 1;
	constructor(readonly prop: number, public other = 2, plain: number) {}
	method(unused: number) {}
	set value(given: number) {}
	get value() {
		return 1;
	}
}
use(Used);
const inClass = class Inner {};
enum Unused {
	A,
	B = A,
}
enum Read {
	A,
}
use(Read.A);
namespace Space {
	export const a = 1;
	const hidden = 2;
	export function f() {
		return Space.a;
	}
}
namespace Dotted.Inside {
	const x = 1;
}

// Imports.
type Uses = asType | asSpace.Inner | typeof asValue;
export { exported };
use(five);

// `export` in all its places.
export const shown = 1, shownToo = 2;
export class Shown {}
export enum ShownEnum {}
export namespace ShownSpace {}
export interface ShownFace {}
export type ShownType = 1;
export const { a: fromPattern, c: { d: deep } } = obj;
const listed = 1;
const renamed = 2;
export { listed, renamed as other2 };
export default def;
