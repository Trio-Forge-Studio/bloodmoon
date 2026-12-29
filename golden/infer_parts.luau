-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Types worked out from their parts: aliases that go on without end, functions called where they
-- are written, intersections that tell their members apart, and lists that say how long they are.
local function called(list, rest)
	local first = (function(a, b)
		return if b then a + 1 else a
	end)(unpack(list))
	local second = (function(a, ...)
		local others = { ... }
		return #a + #others
	end)(unpack(rest))
	local third = (function(a, b, c)
		if b == nil then
			b = 2
		end
		return if c ~= nil then a else a + b
	end)(1)
	return first + second + third
end
local function slot(held)
	if held.left ~= nil then
		return held.left.size
	end
	return held.right.count
end
local function assign(changes)
	return {
		run = function(self, context)
			local _object = {}
			if type(context) == "table" then
				for _k, _v in context do
					_object[_k] = _v
				end
			end
			local made = _object
			for _, key in { "count", "name" } do
				local value = changes[key]
				if value == nil then
					continue
				end
				made[key] = if type(value) == "function" then value(context) else value
			end
			return made
		end,
	}
end
local function machine(config)
	return config.entry:run(config.context)
end
local function counted()
	local context = machine({
		context = {
			count = 1,
			name = "a",
		},
		entry = assign({
			count = function(held)
				return held.count + 1
			end,
		}),
	})
	return `{context.name}{context.count}`
end
local function paired()
	local pair = { 1, 2 }
	return pair[1] + pair[2]
end
local function poured()
	local seen = {}
	local sink = {
		set = function(self, value)
			value("a")
		end,
	}
	local drain = sink
	drain:set(function(x)
		table.insert(seen, tostring(x))
		return #seen
	end)
	return seen
end
return {
	called = called,
	slot = slot,
	counted = counted,
	paired = paired,
	poured = poured,
}
