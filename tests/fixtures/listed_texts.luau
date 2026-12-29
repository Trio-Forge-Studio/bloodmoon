-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A text such as "0" names a place of a list too, wherever the type of the key lets one in. Another text is a name.
local function read(of, key)
	return of[if type(key) == "number" or key == "0" or string.match(tostring(key), "^[1-9]%d*$") ~= nil then key + 1 else key]
end
local function one(of, key)
	return of[if type(key) == "number" or key == "0" or string.match(tostring(key), "^[1-9]%d*$") ~= nil then key + 1 else key]
end
local function write(of, key, value)
	of[if type(key) == "number" or key == "0" or string.match(tostring(key), "^[1-9]%d*$") ~= nil then key + 1 else key] = value
end
local pair = { 7, 9 }
print(read(pair, "0"), read(pair, "1"), read(pair, 0), one(pair, "1"), one(pair, 1))
write(pair, "0", 8)
write(pair, 1, 10)
print(pair[1], pair[2])
-- Any text at all.
local list = { 1, 2, 3 }
local tagged = list
local function get(key)
	return tagged[if key == "0" or string.match(tostring(key), "^[1-9]%d*$") ~= nil then key + 1 else key]
end
local function set(key, value)
	tagged[if key == "0" or string.match(tostring(key), "^[1-9]%d*$") ~= nil then key + 1 else key] = value
end
set("tag", 5)
set("0", 6)
print((get("tag")), (get("0")), (get("2")), (get("01")), (get("-1")), (get("1.5")), list[1])
local _key = `{1}`
local taken = tagged[if _key == "0" or string.match(tostring(_key), "^[1-9]%d*$") ~= nil then _key + 1 else _key]
print(taken)
-- The program may have a variable that is called as a function of Luau.
local function own(of, key)
	local tonumber = function(of)
		return of == "tag"
	end
	return { of[if type(key) == "number" or key == "0" or string.match(tostring(key), "^[1-9]%d*$") ~= nil then key + 1 else key], tonumber(key) }
end
local named = { 3, 4 }
named.tag = 12
print(own(named, 0)[1], own(named, "0")[1], own(named, "tag")[1])
local function digits(of, key)
	return of[if type(key) == "number" or key == "0" or string.match(tostring(key), "^[1-9]%d*$") ~= nil then key + 1 else key]
end
print((digits(named, "1")), (digits(named, "01")), (digits(named, "tag")))
local missing = {}
local _index = missing.key
print(named[if type(_index) == "number" or _index == "0" or string.match(tostring(_index), "^[1-9]%d*$") ~= nil then _index + 1 else _index])
local turns = 0
local function turn()
	turns += 1
	return if turns % 2 == 0 then "tag" else "1"
end
local _index_1 = turn()
named[if type(_index_1) == "number" or _index_1 == "0" or string.match(tostring(_index_1), "^[1-9]%d*$") ~= nil then _index_1 + 1 else _index_1] = 20
local _index_2 = turn()
named[if type(_index_2) == "number" or _index_2 == "0" or string.match(tostring(_index_2), "^[1-9]%d*$") ~= nil then _index_2 + 1 else _index_2] = 21
print(named[2], named.tag, turns)
return nil
