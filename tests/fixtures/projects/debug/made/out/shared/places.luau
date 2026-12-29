-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Where TypeScript has to write parentheses.
local list = { 1 }
(function(debug_25)
	return debug_25
end)(list)
local more = 2
local _ = #({
	Branch = "feature/shop",
}).Branch
local f = function()
	return {
		Branch = "feature/shop",
		Commit = "0123456",
		CommitHash = "0123456789abcdef0123456789abcdef01234567",
		LatestTag = "v2",
		ISODate = "2024-02-03T04:05:06.789Z",
		Timestamp = 1706933107,
	}
end
local g = function()
	return ({
		Commit = "0123456",
	}).Commit
end
local debug_2 = function(value)
	print('[src/shared/places.ts:10] { a: 1 } =', value)
	return value
end
local h = function()
	return debug_2({
		a = 1,
	})
end
local debug_3 = function(value)
	print('[src/shared/places.ts:11] more =', value)
	return value
end
local i = -debug_3(more)
local debug_4 = function(value)
	print('[src/shared/places.ts:12] "b" + "c" =', value)
	return value
end
local j = "a" .. debug_4("b" .. "c") .. "more"
local debug_5 = function(value)
	print('[src/shared/places.ts:13] more > 1 =', value)
	return value
end
local debug_6 = function(value)
	print('[src/shared/places.ts:13] more =', value)
	return value
end
local k = if debug_5(more > 1) then debug_6(more) else 1706933106
local debug_7 = function(value)
	print('[src/shared/places.ts:14] more =', value)
	return value
end
local l = `{debug_7(more)} {14}`
local debug_8 = function(value)
	print('[src/shared/places.ts:15] list =', value)
	return value
end
local _array = {}
local _length = #_array
local _array_1 = debug_8(list)
table.move(_array_1, 1, #_array_1, _length + 1, _array)
local m = _array
local debug_9 = function(value)
	print('[src/shared/places.ts:16] list =', value)
	return value
end
local debug_10 = function(value)
	print('[src/shared/places.ts:16] list[0] + 1 =', value)
	return value
end
local n = debug_9(list)[1] + debug_10(list[1] + 1)
local o = 17 + 1
local debug_11 = function(value)
	print('[src/shared/places.ts:18] more === 2 ? [2] : [3] =', value)
	return value
end
list = debug_11(if more == 2 then { 2 } else { 3 })
local debug_12 = function(value)
	print('[src/shared/places.ts:19] more =', value)
	return value
end
more = debug_12(more)
if more == 1 then
	print('[src/shared/places.ts:22]', "one")
else
	print('[src/shared/places.ts:22]', "other")
end
local debug_13 = function(value)
	print('[src/shared/places.ts:23] list =', value)
	return value
end
local author_1 = {
	name = "Ada",
	nested = {
		["deep-key"] = 7,
		on = false,
	},
}
for _1, x in debug_13(list) do
	print('[src/shared/places.ts:23]', x, author_1)
end
local debug_14 = function(value)
	print('[src/shared/places.ts:25] more - 1 =', value)
	return value
end
while more > 5 do
	more = debug_14(more - 1)
	-- Goes with the next.
	print('[src/shared/places.ts:27]', more)
end
local debug_15 = function(value)
	print('[src/shared/places.ts:29] more =', value)
	return value
end
local q = {
	a = debug_15(more),
	more = 1,
	["$print"] = 2,
}
local Kind
do
	local _inverse = {}
	Kind = setmetatable({}, {
		__index = _inverse,
	})
	Kind.A = 30
	_inverse[30] = "A"
end
local debug_16 = function(value)
	print('[src/shared/places.ts:31] 1 =', value)
	return value
end
local debug_17 = function(value)
	print('[src/shared/places.ts:31] x =', value)
	return value
end
local function r(x, ...)
	if x == nil then
		x = debug_16(1)
	end
	local rest = { ... }
	return debug_17(x) + #rest
end
local debug_18 = function(value)
	print('[src/shared/places.ts:32] "deep" =', value)
	return value
end
local debug_19 = function(value)
	print('[src/shared/places.ts:32] 1 =', value)
	return value
end
local debug_20 = function(value)
	print('[src/shared/places.ts:32] 2 =', value)
	return value
end
print('[src/shared/places.ts:32]', `{debug_18("deep")}`, function()
	print('[src/shared/places.ts:32]', debug_19(1))
	local debug_1 = debug_20(2)
	return debug_1
end)
local debug_21 = function(value)
	print('[src/shared/places.ts:33] v =', value)
	return value
end
local late = (function(v)
	local w = debug_21(v)
	print(w)
	return v
end)(more) + (function(debug_26)
	return debug_26
end)(more)
print('[src/shared/places.ts:33]', late)
local last = (function(value_1)
	local debugInfo_1 = {
		file = "src/shared/places.ts",
		lineNumber = 34,
		rawText = "$dbg(more, d2 => { print(d2); })",
		isLuaTuple = false,
	}
	print(value_1, debugInfo_1)
	return value_1
end)((function(d2)
	print(d2)
	return d2
end)(more))
print('[src/shared/places.ts:35]', last)
local calls = 0
local debug_22 = function(value)
	print('[src/shared/places.ts:36] list =', value)
	return value
end
local _1 = #debug_22(list)
local debug_23 = function(value)
	print('[src/shared/places.ts:36] calls =', value)
	return value
end
calls = debug_23(calls)
local author_2 = {
	name = "Ada",
	nested = {
		["deep-key"] = 7,
		on = false,
	},
}
print('[src/shared/places.ts:36]', author_2)
local before = 1
local debug_24 = function(value)
	print('[src/shared/places.ts:40] before =', value)
	return value
end
-- Of the next.
local after = debug_24(before)
return {
	r = r,
	f = f,
	g = g,
	h = h,
	i = i,
	j = j,
	k = k,
	l = l,
	m = m,
	n = n,
	o = o,
	q = q,
	Kind = Kind,
	before = before,
	after = after,
}
