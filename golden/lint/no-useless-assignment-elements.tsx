// rules: no-useless-assignment
import React from "@rbxts/react";
declare const c: boolean;
export function A() { let B = () => <frame />; let x = 1; let y = <B />; x = 2; y = <B>{x}{(x = 3)}{y}</B>; B = A; return c && y; }
export function D() { let B = { E: A }; use(<B.E />); B = { E: A }; let k = 1; k = 2; return <frame key={k}>{c ? (k = 3) : k}</frame>; }
declare function use(...args: Array<unknown>): number;
