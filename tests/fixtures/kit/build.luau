-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What the compiler writes out of the build: `buildValue` and `packageVersion`. `build.env` is the project's `.env`.
local ran = 0
local function count()
	ran += 1
	return ran
end
-- Read through a call: an `assert` would narrow `ran` itself.
local function times()
	return ran
end
-- Set in `.env`, each as the type that is read
local port = 25565
assert(port + 1 == 25566)
local offset = -1500
assert(true)
assert(true)
assert(true)
local group = 7
assert(true)
assert(true)
assert(true)
-- Not set
assert(true)
assert(true)
assert(true)
assert(true)
assert(true)
assert(#"1.2.3" == 5)
-- The types: `Is` is "same" only for the very same type
local note = nil
local n1 = "same"
local portRead = 25565
local n2 = "same"
local flagRead = false
local n3 = "same"
local modeRead = false
local n4 = "same"
local groupRead = 7
local n5 = "same"
local id = 7
assert(true)
local orElse = "0.0.1"
local n6 = "same"
local yes = true
local n7 = "same"
assert(n1 == n2 and n3 == n4 and n5 == n6 and n7 == "same")
-- Where the place takes anything, TypeScript makes `T` all three, and a string is read
local function taken(value)
	return value
end
assert(taken("7") == "7")
print(nil)
-- `T` is that of the call, whatever stands around it
assert(taken(7) == 7)
-- Only what runs is kept
local log = {}
local function add(text)
	table.insert(log, text)
	return true
end
do
	table.insert(log, "production")
end
local isDevelopment = false
table.insert(log, "not development")
table.insert(log, "short")
do
	local own = "on"
	table.insert(log, own)
end
local level = 25565
table.insert(log, "level")
-- The `assert` above narrowed it
-- Also of `?:`, `&&`, `||` and `??`
table.insert(log, "release")
add("or")
add("otherwise")
local shown = "quiet"
local unnamed = "unnamed"
assert(true)
assert(times() == 0)
-- A name before a value of the build has nothing to do
local hasRun = count() > 0
table.insert(log, "either")
-- A condition that runs something first stays
if count() > 0 and isDevelopment then
	table.insert(log, "development")
end
if count() > 100 then
	table.insert(log, "many")
else
	table.insert(log, "few")
end
assert(times() == 3)
-- A branch that leaves its block
local function early()
	return "early"
end
assert(early() == "early")
local turns = 0
while turns < 3 do
	turns += 1
	break
end
assert(turns == 1)
-- Through one `const` to another
local first = true
local second = not isDevelopment
local function pick()
	return "second"
end
assert(pick() == "second")
assert(table.concat(log, ", ") == "production, not development, short, on, level, release, or, otherwise, either, few")
return {
	count = count,
}
