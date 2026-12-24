-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The Luau of far/top.ts follows from these types, though it does not import this file, and
-- though not all of them are exported.
local inner = {
	tag = "a",
	amount = 1,
	list = { 1, 2 },
}
local function start()
	return inner.amount
end
local shown = inner
local function amount()
	return start()
end
local function tag(of)
	return of.tag
end
return {
	amount = amount,
	tag = tag,
	shown = shown,
}
