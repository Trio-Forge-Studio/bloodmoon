// rules: @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access [{ "allowOptionalChaining": true }]
interface Made { of: string }
declare namespace React { function createElement(...all: Array<unknown>): Made; }
declare global {
	namespace JSX {
		type Element = Made;
		interface IntrinsicElements { frame: { made?: () => void; late?: () => Promise<void>; Size?: number } }
	}
}
declare const loose: any;
declare function Button(props: { label: string; size: unknown }): Made;
export const a = <Button label={loose} size={loose} />;
export const b = <Button label="a" size={1} />;
export const c = <Button {...loose} />;
export const d = <frame Size={loose} />;
loose?.a;
loose?.a.b;
loose.a?.b;
loose?.[loose];
