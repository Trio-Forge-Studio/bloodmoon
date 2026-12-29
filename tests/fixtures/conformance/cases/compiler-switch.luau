-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value = true
repeat
	local _fallthrough = false
	if value == true then
		value = false
		_fallthrough = true
	end
	if _fallthrough or value == false then
		print(value)
	end
until true
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function handle(kind)
	repeat
		local _fallthrough = false
		if kind == "a" then
			return 1
		end
		if kind == "b" then
			_fallthrough = true
		end
		if _fallthrough or kind == "c" then
			return 2
		end
		return 0
	until true
end
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function handle(value)
	repeat
		if value == 1 then
			return 1
		end
		local _caseValue = `two`
		if value == _caseValue then
			return 2
		end
	until true
end
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local Kind = {
	A = "A",
	B = "B",
}
local function handle(value, enumAlias)
	local _exp = value
	repeat
		if _exp == "missing" then
			break
		end
		if _exp == Kind.A then
			break
		end
		if _exp == Kind.B then
			break
		end
		local _caseValue = enumAlias.B
		if _exp == _caseValue then
			break
		end
	until true
end
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function handle(value)
	local _exp = value
	repeat
		value = 2
		local _caseValue = value
		if _exp == _caseValue then
			return "two"
		end
		return "original"
	until true
end
return nil
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function handle(value)
	local function change()
		value = 2
		return 0
	end
	local _exp = value
	repeat
		local _caseValue = change()
		if _exp == _caseValue then
			return "zero"
		end
		if _exp == 2 then
			return "two"
		end
		return "original"
	until true
end
return nil
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function handle(value)
	local _exp = value
	repeat
		local _fallthrough = false
		local value
		if _exp == "a" then
			value = "inner"
			_fallthrough = true
		end
		if _fallthrough or _exp == "b" then
			return value
		end
	until true
end
return nil
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function handle(value)
	local _exp = value.kind
	repeat
		if _exp == "a" then
			return 1
		end
		if _exp == "b" then
			return 2
		end
	until true
end
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function handle(value)
	repeat
		if value == 1 then
			print("one")
			break
		end
		if value == 2 then
			print("two")
		end
		print("default")
	until true
end
return nil
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function handle(value)
	repeat
		local _fallthrough = false
		if value == 1 then
			print("one")
			_fallthrough = true
		end
		if _fallthrough or value == 2 then
			print("two")
			break
		end
		print("default")
	until true
end
return nil
