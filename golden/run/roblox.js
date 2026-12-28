// A small Roblox for a fixture that runs as JavaScript, from what Roblox's documentation says of each part. On Luau's
// side stands the one of `bloodmoon test`, `testing/luau/roblox`. The two are written apart, so that each checks the
// other. Classes, their members and the enums are those of `@rbxts/types`. What is not here says so.
({ enums, classes, show, said, say, fail, print, typeOf, isServer, isClient, arrives }) => {
	const float = Math.fround;
	const absent = what => fail(`${what} is not in golden/run/roblox.js`);
	const hidden = (on, name, value) => Object.defineProperty(on, name, { value, enumerable: false });
	const digits = n => (Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(9))));

	// ---- Values ----
	// Two equal values of a type are the same one, as `==` says of them in Luau.
	const kept = new Map();
	class Value {
		static of(...parts) {
			const key = `${this.name} ${parts.map(p => (typeof p === "object" ? p.$key : p === 0 ? 0 : p)).join(" ")}`;
			if (kept.has(key)) return kept.get(key);
			const made = Object.create(this.prototype);
			this.fields.forEach((name, i) => hidden(made, name, parts[i] === 0 ? 0 : parts[i]));
			hidden(made, "$key", key);
			kept.set(key, made);
			return made;
		}
		get $type() {
			return this.constructor.name;
		}
		get $parts() {
			return this.constructor.fields.map(name => this[name]);
		}
		toString() {
			return this.$parts.map(v => (typeof v === "number" ? digits(v) : String(v))).join(", ");
		}
	}
	const each = (a, b, f) => a.constructor.of(...a.$parts.map((v, i) => float(f(v, typeof b === "number" ? b : b.$parts[i]))));

	class Vector extends Value {
		add(b) {
			return each(this, b, (x, y) => x + y);
		}
		sub(b) {
			return each(this, b, (x, y) => x - y);
		}
		mul(b) {
			return each(this, b, (x, y) => x * y);
		}
		div(b) {
			return each(this, b, (x, y) => x / y);
		}
		idiv(b) {
			return each(this, b, (x, y) => Math.floor(x / y));
		}
		Dot(b) {
			return float(this.$parts.reduce((sum, v, i) => sum + v * b.$parts[i], 0));
		}
		Lerp(b, t) {
			return each(this, b, (x, y) => x + (y - x) * t);
		}
		Min(...all) {
			return all.reduce((a, b) => each(a, b, Math.min), this);
		}
		Max(...all) {
			return all.reduce((a, b) => each(a, b, Math.max), this);
		}
		Abs() {
			return each(this, 0, v => Math.abs(v));
		}
		Ceil() {
			return each(this, 0, v => Math.ceil(v));
		}
		Floor() {
			return each(this, 0, v => Math.floor(v));
		}
		Sign() {
			return each(this, 0, v => Math.sign(v));
		}
		FuzzyEq(b, within = 1e-5) {
			return this.$parts.every((v, i) => Math.abs(v - b.$parts[i]) <= within * (Math.abs(v) + 1));
		}
		get Magnitude() {
			return float(Math.sqrt(this.$parts.reduce((sum, v) => sum + v * v, 0)));
		}
		get Unit() {
			const length = Math.sqrt(this.$parts.reduce((sum, v) => sum + v * v, 0));
			return each(this, length, (x, y) => x / y);
		}
	}
	class Vector2 extends Vector {
		static fields = ["X", "Y"];
		constructor(x = 0, y = 0) {
			super();
			return Vector2.of(float(x), float(y));
		}
		Cross(b) {
			return float(this.X * b.Y - this.Y * b.X);
		}
		Angle(b, signed = false) {
			const angle = Math.atan2(this.X * b.Y - this.Y * b.X, this.X * b.X + this.Y * b.Y);
			return float(signed ? angle : Math.abs(angle));
		}
	}
	Object.assign(Vector2, { zero: new Vector2(), one: new Vector2(1, 1), xAxis: new Vector2(1), yAxis: new Vector2(0, 1) });
	class Vector3 extends Vector {
		static fields = ["X", "Y", "Z"];
		constructor(x = 0, y = 0, z = 0) {
			super();
			return Vector3.of(float(x), float(y), float(z));
		}
		static FromNormalId(side) {
			const sides = { Right: [1, 0, 0], Top: [0, 1, 0], Back: [0, 0, 1], Left: [-1, 0, 0], Bottom: [0, -1, 0], Front: [0, 0, -1] };
			return new Vector3(...sides[side.Name]);
		}
		static FromAxis(axis) {
			return Vector3[`${axis.Name.toLowerCase()}Axis`];
		}
		Cross(b) {
			return new Vector3(this.Y * b.Z - this.Z * b.Y, this.Z * b.X - this.X * b.Z, this.X * b.Y - this.Y * b.X);
		}
		Angle(b, axis) {
			const across = this.Cross(b);
			const angle = Math.atan2(across.Magnitude, this.Dot(b));
			return float(axis && across.Dot(axis) < 0 ? -angle : angle);
		}
	}
	Object.assign(Vector3, { zero: new Vector3(), one: new Vector3(1, 1, 1), xAxis: new Vector3(1), yAxis: new Vector3(0, 1), zAxis: new Vector3(0, 0, 1) });

	// A frame is its place and its rotation by rows, as `GetComponents` gives them.
	const times = (a, b) => [0, 1, 2].flatMap(r => [0, 1, 2].map(c => a[r * 3] * b[c] + a[r * 3 + 1] * b[c + 3] + a[r * 3 + 2] * b[c + 6]));
	const turned = (m, v) => [0, 1, 2].map(r => m[r * 3] * v[0] + m[r * 3 + 1] * v[1] + m[r * 3 + 2] * v[2]);
	const flipped = m => [0, 1, 2].flatMap(r => [m[r], m[r + 3], m[r + 6]]);
	const about = {
		x: a => [1, 0, 0, 0, Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a)],
		y: a => [Math.cos(a), 0, Math.sin(a), 0, 1, 0, -Math.sin(a), 0, Math.cos(a)],
		z: a => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0, 0, 0, 1],
	};
	const aboutAxis = ({ X: x, Y: y, Z: z }, a) => {
		const c = Math.cos(a);
		const s = Math.sin(a);
		const t = 1 - c;
		return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c];
	};
	class CFrame extends Value {
		static fields = ["X", "Y", "Z", "R00", "R01", "R02", "R10", "R11", "R12", "R20", "R21", "R22"];
		static from(at, turn = [1, 0, 0, 0, 1, 0, 0, 0, 1]) {
			return CFrame.of(...at.map(float), ...turn.map(float));
		}
		constructor(...given) {
			super();
			if (given[0] instanceof Vector3) return given[1] ? CFrame.lookAt(given[0], given[1]) : CFrame.from(given[0].$parts);
			const [x = 0, y = 0, z = 0, ...turn] = given;
			if (turn.length === 0) return CFrame.from([x, y, z]);
			if (turn.length === 9) return CFrame.from([x, y, z], turn);
			const length = Math.hypot(...turn);
			const [a, b, c, w] = turn.map(v => v / length);
			return CFrame.from(
				[x, y, z],
				[1 - 2 * (b * b + c * c), 2 * (a * b - c * w), 2 * (a * c + b * w), 2 * (a * b + c * w), 1 - 2 * (a * a + c * c), 2 * (b * c - a * w), 2 * (a * c - b * w), 2 * (b * c + a * w), 1 - 2 * (a * a + b * b)],
			);
		}
		static lookAt(at, target, up) {
			return CFrame.lookAlong(at, target.sub(at), up);
		}
		static lookAlong(at, direction, up = Vector3.yAxis) {
			const back = direction.Unit.mul(-1);
			const right = up.Cross(back).Unit;
			return CFrame.fromMatrix(at, right, back.Cross(right), back);
		}
		static fromMatrix(at, x, y, z = x.Cross(y).Unit) {
			return CFrame.from(at.$parts, flipped([...x.$parts, ...y.$parts, ...z.$parts]));
		}
		static fromAxisAngle(axis, angle) {
			return CFrame.from([0, 0, 0], aboutAxis(axis.Unit, angle));
		}
		static fromEulerAnglesXYZ(x, y, z) {
			return CFrame.from([0, 0, 0], times(times(about.x(x), about.y(y)), about.z(z)));
		}
		static fromEulerAnglesYXZ(x, y, z) {
			return CFrame.from([0, 0, 0], times(times(about.y(y), about.x(x)), about.z(z)));
		}
		get $at() {
			return [this.X, this.Y, this.Z];
		}
		get $turn() {
			return this.$parts.slice(3);
		}
		get Position() {
			return new Vector3(...this.$at);
		}
		get Rotation() {
			return CFrame.from([0, 0, 0], this.$turn);
		}
		get XVector() {
			return new Vector3(this.R00, this.R10, this.R20);
		}
		get YVector() {
			return new Vector3(this.R01, this.R11, this.R21);
		}
		get ZVector() {
			return new Vector3(this.R02, this.R12, this.R22);
		}
		get RightVector() {
			return this.XVector;
		}
		get UpVector() {
			return this.YVector;
		}
		get LookVector() {
			return this.ZVector.mul(-1);
		}
		mul(b) {
			const at = turned(this.$turn, b instanceof Vector3 ? b.$parts : b.$at).map((v, i) => v + this.$at[i]);
			return b instanceof Vector3 ? new Vector3(...at) : CFrame.from(at, times(this.$turn, b.$turn));
		}
		add(v) {
			return CFrame.from(this.Position.add(v).$parts, this.$turn);
		}
		sub(v) {
			return CFrame.from(this.Position.sub(v).$parts, this.$turn);
		}
		Inverse() {
			const turn = flipped(this.$turn);
			return CFrame.from(turned(turn, this.$at).map(v => -v), turn);
		}
		ToWorldSpace(b) {
			return this.mul(b);
		}
		ToObjectSpace(b) {
			return this.Inverse().mul(b);
		}
		PointToWorldSpace(v) {
			return this.mul(v);
		}
		PointToObjectSpace(v) {
			return new Vector3(...turned(flipped(this.$turn), v.sub(this.Position).$parts));
		}
		VectorToWorldSpace(v) {
			return new Vector3(...turned(this.$turn, v.$parts));
		}
		VectorToObjectSpace(v) {
			return new Vector3(...turned(flipped(this.$turn), v.$parts));
		}
		GetComponents() {
			return this.$parts;
		}
		ToAxisAngle() {
			const angle = Math.acos(Math.min(1, Math.max(-1, (this.R00 + this.R11 + this.R22 - 1) / 2)));
			const axis = new Vector3(this.R21 - this.R12, this.R02 - this.R20, this.R10 - this.R01);
			return [axis.Magnitude === 0 ? Vector3.xAxis : axis.Unit, float(angle)];
		}
		ToEulerAnglesXYZ() {
			return [Math.atan2(-this.R12, this.R22), Math.asin(this.R02), Math.atan2(-this.R01, this.R00)].map(float);
		}
		ToEulerAnglesYXZ() {
			return [Math.asin(-this.R12), Math.atan2(this.R02, this.R22), Math.atan2(this.R10, this.R11)].map(float);
		}
		ToOrientation() {
			return this.ToEulerAnglesYXZ();
		}
		Lerp(b, t) {
			const [axis, angle] = this.Rotation.ToObjectSpace(b.Rotation).ToAxisAngle();
			return CFrame.from(this.Position.Lerp(b.Position, t).$parts, times(this.$turn, aboutAxis(axis, angle * t)));
		}
	}
	CFrame.identity = new CFrame();
	CFrame.Angles = CFrame.fromEulerAnglesXYZ;
	CFrame.fromOrientation = CFrame.fromEulerAnglesYXZ;

	class UDim extends Value {
		static fields = ["Scale", "Offset"];
		constructor(scale = 0, offset = 0) {
			super();
			return UDim.of(float(scale), Math.trunc(offset));
		}
		add(b) {
			return new UDim(this.Scale + b.Scale, this.Offset + b.Offset);
		}
		sub(b) {
			return new UDim(this.Scale - b.Scale, this.Offset - b.Offset);
		}
	}
	const nearest = n => Math.sign(n) * Math.round(Math.abs(n));
	class UDim2 extends Value {
		static fields = ["X", "Y"];
		constructor(a = 0, b = 0, c = 0, d = 0) {
			super();
			return a instanceof UDim ? UDim2.of(a, b || new UDim()) : UDim2.of(new UDim(a, b), new UDim(c, d));
		}
		static fromScale(x, y) {
			return new UDim2(x, 0, y, 0);
		}
		static fromOffset(x, y) {
			return new UDim2(0, x, 0, y);
		}
		get Width() {
			return this.X;
		}
		get Height() {
			return this.Y;
		}
		add(b) {
			return UDim2.of(this.X.add(b.X), this.Y.add(b.Y));
		}
		sub(b) {
			return UDim2.of(this.X.sub(b.X), this.Y.sub(b.Y));
		}
		Lerp(b, t) {
			const between = (p, q) => new UDim(p.Scale + (q.Scale - p.Scale) * t, nearest(p.Offset + (q.Offset - p.Offset) * t));
			return UDim2.of(between(this.X, b.X), between(this.Y, b.Y));
		}
		toString() {
			return `{${this.X}}, {${this.Y}}`;
		}
	}
	class Color3 extends Value {
		static fields = ["R", "G", "B"];
		constructor(r = 0, g = 0, b = 0) {
			super();
			return Color3.of(float(r), float(g), float(b));
		}
		static fromRGB(r = 0, g = 0, b = 0) {
			return new Color3(r / 255, g / 255, b / 255);
		}
		static fromHex(text) {
			const hex = text.replace("#", "");
			const full = hex.length === 3 ? hex.replace(/./g, "$&$&") : hex;
			return Color3.fromRGB(...[0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16)));
		}
		static fromHSV(h, s, v) {
			const part = n => {
				const k = (n + h * 6) % 6;
				return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
			};
			return new Color3(part(5), part(3), part(1));
		}
		ToHSV() {
			const { R: r, G: g, B: b } = this;
			const most = Math.max(r, g, b);
			const span = most - Math.min(r, g, b);
			const h = span === 0 ? 0 : most === r ? ((g - b) / span + 6) % 6 : most === g ? (b - r) / span + 2 : (r - g) / span + 4;
			return [float(h / 6), float(most === 0 ? 0 : span / most), most];
		}
		ToHex() {
			return this.$parts.map(v => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")).join("");
		}
		Lerp(b, t) {
			return each(this, b, (x, y) => x + (y - x) * t);
		}
	}
	class NumberRange extends Value {
		static fields = ["Min", "Max"];
		constructor(min, max = min) {
			super();
			return min > max ? fail("NumberRange: invalid range") : NumberRange.of(float(min), float(max));
		}
	}
	class NumberSequenceKeypoint extends Value {
		static fields = ["Time", "Value", "Envelope"];
		constructor(time, value, envelope = 0) {
			super();
			return NumberSequenceKeypoint.of(float(time), float(value), float(envelope));
		}
	}
	class ColorSequenceKeypoint extends Value {
		static fields = ["Time", "Value"];
		constructor(time, value) {
			super();
			return ColorSequenceKeypoint.of(float(time), value);
		}
	}
	const sequence = (name, Point) =>
		({
			[name]: class extends Value {
				static fields = ["Keypoints"];
				constructor(first, last = first) {
					super();
					hidden(this, "Keypoints", Array.isArray(first) ? first : [new Point(0, first), new Point(1, last)]);
				}
			},
		})[name];
	class Rect extends Value {
		static fields = ["Min", "Max"];
		constructor(a = 0, b = 0, c = 0, d = 0) {
			super();
			return a instanceof Vector2 ? Rect.of(a, b) : Rect.of(new Vector2(a, b), new Vector2(c, d));
		}
		get Width() {
			return float(this.Max.X - this.Min.X);
		}
		get Height() {
			return float(this.Max.Y - this.Min.Y);
		}
	}

	// ---- Enums ----
	class EnumItem {
		get $type() {
			return "EnumItem";
		}
		toString() {
			return `Enum.${this.$enum}.${this.Name}`;
		}
	}
	const Enum = {};
	const enumOf = name => {
		const items = Object.entries(enums[name].items).map(([Name, Value]) => Object.assign(new EnumItem(), { Name, Value }));
		const byName = Object.fromEntries(items.map(item => [item.Name, item]));
		for (const [old, now] of Object.entries(enums[name].renamed)) byName[old] ??= byName[now];
		const made = new Proxy(byName, {
			get: (_, key) => {
				if (key === "$type") return "Enum";
				if (key === "GetEnumItems") return () => [...items].sort((a, b) => a.Value < b.Value);
				if (key === "FromName") return n => byName[n];
				if (key === "FromValue") return n => items.find(item => item.Value === n);
				if (key === "toString" || key === Symbol.toPrimitive) return () => name;
				return byName[key] ?? (typeof key === "symbol" ? undefined : fail(`${key} is not a valid member of "Enum.${name}"`));
			},
		});
		for (const item of items) {
			hidden(item, "$enum", name);
			hidden(item, "EnumType", made);
		}
		return made;
	};
	for (const name in enums) {
		let made;
		Object.defineProperty(Enum, name, { enumerable: true, get: () => (made ??= enumOf(name)) });
	}
	class TweenInfo extends Value {
		static fields = ["Time", "EasingStyle", "EasingDirection", "RepeatCount", "Reverses", "DelayTime"];
		constructor(time = 1, style = Enum.EasingStyle.Quad, direction = Enum.EasingDirection.Out, repeats = 0, reverses = false, delay = 0) {
			super();
			[float(time), style, direction, repeats, reverses, float(delay)].forEach((v, i) => hidden(this, TweenInfo.fields[i], v));
		}
	}

	// Whole numbers of 16 bits. A quotient loses what is behind the point.
	const short = n => (Math.trunc(n) << 16) >> 16;
	const shorts = (name, fields) => {
		const each = (a, b, f) => a.constructor.of(...a.$parts.map((v, i) => short(f(v, typeof b === "number" ? b : b.$parts[i]))));
		const Made = {
			[name]: class extends Value {
				static fields = fields;
				constructor(...parts) {
					super();
					return Made.of(...fields.map((_, i) => short(parts[i] ?? 0)));
				}
				add(b) {
					return each(this, b, (x, y) => x + y);
				}
				sub(b) {
					return each(this, b, (x, y) => x - y);
				}
				mul(b) {
					return each(this, b, (x, y) => x * y);
				}
				div(b) {
					return each(this, b, (x, y) => x / y);
				}
			},
		}[name];
		return Made;
	};
	class Region3 extends Value {
		static fields = ["CFrame", "Size"];
		constructor(min, max) {
			super();
			return Region3.of(new CFrame(min.add(max).div(2)), max.sub(min));
		}
		ExpandToGrid(by) {
			const half = this.Size.div(2);
			return new Region3(this.CFrame.Position.sub(half).div(by).Floor().mul(by), this.CFrame.Position.add(half).div(by).Ceil().mul(by));
		}
	}
	class Ray extends Value {
		static fields = ["Origin", "Direction"];
		constructor(origin, direction) {
			super();
			return Ray.of(origin, direction);
		}
		get Unit() {
			return new Ray(this.Origin, this.Direction.Unit);
		}
		ClosestPoint(v) {
			return this.Origin.add(this.Direction.Unit.mul(Math.max(0, v.sub(this.Origin).Dot(this.Direction.Unit))));
		}
		Distance(v) {
			return v.sub(this.ClosestPoint(v)).Magnitude;
		}
	}
	const SIDES = ["Top", "Bottom", "Left", "Right", "Back", "Front"];
	class Faces extends Value {
		static fields = SIDES;
		constructor(...sides) {
			super();
			for (const side of SIDES) hidden(this, side, sides.some(s => s.Name === side));
		}
	}
	class Axes extends Value {
		static fields = ["X", "Y", "Z", ...SIDES];
		constructor(...given) {
			super();
			const of = { X: ["Left", "Right"], Y: ["Top", "Bottom"], Z: ["Back", "Front"] };
			for (const [axis, sides] of Object.entries(of)) {
				const has = given.some(g => g.Name === axis || sides.includes(g.Name));
				for (const name of [axis, ...sides]) hidden(this, name, has);
			}
		}
	}
	class PhysicalProperties extends Value {
		static fields = ["Density", "Friction", "Elasticity", "FrictionWeight", "ElasticityWeight"];
		constructor(density, ...rest) {
			super();
			// The table of the page "Materials", as far as a fixture asks.
			const MATERIALS = { Plastic: [0.7, 0.3, 0.5, 1, 1], Ice: [0.919, 0.02, 0.15, 3, 1] };
			const all = typeof density === "number" ? [density, ...rest] : (MATERIALS[density.Name] ?? absent(`the physics of ${density}`));
			return PhysicalProperties.of(...[0, 1, 2, 3, 4].map(i => float(all[i] ?? 1)));
		}
	}
	const params = (name, more) =>
		({
			[name]: class {
				constructor() {
					Object.assign(this, { FilterDescendantsInstances: [], FilterType: Enum.RaycastFilterType.Exclude, RespectCanCollide: false, CollisionGroup: "Default", ...more });
				}
				get $type() {
					return name;
				}
				AddToFilter(given) {
					this.FilterDescendantsInstances = [...this.FilterDescendantsInstances, ...(Array.isArray(given) ? given : [given])];
				}
			},
		})[name];

	// The generator of Luau's `math.random`, PCG32, which `Random` has too.
	const wholes = 2n ** 64n;
	class Random {
		constructor(seed = 0) {
			hidden(this, "$state", { at: 0n });
			this.$next();
			this.$state.at = (this.$state.at + BigInt(Math.trunc(seed)) + wholes) % wholes;
			this.$next();
		}
		get $type() {
			return "Random";
		}
		$next() {
			const old = this.$state.at;
			this.$state.at = (old * 6364136223846793005n + 105n) % wholes;
			const mixed = Number((((old >> 18n) ^ old) >> 27n) & 0xffffffffn);
			const by = Number(old >> 59n);
			return ((mixed >>> by) | (mixed << (-by & 31))) >>> 0;
		}
		NextInteger(from, to) {
			return from + Number((BigInt(to - from + 1) * BigInt(this.$next())) >> 32n);
		}
		NextNumber(from = 0, to = 1) {
			const low = this.$next();
			const high = this.$next();
			return from + ((high + low / 2 ** 32) / 2 ** 32) * (to - from);
		}
	}

	// ---- Time ----
	// The file itself can wait: what is due meanwhile runs inside its wait. A thread that waits is given up there, since
	// JavaScript can't go back into it, and what it would print afterwards shows as a difference.
	const clock = { now: 0, due: [], order: 0, inThread: false };
	// The last instance of each class that the program made.
	const last = new Map();
	class GivenUp {}
	const giveUp = () => {
		throw new GivenUp();
	};
	const thread = (f, args) => {
		if (typeof f !== "function") return;
		const before = clock.inThread;
		clock.inThread = true;
		try {
			f(...args);
		} catch (e) {
			if (!(e instanceof GivenUp)) say(`"error in a thread:" ${said(e)}`);
		} finally {
			clock.inThread = before;
		}
	};
	const plan = (seconds, f, args) => {
		const job = { $type: "thread", at: clock.now + Math.max(seconds, 1 / 60), order: clock.order++, run: () => thread(f, args) };
		clock.due.push(job);
		return job;
	};
	const deferred = [];
	const settle = () => {
		while (deferred.length > 0) deferred.shift().run();
	};
	// What was connected before the file began to wait for the same event runs after it: the last one comes first.
	const behind = [];
	const catchUp = () => {
		while (behind.length > 0) behind.shift()();
		settle();
	};
	/** Lets time pass until `done`, and says whether it came. */
	const pass = (done, until = Infinity) => {
		settle();
		catchUp();
		while (!done()) {
			// `sort` is that of the prelude here, which asks whether `a` comes first.
			clock.due.sort((a, b) => a.at < b.at || (a.at === b.at && a.order < b.order));
			if (clock.due.length === 0 || clock.due[0].at > until) {
				if (until !== Infinity) clock.now = Math.max(clock.now, until);
				else if (arrives.length > 0) {
					const [name, event, ...args] = arrives.shift();
					last.get(name)[event].$fire(...args.map(v => make(v, x => x)));
					settle();
					continue;
				}
				return Boolean(done());
			}
			const job = clock.due.shift();
			clock.now = Math.max(clock.now, job.at);
			job.run();
			settle();
		}
		return true;
	};
	const wait = (seconds = 0) => {
		if (clock.inThread) giveUp();
		const from = clock.now;
		const until = from + Math.max(seconds, 1 / 60);
		pass(() => clock.now >= until, until);
		return clock.now - from;
	};
	const task = {
		wait,
		spawn: (f, ...args) => {
			thread(f, args);
			return { $type: "thread" };
		},
		defer: (f, ...args) => {
			const job = { $type: "thread", run: () => thread(f, args) };
			deferred.push(job);
			return job;
		},
		delay: (seconds, f, ...args) => plan(seconds ?? 0, f, args),
		cancel: job => {
			if (job) job.run = () => {};
		},
	};

	// ---- Signals ----
	class RBXScriptConnection {
		constructor(held, f, once) {
			hidden(this, "$held", held);
			hidden(this, "$f", f);
			hidden(this, "$once", once);
			this.Connected = true;
		}
		get $type() {
			return "RBXScriptConnection";
		}
		Disconnect() {
			this.Connected = false;
			this.$held.all = this.$held.all.filter(c => c !== this);
		}
	}
	class RBXScriptSignal {
		constructor() {
			hidden(this, "$held", { all: [], fired: 0, last: [] });
		}
		get $type() {
			return "RBXScriptSignal";
		}
		Connect(f, once = false) {
			const made = new RBXScriptConnection(this.$held, f, once);
			this.$held.all.push(made);
			return made;
		}
		Once(f) {
			return this.Connect(f, true);
		}
		Wait() {
			if (clock.inThread) giveUp();
			const before = this.$held.fired;
			this.$held.awaited = true;
			const came = pass(() => this.$held.fired > before);
			this.$held.awaited = false;
			if (!came) giveUp();
			return this.$held.last;
		}
		$fire(...args) {
			this.$held.fired++;
			this.$held.last = args;
			// The last one connected runs first. Roblox does not promise it, but does it.
			const all = [...this.$held.all].reverse();
			const run = () => {
				for (const c of all) {
					if (!c.Connected) continue;
					if (c.$once) c.Disconnect();
					thread(c.$f, args);
				}
			};
			if (this.$held.awaited) behind.push(run);
			else run();
		}
	}

	// ---- Instances ----
	const isA = (name, base) => {
		for (let at = name; at; at = classes[at]?.base) if (at === base) return true;
		return false;
	};
	const member = (name, key) => {
		for (let at = name; at; at = classes[at]?.base) if (classes[at] && Object.hasOwn(classes[at].members, key)) return classes[at].members[key];
		return undefined;
	};
	const grey = Color3.fromRGB(163, 162, 165);
	const white = new Color3(1, 1, 1);
	// What a property has when nobody has set it, where that is not 0, false or nothing.
	const DEFAULTS = {
		Instance: { Archivable: true },
		BasePart: { Size: new Vector3(4, 1.2, 2), Color: grey, Material: Enum.Material.Plastic, CanCollide: true, CanTouch: true, CanQuery: true, CastShadow: true, CFrame: CFrame.identity, AssemblyLinearVelocity: Vector3.zero },
		Part: { Shape: Enum.PartType.Block },
		Light: { Brightness: 1, Color: white, Enabled: true },
		PointLight: { Range: 8 },
		SpotLight: { Range: 16, Angle: 90 },
		GuiObject: { Visible: true, BackgroundColor3: grey, Size: new UDim2(), Position: new UDim2(), AnchorPoint: Vector2.zero },
		LayerCollector: { Enabled: true, ResetOnSpawn: true },
		UICorner: { CornerRadius: new UDim(0, 8) },
		ProximityPrompt: { ActionText: "Interact", Enabled: true, MaxActivationDistance: 10 },
		Humanoid: { Health: 100, MaxHealth: 100, WalkSpeed: 16, JumpPower: 50 },
		Attachment: { CFrame: CFrame.identity },
		Camera: { FieldOfView: 70, CFrame: CFrame.identity },
		BaseScript: { Enabled: true },
	};
	const defaultOf = (name, key, type) => {
		for (let at = name; at; at = classes[at]?.base) if (DEFAULTS[at] && key in DEFAULTS[at]) return DEFAULTS[at][key];
		if (type === "number") return 0;
		if (type === "boolean") return false;
		if (type === "string") return key === "Name" ? name : "";
		if (/\| undefined$/.test(type) || classes[type]) return undefined;
		return absent(`the default of ${name}.${key}`);
	};
	const services = new Map();
	const tagged = new Map();
	const signalsOf = tag => {
		if (!tagged.has(tag)) tagged.set(tag, { added: new RBXScriptSignal(), removed: new RBXScriptSignal() });
		return tagged.get(tag);
	};
	const above = i => (i.$of.parent ? [i.$of.parent, ...above(i.$of.parent)] : []);
	const below = i => i.$of.children.flatMap(c => [c, ...below(c)]);
	const inGame = i => i === game || above(i).includes(game);
	const setParent = (i, parent) => {
		const old = i.$of.parent;
		if (old === parent) return;
		if (i.$of.destroyed) fail(`The Parent property of ${i.Name} is locked, current parent: NULL, new parent ${parent?.Name ?? "NULL"}`);
		if (parent === i || (parent && below(i).includes(parent))) fail(`Attempt to set parent of ${i.GetFullName()} to ${parent.GetFullName()} would result in circular reference`);
		const was = inGame(i);
		if (old) old.$of.children.splice(old.$of.children.indexOf(i), 1);
		i.$of.parent = parent;
		parent?.$of.children.push(i);
		const is = inGame(i);
		const all = was === is ? [] : [i, ...below(i)];
		for (const d of all) for (const tag of d.$of.tags) signalsOf(tag)[is ? "added" : "removed"].$fire(d);
		old?.$event("ChildRemoved").$fire(i);
		parent?.$event("ChildAdded").$fire(i);
		i.$changed("Parent");
	};
	const setAttribute = (i, name, value) => {
		const now = value ?? undefined;
		if (i.$of.attributes.get(name) === now) return;
		if (now === undefined) i.$of.attributes.delete(name);
		else i.$of.attributes.set(name, now);
		i.$event(`attribute ${name}`).$fire();
		i.$event("AttributeChanged").$fire(name);
	};
	// `CFrame`, `Position` and `Orientation` say the same thing.
	const DERIVED = {
		Position: { get: i => i.CFrame.Position, set: (i, v) => void (i.CFrame = i.CFrame.Rotation.add(v)) },
		Orientation: {
			get: i => new Vector3(...i.CFrame.ToOrientation().map(v => (v * 180) / Math.PI)),
			set: (i, v) => void (i.CFrame = CFrame.fromOrientation(...v.$parts.map(n => (n * Math.PI) / 180)).add(i.Position)),
		},
	};
	const local = () => game.GetService("Players").LocalPlayer;
	const METHODS = {
		IsA: (i, name) => isA(i.ClassName, name),
		GetChildren: i => [...i.$of.children],
		GetDescendants: i => below(i),
		FindFirstChild: (i, name, deep = false) => (deep ? below(i) : i.$of.children).find(c => c.Name === name),
		FindFirstChildOfClass: (i, name) => i.$of.children.find(c => c.ClassName === name),
		FindFirstChildWhichIsA: (i, name, deep = false) => (deep ? below(i) : i.$of.children).find(c => c.IsA(name)),
		FindFirstAncestor: (i, name) => above(i).find(a => a.Name === name),
		FindFirstAncestorOfClass: (i, name) => above(i).find(a => a.ClassName === name),
		FindFirstAncestorWhichIsA: (i, name) => above(i).find(a => a.IsA(name)),
		IsDescendantOf: (i, other) => above(i).includes(other),
		IsAncestorOf: (i, other) => above(other).includes(i),
		GetFullName: i => [i, ...above(i)].filter((a, at) => at === 0 || a !== game).map(a => a.Name).reverse().join("."),
		WaitForChild: (i, name, seconds = Infinity) => {
			const find = () => i.FindFirstChild(name);
			if (find()) return find();
			if (clock.inThread) giveUp();
			if (!pass(find, clock.now + seconds) && seconds === Infinity) giveUp();
			return find();
		},
		ClearAllChildren: i => [...i.$of.children].forEach(c => c.Destroy()),
		Destroy: i => {
			if (i.$of.destroyed) return;
			i.$event("Destroying").$fire();
			i.Parent = undefined;
			i.$of.destroyed = true;
			i.ClearAllChildren();
			for (const signal of i.$of.events.values()) for (const c of [...signal.$held.all]) c.Disconnect();
		},
		Clone: i => {
			if (!i.Archivable) return undefined;
			const made = instance(i.ClassName);
			for (const [k, v] of i.$of.values) made.$of.values.set(k, v);
			for (const [k, v] of i.$of.attributes) made.$of.attributes.set(k, v);
			for (const tag of i.$of.tags) made.$of.tags.add(tag);
			for (const c of i.$of.children) {
				const child = c.Clone();
				if (child) child.Parent = made;
			}
			return made;
		},
		GetAttribute: (i, name) => i.$of.attributes.get(name),
		SetAttribute: setAttribute,
		GetAttributes: i => new Map(i.$of.attributes),
		GetAttributeChangedSignal: (i, name) => i.$event(`attribute ${name}`),
		GetPropertyChangedSignal: (i, name) => (name === "Parent" || member(i.ClassName, name) !== undefined ? i.$event(`property ${name}`) : fail(`${name} is not a valid property name.`)),
		AddTag: (i, tag) => {
			if (i.$of.tags.has(tag)) return;
			i.$of.tags.add(tag);
			if (inGame(i)) signalsOf(tag).added.$fire(i);
		},
		RemoveTag: (i, tag) => {
			if (i.$of.tags.delete(tag) && inGame(i)) signalsOf(tag).removed.$fire(i);
		},
		HasTag: (i, tag) => i.$of.tags.has(tag),
		GetTags: i => [...i.$of.tags],
		"PVInstance.GetPivot": i => (i.IsA("BasePart") ? i.CFrame : (i.PrimaryPart?.CFrame ?? i.$of.pivot ?? CFrame.identity)),
		"PVInstance.PivotTo": (i, to) => {
			const from = i.GetPivot();
			for (const d of [i, ...below(i)]) if (d.IsA("BasePart")) d.CFrame = to.mul(from.ToObjectSpace(d.CFrame));
			i.$of.pivot = to;
		},
		"BindableEvent.Fire": (i, ...args) => i.$event("Event").$fire(...args),
		"BindableFunction.Invoke": (i, ...args) => i.OnInvoke(...args),
		"RemoteEvent.FireServer": (i, ...args) => void (isServer && i.$event("OnServerEvent").$fire(local(), ...args)),
		"RemoteEvent.FireClient": (i, _, ...args) => void (isClient && i.$event("OnClientEvent").$fire(...args)),
		"RemoteEvent.FireAllClients": (i, ...args) => void (isClient && i.$event("OnClientEvent").$fire(...args)),
		"RemoteFunction.InvokeServer": (i, ...args) => i.OnServerInvoke(local(), ...args),
		"CollectionService.GetTagged": (_, tag) => below(game).filter(i => i.$of.tags.has(tag)),
		"CollectionService.GetInstanceAddedSignal": (_, tag) => signalsOf(tag).added,
		"CollectionService.GetInstanceRemovedSignal": (_, tag) => signalsOf(tag).removed,
		"Players.GetPlayers": i => i.$of.children.filter(c => c.ClassName === "Player"),
		"Players.GetPlayerByUserId": (i, id) => i.GetPlayers().find(p => p.UserId === id),
		"RunService.IsServer": () => isServer,
		"RunService.IsClient": () => isClient,
		"RunService.IsStudio": () => true,
		"RunService.IsRunning": () => false,
		"Debris.AddItem": (_, i, seconds = 10) => void plan(seconds, () => i.Destroy(), []),
		"TweenService.Create": (_, i, info, goal) => {
			const tween = instance("Tween");
			hidden(tween.$of, "play", { i, info, goal });
			return tween;
		},
		"TweenBase.Play": tween => {
			const { i, info, goal } = tween.$of.play;
			tween.$of.values.set("PlaybackState", Enum.PlaybackState.Playing);
			// Only where it ends is known here, not the way there.
			tween.$of.job = plan(
				info.DelayTime + info.Time * (info.RepeatCount + 1),
				() => {
					for (const [k, v] of Object.entries(goal)) i[k] = v;
					tween.$of.values.set("PlaybackState", Enum.PlaybackState.Completed);
					tween.$event("Completed").$fire(Enum.PlaybackState.Completed);
				},
				[],
			);
		},
		"TweenBase.Cancel": tween => {
			task.cancel(tween.$of.job);
			tween.$of.values.set("PlaybackState", Enum.PlaybackState.Cancelled);
			tween.$event("Completed").$fire(Enum.PlaybackState.Cancelled);
		},
		"HttpService.JSONEncode": (_, v) => JSON.stringify(v),
		"HttpService.JSONDecode": (_, text) => JSON.parse(text),
		"ServiceProvider.GetService": (_, name) => {
			if (!services.has(name)) {
				if (!classes[name]) fail(`'${name}' is not a valid Service name`);
				const made = instance(name);
				services.set(name, made);
				made.$of.parent = game;
				game.$of.children.push(made);
			}
			return services.get(name);
		},
		"DataModel.BindToClose": () => {},
	};
	const methodOf = (name, key) => {
		for (let at = name; at; at = classes[at]?.base) if (METHODS[`${at}.${key}`]) return METHODS[`${at}.${key}`];
		return METHODS[key];
	};
	function instance(className) {
		const of = { parent: undefined, children: [], values: new Map(), attributes: new Map(), tags: new Set(), events: new Map(), destroyed: false };
		const bound = {
			$of: of,
			$type: "Instance",
			ClassName: className,
			$event: name => {
				if (!of.events.has(name)) of.events.set(name, new RBXScriptSignal());
				return of.events.get(name);
			},
			$changed: name => {
				bound.$event(`property ${name}`).$fire();
				if (!isA(className, "ValueBase")) bound.$event("Changed").$fire(name);
				else if (name === "Value") bound.$event("Changed").$fire(self.Value);
			},
		};
		// Numbers of Roblox's own have 32 bits, but for those that hold a program's.
		const exact = isA(className, "ValueBase") || className === "Player";
		const self = new Proxy(bound, {
			get: (_, key) => {
				if (Object.hasOwn(bound, key)) return bound[key];
				if (key === "toString" || key === Symbol.toPrimitive) return () => self.Name;
				if (typeof key === "symbol" || key === "then" || key === "constructor" || key.startsWith("$")) return undefined;
				if (key === "Parent") return of.parent;
				if (of.values.has(key)) return of.values.get(key);
				if (DERIVED[key] && isA(className, "BasePart")) return DERIVED[key].get(self);
				// Of a program that casts an instance to a `Map`, to write its properties by name.
				if (key === "set" && member(className, key) === undefined) return (k, v) => void (self[k] = v);
				// `@rbxts/types` declares these by hand, elsewhere.
				const type = member(className, key) ?? (key === "Changed" ? "RBXScriptSignal" : METHODS[key] && "method");
				if (type === undefined) return of.children.find(c => c.Name === key) ?? fail(`${key} is not a valid member of ${className} "${self.GetFullName()}"`);
				if (type.startsWith("RBXScriptSignal")) return bound.$event(key);
				if (type !== "method") return defaultOf(className, key, type);
				const f = methodOf(className, key);
				return f ? (...args) => f(self, ...args) : absent(`${className}.${key}`);
			},
			set: (_, key, value) => {
				if (key === "Parent") {
					setParent(self, value ?? undefined);
					return true;
				}
				if (member(className, key) === undefined) fail(`${key} is not a valid member of ${className} "${self.GetFullName()}"`);
				if (DERIVED[key] && isA(className, "BasePart")) {
					DERIVED[key].set(self, value);
					return true;
				}
				const typed = typeof value === "number" && !exact ? float(value) : (value ?? undefined);
				if (of.values.has(key) && of.values.get(key) === typed) return true;
				of.values.set(key, typed);
				bound.$changed(key);
				if (key === "Health" && className === "Humanoid" && typed <= 0) bound.$event("Died").$fire();
				return true;
			},
			ownKeys: () => [],
			getOwnPropertyDescriptor: () => undefined,
		});
		return self;
	}
	class Instance {
		constructor(className, parent) {
			if (!classes[className]) fail(`Unable to create an Instance of type "${className}"`);
			const made = instance(className);
			if (parent) made.Parent = parent;
			last.set(className, made);
			return made;
		}
	}
	const game = instance("DataModel");
	game.$of.values.set("Name", "Game");
	const workspace = game.GetService("Workspace");
	const camera = instance("Camera");
	camera.Parent = workspace;
	workspace.CurrentCamera = camera;
	game.$of.values.set("Workspace", workspace);

	const values = {
		Vector2,
		Vector3,
		CFrame,
		UDim,
		UDim2,
		Color3,
		NumberRange,
		NumberSequenceKeypoint,
		ColorSequenceKeypoint,
		NumberSequence: sequence("NumberSequence", NumberSequenceKeypoint),
		ColorSequence: sequence("ColorSequence", ColorSequenceKeypoint),
		Rect,
		TweenInfo,
		Random,
		Vector2int16: shorts("Vector2int16", ["X", "Y"]),
		Vector3int16: shorts("Vector3int16", ["X", "Y", "Z"]),
		Region3,
		Ray,
		Faces,
		Axes,
		PhysicalProperties,
		RaycastParams: params("RaycastParams", { IgnoreWater: false }),
		OverlapParams: params("OverlapParams", { MaxParts: 0 }),
	};

	const find = path => path.split(".").reduce((at, name) => (at === game && classes[name] ? game.GetService(name) : (at.FindFirstChild(name) ?? fail(`no ${name} in ${path}`))), game);
	/**
	 * What a run gives: `{ "$new": [type, ...] }`, `{ "$enum": [enum, item] }`, `{ "$at": path }`, or
	 * `{ "$instance": class, property: value, "$children": [...], "$attributes": {...}, "$tags": [...] }`.
	 */
	const make = (v, inner) => {
		if (typeof v !== "object") return v;
		if (v.$new) return new values[v.$new[0]](...v.$new.slice(1).map(inner));
		if (v.$enum) return Enum[v.$enum[0]][v.$enum[1]];
		if (v.$at !== undefined) return v.$at === "" ? game : find(v.$at);
		if (!v.$instance) return undefined;
		const { $instance: className, $attributes = {}, $tags = [], $children = [], ...properties } = v;
		const made = instance(className);
		for (const child of $children) make(child, inner).Parent = made;
		for (const [k, value] of Object.entries(properties)) made[k] = value?.$child ? made.FindFirstChild(value.$child) : inner(value);
		for (const [k, value] of Object.entries($attributes)) setAttribute(made, k, inner(value));
		for (const tag of $tags) made.AddTag(tag);
		return made;
	};
	const rounded = n => (Number.isFinite(n) ? String(Number(n.toPrecision(5))).replace(/e([+-])(\d)$/, "e$10$2") : show(n));
	const guarded = caught => {
		if (caught instanceof GivenUp) throw caught;
		return caught;
	};
	return {
		make,
		find,
		catchUp,
		setService: (name, value) => {
			services.set(name, value);
			game.$of.values.set(name, value);
		},
		isGivenUp: e => e instanceof GivenUp,
		fire: (path, event, ...args) => {
			find(path)[event].$fire(...args);
			settle();
		},
		pass: seconds => void pass(() => false, clock.now + seconds),
		/** How `print` writes a value of Roblox: five digits, for the last ones hang on the order of a sum. */
		show: v => {
			if (typeof v === "number") return rounded(v);
			if (v.$type === "Instance") return `${v.ClassName} ${v.GetFullName()}`;
			if (v.$type === "EnumItem" || v.$type === "Enum") return String(v);
			if (!(v instanceof Value)) return v.$type;
			return `${v.$type}(${v.$parts.map(p => (typeof p === "number" ? rounded(p) : show(p))).join(", ")})`;
		},
		globals: {
			...values,
			Enum,
			Instance,
			game,
			workspace,
			task,
			wait,
			// Without `resume`: nothing in JavaScript can go back into a function that waits.
			coroutine: { create: () => ({ $type: "thread", status: "suspended" }), status: job => job.status, running: () => ({ $type: "thread", status: "running" }) },
			classIs: (v, name) => v.ClassName === name,
			tick: () => 1700000000 + clock.now,
			time: () => clock.now,
			os: { clock: () => clock.now, time: () => 1700000000 + Math.floor(clock.now) },
			pcall: (f, ...args) => {
				try {
					return [true, f(...args)];
				} catch (e) {
					return [false, guarded(e)];
				}
			},
			type: v => {
				const name = typeOf(v);
				if (name === "Vector3") return "vector";
				return ["nil", "number", "string", "boolean", "table", "function", "thread"].includes(name) ? name : "userdata";
			},
		},
	};
};
