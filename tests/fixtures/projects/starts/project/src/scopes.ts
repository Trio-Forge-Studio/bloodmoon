export class Holder<T> {
	v = undefined! as T;
	a() {
		return <T>(x: T) => this.v;
	}
	b<T>(x: T) {
		return this.v;
	}
	c<T>(x: T) {
		return { x, z: this.v, ...new Holder<T>() };
	}
	d<T>(x: T) {
		return <T>(y: T) => [x, y, this.v] as const;
	}
	e<T, U extends T>(x: T, y = x, z = this.v) {
		return { x, y, z };
	}
}
export function make<T>(x: T) {
	return class {
		p = x;
		q<T>(y: T) {
			return { x, y };
		}
	};
}
