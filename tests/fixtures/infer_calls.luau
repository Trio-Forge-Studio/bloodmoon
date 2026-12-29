-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a call infers decides the Luau of what is done with it.
local function id(x)
	return x
end
local function pair(a, b)
	return { a, b }
end
local function pipe(f, g)
	return function(...)
		local args = { ... }
		return g(f(unpack(args)))
	end
end
local function make(f)
	return f()
end
local function setup(o)
	return o.consume(o.produce(3))
end
local function pick(o, k)
	return o[k]
end
local function tuple(...)
	local xs = { ... }
	return xs
end
local function constant(x)
	return x
end
local function choose(x)
	return if type(x) == "string" then { x, x } else "one"
end
local twice = function(f)
	return function(x)
		return f(f(x))
	end
end
local function strings()
	local s = id("abc")
	local _binding = pair("x", 4)
	local a = _binding[1]
	local n = _binding[2]
	return { s .. tostring(n), a .. tostring(n), `{n + n}`, #s, #make(function()
		return { 1, 2 }
	end) }
end
local function truth(n, s)
	local _value = make(function()
		return n
	end)
	local a = if _value ~= 0 and _value == _value and _value then "yes" else "no"
	local _value_1 = id(s)
	local b = if _value_1 ~= "" and _value_1 then "yes" else "no"
	local c = setup({
		produce = function(x)
			return x - 3
		end,
		consume = function(y)
			return if y ~= 0 and y == y and y then "some" else "none"
		end,
	})
	local _value_2 = pick({
		zero = 0,
		text = "",
	}, "zero")
	local d = if _value_2 ~= 0 and _value_2 == _value_2 and _value_2 then 1 else 2
	return { a, b, c, d }
end
local function indexes()
	local t = tuple(10, "b", true)
	local list = id({ 5, 6, 7 })
	local i = pick({
		at = 1,
	}, "at")
	local _binding = tuple("p", 1, 2)
	local first = _binding[1]
	local others = table.move(_binding, 2, #_binding, 1, {})
	return { t[1], t[2], list[i + 1], constant({ 7, 8 })[2], first, #others }
end
local function overloads()
	local list = choose("a")
	local text = choose(1)
	return { #list, #text, list[1] .. text }
end
local function functions()
	local size = pipe(function(s)
		return s .. s
	end, function(d)
		return #d
	end)
	local more = pipe(function(n)
		return { n, n }
	end, function(xs)
		return #xs + xs[2]
	end)
	local add = twice(function(n)
		return n + 1
	end)
	local say = twice(function(s)
		return s .. tostring(1)
	end)
	return { size("ab"), more(4), add(1), say("a") }
end
local function loops()
	local out = {}
	for k, v in pick({
		m = {
			a = 1,
		},
	}, "m") do
		table.insert(out, k .. tostring(v))
	end
	for v in id({
		[2] = true,
	}) do
		table.insert(out, `{v + 1}`)
	end
	for c in string.gmatch(make(function()
		return "ab"
	end), utf8.charpattern) do
		table.insert(out, c)
	end
	for _, v in make(function()
		return { 3 }
	end) do
		table.insert(out, `{v}`)
	end
	return out
end
return {
	strings = strings,
	truth = truth,
	indexes = indexes,
	overloads = overloads,
	functions = functions,
	loops = loops,
}
