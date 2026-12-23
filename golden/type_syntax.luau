-- Compiled with roblox-ts v3.0.0
local function assertNumber(value)
	local _value = value
	if not (type(_value) == "number") then
		error("not a number")
	end
end
local function read(gauge, list, value)
	local kind = "plain"
	gauge.level += 1
	local pair = { gauge.top, list[1] }
	assertNumber(value)
	return value + pair[1]
end
print(read)
return nil
