-- Compiled with roblox-ts v3.0.0-dev-d850993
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
