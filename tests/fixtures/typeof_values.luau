-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `typeof` before a value, which stock roblox-ts refuses altogether: compared with a name, it is `type` of Luau. It goes by
-- the language, not by types of ours: there is no declaration here.
local function described(value)
	if type(value) == "string" then
		return "a text of " .. value
	end
	if type(value) == "number" then
		return `number {value + 1}`
	end
	if type(value) ~= "boolean" then
		if value == nil then
			return "nothing"
		end
		if type(value) == "function" then
			value()
			return "a function"
		end
		return "?"
	end
	return if value then "yes" else "no"
end
local function switched(value)
	local _exp = type(value)
	repeat
		if _exp == "string" then
			return "s"
		end
		if _exp == "number" then
			return "n"
		end
		if _exp == "boolean" then
			return "b"
		end
		if _exp == "nil" then
			return "u"
		end
		if _exp == "function" then
			return "f"
		end
	until true
end
local function fallen(value)
	local said = ""
	local _exp = type(value)
	repeat
		local _fallthrough = false
		if _exp == "nil" then
			said ..= "u"
			_fallthrough = true
		end
		if _fallthrough or _exp == "boolean" then
			said ..= "b"
			break
		end
		said ..= "else"
	until true
	return said
end
local function between(value)
	local _exp = type(value)
	repeat
		if _exp ~= "nil" then
			return "else"
		end
		if _exp == "nil" then
			return "u"
		end
	until true
end
local function nothing()
end
local function run()
	local values = { "a", 2, true, false, function()
		return print("called")
	end }
	for _, value in values do
		print(described(value), switched(value), fallen(value), between(value))
	end
	print(described(nil), switched(nil), fallen(nil), between(nil))
	-- A call that gives nothing.
	print(nothing() == nil, type((nothing())) == "string", nothing() ~= nil)
	local count = 0
	local following = function()
		count += 1
		return count
	end
	print(type(following()) == "number", count)
end
return {
	run = run,
}
