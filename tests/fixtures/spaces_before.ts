// A declared class or function may stand after the namespace of its name.
declare namespace Lamp {
	const lit: number;
	interface Wire {
		size: number;
	}
	function all(): Lamp[];
}
declare class Lamp {
	static made: number;
	on: Lamp.Wire;
	turn(): LuaTuple<[number]>;
}
declare namespace Lamp {
	const more: string;
}
declare global {
	namespace ring {
		const loud: number;
		type Tone = "a" | "b";
	}
}
declare global {
	function ring(name: ring.Tone): LuaTuple<[number]>;
	function ring(name: number): string;
}
declare const lamp: Lamp;
const wire: Lamp.Wire = lamp.on;
const [turned] = lamp.turn();
print(Lamp.lit, Lamp.made, Lamp.more, Lamp.all().size(), wire.size, turned);
const [rung] = ring("a");
print(rung, ring(2), ring.loud);
export {};
