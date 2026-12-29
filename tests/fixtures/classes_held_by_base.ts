// Classes whose base speaks of them, in a method, a field, a static or an argument. None of them extends itself.
interface Holder<S> {
	made: S[];
	me(): S;
	tagged?: { [K in keyof S]?: true };
}
class Holding {
	made = [];
	me() {
		return this;
	}
}
const Hold = Holding as unknown as new <S>() => Holder<S>;

class Leaf extends Hold<Leaf> {
	name = "leaf";
	tell() {
		this.made.push(this);
		return this.me().made[0].me().name;
	}
}
print(new Leaf().tell());

// Two that hold one another, and an interface that extends the class it is held by.
class Left extends Hold<Right> {
	side = "left";
}
class Right extends Hold<Left> {
	side = "right";
}
interface Wide extends Thing {
	extra: number;
}
class Thing extends Hold<Wide> {
	extra = 2;
}
const left = new Left();
left.made.push(new Right());
print(left.made[0].side, left.made[0].made.size(), new Thing().me().me().extra);

// In an intersection, and as a union or a mapped type of the class.
const Both = Holding as unknown as new <S>() => Holder<S> & { also?: S | string } & Partial<Record<"more", S>>;
class Joined extends Both<Joined> {
	at = 3;
}
const joined = new Joined();
joined.also = joined;
joined.more = joined;
print(joined.more.at, typeIs(joined.also, "table") && joined.also.at);

class Point {
	x = 1;
	y = 2;
	sum() {
		return this.x + this.y;
	}
}
const Part = Point as unknown as new <S>() => Pick<S, "x" & keyof S> & { [K in Exclude<keyof S, "x" | "sum">]: S[K] };
class Placed extends Part<Point> {
	z = 3;
	all() {
		return this.x + this.y + this.z;
	}
}
print(new Placed().all());

// What a mixin adds, and what a static makes.
function linked<T extends new (...args: any[]) => object>(base: T) {
	return class extends base {
		following?: Linked;
		follow(other: Linked): Linked {
			this.following = other;
			return other;
		}
	};
}
class Linked extends linked(Point) {
	id = "linked";
}
const chain = new Linked();
chain.follow(new Linked()).id = "second";
print(chain.id, chain.following?.id, chain.sum());

class Maker {
	static make(): Made {
		return new Made();
	}
}
class Made extends Maker {
	size = 4;
	again() {
		return Made.make().size;
	}
}
print(new Made().again());
