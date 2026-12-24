-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The names of types, as TypeScript prints them.
-- @metadata macro
-- @metadata macro
local Team
do
	local _inverse = {}
	Team = setmetatable({}, {
		__index = _inverse,
	})
	Team.Red = 0
	_inverse[0] = "Red"
	Team.Blue = 1
	_inverse[1] = "Blue"
end
local Shop
do
	Shop = setmetatable({}, {
		__tostring = function()
			return "Shop"
		end,
	})
	Shop.__index = Shop
	function Shop.new(...)
		local self = setmetatable({}, Shop)
		return self:constructor(...) or self
	end
	function Shop:constructor(item)
		self.item = item
	end
end
-- What may be nothing.
print(gives("PlayerData | undefined"), gives("string | undefined"))
print(text("Both"), text("string | Both"), text("string | number | undefined"), text("boolean | undefined"))
-- Unions.
print(text("\"a\" | \"b\""), text("string | number"), text("Names"), text("Names | \"z\""), text("2 | 1 | \"three\""))
print(text("Team"), text("Team.Red"), text("number"), text("Mode"), text("Mode.On"), text("true | 1"))
print(text("Material"), text("Wood | Air"))
print(text("(string | number)[]"), text("string | (() => void)"), text("(new () => Shop<string>) | undefined"))
-- Object types.
print(text("{ ok: boolean; why?: string | undefined; }"), text("{ readonly at: Vector3; \"two words\": number; 1: string; }"), text("{}"))
print(text("{ [key: string]: number; }"), text("{ [index: number]: string; readonly size: number; }"))
print(text("{ go(by: number, fast?: boolean | undefined): void; readonly stop: () => void; }"), text("{ inner: { deep: PlayerData[]; }; }"))
print(text("PlayerData & { more: 1; }"), text("string & { _brand: \"id\"; }"))
-- Tuples, functions and aliases with arguments.
print(text("[boolean, string]"), text("[first: number, second?: string | undefined, ...rest: boolean[]]"), text("readonly [1, \"2\"]"))
print(text("Pair<number, number>"), text("Pair<string, Names>"), text("Box<PlayerData>"), text("Box<Box<number>>"))
print(text("(a: string, ...rest: number[]) => LuaTuple<[number, string]>"), text("<T extends string>(value: T) => T"))
print(text("(value: unknown) => value is string"), text("abstract new (at: number) => object"))
-- Mapped, conditional and others.
print(text("Partial<PlayerData>"), text("Record<\"a\" | \"b\", number>"), text("Record<string, Names>"), text("Omit<PlayerData, \"tag\">"))
print(text("{ a: \"a\"; b: \"b\"; }"), text("keyof PlayerData"), text("string | undefined"), text("PlayerData"))
print(text("`id_${string}`"), text("`x_${number}` | `y_${number}`"), text("Uppercase<string>"), text("symbol"), text("never"), text("null"))
print(text("Shop<number>"), text("typeof Shop"), text("Map<string, Set<Names>>"), text("readonly string[]"), text("Promise<void>"))
print(text("\"\\\"\""), text("\"'\""), text("\"back\\\\slash\""), text("\"\u{00E9}\""), text("-1.5"), text("1e+21"))
local made = {
	one = 1,
	two = "2",
	nested = {
		three = true,
	},
	call = function(a)
		return a
	end,
	list = { 1, "a" },
}
print(text("{ one: number; two: string; nested: { three: boolean; }; call: (a: number) => number; list: (string | number)[]; }"), text("{ three: boolean; }"), text("(string | number)[]"), text("(...params: unknown[]) => void"))
-- Long ones are cut.
print(text("\"aaaaaaaaaaaaaaaaaaaaaaaaa\" | \"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\" | \"cccccccccccccccccccccccccccccc\" | \"dddddddddddddddddddddddd\" | \"eeeeeeeeeeeeeeeeeeeeeeee\" | \"fffffffffffffffffff\" | \"ggggggggggg\""))
print(text("{ alpha: PlayerData; beta: PlayerData; gamma: PlayerData; delta: PlayerData; epsilon: PlayerData; zeta: PlayerData; eta: PlayerData; theta: PlayerData; iota: PlayerData; kappa: PlayerData; }"))
local function within(value, key)
	print(value, key, text("T"), text("K"), text("T[K]"), text("Partial<T>"), text("T | undefined"), text("T extends string ? 1 : 2"))
end
within({
	coins = 1,
}, "coins")
return nil
