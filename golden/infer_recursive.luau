-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Type arguments worked out from types that lead back to themselves, as React's `ReactNode` does.
local function make(value)
	return { value }
end
local function map(xs, f)
	local _arg0 = function(x)
		return f(x)
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#xs)
	for _k, _v in xs do
		_newValue[_k] = _arg0(_v, _k - 1, xs)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local function flat(x, out)
	if out == nil then
		out = {}
	end
	if type(x) == "table" then
		for _, y in x do
			flat(y, out)
		end
	else
		table.insert(out, x)
	end
	return out
end
local function first(x, other)
	return other
end
local id = function(x)
	return x
end
local unbox = function(b)
	return b.held
end
local Tree
do
	Tree = setmetatable({}, {
		__tostring = function()
			return "Tree"
		end,
	})
	Tree.__index = Tree
	function Tree.new(...)
		local self = setmetatable({}, Tree)
		return self:constructor(...) or self
	end
	function Tree:constructor(value)
		self.value = value
		self.kids = {}
	end
	function Tree:map(f)
		local out = Tree.new(f(self.value))
		local _exp = self.kids
		local _arg0 = function(k)
			return k:map(f)
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		out.kids = _newValue
		return out
	end
end
local function text(x)
	return if type(x) == "string" then x else table.concat(map(x, text), "")
end
local function nodes()
	local one = make("a")
	local two = { make("b"), make(one) }
	local three = map({ 1, 2 }, function(x)
		return `{x}`
	end)
	local four = map({ 3, 4 }, function(x)
		return map({ x }, function(y)
			return `{y}`
		end)
	end)
	return { text(one), text(two), text(three), text({ four, three }) }
end
local function deep()
	local some = { 1, { 2, { 3 } } }
	return { #flat(some), #flat({ 1, { 2, { 3 } } }), #flat({ "a", { "b" } }) }
end
local function rest()
	local json = id({
		a = { 1, {
			b = make("x"),
		} },
	})
	local loop = { id({ nil, 1 }), 2 }
	local held = { "a", {
		more = "b",
	} }
	local box = {
		held = "h",
		next = {
			held = {
				held = "i",
			},
		},
	}
	local fn
	fn = id(function()
		return fn
	end)
	local tree = make("t")
	local wrapped = Tree.new(tree):map(function(x)
		return { x }
	end)
	return { json ~= nil, loop[2], #first(held, "z"), unbox(box), fn() == fn, #wrapped.value }
end
return {
	nodes = nodes,
	deep = deep,
	rest = rest,
}
