-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Generics and callbacks that keep the count of values, which roblox-ts lets through.
local function pair()
	return 1, 2
end
local function many()
	return pair()
end
local function run(fn)
	return fn()
end
local function wrap(fn)
	return function()
		return fn()
	end
end
local function maybe(fn)
	return if fn then select("#", fn()) else 0
end
local function keep(fn)
	return fn
end
local function store(value)
	return {
		get = function()
			return value
		end,
		again = function()
			return store(value)
		end,
	}
end
local a, b = run(pair)
local c, d = run(pair)
local e = wrap(pair)()
local count = maybe(pair) + maybe()
local kept = (select(2, keep(pair)()))
local ok, first = pcall(pair)
local fine, one = xpcall(pair, function(e)
	return `{e}`
end)
local stored = store(store(1).get() + 1).again().get()
local copied = function()
	return select("#", copy(many))
end
local callback = pair
local nothing = pair
local row = function()
	local x, y = pair()
	return { x, y }
end
local rows = { row, row }
local either = if ok then pair else callback
nothing()
local twice
print((select(2, twice(1))))
function twice(from)
	return from, 2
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
	function Box:constructor(value)
		self.value = value
	end
	function Box:read()
		return self.value
	end
end
local Pairs
do
	local super = Box
	Pairs = setmetatable({}, {
		__tostring = function()
			return "Pairs"
		end,
		__index = super,
	})
	Pairs.__index = Pairs
	function Pairs.new(...)
		local self = setmetatable({}, Pairs)
		return self:constructor(...) or self
	end
	function Pairs:constructor(...)
		super.constructor(self, ...)
	end
	function Pairs:both()
		return unpack(self:read())
	end
end
local box = (Pairs.new(row()):both())
return {
	a = a,
	b = b,
	c = c,
	d = d,
	e = e,
	count = count,
	kept = kept,
	ok = ok,
	first = first,
	fine = fine,
	one = one,
	stored = stored,
	copied = copied,
	rows = rows,
	either = either,
	box = box,
}
