// What a pattern takes where more is known of its value.
interface O { a?: string; k: "x" | "y"; in?: { p?: number; q: string | number }; l: (number | undefined)[]; t: [string | undefined, number?] } declare const o: O; declare let ol: O; declare const oo: O | undefined; declare const b: boolean; declare const w: { o: O };
// ---
if (o.a) { let { a } = o; a.size(); a = undefined; }
if (o.a) { const { ...r } = o; r.a.size(); }
if (o.k === "x") return; const { k } = o; const z: "y" = k;
if (ol.a) { const f = () => { const { a } = ol; a.size(); }; }
if (o.a) { const f = () => { const { a } = o; a.size(); }; }
ol.a = "x"; ol = o; const { a } = ol; a.size();
ol.a = "x"; ol.a = undefined; const { a } = ol; a.size();
if (o.a) { const { a } = (o); a.size(); }
if (o.a) { const { a } = o!; a.size(); }
if (o.a) { const { a } = o as O; a.size(); }
if (!o.a) { const { a } = o; const z: undefined = a; }
if (!o.a) { const { a } = o; const z: "" | undefined = a; }
if (o.a) { for (const { a } of [o]) a.size(); }
const { a } = o; if (o.a) a.size();
const { a } = o; if (a) o.a.size();
if (o.a) { const { a } = { ...o }; a.size(); }
if (o.a) { const { a } = o; print(a.size()); const f = ({ a }: O) => a.size(); }
if (o.t[0]) { let z: string; [z] = o.t; z.size(); } // missed: an array that is assigned to does not see what is known
