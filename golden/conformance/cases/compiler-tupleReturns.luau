-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function pair()
	return 7, 8
end
local function capture(value)
	return function()
		return value
	end
end
local function forward()
	return pair()
end
local function toRow()
	return { pair() }
end
local row = capture({ pair() })()
local a, b = pair()
local x
local y
x, y = pair()
print(pair())
pair()
pair()
local literal = {
	[1] = 2,
}
local _map = {}
for _, _v in { { pair() } } do
	_map[_v[1]] = _v[2]
end
local computed = _map
pair()
print(unpack({ 7 }))
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function forward()
	return C.new(25)
end
local a, b = C.new(25)
a, b = C.new(35)
local second = (select(2, C.new(45)))
local stored = { C.new(55) }
print(C.new(65))
a, b = box.read.new()
local _binding = Row.new(75)
local x = _binding[1]
local y = _binding[2]
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(x)
	return x, 8
end
local function forward(fn)
	return fn(7)
end
print(select("#", forward(read)))
print(select("#", pcall(read, 7)))
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(x)
	return x, 8
end
local function forward(fn)
	return fn(7)
end
print(select("#", forward(read)))
print(select("#", pcall(read, 7)))
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function create(value)
	local child = {
		read = function()
			return value
		end,
	}
	return {
		left = child,
		right = child,
		next = function()
			return create({ value })
		end,
	}
end
local obj = create(1)
local items = list(1)
return nil
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local C = both
C.new()
return nil
-- REFUSED 7
6:1: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 8
6:1: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 9
6:12: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 10
6:55: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 11
10:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 12
10:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 13
9:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 14
16:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 15
16:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 16
6:67: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 17
10:23: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 18
10:17: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 19
11:22: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 20
10:15: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 21
9:18: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 22
11:22: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 23
6:50: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 24
6:29: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 25
6:1: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 26
6:1: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 27
6:1: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 28
6:1: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 29
6:58: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 30
6:14: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 31
8:22: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 32
8:22: This generic expects one value, but LuaTuple represents multiple returns.
-- CASE 33
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function pair()
	return 7, 8
end
local function capture(value)
	return function()
		return value
	end
end
local function read()
	return pair()
end
print(select("#", copy(read)))
return nil
-- REFUSED 34
12:4: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 35
12:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 36
12:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 37
12:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 38
12:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 39
12:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 40
17:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 41
16:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 42
19:22: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 43
10:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 44
10:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 45
10:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 46
12:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 47
12:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 48
12:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 49
11:10: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 50
11:3: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 51
11:10: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 52
11:18: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 53
11:18: This generic expects one value, but LuaTuple represents multiple returns.
-- REFUSED 54
6:68: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 55
6:47: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 56
8:51: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 57
12:66: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 58
6:93: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 59
6:14: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 60
6:12: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 61
6:25: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 62
6:63: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 63
9:24: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 64
8:3: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 65
6:14: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 66
6:30: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 67
6:37: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 68
8:49: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 69
6:24: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 70
6:36: These signatures disagree on how a LuaTuple is passed or returned.
-- REFUSED 71
6:1: A function cannot return both a LuaTuple and a single value.
-- REFUSED 72
6:44: A function cannot return both a LuaTuple and a single value.
-- REFUSED 73
6:46: A function cannot return both a LuaTuple and a single value.
