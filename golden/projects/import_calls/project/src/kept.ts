class Kept {
	static readonly size = 1;
	static make(this: void): Kept {
		return new Kept();
	}
	static own = (): number => 2;
	name = "x";
}
export = Kept;
