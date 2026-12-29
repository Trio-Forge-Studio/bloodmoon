-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What the compiler writes out of the build: `buildValue`, `packageVersion`, `printHere` and `warnHere`. `build.env` is the project's `.env`.
local ran = 0
local function count()
	ran += 1
	return ran
end
-- Read through a call: an `assert` would narrow `ran` itself.
local function times()
	return ran
end
print("[src/build.ts:13]")
print("[src/build.ts:14]", "loaded", count())
warn("[src/build.ts:15]", "no price for", count(), unpack({ count() }))
assert(times() == 3)
-- Set in `.env`, each as the type that is read
local port = 25565
assert(port + 1 == 25566)
local offset = -1500
assert(offset == -1500)
assert(true)
assert(true)
local group = 7
assert(group == 7)
assert(true)
assert(true)
-- Not set
assert(true)
assert(true)
assert(true)
assert(true)
assert(true)
assert("1.2.3" == "1.2.3" and #"1.2.3" == 5)
-- Only the branch that runs is kept
local log = {}
do
	table.insert(log, "production")
end
local isDevelopment = false
if isDevelopment then
	table.insert(log, "development")
end
if not isDevelopment then
	table.insert(log, "not development")
end
if isDevelopment and count() > 0 then
	table.insert(log, "development")
end
if not isDevelopment or count() > 0 then
	table.insert(log, "short")
end
if isDevelopment or true then
	local own = "on"
	table.insert(log, own)
end
assert(times() == 3)
-- A condition that runs something stays
if count() > 0 and isDevelopment then
	table.insert(log, "development")
end
if count() > 100 then
	table.insert(log, "many")
elseif isDevelopment then
	table.insert(log, "development")
else
	table.insert(log, "few")
end
assert(times() == 5)
-- As it is in a `const` of the condition
local first = true
local second = first and not isDevelopment
local function pick()
	if second then
		return "second"
	end
	return "none"
end
assert(pick() == "second")
assert(table.concat(log, ", ") == "production, not development, short, on, few")
return {
	count = count,
}
