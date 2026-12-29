declare namespace Element {
	interface Attributes { key?: string }
	function create(name: string, given: Attributes): Attributes;
}
export = Element;
