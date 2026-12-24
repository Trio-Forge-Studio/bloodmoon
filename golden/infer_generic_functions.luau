-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Generic functions and classes passed to generic functions, and tuples from bounded parameters.
local function compose(f, g)
	return function(a)
		return g(f(a))
	end
end
local function curry(f)
	return function(a)
		return function(b)
			return f(a, b)
		end
	end
end
local function partial(f, ...)
	local args = { ... }
	return function()
		return f(unpack(args))
	end
end
local function identity(x)
	return x
end
local function list(x)
	return { x }
end
local function pair(a, b)
	return { a, b }
end
local function make(ctor, a)
	return ctor.new(a)
end
local function run(f)
	return f()
end
local Holder
do
	Holder = setmetatable({}, {
		__tostring = function()
			return "Holder"
		end,
	})
	Holder.__index = Holder
	function Holder.new(...)
		local self = setmetatable({}, Holder)
		return self:constructor(...) or self
	end
	function Holder:constructor(value)
		self.value = value
	end
	function Holder:map(f, again)
		if again == nil then
			again = false
		end
		local copy = Holder.new(f(self.value))
		-- The `U` of this call is not the one of the function it is in.
		if again then
			local text = copy:map(function()
				return "text"
			end)
			print(#text.value)
		end
		return copy
	end
end
local Some
do
	Some = setmetatable({}, {
		__tostring = function()
			return "Some"
		end,
	})
	Some.__index = Some
	function Some.new(...)
		local self = setmetatable({}, Some)
		return self:constructor(...) or self
	end
	function Some:constructor(value)
		self.value = value
	end
	function Some:map(f)
		return Some.new(f(self.value))
	end
	Some["or"] = function(self, _other)
		return self.value
	end
end
local None
do
	None = setmetatable({}, {
		__tostring = function()
			return "None"
		end,
	})
	None.__index = None
	function None.new(...)
		local self = setmetatable({}, None)
		return self:constructor(...) or self
	end
	function None:constructor()
	end
	function None:map()
		return None.new()
	end
	None["or"] = function(self, other)
		return other
	end
end
local function half(n)
	return if n % 2 == 0 then Some.new(n / 2) else None.new()
end
local function functions()
	local boxed = compose(identity, list)
	print(boxed(4)[1] + 1, #boxed("a")[1])
	local adder = curry(function(a, b)
		return pair(a, b)
	end)
	local _binding = adder(1)("b")
	local first = _binding[1]
	local second = _binding[2]
	print(first + 1, #second)
	local later = partial(function(a, b)
		return `{a * 2}{b}`
	end, 3, "c")
	print(#later(), later())
end
local function classes()
	local held = make(Holder, 5)
	print(held.value + 1)
	print(Holder.new(1):map(function(n)
		return { n, n + 1 }
	end, true).value[2] + 1)
end
local function options()
	local _self = half(4):map(function(n)
		return n + 1
	end)
	local _exp = _self["or"](_self, 0)
	local _self_1 = half(3):map(function(n)
		return n + 1
	end)
	print(_exp, _self_1["or"](_self_1, 0))
	local _self_2 = half(8):map(function(n)
		return `{n}`
	end)
	print(#_self_2["or"](_self_2, "none"))
end
local function wanted(flag, choose)
	local either = flag or run(function()
		return 1
	end)
	local other = choose(run(function(x)
		return 1
	end))
	return { either, other }
end
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor()
		self.made = {}
	end
	function Box:add(key, make)
		self.made[key.name] = (make())
		return self
	end
	function Box:with(key, make)
		self.made[key.name] = (make(self))
		return self
	end
	function Box:get(key)
		return self.made[key.name]
	end
end
local CLIENT = {
	name = "client",
}
local OTHER = {
	name = "other",
}
local function keyed()
	local box = Box.new():add(CLIENT, function()
		return {
			call = function(path)
				return #path
			end,
		}
	end):with(OTHER, function(from)
		return {
			call = function(path)
				return from:get(CLIENT).call(path) + 1
			end,
		}
	end)
	print(box:get(CLIENT).call("four"), box:get(OTHER).call("four"))
end
local function copied(...)
	local items = { ... }
	local out = {}
	local _arg0 = function(item)
		table.insert(out, item)
		return #out
	end
	for _k, _v in items do
		_arg0(_v, _k - 1, items)
	end
	return out
end
local function elements()
	local _binding = copied(1, "b")
	local first = _binding[1]
	local second = _binding[2]
	print(first, second, copied(1, 2)[2] + 1)
end
local function resolved(content)
	return if content == "" then nil else content
end
local function bounded()
	local _exp = { "a", "bc" }
	local _arg0 = function(content)
		return resolved(content)
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	local paths = _newValue
	print(#paths[2], table.find(paths, "a") ~= nil)
	local _exp_1 = { "", "bc" }
	local _arg0_1 = function(content)
		return resolved(content)
	end
	-- ▼ ReadonlyArray.mapFiltered ▼
	local _newValue_1 = {}
	local _length = 0
	for _k, _v in _exp_1 do
		local _result = _arg0_1(_v, _k - 1, _exp_1)
		if _result ~= nil then
			_length += 1
			_newValue_1[_length] = _result
		end
	end
	-- ▲ ReadonlyArray.mapFiltered ▲
	local maybe = _newValue_1
	print(#maybe[1])
end
return {
	functions = functions,
	classes = classes,
	options = options,
	wanted = wanted,
	keyed = keyed,
	elements = elements,
	bounded = bounded,
}
