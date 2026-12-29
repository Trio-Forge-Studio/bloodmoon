// rules: roblox-ts/no-function-expression-name
const members = function same() { enum E { same, other = same } return E; };
const looped = function same() { for (var same of [1]) {} };
const written = function same() { let same: number; same = 1; };
const typed = function same() { const same = 1; const x: same = 1; return x; };
const inner = function same() { return function (same: number) { return same; }; };
const classes = function same() { class same {} return () => new same(); };
const generic = function same<same>(value: same) { return value; };
