-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Spreads of what a type parameter stands for, in rest parameters, arrays and tuples, and the
-- members of a record whose keys wait for a call.
local function pair(a, b)
	local _array = {}
	local _length = #_array
	local _aLength = #a
	table.move(a, 1, _aLength, _length + 1, _array)
	_length += _aLength
	table.move(b, 1, #b, _length + 1, _array)
	return _array
end
local function bind(f, ...)
	local a = { ... }
	return function(...)
		local b = { ... }
		local _array = {}
		local _length = #_array
		local _aLength = #a
		table.move(a, 1, _aLength, _length + 1, _array)
		_length += _aLength
		table.move(b, 1, #b, _length + 1, _array)
		return f(unpack(_array))
	end
end
local function copies(a, m, key)
	local _array = {}
	local _length = #_array
	table.move(a, 1, #a, _length + 1, _array)
	local one = _array
	local _array_1 = {}
	local _length_1 = #_array_1
	local _array_2 = m[key]
	table.move(_array_2, 1, #_array_2, _length_1 + 1, _array_1)
	local two = _array_1
	local _array_3 = {}
	local _length_2 = #_array_3
	table.move(a, 1, #a, _length_2 + 1, _array_3)
	local three = _array_3
	local four = pair(a, { 1, "x" })
	local head = a[1]
	local tail = table.move(a, 2, #a, 1, {})
	return #one + two[1] + #three + #four + #tail + (if head == "h" then 100 else 0)
end
local Bus
do
	Bus = setmetatable({}, {
		__tostring = function()
			return "Bus"
		end,
	})
	Bus.__index = Bus
	function Bus.new(...)
		local self = setmetatable({}, Bus)
		return self:constructor(...) or self
	end
	function Bus:constructor()
		self.all = {}
	end
	function Bus:on(name, f)
		local list = self.all[name] or {}
		table.insert(list, f)
		self.all[name] = list
	end
	function Bus:fire(name, ...)
		local args = { ... }
		local _array = {}
		local _length = #_array
		table.move(args, 1, #args, _length + 1, _array)
		local copy = _array
		for _, f in self.all[name] or {} do
			f(unpack(args))
		end
		return #copy
	end
end
-- A string is no tuple, and a tuple no record, so neither says what the other's `T` is.
local function held(x, out)
	if out == nil then
		out = {}
	end
	if not (type(x) == "table") then
		table.insert(out, x)
	elseif x.more ~= nil then
		held(x.more, out)
	else
		local first = x[1]
		local rest = x[2]
		table.insert(out, first)
		held(rest, out)
	end
	return out
end
local function helds()
	local one = held("a")
	local two = held({
		more = {
			more = "b",
		},
	})
	local three = held({ "c", { "d", "e" } })
	local _exp = #one[1]
	local _exp_1 = string.upper(two[1])
	local _arg0 = function(x)
		return string.upper(x)
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#three)
	for _k, _v in three do
		_newValue[_k] = _arg0(_v, _k - 1, three)
	end
	-- ▲ ReadonlyArray.map ▲
	return { _exp, _exp_1, table.concat(_newValue, "") }
end
local function same(x, f)
	f(x)
	return x
end
local function spreads()
	local add = bind(function(a, b, c)
		return `{a}{b}{c}`
	end, 1, "-")
	return { add(2), copies({ "h", 2, 3 }, {
		k = { 7, 8 },
	}, "k") }
end
local function events()
	local out = {}
	local bus = Bus.new()
	bus:on("hit", function(n, s)
		table.insert(out, s .. tostring(n))
		return #out
	end)
	bus:on("miss", function()
		table.insert(out, "miss")
		return #out
	end)
	table.insert(out, `{bus:fire("hit", 1, "x")}{bus:fire("miss")}`)
	return out
end
local function trees()
	local tree = {
		value = 1,
		kids = { {
			value = 2,
			kids = {},
		} },
	}
	local again = same(tree, function(v)
		local _result = v.value + v.kids[1].value
		v.value = _result
		return _result
	end)
	local wide = same({
		tree = tree,
		n = 1,
	}, function(v)
		local _result = v.n + #v.tree.kids
		v.n = _result
		return _result
	end)
	local bare = {
		type = "b",
		more = "m",
	}
	return { again.value, wide.n, bare.type }
end
return {
	helds = helds,
	spreads = spreads,
	events = events,
	trees = trees,
}
