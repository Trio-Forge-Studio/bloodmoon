interface Gauge { get level(): number; set level(v: number); get top(): number; }
declare const gauge: Gauge;
declare const list: readonly string[];
declare function isNumber(value: unknown): asserts value is number;
declare const value: unknown;
type Kind = `plain`;
// ---
{ gauge.level = 1; }
{ gauge.top = 1; } // differs: the message or its place
{ gauge.level = "a"; } // differs: the message or its place
{ list[0] = "a"; } // wording: the message
{ const k: Kind = "plain"; }
{ const k: Kind = "other"; } // differs: the message or its place
{ value + 1; }
{ isNumber(value); value + 1; }
{ isNumber(value); value.size(); } // differs: the message or its place
{ let a: readonly number; } // differs: the message or its place
