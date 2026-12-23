interface Gauge { get level(): number; set level(v: number); get top(): number; }
declare const gauge: Gauge;
declare const list: readonly string[];
declare function isNumber(value: unknown): asserts value is number;
declare const value: unknown;
type Kind = `plain`;
// ---
{ gauge.level = 1; }
{ gauge.top = 1; }
{ gauge.level = "a"; }
{ list[0] = "a"; }
{ const k: Kind = "plain"; }
{ const k: Kind = "other"; }
{ value + 1; }
{ isNumber(value); value + 1; }
{ isNumber(value); value.size(); }
{ let a: readonly number; }
