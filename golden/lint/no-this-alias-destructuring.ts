// rules: @typescript-eslint/no-this-alias [{ "allowDestructuring": false }]
export class Plain {
	x = 1;
	list: Array<Plain> = [];

	reported() {
		const { x } = this;
		const { x: y, list: [first] }: Plain = this;
		const me = this;
		let late: Plain;
		({ x: this.x } = this);
		this.list[0] = this;
		(late as Plain) = this;
		(late!) = this;
		return [x, y, first, me, late];
	}

	left() {
		let late: Plain;
		[late = this] = this.list;
		const { x } = this as Plain;
		return [late, x];
	}
}
