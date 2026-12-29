// What stands between the parts of a tag. A text is one of JSX, without escapes, also behind a space, but not behind a comment.
// roblox-ts follows escapes behind a space too, as TypeScript before 7.1 does.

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
