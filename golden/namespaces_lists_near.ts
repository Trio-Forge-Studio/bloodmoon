// A name in the `export { }` of a namespace is all that it means where it is declared nearest:
// what has that name further out, and be it only as another kind of thing, has no part in it.
declare namespace first { const one: string; export { one }; }
declare namespace second { import one = first.one; export { one }; }
export import one = second.one;
print(one);
declare namespace whole { const all: number; function go(): void; export { all, go as run }; }
export import all = whole.all;
export import run = whole.run;
run();
const Shape = 1;
declare namespace shapes { interface Shape { size: number } export { Shape }; }
export import Sized = shapes.Shape;
const sized: Sized = { size: Shape };
print(sized.size);
declare namespace kinds { type kind = string; export { kind }; }
declare namespace again { import kind = kinds.kind; export { kind }; }
export import kind = again.kind;
const text: kind = "a";
print(text);
declare namespace outer { const deep: number; namespace inner { export { deep }; } }
export import deep = outer.inner.deep;
print(deep);
