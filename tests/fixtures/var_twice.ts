// `var` may declare a variable again.
declare var lamp: { on(): LuaTuple<[1]> };
declare var lamp: { on(): LuaTuple<[1]> };
declare namespace Poles {
	var first: number;
	var first: number;
}
const [lit] = lamp.on();
print(lit, lamp.on(), Poles.first);
