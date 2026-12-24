// The places that may copy a value to a local first, for `bindings.mjs`: what is done with a name
// of each type. `V` is the name, `W` the name where it is written to, `D` another value of its
// type, and `N`, `S`, `P` a number, a string and anything, which may run code of their own.

const any = ["V", "V === D", "V !== D", "D === V", "V === V", "(V, P)", "(P, V)", "(x > 1 ? V : D)", "(fb() ? P : V)", "void V", "V as unknown", "assert(V)", "typeOf(V)", "tostring(V)", "same(V)", "same<unknown>(V)",
	"use(V, P)", "use(P, V)", "use(V, V, P)", "use(V)", "use(`${V}`, P)", "use(() => V)", "[V, P]", "[P, V, P]", "[V].size()", "[V, V][N]", "[[V, P], [V]]", "{ a: V, b: P }", "{ a: P, b: V }", "{ [N]: V, b: P }",
	"`${V}${P}`", "`${P}${V}`", "`a${V}`", "tg`a${V}b${P}`", "new Map([[S, V]])", "new Map([[V, P]])", "new Set([V, D])", "[1].map(() => V)", "obs.map(o => [o, V, P])",
	"fn(V)", "x = fn(V, P)", "x += fn(V, P)", "ob.n += fn(V, P)", "ob.f(fn(V, P))", "ob.m(fn(P, V))", "mb1?.m(fn(V, P))", "xs.push(fn(V), N)", "math.max(fn(V), N)",
	"(W = D)", "use(V, W = D)", "use(V, (W = D), V)", "[V, W = D, V]", "V === (W = D)", "use(W = D, V)", "(x > 1 ? (W = D) : V)", "`${V}${W = D}`", "x + (W = D, 1)", "xs[N] = fn(V, W = D)"];
const anyStatements = [
	"switch (V) {\ncase D:\nuse(1);\nbreak;\ndefault:\nuse(2);\n}", "switch (V) {\ncase D:\ncase D:\nuse(V);\n}", "switch (V) {\ncase D:\nuse(V);\ncase D:\nuse(P);\n}",
	"switch (fn(V)) {\ncase N:\nuse(V);\n}", "switch (fn()) {\ncase fn(V):\nuse(V);\nbreak;\ncase N:\nuse(P);\n}", "switch (V) {\ncase V:\nuse(1);\n}", "switch (V) {\ndefault:\nuse(V);\n}", "switch (true) {\ncase V === D:\nuse(V);\n}",
	"if (V === D) use(V); else use(P);", "while (V === D) {\nuse(V);\nW = D;\n}", "do {\nuse(V);\n} while (V === D);", "for (const q of [V, D]) use(q, V);",
	"const q = V;\nuse(q, P);", "let q = V;\nuse(q);", "const [q, r] = [V, P];\nuse(q, r);", "let [q, r] = [V, V];\nuse(q, r);", "const { q } = { q: V };\nuse(q);", "const q = { a: V, ...ob, b: P };\nuse(q);", "const q = [V, ...xs, P];\nuse(q);", "use(...xs, V, P);",
	"let q = D;\n[q, W] = [V, q];\nuse(q);", "[W] = [D];", "[W, x] = [D, N];", "({ q: W } = { q: D });", "let q: unknown;\nq = W = D;", "ob2.z = V;", "ob2[S] = V;", "ob2[S] = [V, P];",
	"const q = () => V;\nuse(q);", "const q = function () {\nreturn [V, P];\n};\nuse(q);", "const q = <T,>(y: T) => [y, V, P];\nuse(q);", "function q(y = V) {\nreturn y;\n}\nuse(q);", "const q = async () => {\nuse(V, await pn());\n};\nuse(q);",
	"class Q {\nq = V;\nr = [V, P];\n}\nuse(Q);", "class Q {\nstatic q = V;\n[S]() {\nreturn V;\n}\n}\nuse(Q);", "try {\nuse(V, P);\n} catch {\nuse(V);\n}", "throw V;", "{\nconst x = fn(V);\nuse(x, V);\n}",
];

const elements = [
	"<Box a={V} b={P} />", "<Box a={P} b={V} />", "<Box a={V} b={W = D} />", "<Box a={V}>{P}</Box>", "<Box>{V}{P}</Box>", "<Box>{P}a{V}</Box>", "<Box {...ob} a={V} />", "<Box a={V} {...ob} b={P} />", "<Box a={V} {...fo()}>{V}</Box>", "<>{V}<Box a={V} /></>",
	"<Box a={() => V} b={V} />", "<Box a={`${V}`} b={P} />", "<Box><Box a={V} b={P} /></Box>", "(V === D ? <Box a={V} /> : <Box b={P} />)", "use(<Box a={V} />, W = D)", "[<Box a={V} />, V]", "<Box a={fn(V, P)} b={V} />", "(fb() ? <Box>{V}</Box> : undefined)",
];
const maybeElements = ["<Box>{V && <Box />}</Box>", "<Box>{V ? <Box a={V} /> : P}</Box>", "<Box a={V ?? P} b={V} />", "(V && <Box a={V} />)", "<Box a={V || D}>{V}</Box>"];
const objectElements = ["<Box {...V} />", "<Box {...V} b={P} />", "<Box a={P} {...V} />", "<Box a={V.n} b={V.o?.n}>{V.xs}</Box>", "<Box {...V} {...ob} />"];
const listElements = ["V.map(q => <Box a={q} b={V} />)", "<Box>{V.map(q => <Box a={q} />)}</Box>", "<Box>{...V}</Box>", "<Box>{V}</Box>", "<Box a={V[N]} b={V.size()} />"];

const maybes = ["V ?? D", "V ?? P", "V || D", "V && P", "!V", "!!V", "(V ? P : 2)", "use(V ?? N, P)", "[V || P, x]", "(W ??= D)", "(W ||= D)", "(W &&= D)", "use(V, W ??= D)", "V !== undefined && P", "V === undefined ? P : V", "(V || D) === D", "x > 1 && V", "mn() ?? V", "mn() || V || D"];
const maybeStatements = ["if (V) use(V);", "if (!V) use(P); else use(V);", "while (V) {\nuse(V);\nbreak;\n}", "W ??= D;", "W ||= D;", "W &&= D;", "if (V && fb()) use(V);", "if (V || P) use(V);", "for (; V;) break;", "const q = V ?? D;\nuse(q);", "const q = V && P;\nuse(q);", "do use(1); while (V && fb());", "use(V ? V : D);"];

const numbers = [
	"V + N", "N + V", "V - N", "V * (x = 2)", "V / N", "V % N", "V ** N", "N ** V", "-V", "~V", "V << N", "N >>> V", "V & N", "V | V", "V ^ N", "V < N", "N >= V", "V + S", "S + V", "V + V + N", "V * N + V", "(V + 1) * N", "use(V + 1, N)", "use(-V, N)", "use(V < 3, P)",
	"W++", "++W", "W--", "use(W++)", "use(++W, V)", "use(V, W++)", "use(W++, V)", "[W++, W++]", "V + W++", "W++ + V", "V * ++W", "(W += N)", "use(V, W += N)", "(W -= V)", "(W *= N)", "(W **= 2)", "(W <<= N)", "(W %= V)", "(W |= N)", "(W >>>= 1)", "use(W += 1, W -= 1)",
	"xs[V]", "xs[V - 1]", "xs[V + 1]", "xs[V] + N", "use(xs[V], N)", "xs[V]++", "use(xs[V]++, N)", "(xs[V] += N)", "use(xs[V] += N)", "(xs[V] = N)", "use(xs[V] = V)", "(xs[W++] += V)", "xs[W++]", "xs[V] ** N", "ob[V]", "mb1?.xs[V]", "mb1?.xs[V + 1]", "mxs?.[V]", "mb1?.f(V)", "mb1?.k?.(V, N)", "ob.k?.(V, N)", "obs[V]?.o?.m(V)", "obs[V].n++", "delete ob[V]", "[1, 2][V]", "fa()[V]", "fs().sub(V, N)", "ft(V)[0]",
	"xs.push(V, N)", "xs.push(V)", "xs.unshift(V)", "xs.insert(V, N)", "xs.insert(N, V)", "xs.remove(V)", "xs.unorderedRemove(V)", "xs.indexOf(V, N)", "xs.includes(V)", "xs.move(V, N, V)", "xs.map(q => q + V)", "xs.reduce((p, q) => p + q, V)", "xs.reduce((p, q) => p + q + N, V)", "new Array<number>(V)", "new Array<number>(V, N)", "xs.mapFiltered(q => (q > V ? q : undefined))", "xs.find(q => q === V)",
	"math.max(V, N)", "math.min(N, V)", "math.floor(V)", "math.clamp(V, 1, N)", "math.abs(V) + N", "V.idiv(N)", "V.idiv(V)", "nums.add(V)", "nums.has(V)", "nums.delete(V)", "nums.add(V).add(N)", "words.set(S, V)", "words.set(S, V).set(S, N)", "words.get(`${V}`)", "string.char(V, N)", "bit32.band(V, N)", "string.rep(S, V)", "fs().rep(V)", "fs().format(V, N)", "new Vector3(V, N, V)", "vec.mul(V)", "vec.add(new Vector3(V, N))", "vec.mul(V).X + N", "tonumber(S, V)", "$tuple(V, N)", "typeIs(V, \"number\")", "string.format(S, V, N)", "ob.f(V)", "ob.m(V)", "use(ob.f(V), V)", "fo(V).m(V)",
];
const numberStatements = [
	"W++;", "W += N;", "W -= V;", "W = V + N;", "W = W + 1;", "xs[V] = N;", "xs[V] += N;", "xs[V] += V;", "xs[V]++;", "xs[V] ??= N;", "xs[V] ||= N;", "xs[V] &&= V;", "xs[V] = xs[N];", "xs[V] = W++;", "xs[W++] = V;", "ob[V] = S;", "ob[V] ??= S;", "ob[V] += S;", "obs[V].n += N;", "obs[V].xs[V] ??= N;", "[xs[V], xs[N]] = [xs[N], xs[V]];", "[x, xs[V]] = [xs[V], x];",
	"for (let i = V; i < N; i++) use(i);", "for (let i = 0; i < V; i++) use(i);", "for (let i = 0; i < V; i++) {\nuse(i);\nW = D;\n}", "for (let i = 0; i <= V - 1; i++) use(i);", "for (let i = 0; i < 10; i += V) use(i);", "for (let i = V; i > 0; i -= V) use(i, V);", "for (let i = V; i >= V; i--) use(() => i);", "for (let i = 1; i < xs.size() + V; i++) use(i);", "for (const i of $range(V, N)) use(i);", "for (const i of $range(1, V, V)) use(i);", "for (const i of $range(V, 10, -V)) use(i);", "for (const i of xs) use(i + V);", "for (let i = 0; i < 3; i++) use(xs[V + i]);",
	"while (V < N) W++;", "while (W-- > 0) use(V);", "if (V > N) use(V);", "if (V) use(V);", "if (V && fb()) use(V);", "if (!V) use(1);", "switch (V) {\ncase 1:\nuse(1);\nbreak;\ncase 2:\nuse(2);\n}", "switch (V) {\ncase 1:\ncase x:\nuse(1);\ncase N:\nuse(V);\n}", "switch (V + 1) {\ncase 1:\nuse(1);\n}", "enum Q { A = 1, B = 2 }\nuse(Q[V]);", "class Q {\nq = xs[V];\n}\nuse(Q);", "const { [V]: q } = ob;\nuse(q);", "const q = { [V]: N, [N]: V };\nuse(q);", "xs.push(V, N);", "xs.insert(V, N);", "xs.unorderedRemove(V);", "xs.remove(V);", "xs.unshift(V);", "nums.add(V);", "words.set(S, V);",
	"void (V + N);", "const q = [V, N, ...xs, V];\nuse(q);", "x = V;", "x = V > 1 ? V : N;", "x = V || N;", "x = V ?? N;", "use(V || N);", "use(V && N);", "W ||= N;", "W &&= N;", "use(W ||= N);", "use(!V);", "use(V ? 1 : 2);",
];

const strings = [
	"V + S", "S + V", "V + N", "N + V", "V + V", "(W += S)", "use(V, W += S)", "(W += N)", "V.size()", "V.size() + N", "V.sub(N)", "V.sub(N, N)", "V.upper()", "V.upper().lower()", "V.rep(N)", "V.split(S)", "V.split(\"\")", "fs().split(V)", "V.find(S)", "V.gsub(S, V)", "V.format(N, S)", "V.byte(N)", "V.reverse()", "V.match(S)", "V.size() > 0 && V", "[...V]", "[...V, S]", "use(...[...V])", "V < S", "V > V",
	"ob2[V]", "use(ob2[V], P)", "(ob2[V] = P)", "delete ob2[V]", "ob2[V] ?? P", "V in ob2", "words.get(V)", "words.set(V, N)", "words.set(V, N).set(S, x)", "words.has(V)", "words.delete(V)", "new Map([[V, N]])", "new Map([[V, N], [S, x]])", "new Set([V])", "zs.push(V, S)", "zs.join(V)", "zs.includes(V)", "zs.indexOf(V)", "xs.join(V)", "typeIs(V, \"string\")", "typeIs(P, V as \"string\")", "tonumber(V)", "tonumber(V, N)", "string.sub(V, N)", "error(V)", "assert(P, V)", "{ [V]: N, b: P }", "{ [V]: N, [S]: V }",
	"`${V}`", "`${V}-${V}${S}`", "`${V}${N}`", "(V ? V : S)", "V || S", "V && S", "!V", "tg`${V}`", "new Instance(V as \"Part\")", "V.size() === N",
];
const stringStatements = [
	"W += S;", "W += N;", "W = V + S;", "W ||= S;", "ob2[V] = P;", "ob2[V] ??= P;", "ob2[V] = [V, P];", "words.set(V, N);", "words.delete(V);", "for (const c of V) use(c);", "for (const c of V) {\nuse(c, V);\n}", "const [q, r] = V.split(S);\nuse(q, r);", "const { [V]: q } = ob2;\nuse(q);", "const { [V]: q = P, [S]: r } = ob2;\nuse(q, r);", "const q = { [V]: N, ...ob, [S]: V };\nuse(q);",
	"if (V) use(V);", "if (V === \"\") use(V);", "if (V && fb()) use(V);", "if (V.size() > N) use(V);", "while (V.size() < N) W += \"a\";", "switch (V) {\ncase \"a\":\nuse(1);\nbreak;\ncase \"b\":\ncase S:\nuse(2);\n}", "zs.push(V);", "zs.push(V, S);", "class Q {\n[V]() {\nreturn 1;\n}\n}\nuse(Q);", "error(V);", "throw V;", "const q = [...V];\nuse(q);", "const [q, ...r] = [...V];\nuse(q, r);",
];

const lists = [
	"V[N]", "V[0]", "V[x]", "use(V[N], P)", "use(V, V[0], P)", "V[V.size() - 1]", "V[N] === V[x]", "(V[N] = V[0])", "use(V[N] = V[0])", "V[N] ?? P", "V[N] || P", "delete V[N]", "V.size()", "V.size() + N", "use(V.size(), P)", "V.isEmpty()", "!V.isEmpty()", "V.isEmpty() ? P : V[0]", "V.pop()", "use(V.pop(), P)", "V.shift()", "V.remove(N)", "V.unorderedRemove(N)", "use(V.unorderedRemove(N))",
	"[...V]", "[...V, ...V]", "[...V, P]", "[P, ...V]", "[...V, ...xs, P]", "use(...V)", "use(P, ...V)", "use(...V, P)", "use(...V, ...V)", "{ ...V }", "$tuple(...V)", "select(N, ...V)", "new Set(V)", "new Set([...V])", "new ReadonlySet(V)", "new Map(V.map(q => [q, 1] as const))",
	"V.join(S)", "V.join()", "V.map(q => q)", "V.map(q => q)[N]", "V.map((q, i) => [q, i, V])", "V.map((q, i, l) => l.size())", "V.map(q => [q]).size()", "V.filter(q => q !== V[0])", "V.filter(() => fb()).size()", "V.mapFiltered(q => q)", "V.find(q => q === V[N])", "V.findIndex(() => fb())", "V.every(q => q === V[0])", "V.some(() => fb())", "V.includes(V[N])", "V.indexOf(V[0], N)", "V.sort()", "V.sort(() => fb())", "V.reduce(p => p)", "V.forEach(q => use(q, V))",
	"V.clear()", "use(V.clear())", "V.move(0, N, 1)", "V.move(0, 1, N, V)", "V.push(V[0], V[N])", "V.push(V[0])", "V.push()", "use(V.push(V[0]))", "V.push(...V)", "V.push(...V, V[N])", "V.unshift(V[0])", "V.unshift(V[N], V[0])", "V.insert(N, V[0])", "V.insert(N, V[N])", "typeIs(V, \"table\")", "next(V)", "math.max(V.size(), N)", "xs.push(V.size(), N)", "[V.size(), N, V.size()]",
];
const listStatements = [
	"V[N] = V[0];", "V[0] = V[N];", "V[x] = V[x + 1];", "V.push(V[0]);", "V.push(V[0], V[N]);", "V.push(...V);", "V.pop();", "V.shift();", "V.clear();", "V.remove(N);", "V.unorderedRemove(N);", "V.insert(N, V[0]);", "V.unshift(V[0]);", "V.forEach(q => use(q));", "V.forEach((q, i) => use(q, i, V));", "V.sort((p, q) => p === q);",
	"for (const q of V) use(q);", "for (const q of V) {\nuse(q, V);\n}", "for (const [i, q] of ipairs(V)) use(i, q);", "for (let i = 0; i < V.size(); i++) use(V[i]);", "for (let i = V.size() - 1; i >= 0; i--) V.remove(i);", "while (V.size() > 0) V.pop();",
	"const [q, r] = V;\nuse(q, r);", "const [q = V[1], ...r] = V;\nuse(q, r);", "const [, q] = V;\nuse(q);", "const { [0]: q } = V;\nuse(q);", "[V[0], V[1]] = [V[1], V[0]];", "[V[0], V[N]] = [V[N], V[0]];", "[V[0], x] = [V[N], N];", "W = [...V, ...V];", "W = [V[0], ...V];",
	"if (V.isEmpty()) use(V);", "if (V[0]) use(V[0]);", "switch (V[N]) {\ncase V[0]:\nuse(1);\n}", "switch (V.size()) {\ncase 0:\nuse(V);\nbreak;\ncase N:\nuse(P);\n}", "const q = V.pop();\nuse(q, V);",
];
const numberLists = ["V[N] += N", "V[N]++", "use(V[N]++)", "use(++V[N])", "use(V[N] += N, P)", "(V[N] ??= N)", "V[N] + V[N]", "V[V[0]]", "V[V[N]]++", "V.reduce((p, q) => p + q, N)", "V.reduce((p, q) => p + q)", "V.push(N, x)", "V.push(N)", "use(V.push(N, N))", "V.unshift(N, x)", "V.insert(N, N)", "math.max(...V)", "math.max(N, ...V)", "V.sort((p, q) => p < q)[0]", "string.char(...V)", "V.indexOf(N)", "V.includes(N, x)", "nums.add(V[N])"];
const objectLists = ["V[N].n++", "V[N].m(N)", "V[N]?.o?.n", "V.map(q => q.n)", "V.map(({ n }) => n + x)", "V[V[0].n]", "V.pop()?.n", "(V[N].n += V[0].n)", "V.find(({ s }) => s === \"a\")?.n"];
const objectListStatements = ["for (const { n: q, s: r } of V) use(q, r);", "V[N].n = V[0].n;", "V[N].xs[N] += x;", "const [{ n: q }] = V;\nuse(q);"];

const objects = [
	"V.n", "V.n + N", "use(V.n, P)", "V[\"n\"]", "V[N]", "V[x]", "V.xs[N]", "V.xs[V.n]", "V.n++", "use(V.n++)", "use(++V.n, V.n)", "(V.n += N)", "use(V.n += N)", "(V.n = N)", "use(V.n = N, V)", "(V.z ??= N)", "use(V.z ??= N)", "(V.s ||= S)", "(V.o = V)", "V.xs[N]++", "(V.xs[N] += V.n)", "(V.o!.n += N)", "delete V.s", "use(delete V.o)",
	"V.f(N)", "V.m(N)", "V.m(V.n)", "V[\"m\"](N)", "use(V.m(N), P)", "V.f(V.f(N))", "V.g?.(N)", "V.k?.(N, x)", "V.o?.n", "V.o?.m(N)", "V.o?.o?.xs[N]", "V.o?.xs.size()", "V.s?.upper()", "V.ss?.[N]", "V.ss?.join(S)", "V.o!.n", "V.o?.g?.(V.n)", "V.xs.push(N)", "V.xs.push(N, x)", "V.xs.map(q => q + V.n)", "V.xs.size()", "V.xs.sort()[0]", "[...V.xs]", "use(...V.xs, P)",
	"{ ...V }", "{ ...V, n: N }", "{ n: N, ...V }", "{ ...V, ...ob, b: P }", "\"n\" in V", "V.s ?? S", "V.z ?? V.n", "V.z || N", "V.b && P", "!V.b", "V.b ? V.n : N", "V.o === V", "V.f === V.f", "`${V.n}${V.s}`", "V.s! + S", "V.n < N", "V.n ** N", "use(V.f, P)", "math.max(V.n, N)", "obs.push(V)", "obs.push(V, fo())", "obs.includes(V)", "obs.indexOf(V)", "new Set([V]).has(V)", "new Map([[V, V.n]])",
];
const objectStatements = [
	"V.n += N;", "V.n++;", "V.n = N;", "V.n = V.z ?? N;", "V.z ??= N;", "V.z = undefined;", "V.s ||= S;", "V.s! += S;", "V.b &&= fb();", "V.o = V;", "V.o ??= D;", "V.xs[N] = V.n;", "V.xs[N] += V.n;", "V.xs[V.n]++;", "V.f = q => q;", "V.f = V.g ?? V.f;", "delete V.s;", "delete V[N];", "W = V.o!;",
	"V.m(N);", "V.f(N);", "V.g?.(N);", "V.k?.(N, x);", "V.o?.m(N);", "V.o?.xs.push(N);", "V.xs.push(N, x);", "V.xs.pop();",
	"const { n: q } = V;\nuse(q);", "const { n: q, s: r = S } = V;\nuse(q, r);", "const { o: { n: q } = V, ...r } = V;\nuse(q, r);", "const { n: q, ...r } = V;\nuse(q, r);", "({ n: x } = V);", "({ n: x, z: V.z } = V);", "[V.n, x] = [x, V.n];", "const q = { ...V, n: N };\nuse(q);",
	"for (const q of V.xs) use(q, V);", "for (const [q, r] of pairs(V)) use(q, r);", "for (let i = 0; i < V.n; i++) use(i);", "for (let i = 0; i < V.xs.size(); i += V.n) use(i);", "if (V.b) use(V);", "if (V.z !== undefined && V.z > N) use(V.z);", "if (V.o) use(V.o.n);", "while (V.n < N) V.n++;",
	"switch (V.n) {\ncase 1:\nuse(1);\nbreak;\ncase N:\nuse(V);\n}", "switch (V.s) {\ncase undefined:\nuse(1);\ncase \"a\":\nuse(V.n);\n}",
];
const maybeObjects = ["V?.n", "use(V?.n, P)", "V?.n ?? N", "V?.s?.upper()", "V?.m(N)", "V?.f(N)", "V?.[\"n\"]", "V?.xs[N]", "V?.xs[x]", "V?.o?.n", "V?.o?.m(N)", "V?.g?.(N)", "V?.k?.(N, x)", "V?.xs.push(N)", "V?.xs.map(q => q + x)", "V?.o!.n", "V!.n", "V!.n++", "V?.b && P", "!V?.b", "V?.n === N", "{ ...V, b: P }", "{ ...V }", "use(V?.m(V.n), P)", "delete V?.s", "V?.xs.size()", "V ? V.n : N", "V && V.n", "V && V.m(N)", "(V ?? ob).n", "(V || ob).m(N)", "V !== undefined ? V.xs[N] : N", "V?.o === V", "`${V?.n}`", "[V?.n, V?.z, P]", "(V?.o ?? ob).n++"];
const maybeObjectStatements = ["V?.m(N);", "V?.f(N);", "V?.g?.(N);", "V?.xs.push(N);", "V?.xs.clear();", "V?.o?.xs.push(N, x);", "if (V?.b) use(V);", "if (V) V.n++;", "if (V !== undefined) {\nV.n += N;\n}", "if (!V) use(1); else use(V.n);", "switch (V?.n) {\ncase undefined:\nuse(1);\nbreak;\ncase N:\nuse(V);\n}", "while (V?.b) W = V.o;", "for (const q of V?.xs ?? []) use(q);", "const { n: q } = V ?? ob;\nuse(q);", "const q = V?.o?.o?.n;\nuse(q);", "V!.n = N;", "V!.n += N;", "V!.xs[N] ??= x;", "delete V?.s;"];
const maybeLists = ["V?.[N]", "V?.[x]", "V?.[0]", "use(V?.[N], P)", "V?.size()", "V?.push(N)", "V?.push(N, x)", "use(V?.push(N))", "V?.pop()", "V?.map(q => q + x)", "V?.map(q => q + x).size()", "V?.includes(N)", "V?.isEmpty()", "[...(V ?? xs)]", "[...(V ?? []), P]", "V?.join(S)", "V![N]", "V![N]++", "V?.filter(q => q > x)[0]", "V?.reduce((p, q) => p + q, N)", "V && V[N]", "V?.forEach(q => use(q))", "V?.insert(N, x)", "V?.remove(N)", "V?.find(q => q > x)", "V?.sort()?.[0]"];
const maybeListStatements = ["V?.push(N, x);", "V?.push(N);", "V?.clear();", "V?.forEach(q => use(q));", "if (V && V.size() > N) use(V[0]);", "for (const q of V ?? xs) use(q);", "if (V?.isEmpty()) use(1);", "V![N] = x;", "V?.remove(N);", "V?.unorderedRemove(N);"];

const calls = ["V(N)", "V(x)", "use(V(N), P)", "V(V(N))", "V(N) + V(x)", "use(V, V(N))", "xs.map(V)", "xs.map(q => V(q))", "V === V", "ob.f(V(N))", "V(N) > 0 && P", "[V(N), N]", "(fb() ? V : ob.f)(N)", "(V, V)(N)", "{ f: V, n: V(N) }", "xs.push(V(N), N)", "xs[V(N)]", "xs[V(N)]++", "(V ?? ob.f)(N)", "`${V(N)}`", "math.max(V(N), N)", "pcall(V, N)", "new Set([V])"];
const callStatements = ["V(N);", "const q = V;\nuse(q(N));", "xs.forEach(V);", "xs[V(N)] = N;", "xs[V(N)] += V(N);", "switch (V(N)) {\ncase V(x):\nuse(1);\nbreak;\ncase 2:\nuse(V);\n}", "for (let i = V(0); i < V(10); i += V(1)) use(i);", "ob.f = V;", "ob.f = q => V(q);", "while (V(N) < 3) use(V);", "x += V(N);", "x = V(x++);", "const { f: q } = { f: V };\nuse(q(N));", "task.spawn(V, N);", "pcall(V, N);", "if (V(N)) use(V);"];
const maybeCalls = ["V?.(N)", "use(V?.(N), P)", "V?.(V?.(N) ?? N)", "V!(N)", "V && V(N)", "V ? V(N) : N", "V?.(N) ?? P", "(V ?? ob.f)(N)", "[V?.(N), P]"];
const maybeCallStatements = ["V?.(N);", "if (V) V(N);", "V && V(N);", "V!(N);", "x += V?.(N) ?? 1;", "const q = V?.(N);\nuse(q);"];

const maps = ["V.get(S)", "V.get(S)! + N", "use(V.get(S), P)", "V.set(S, N)", "use(V.set(S, N))", "V.set(S, N).set(S, x)", "V.has(S)", "use(V.has(S), P)", "V.delete(S)", "use(V.delete(S), P)", "V.size()", "use(V.size(), N)", "V.isEmpty()", "V.clear()", "[...V]", "[...V, P]", "new Map([...V])", "use(...V)", "V.forEach((q, r) => use(q, r, V))", "V.get(S) ?? N", "V.set(S, (V.get(S) ?? 0) + 1)", "V.has(S) && V.get(S)", "xs[V.size()]", "(V.get(S) ?? 0) + N", "{ ...V }", "V.get(`${N}`)", "V.set(fs(V), V.size())"];
const mapStatements = ["V.set(S, N);", "V.set(S, N).set(S, x);", "V.delete(S);", "V.clear();", "V.forEach((q, r) => use(q, r));", "for (const [q, r] of V) use(q, r);", "for (const [q, r] of V) {\nuse(q, V);\nV.delete(q);\n}", "for (const q of V) use(q);", "if (V.has(S)) V.delete(S);", "const q = V.get(S);\nuse(q);", "const [q] = V;\nuse(q);", "const [q, r] = [...V];\nuse(q, r);", "V.set(S, V.get(S)! + 1);", "if (V.isEmpty()) use(V);", "W = new Map([[S, N]]);", "while (V.size() < N) V.set(S, x);"];
const sets = ["V.has(N)", "use(V.has(N), P)", "V.add(N)", "use(V.add(N))", "V.add(N).add(x)", "V.delete(N)", "use(V.delete(N), P)", "V.size()", "use(V.size(), N)", "V.isEmpty()", "V.clear()", "[...V]", "[...V, N]", "[...V, ...V]", "new Set([...V, N])", "use(...V)", "V.forEach(q => use(q, V))", "V.has(N) && P", "xs[V.size()]", "math.max(...V)"];
const setStatements = ["V.add(N);", "V.add(N).add(x);", "V.delete(N);", "V.clear();", "V.forEach(q => use(q));", "for (const q of V) use(q);", "for (const q of V) {\nuse(q, V);\n}", "if (V.has(N)) V.delete(N);", "const [q] = V;\nuse(q);", "const [q, r] = [...V];\nuse(q, r);", "W = new Set([N, x]);", "if (V.isEmpty()) use(V);"];

const instances = ["V.Name", "use(V.Name, P)", "(V.Name = S)", "use(V.Name = S)", "(V.Name += S)", "V.Parent", "V.Parent?.Name", "V.Parent!.Name", "V.FindFirstChild(S)", "V.FindFirstChild(S)?.Name", "use(V.FindFirstChild(S), P)", "V.WaitForChild(S).Name", "V.GetChildren()", "V.GetChildren().size()", "V.GetChildren()[N]", "[...V.GetChildren()]", "V.IsA(\"Part\")", "V.IsA(\"Part\") && V.Size.X", "V.IsA(\"Part\") ? V.Size : P", "V.GetChildren().map(q => q.Name)", "V.GetAttribute(S)", "V.GetFullName() + S", "V.IsDescendantOf(V)", "classIs(V, \"Part\")", "typeIs(V, \"Instance\")", "V.Name + V.ClassName", "V.Name.size()", "V.Name === S", "V.Clone()", "V.Changed.Connect(() => use(V))", "V.ChildAdded.Connect(q => use(q, V))", "V.FindFirstChildOfClass(\"Part\")?.Name ?? S"];
const instanceStatements = ["V.Name = S;", "V.Name += S;", "V.Name = V.ClassName;", "V.Parent = undefined;", "V.Parent = V;", "V.Destroy();", "V.SetAttribute(S, N);", "for (const q of V.GetChildren()) use(q);", "for (const q of V.GetChildren()) {\nif (q.IsA(\"Part\")) q.Size = q.Size.mul(N);\n}", "if (V.IsA(\"Part\")) V.Transparency += N;", "const { Name: q } = V;\nuse(q);", "V.Changed.Connect(() => {\nV.Name = S;\n});", "if (classIs(V, \"Part\")) use(V.Size);", "switch (V.Name) {\ncase \"a\":\nuse(V);\nbreak;\ncase S:\nuse(P);\n}", "V.GetChildren().forEach(q => q.Destroy());", "V.ClearAllChildren();"];
const maybeInstances = ["V?.Name", "use(V?.Name, P)", "V?.Parent?.Name", "V?.FindFirstChild(S)", "V?.FindFirstChild(S)?.Name", "V?.IsA(\"Part\")", "V?.IsA(\"Part\") ? V.Size : P", "V?.GetChildren().size()", "V?.GetChildren()[N]", "V && V.Name", "V?.Name ?? S", "V!.Name", "V?.Name.upper()", "V?.Destroy()"];
const maybeInstanceStatements = ["V?.Destroy();", "if (V) V.Name = S;", "if (V && V.IsA(\"Part\")) V.Transparency = N;", "V!.Name = S;", "for (const q of V?.GetChildren() ?? []) use(q);", "V?.SetAttribute(S, N);"];
const maybeNumbers = ["(V ?? 1) + N", "V! + N", "V !== undefined ? V + N : N", "xs[V ?? 0]", "xs[V!]", "(V || 2) ** N", "tostring(V ?? N)"];
const maybeStrings = ["V?.size()", "V?.upper()", "V?.sub(N)", "(V ?? S) + S", "V! + S", "V?.split(S)[0]", "V?.size() ?? N", "V?.upper().lower()", "words.get(V!)", "ob2[V ?? S]"];
const eithers = ["typeIs(V, \"number\")", "typeIs(V, \"number\") ? V + N : V + S", "typeIs(V, \"string\") && V.size()", "typeIs(V, \"number\") || P", "V === 1", "V === \"a\"", "V === 1 || V === \"a\"", "`${V}${N}`", "S + V", "V as number", "(V as number) + N", "xs[V as number]", "ob2[V]", "(ob2[V] = P)"];
const eitherStatements = ["if (typeIs(V, \"number\")) use(V + N); else use(V.size());", "switch (typeOf(V)) {\ncase \"number\":\nuse(V);\nbreak;\ncase \"string\":\nuse(P);\n}", "switch (V) {\ncase 1:\nuse(1);\nbreak;\ncase \"a\":\nuse(2);\nbreak;\ncase N:\nuse(V);\n}", "ob2[V] = P;", "ob2[V] ??= P;"];
const literals = ["V === \"a\"", "V === \"a\" ? P : V", "{ a: N, b: 2 }[V]", "V.size()", "`${V}!`", "ob2[V]", "(ob2[V] = P)", "V + S", "new Map([[V, N]])"];
const literalStatements = ["switch (V) {\ncase \"a\":\nuse(1);\nbreak;\ncase \"b\":\nuse(2);\nbreak;\n}", "switch (V) {\ncase \"a\":\nuse(1);\ncase \"b\":\nuse(V);\n}", "if (V === \"a\") use(V); else use(P);", "ob2[V] = P;", "const { [V]: q } = { a: N, b: x };\nuse(q);"];
const kinds = ["V === E.A", "E[V]", "V + N", "V === E.B || V === E.C", "xs[V]", "`${V}`", "V < E.C", "use(V, E.B, P)", "{ [E.A]: N, [E.B]: x, [E.C]: 1 }[V]", "(V as number) << N"];
const kindStatements = ["switch (V) {\ncase E.A:\nuse(1);\nbreak;\ncase E.B:\ncase E.C:\nuse(V);\n}", "switch (V) {\ncase E.A:\nuse(1);\ncase E.B:\nuse(P);\ndefault:\nuse(V);\n}", "if (V === E.A) use(V);", "xs[V] = N;", "xs[V] += N;"];
const instancesOfK = ["V.n", "V.n++", "V.m(N)", "(V.n += N)", "use(V.m(N), V.n)", "V.s ?? S", "V.s?.upper()", "{ ...V }", "V[\"m\"](V.n)"];
const instanceOfKStatements = ["V.n++;", "V.n += N;", "V.m(N);", "const { n: q } = V;\nuse(q);", "V.s ??= S;", "switch (V.n) {\ncase N:\nuse(V);\n}"];

const enums = ["V.A", "V", "use(V.A, P)", "use(V, P)", "use(V.A, N, V.A)", "V.B + N", "V[N]", "V[V.A]", "V[x]", "V[\"B\"]", "[V.A, P, V.C]", "V.A === N", "x === V.A || x === V.B", "V.A < V.B", "xs[V.B]", "xs[V.B] + N", "(xs[V.C] += N)", "`${V.A}`", "`${V.B}${P}`", "{ [V.A]: P, [V.B]: 1 }", "fb() ? V.A : V.B", "new Map([[V.A, P]])", "(x = V.B)", "use(V.C, x = V.B)", "words.set(S, V.A)", "xs.push(V.A, N)", "xs.push(V.A, V.B)", "xs.insert(V.A, N)", "xs.includes(V.A)", "math.max(V.B, N)", "V.C ** N", "-V.B", "tostring(V.A)"];
const enumStatements = ["switch (N) {\ncase V.A:\nuse(1);\nbreak;\ncase V.B:\nuse(V);\n}", "switch (V.A as number) {\ncase N:\nuse(1);\n}", "xs[V.B] = N;", "xs[V.B] += N;", "xs[V.B]++;", "for (let i = V.A as number; i < V.C; i++) use(i);", "for (let i = 0; i < V.B; i++) use(i);", "for (const i of $range(V.A, V.C)) use(i);", "const { A: q } = V;\nuse(q);", "const q = V;\nuse(q.A, P);", "let q = V.A;\nuse(q, V.B);", "x += V.B;", "if (x === V.B) use(V.A);", "for (const [q, r] of pairs(V)) use(q, r);", "use({ ...V });"];
const classes = ["new V()", "V", "use(new V(), P)", "use(V, P)", "V.st", "V.st + N", "V.st++", "use(V.st++, N)", "(V.st += N)", "V.sm(N)", "use(V.sm(N), P)", "new V().m(N)", "new V().n", "[V, P]", "V === V", "fo() instanceof V", "(fb() ? V : V).sm(N)", "tostring(V)", "`${V}`", "xs[V.st]", "(xs[V.st] += N)", "[new V(), new V()]", "xs.map(() => new V())", "use(V.sm, P)", "{ c: V, n: N }", "obs.push(V as never, fo())", "xs.push(V.st, N)", "V.sm(V.sm(N))", "V.sm(V.st++)"];
const classStatements = ["V.st = N;", "V.st += N;", "V.st++;", "V.sm(N);", "new V();", "const q = V;\nuse(new q(), P);", "const q = new V();\nq.n++;\nuse(q);", "class Q extends V {\nq = N;\n}\nuse(Q);", "class Q extends V {\nm(x: number) {\nreturn super.m(x) + N;\n}\n}\nuse(Q);", "switch (V.st) {\ncase 1:\nuse(1);\nbreak;\ncase N:\nuse(V);\n}", "for (let i = 0; i < V.st; i++) use(i);", "const { st: q } = V;\nuse(q);", "if (V.st > N) use(V);", "x = V.st;"];
const spaces = ["V.st", "use(V.st, P)", "V.n", "V.n++", "use(V.n++, N)", "(V.n += N)", "V.sm(N)", "use(V.sm(N), V.n)", "use(V, P)", "[V.n, P]", "[V, P]", "xs[V.n]", "(xs[V.n] += N)", "`${V.n}${P}`", "V.sm(V.n)", "V.n === N", "math.max(V.n, N)", "xs.push(V.st, N)", "V.st + N"];
const spaceStatements = ["V.n = N;", "V.n += N;", "V.n++;", "V.sm(N);", "switch (V.n) {\ncase V.st:\nuse(1);\nbreak;\ncase N:\nuse(V);\n}", "switch (V.st) {\ncase N:\nuse(V);\n}", "for (let i = V.n; i < V.st; i++) use(i);", "const { n: q } = V;\nuse(q);", "const q = V;\nuse(q.n, P);", "[V.n, x] = [x, V.n];", "xs[V.n] = N;", "if (V.n) use(V.n);"];

/** What is done with a name of a type: expressions, then statements. */
const both = (expressions, statements = []) => [...expressions.map(text => ({ text, statement: false })), ...statements.map(text => ({ text, statement: true }))];
const EVERY = both([...any, ...elements], anyStatements);
const MAYBE = [...EVERY, ...both([...maybes, ...maybeElements], maybeStatements)];
export const USES = {
	num: [...EVERY, ...both(numbers, numberStatements)],
	str: [...EVERY, ...both(strings, stringStatements)],
	bool: MAYBE,
	either: [...EVERY, ...both(eithers, eitherStatements)],
	maybeNum: [...MAYBE, ...both(maybeNumbers)],
	maybeStr: [...MAYBE, ...both(maybeStrings)],
	obj: [...EVERY, ...both([...objects, ...objectElements], objectStatements)],
	maybeObj: [...MAYBE, ...both([...maybeObjects, "<Box {...V} b={P} />", "<Box a={V?.n} b={P} />"], maybeObjectStatements)],
	arr: [...EVERY, ...both([...lists, ...numberLists, ...listElements], listStatements)],
	maybeArr: [...MAYBE, ...both(maybeLists, maybeListStatements)],
	strs: both([...lists, ...listElements], listStatements),
	objs: both([...lists, ...objectLists, ...listElements], [...listStatements, ...objectListStatements]),
	fun: [...EVERY, ...both(calls, callStatements)],
	maybeFun: [...MAYBE, ...both(maybeCalls, maybeCallStatements)],
	map: [...EVERY, ...both(maps, mapStatements)],
	set: [...EVERY, ...both(sets, setStatements)],
	inst: [...EVERY, ...both(instances, instanceStatements)],
	maybeInst: [...MAYBE, ...both(maybeInstances, maybeInstanceStatements)],
	lit: [...EVERY, ...both(literals, literalStatements)],
	kind: [...EVERY, ...both(kinds, kindStatements)],
	made: [...EVERY, ...both(instancesOfK, instanceOfKStatements)],
	enum: both(enums, enumStatements),
	class: both(classes, classStatements),
	space: both(spaces, spaceStatements),
};
