-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The bound lists the keys of the parameter it is for.
local function senders(names)
	local made = {}
	for _, name in names do
		made[name] = {
			fire = function(...)
				local args = { ... }
				return print(name, unpack(args))
			end,
		}
	end
	return made
end
local function get(from, key)
	local _rest = {}
	for _key, _value in from do
		_rest[_key] = _value
	end
	local rest = _rest
	print(rest[key] ~= nil)
	return from[key]
end
local events = senders({ "hit", "named" })
events.hit.fire(3)
events.named.fire("a")
print(get({
	add = function(a, b)
		return a + b
	end,
}, "add")(1, 2))
-- Two such parameters, whose members are read together.
local function both(a, b)
	local _object = table.clone(a)
	setmetatable(_object, nil)
	for _k, _v in b do
		_object[_k] = _v
	end
	return _object
end
local joined = both({
	a = function()
		return 1
	end,
}, {
	b = function(x)
		return x * 2
	end,
})
print(joined.a(), joined.b(2))
local function has(from, key)
	return from[key] ~= nil
end
print(has({
	a = 1,
}, "a"))
return {
	senders = senders,
	get = get,
	both = both,
	has = has,
}
