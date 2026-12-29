// rules: roblox-ts/size-method, roblox-ts/no-object-math, roblox-ts/misleading-lua-tuple-checks, roblox-ts/no-post-fix-new, roblox-ts/no-preceding-spread-element
declare const list: Array<number>;
declare const map: Map<string, number>;
declare const v3: Vector3;
declare const props: { a: number };
declare function get(): LuaTuple<[number, string]>;
declare function pick(...args: Array<number>): number;
declare namespace React {
	function createElement(...args: Array<unknown>): unknown;
	const Fragment: unknown;
}
declare namespace JSX {
	interface IntrinsicElements {
		frame: { [name: string]: unknown };
	}
}

export const shown = (
	<frame Size={list.size()} Position={v3.add(v3)} {...props} Name="a" Made={new Vector3(1)}>
		{map.size()}
		{get()[0] ? <frame /> : undefined}
		{get()[0] && <frame Order={pick(...list, 1)} />}
		{...[list.size()]}
		<>{v3.mul(-1)}</>
	</frame>
);
export const odd = <map.size />;
