// rules: react-hooks/rules-of-hooks
import React, { memo, forwardRef, useState } from "@rbxts/react";
import { useThing as use2 } from "./things";
import * as Things from "./things";
import * as things from "./things";
declare const a: boolean, list: number[];
declare function useA(...args: unknown[]): boolean;
declare function user(...args: unknown[]): boolean;
declare function use_a(...args: unknown[]): boolean;
declare function wrap<T>(f: T): T;
// What a hook is.
function plain() { useA(); React.useState(1); Things.useThing(); things.useThing(); use2(); user(); use_a(); useA; new (useA as never)(); }
function typed() { useState<number>(1); useA?.(); (useA)(); (Things.useThing)(); Things?.useThing(); useA!(); (useA as () => void)(); Things["useThing"](); a && useA(); }
// What a component is, and what another hook.
function Component() { useA(); }
function useOwn() { useA(); }
function use1() { useA(); }
function used() { useA(); }
function _Component() { useA(); }
const Arrow = () => useA();
const arrow = () => useA();
const Expression = function () { useA(); };
const Named = function named() { useA(); };
const named = function Named() { useA(); };
const Wrapped = (() => useA());
const Cast = (() => useA()) as () => boolean;
const typedArrow: () => boolean = () => useA();
const TypedArrow: () => boolean = () => useA();
let Later: () => void, later: () => void;
Later = () => { useA(); };
later = () => { useA(); };
const table = { Field: () => useA(), field: () => useA(), Method() { useA(); }, method() { useA(); }, ["Computed"]: () => useA(), "Text": () => useA(), useField: () => useA(), text: a ? () => useA() : undefined };
Things.useThing = () => { useA(); };
Things.Thing = () => { useA(); };
const { Default = () => useA(), other = () => useA() } = {} as { Default?: () => boolean; other?: () => boolean };
function Takes(Inner = () => useA(), inner = () => useA(), typed: () => boolean = () => useA()) { return [Inner, inner, typed]; }
export default function () { useA(); }
// `memo` and `forwardRef`.
const memoed = memo(() => { useA(); if (a) useA(); });
const memoedToo = React.memo(() => { useA(); if (a) useA(); });
const passed = forwardRef((props, ref) => { useA(); if (a) useA(); return undefined; });
const passedToo = React.forwardRef((props, ref) => { if (a) useA(); return undefined; });
const memoedName = memo(function name() { useA(); });
const memoedComponent = memo(function Name() { if (a) useA(); });
const wrapped = wrap(() => { useA(); if (a) useA(); });
const inMemo = memo(wrap(() => { useA(); }));
const otherMemo = Things.memo(() => { if (a) useA(); });
// Callbacks.
function Callback() {
	list.map(() => useA());
	const handler = () => { useA(); };
	const Inner = () => { useA(); list.forEach(function () { useA(); }); };
	return <frame Event={{ Activated: () => useA() }} ref={() => { useA(); }}>{list.map(x => <textlabel Text={`${useA()}`} />)}</frame>;
}
list.map(() => useA());
function Element() { return a ? <frame BackgroundTransparency={useA() ? 1 : 0} /> : <frame />; }
// At the top level, in classes and in functions that are `async`.
useA();
const top = React.useState(1);
if (a) { useA(); }
namespace Space { export const inner = useA(); }
class Class extends React.Component {
	field = useA();
	arrow = () => useA();
	Arrow = () => useA();
	named = function Named() { useA(); };
	static start = useA();
	static { useA(); }
	constructor() { super({}); useA(); }
	render() { useA(); list.map(() => useA()); return <frame />; }
	useThing() { useA(); }
	get value() { return useA(); }
	static make() { useA(); }
	[`${useA()}`]() {}
}
function Outer() { return class { field = useA(); static { useA(); } method() { useA(); } }; }
async function Async() { useA(); if (a) useA(); }
const useAsync = async () => { useA(); };
async function notOne() { useA(); }
function* Generator() { useA(); yield 1; if (a) yield 2; useA(); }
// A callback in a loop that asks at its end.
function InDo() { do { list.map(() => useA()); } while (a); }
do { useA(); } while (a);
while (a) { useA(); }
// Written over lines.
function lines() {
	React
		// here
		.useState(1);
	return React.useContext(
		undefined as never,
	);
}
