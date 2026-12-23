-- Compiled with roblox-ts v3.0.0
local function area(s)
	local _exp = s.kind
	repeat
		if _exp == "circle" then
			return math.pi * s.r ^ 2
		end
		if _exp == "square" then
			local side = s.side
			return side * side
		end
		return 0
	until true
end
local function name(n)
	local out = ""
	repeat
		local _fallthrough = false
		if n == 0 then
			_fallthrough = true
		end
		if _fallthrough or n == 1 then
			out = "low"
			break
		end
		if n == 2 then
			out ..= "two"
			_fallthrough = true
		end
		if _fallthrough or n == 3 then
			out ..= "three"
			break
		end
		out = "many"
	until true
	return out
end
local k = 0
local _exp = k + 1
repeat
	local _fallthrough = false
	if _exp == 1 then
		k += 1
		_fallthrough = true
	end
	if not _fallthrough then
		local _original = k
		k += 1
		_fallthrough = _exp == _original
	end
	if _fallthrough then
		print("b")
	end
until true
repeat
	local _fallthrough = false
	if k == 1 then
		local inner = 2
		print(inner)
		break
	end
	if k == 2 then
		print("two")
	end
until true
return {
	area = area,
	name = name,
}
