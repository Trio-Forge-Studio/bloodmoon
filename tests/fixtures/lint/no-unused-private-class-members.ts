// rules: no-unused-private-class-members
export declare class A {
	#b;
	#c: number;
	#d(): void;
	get #e(): number;
	static #f: string;
	private g: number;
}
export class H {
	#read = 1;
	#never = 1;
	#written = 1;
	#counted = 1;
	#countedAndRead = 1;
	#added = 1;
	#addedAndRead = 1;
	#inPattern = 1;
	#inList = 1;
	#inRest = [1];
	#inObjectRest = {};
	#withDefault = 1;
	#inLoop = 1;
	#asKey = "a";
	#tested = 1;
	#cast = 1;
	#itself = 1;
	#method() {}
	#called() {}
	get #getter() { return 1; }
	set #setter(value: number) {}
	get #pair() { return 1; }
	set #pair(value: number) {}
	static #static = 1;
	static #staticRead = 1;
	accessor #accessor = 1;
	other(this: H, that: H) {
		print(this.#read);
		this.#written = 1;
		this.#counted++;
		print(this.#countedAndRead++);
		this.#added += 1;
		print((this.#addedAndRead += 1));
		({ a: this.#inPattern } = { a: 1 });
		[this.#inList] = [1];
		[...this.#inRest] = [1];
		({ ...this.#inObjectRest } = {});
		[this.#withDefault = 1] = [1];
		for (this.#inLoop of [1]) print(1);
		({ [this.#asKey]: that } = { a: that });
		print(#tested in that);
		(this.#cast as unknown) = 1;
		this.#itself = this.#itself + 1;
		this.#called();
		this.#setter = 1;
		print(H.#staticRead);
		(this.#written) = 2;
	}
}
export class I {
	#x = 1;
	#y = 1;
	j = class {
		#x = 1;
		k(i: I) {
			print(this.#x, i.#y);
		}
	};
}
