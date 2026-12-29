-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A text such as "0" names a place of a list too, wherever the type of the key lets one in. Another text is a name.
local function read(of, key)
	return of[key + 1]
end
local function one(of, key)
	return of[key + 1]
end
local function write(of, key, value)
	of[key + 1] = value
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
	return tagged[key + 1]
end
local function set(key, value)
	tagged[key + 1] = value
end
set("tag", 5)
set("0", 6)
print((get("tag")), (get("0")), (get("2")), (get("01")), (get("-1")), (get("1.5")), list[1])
local _key = `{1}`
local taken = tagged[_key + 1]
print(taken)
-- The program may have a variable that is called as a function of Luau.
local function own(of, key)
	local tonumber = function(of)
		return of == "tag"
	end
	return { of[key + 1], tonumber(key) }
end
local named = { 3, 4 }
named.tag = 12
print(own(named, 0)[1], own(named, "0")[1], own(named, "tag")[1])
local function digits(of, key)
	return of[key + 1]
end
print((digits(named, "1")), (digits(named, "01")), (digits(named, "tag")))
local missing = {}
print(named[missing.key + 1])
local turns = 0
local function turn()
	turns += 1
	return if turns % 2 == 0 then "tag" else "1"
end
named[turn() + 1] = 20
named[turn() + 1] = 21
print(named[2], named.tag, turns)
return nil
