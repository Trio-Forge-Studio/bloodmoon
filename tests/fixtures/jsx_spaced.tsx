// What stands between the parts of a tag. A text is one of JSX, without escapes, only right after the `=`. For the errors
// of TypeScript 7.1 it is that after a space too, so a quote with a `\` before it ends it.

declare namespace React {
	function createElement(tag: string, props: unknown, ...children: Array<unknown>): string;
	namespace JSX {
		type Element = string;
		interface IntrinsicElements {
			text: { a?: string; b?: string; c?: string; d?: string; children?: unknown };
			"a:b": {};
		}
	}
}

export function near() {
	return <text a="C:\users\x41\new" b='\u{1F600}\' c="&lt;\n&#10;" d="two
	lines" />;
}

export function spaced() {
	return <text a= "C:\\users\x41\new" b = '\u{41}"' c= /* why */ "&lt;\n&#10;" d=
		"\ttab" />;
}

export function closing() {
	return (
		<text a = {"\n"}>
			<text>{1}<//* a comment */text>
			<a:b></ a : b>
			<text></ /* a comment */ text /* another */>
		</text>
	);
}
