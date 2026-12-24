-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A mapped type read by a key that is not known yet, and objects made of parts of others.
local handlers = {
	join = function(payload)
		return `{payload.player} joins`
	end,
	leave = function(payload)
		return `{payload.player}: {payload.reason}`
	end,
	tick = function(payload)
		return `{payload + 1}`
	end,
}
local optional = {
	tick = function(payload)
		return `{payload + 2}`
	end,
}
local lists = {
	join = {},
	leave = {},
	tick = {},
}
local function fire(kind, payload)
	local handler = handlers[kind]
	return handler(payload)
end
local function fire_optional(kind, payload)
	local handler = optional[kind]
	return if handler then handler(payload) else "none"
end
local function on(kind, handler)
	table.insert(lists[kind], handler)
	return #lists[kind]
end
local function run(event)
	return event.handle(event.payload)
end
local function events()
	return { fire("join", {
		player = "ann",
	}), fire("leave", {
		player = "bob",
		reason = "late",
	}), fire_optional("tick", 1), fire_optional("join", {
		player = "cid",
	}), on("tick", function(tick)
		return `{tick + 3}`
	end), on("tick", function(tick)
		return `{tick + 4}`
	end), run({
		payload = 5,
		handle = function(tick)
			return `{tick + 5}`
		end,
	}) }
end
-- Numbers with a mark are keys of index signatures.
local marks = {
	first = 1,
	second = 2,
}
local names = {
	[marks.first] = "first",
}
local function marked()
	names[marks.first + 1] = "second"
	return { names[marks.first], #names[2] }
end
-- What a spread brings, and what it leaves out.
local Counter
do
	Counter = setmetatable({}, {
		__tostring = function()
			return "Counter"
		end,
	})
	Counter.__index = Counter
	function Counter.new(...)
		local self = setmetatable({}, Counter)
		return self:constructor(...) or self
	end
	function Counter:constructor()
		self.hidden = 1
		self.count = 2
	end
	function Counter:next()
		return self.count + self.hidden
	end
end
local function defaults(given)
	local _object = {
		text = "none",
		size = 0,
	}
	for _k, _v in given do
		_object[_k] = _v
	end
	local all = _object
	return `{#all.text} {all.size + 1}`
end
local function spreads()
	local _object = table.clone(Counter.new())
	setmetatable(_object, nil)
	_object.hidden = "mine"
	local copied = _object
	local text = copied.hidden
	return { copied.count, text, defaults({}), defaults({
		text = "four",
	}) }
end
-- The entries of an object of a type parameter.
local function total(given)
	local sum = 0
	for name, value in pairs(given) do
		sum += value + #name
	end
	return sum
end
local function first_of(given)
	for _, value in given do
		return value
	end
	return nil
end
local function entries()
	return { first_of({ "x", "y" }), first_of({ 3, 4 }) }
end
-- A value that went into a variable of a type parameter's own union.
local function widened(given)
	local same = given
	local text = same
	return if text == nil then "nothing" else text
end
local function kept()
	return { widened("a"), widened(nil) }
end
return {
	events = events,
	marked = marked,
	spreads = spreads,
	total = total,
	entries = entries,
	kept = kept,
}
