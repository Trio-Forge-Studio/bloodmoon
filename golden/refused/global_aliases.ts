// Aliases of namespaces in what a module adds to the global names.
declare namespace Kit {
	interface Node<P> {
		readonly kind: string;
		readonly props: P;
	}
	namespace Deep {
		type Name = "deep";
	}
}
// ---
declare global { namespace Out { import Lib = Kit; interface Element extends Lib.Node<number> {} } }⏎declare const e: Out.Element;⏎const kind: string = e.kind, props: string = e.props;
declare global { namespace Out { import Lib = Kit; interface Element extends Lib.Nope {} } }⏎declare const e: Out.Element;⏎const kind: string = e.kind;
declare global { namespace Out { import Name = Kit.Deep.Name; const name: Name; } }⏎const name: "other" = Out.name;
declare global { namespace Out { import Name = Kit.Deep.Nope; const name: Name; } }⏎const name: "other" = Out.name;
declare global { namespace Out { namespace In { import Lib = Kit; interface Element extends Lib.Node<number> {} } } }⏎declare const e: Out.In.Element;⏎const props: string = e.props;
declare global { import OutLib = Kit; interface OutElement extends OutLib.Node<number> {} }⏎declare const e: OutElement;⏎const props: string = e.props;
declare global { namespace Out { export import Lib = Kit; } }⏎declare const e: Out.Lib.Node<number>;⏎const props: string = e.props;
