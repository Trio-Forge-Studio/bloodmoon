import a from "a.json" with { type: "json" }
import b, { c } from 'b.json' with { 'type': 'json' };
import * as d from "d.json" with {
  type: "json" };
import "e.json" with { type: "json", };
import f from "f.json" assert { type: "json" };
import g from "g.json" with { };
import h from "h.json" with { "resolution-mode": "import", type: "json" };
import i from "i.json" with { lazy: "true",

  type: "json" };
import j from "./a/rather/long/path/to/some/file/that/fills/the/line.json" with { type: "json" };
import k from "./a/rather/long/path/to/some/file/that/fills/the/line.json" with { lazy: "json", other: "x" };
import l from "l.json" /* one */ with /* two */ { /* three */ type: /* four */ "json" /* five */ } /* six */;
import m from "m.json" with { // seven
  type: "json", // eight
  // nine
};
import n from "n.json" with { /* ten */ };
import type o from "o" with { "resolution-mode": "require" };
export * from "p.json" with { type: "json" }
export * as q from "q.json" with { type:"json" };
export { r } from "r.json" with { type: "json" };
export { default as s } from "s.json" with { a: "b", "c": "d", "e-f": "g" };
export {} from "t.json" with { type: "json" };
type U = import("u", { with: { "resolution-mode": "import" } }).V<string>;
type W = typeof import("w", {with:{"resolution-mode":"require"},});
type X = import("./a/rather/long/path/to/some/file/that/fills/the/line", { with: { "resolution-mode": "import" } }).Y;
type Z = import("z", {
  // eleven
  with: { "resolution-mode": "import" } /* twelve */ });
const lazy = import("a.json", { with: { type: "json" } });
