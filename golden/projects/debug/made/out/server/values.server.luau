-- Compiled with roblox-ts v3.0.0-dev-d850993
local function add(a, b)
	return a + b
end
print('[src/server/values.server.ts:8] add(1, 2) =', add(1, 2))
print('[src/server/values.server.ts:9] part =', part)
local debug_1 = function(value)
	print('[src/server/values.server.ts:10] 5 =', value)
	return value
end
local five = debug_1(5)
local debug_2 = function(value)
	print('[src/server/values.server.ts:11] add(five, 1) =', value)
	return value
end
local total = debug_2(add(five, 1)) * 2
local debug_3 = function(value)
	print('[src/server/values.server.ts:12] part?.Name ?? "none" =', value)
	return value
end
local _result = part
if _result ~= nil then
	_result = _result.Name
end
local _condition = _result
if _condition == nil then
	_condition = "none"
end
local name = debug_3(_condition)
local debug_4 = function(value)
	print('[src/server/values.server.ts:13] $dbg(1) + 2 =', value)
	return value
end
local debug_5 = function(value)
	print('[src/server/values.server.ts:13] 1 =', value)
	return value
end
local nested = debug_4(debug_5(1) + 2)
local debug_6 = function(value)
	print('[src/server/values.server.ts:16] part.Name =', value)
	return value
end
if part ~= nil then
	-- Inside.
	local again = debug_6(part.Name)
	print(again)
end
local function report(value, info)
	print(value, info.file, info.lineNumber, info.rawText)
end
local seen = (function(value_1)
	local debugInfo_1 = {
		file = "src/server/values.server.ts",
		lineNumber = 20,
		rawText = "add(1, 2)",
		isLuaTuple = false,
	}
	report(value_1, debugInfo_1)
	return value_1
end)(add(1, 2))
local shown = (function(value)
	print('[src/server/values.server.ts:21] "x" =', value)
	return value
end)("x")
local told = (function(value)
	local info = {
		file = "src/server/values.server.ts",
		lineNumber = 22,
		rawText = "total",
		isLuaTuple = false,
	}
	print(value, info.rawText)
	return value
end)(total)
local bare = (function(debug_8)
	return debug_8
end)(total);
(function(v)
	print(v)
	return v
end)(name)
local debug_7 = function(value)
	print('[src/server/values.server.ts:27] pair() =', unpack(value))
	return unpack(value)
end
local tuple = { debug_7({ pair() }) }
print(five, total, name, nested, seen, shown, told, bare, tuple)
