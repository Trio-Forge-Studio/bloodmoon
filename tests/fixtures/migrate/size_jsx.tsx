// `size()` inside an element.
declare const items: Array<string>;
declare const seen: Set<string>;
export function counter() {
	return (
		<frame Size={new UDim2(0, items.size() * 10, 0, 10)} key={`${seen.size()}`}>
			{items.size() === 0 && <textlabel Text={`${items.size()} items`} />}
			{items.map((item) => (
				<textlabel key={item} Text={item} LayoutOrder={item.size()} />
			))}
		</frame>
	);
}
