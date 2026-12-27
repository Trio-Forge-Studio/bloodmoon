declare let v: number | undefined;
declare const o: { b?: number };
declare const m: Map<string, number>;
// ---
for (({ b: v = 1 } = o); v !== 3; ) print(v); // missed: roblox-ts crashes, and this has an answer
for (; v !== 3; ({ b: v = 3 } = o)) print(v); // missed: roblox-ts crashes, and this has an answer
for ((m.clear()); m.size() > 3; (m.clear())) print(v); // missed: roblox-ts crashes, and this has an answer
for ({ b: v = 1 } = o; v !== 3; { b: v = 3 } = o) print(v);
