/** @jsx ui.render.create */
const ui = { render: { create: () => 1 } };
declare namespace ui {
	namespace JSX {
		type Element = number;
		interface IntrinsicElements {
			box: { value: number };
		}
	}
}
function replace() {
	ui.render.create = () => 2;
	return 0;
}
let n = 0;
export const result = <box value={replace()}>{n++}</box>;
