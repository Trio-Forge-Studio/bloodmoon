/** @jsx make */
/** @jsxFrag kit.All */
declare function make(tag: unknown, props?: object, ...children: Array<unknown>): string;
declare const kit: { All: string };
declare function Box(props: { size?: number }): string;

export const one = <Box size={1} />;
export const many = (
	<>
		<Box />
		text
	</>
);
