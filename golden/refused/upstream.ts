declare const start: LuaTuple<[number, number]>;
// ---
{ const sum = [1, 2].reduce((held, n) => $tuple(held[0] + n, held[1]), start); print(sum[0], sum[1]); }
{ const [low] = [1, 2].reduce((held, n) => $tuple(held[0] + n, held[1]), start); print(low); }
{ print([1].map(n => $tuple(n, 1)).size()); }
{ [start].forEach(x => print(x)); }
{ print([1, 2].reduce((held, n) => [held[0] + n, held[1]] as [number, number], [0, 10] as [number, number])); }
{ const fixed = [1, 2, 3] as const; print(fixed.length); }
{ const list = [1, 2, 3]; print(list.length); }
{ outer: for (const x of [1]) { for (const y of [2]) { if (x < y) continue outer; } } }
