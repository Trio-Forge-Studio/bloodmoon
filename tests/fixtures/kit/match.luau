-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Every way to use `match` of `bloodmoon`. `node packages/library/run.mjs` runs what becomes of it.
local Color = {
	Red = "red",
	Blue = "blue",
}
-- A value for each case
local function speedOf(state)
	return if state == "idle" then 0 elseif state == "walk" then 16 elseif state == "run" then 24 else error(`match: no case for {state}`)
end
assert(speedOf("idle") == 0 and speedOf("run") == 24)
-- By the property that tells objects apart
local function areaOf(shape)
	local _result
	if shape.kind == "circle" then
		_result = math.pi * shape.r ^ 2
	elseif shape.kind == "box" then
		local w = shape.w
		local h = shape.h
		_result = w * h
	else
		error(`match: no case for {shape.kind}`)
	end
	return _result
end
assert(areaOf({
	kind = "box",
	w = 2,
	h = 3,
}) == 6 and areaOf({
	kind = "circle",
	r = 1,
}) == math.pi)
-- From three cases on, the property is read once
local function sizeOf(shape)
	local _kind = shape.kind
	return if _kind == "circle" then 2 * shape.r elseif _kind == "box" then math.max(shape.w, shape.h) elseif _kind == "line" then shape.length else error(`match: no case for {_kind}`)
end
assert(sizeOf({
	kind = "line",
	length = 4,
}) == 4)
-- All others
local nameOf = function(state)
	return if state == "run" then "fast" else `not fast: {state}`
end
assert(nameOf("run") == "fast" and nameOf() == "not fast: nil")
-- Numbers, booleans and members of an enum
local wordOf = function(n)
	return if n == 1 then "one" elseif n == -1 then "minus one" elseif n == 0.5 then "half" else "many"
end
assert(wordOf(1) == "one" and wordOf(-1) == "minus one" and wordOf(0.5) == "half" and wordOf(7) == "many")
local others = function(text)
	return if text == "a" then 1 else 2
end
assert(others("a") == 1 and others("b") == 2 and others("_") == 2)
local told = function(answer)
	return if answer.ok == true then `{answer.value}` elseif answer.ok == false then answer.why else error(`match: no case for {answer.ok}`)
end
assert(told({
	ok = true,
	value = 3,
}) == "3" and told({
	ok = false,
	why = "no",
}) == "no")
local rate = function(mode)
	return if mode == 0 then 1 elseif mode == 1 then 2 else error(`match: no case for {mode}`)
end
assert(rate(1) == 2)
local paint = function(color)
	return if color == Color.Red then Color3.new(1, 0, 0) elseif color == Color.Blue then Color3.new(0, 0, 1) else error(`match: no case for {color}`)
end
assert(paint(Color.Blue).B == 1)
-- Only the case that fits runs, and the value is worked out once
local log = {}
local function say(text)
	table.insert(log, text)
	return text
end
local _value = say("a")
local said = if _value == "a" then say("first") elseif _value == "b" then say("second") else error(`match: no case for {_value}`)
assert(said == "first" and table.concat(log, " ") == "a first")
local _value_1 = say("c")
local twice = `{say("d")} {_value_1} {_value_1}`
assert(twice == "d c c" and table.concat(log, " ") == "a first c d")
-- Statements in a case
local function describe(shape)
	local _result
	if shape.kind == "circle" then
		local across = 2 * shape.r
		_result = `{across} wide`
	elseif shape.kind == "box" then
		_result = `{shape.w} wide`
	else
		error(`match: no case for {shape.kind}`)
	end
	local text = _result
	return text
end
assert(describe({
	kind = "circle",
	r = 2,
}) == "4 wide" and describe({
	kind = "box",
	w = 5,
	h = 1,
}) == "5 wide")
-- As a statement
local sum = 0
local function add(shape)
	if shape.kind == "circle" then
		local _readable = sum
		sum = _readable + shape.r
	elseif shape.kind == "box" then
		local _readable = sum
		sum = _readable + shape.w * shape.h
	else
		error(`match: no case for {shape.kind}`)
	end
end
add({
	kind = "circle",
	r = 1,
})
add({
	kind = "box",
	w = 2,
	h = 5,
})
assert(sum == 11)
-- A function that leaves early, and one from elsewhere, are called
local half = function(s)
	return s.r / 2
end
local function firstOf(shape, list)
	return if shape.kind == "circle" then half(shape) elseif shape.kind == "box" then (function()
		for _, n in list do
			if n > shape.w then
				return n
			end
		end
		return 0
	end)() else error(`match: no case for {shape.kind}`)
end
assert(firstOf({
	kind = "box",
	w = 2,
	h = 0,
}, { 1, 2, 3, 4 }) == 3 and firstOf({
	kind = "circle",
	r = 3,
}, {}) == 1.5)
-- `return` gives the value of its case, and goes on after the `match`
local function counted(state)
	local steps = if state == "idle" then 0 else 2
	return steps + 1
end
assert(counted("idle") == 1 and counted("run") == 3)
-- A variable that changes, and a name that means something else inside
local current = "walk"
local _result
if current == "idle" then
	local s = current
	_result = function()
		return s
	end
elseif current == "walk" then
	local s = current
	_result = function()
		return s
	end
elseif current == "run" then
	local s = current
	_result = function()
		return s
	end
else
	error(`match: no case for {current}`)
end
local later = _result
current = "run"
assert(later() == "walk")
local function shadowed(shape)
	local _result_1
	if shape.kind == "circle" then
		local s = shape
		local _exp = { 1, 2 }
		local _arg0 = function(shape)
			return shape * s.r
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		_result_1 = _newValue
	elseif shape.kind == "box" then
		_result_1 = { shape.w }
	else
		error(`match: no case for {shape.kind}`)
	end
	return _result_1
end
assert(shadowed({
	kind = "circle",
	r = 3,
})[2] == 6)
-- A value that no type knows of
local ok, why = pcall(function()
	return speedOf("fly")
end)
assert(not ok and (string.find(why, "match: no case for fly")) ~= nil)
return nil
