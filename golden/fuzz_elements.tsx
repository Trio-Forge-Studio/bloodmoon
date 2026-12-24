declare const React: {
	createElement: (tag: unknown, props?: object, ...children: unknown[]) => { made: true };
	Fragment: string;
};
declare function Box(props: { a?: unknown; children?: unknown }): { made: true };
declare const v: string | undefined;
declare const on: boolean;

// Nothing here says what an element is, and roblox-ts takes it all the same.
export const both = v && <Box a={v} />;
export const child = <Box>{v !== undefined && <Box />}</Box>;
export const either = v === undefined ? <Box /> : <></>;
export const nested = on && (v !== undefined ? <Box a={v} /> : <Box />);
if (v && <Box />) print(1);
