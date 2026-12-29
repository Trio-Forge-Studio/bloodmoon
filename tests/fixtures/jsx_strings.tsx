declare namespace React {
	function createElement(tag: string, props: unknown, ...children: Array<unknown>): string;
	namespace JSX {
		type Element = string;
		interface IntrinsicElements {
			text: { label?: string; "data-name"?: string };
		}
	}
}
export const multiline = (
	<text
		label="
A
  B\n&quot;&apos;"
	/>
);
export const single = <text label='&apos;"\path' />;
export const plain = <text label="A B" />;
export const empty = <text label="" />;
export const named = <text data-name="&eacute;&#x1F600; &nope; & &amp;lt;" label='it"s' />;
export const child = <text>&quot;&apos;\path&#0;1&#9;&#10;&#13;&#127;&#x1f;</text>;
export const quotes = <text>say "it's" [[now]] \n</text>;
export const lines = (
	<text>
		one "two"
		three\
	</text>
);
