-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What functions keep of what was known around them, and what calls say.
local function closures(s, list)
	local fixed = s
	local later = s
	local settled = s
	if fixed == nil or later == nil or settled == nil or s == nil then
		return {}
	end
	local a = function()
		return #fixed
	end
	local b = function()
		return #s
	end
	local c = function()
		return settled
	end
	local d = function()
		return later
	end
	local _arg0 = function(n)
		return #fixed + n
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#list)
	for _k, _v in list do
		_newValue[_k] = _arg0(_v, _k - 1, list)
	end
	-- ▲ ReadonlyArray.map ▲
	local e = _newValue
	later = nil
	return { a(), b(), c(), d(), e }
end
local function ensure(value, message)
	if not (value ~= 0 and value == value and value ~= "" and value) then
		error(message)
	end
end
local function ensureString(value)
	ensure(value ~= nil)
end
local function isText(value)
	return value ~= 5
end
local function fail(why)
	error(why)
end
local isThere = function(x)
	return x ~= nil
end
local isThree = function(x)
	return x == 3
end
local function asserted(x, y)
	ensure(x)
	ensureString(y)
	return x .. y
end
local function assertedPart(x)
	ensure(x.n ~= nil and x.n > 0)
	return x.n
end
local function guarded(x)
	if isText(x) then
		return x
	end
	return x + 1
end
local function implied(x)
	if isThere(x) then
		return x
	end
	return x
end
local function never(x)
	if x == nil then
		fail("no x")
	end
	return x
end
local function definite(flag)
	local x
	if flag then
		x = 1
	else
		x = 2
	end
	local y
	local read = function()
		return y
	end
	y = x
	return x + y + read()
end
local function exhaustive(kind)
	local result
	repeat
		if kind == "a" then
			result = 1
			break
		end
		if kind == "b" then
			result = 2
			break
		end
	until true
	return result
end
local function returns(kind)
	repeat
		if kind == "a" then
			return 1
		end
		if kind == "b" then
			return 2
		end
	until true
end
local function unreachable(x)
	return x
end
local function where(x, picks)
	return if picks(x) then { x } else {}
end
local texts = where("a", function(x)
	return x ~= nil
end)
local fixedText = (function()
	local inner = texts[1]
	return if inner == nil then "none" else inner
end)()
print(closures("a", { 1 }), asserted("a", "b"), assertedPart({
	n = 1,
}), guarded("a"), (implied("a")), never("a"))
print(definite(true), exhaustive("a"), returns("b"), unreachable(1), texts, fixedText, isThree(3))
return nil
