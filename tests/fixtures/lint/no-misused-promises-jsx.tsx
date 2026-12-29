// rules: @typescript-eslint/no-misused-promises
interface Made { of: string }
declare namespace React { function createElement(...all: Array<unknown>): Made; }
declare global {
	namespace JSX {
		type Element = Made;
		interface IntrinsicElements { frame: { made?: () => void; late?: () => Promise<void>; Size?: number } }
	}
}
declare const make: () => Promise<void>;
declare function Button(props: { onClick: () => void; onLate?: () => Promise<void>; label?: string }): Made;
export const a = <Button onClick={async () => {}} onLate={make} label="a" />;
export const b = <Button onClick={make} label={"b"} />;
export const c = <Button onClick={() => {}} />;
export const d = <Button {...{ onClick: make }} />;
export const e = <frame made={async () => {}} late={async () => {}} />;
export const f = <frame made={(make)} />;
