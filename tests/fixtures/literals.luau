-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Numbers are written as in the source, unless Luau has no such form.
local numbers = { 484, 15, 0xff, 0XFF_FF, 0b1010, 0B1_1, 1_000, 1e3, 1_0.0_0e0_1, 1.5e-7, .5, 5., 0.1 }
local byNumber = {
	[0x10] = "hex",
	[1e3] = "thousand",
	[0.5] = "half",
}
local hex = byNumber[16]
local thousand = byNumber[1000]
local half = byNumber[0.5]
-- The one an array index needs joins the number already there.
local function indices(list, i)
	print(list[i + 1], list[i + 2], list[i], list[i - 1], list[i + 0.5 + 1], list[i - 0.1 + 1], list[i], list[i - -2])
	print(list[1], list[0], list[17], list[9], list[1001], list[11], list[1e+21], list[i - 1e21 + 1], list[3.5])
	print(list[i * 2 + 0.25 + 1], list[(i + 1) * 2 + 1], list[-i + 1])
end
-- A function takes `self` when what it is given to says so.
local handlers = {
	list = { function(self)
		print("first")
	end, function(self, arg)
		print(arg)
	end, function(self, arg)
		return print(arg)
	end, function()
		return print("nothing")
	end },
	plain = function(arg)
		print(arg)
	end,
}
local function own(self, n)
	return n
end
-- A tag gets the texts, then the values.
local function tag(texts, ...)
	local values = { ... }
	return #texts + #values
end
local function first(texts, value)
	return value
end
local tags = {
	tag = function(texts)
		return texts[1]
	end,
}
local n = 0
local _exp = tag({ "plain" })
local _exp_1 = tag({ "", "" }, 1)
local _original = n
n += 1
local _original_1 = n
n += 1
local tagged = { _exp, _exp_1, tag({ "a ", " b ", " c" }, _original, _original_1), tag({ 'say "hi" `x`	|A ', "" }, 2), tag({ [[it's "both"]] }) }
local inferred = #first({ "<", ">" }, "x")
local given = first({ "<", ">" }, 1)
local member = tags.tag({ [[one
two]] })
tag({ "dropped ", "" }, 3)
return {
	indices = indices,
	own = own,
	numbers = numbers,
	hex = hex,
	thousand = thousand,
	half = half,
	handlers = handlers,
	tagged = tagged,
	inferred = inferred,
	given = given,
	member = member,
}
