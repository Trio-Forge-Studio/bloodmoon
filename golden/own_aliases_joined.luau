-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `Uppercase`, `NoInfer` and their like in a union or an intersection that has a name
local function loud(x)
	return if type(x) == "string" then #x else x + 1
end
local heard = loud("A") + loud(4)
local function fallback(x)
	return if x ~= nil then #x else 0
end
local filled = fallback("abc") + fallback(nil)
local function tagged(x)
	return #x.list + #x.tag
end
local count = tagged({
	list = { 1, 2 },
	tag = "four",
})
local function choose(value, cases)
	local it = cases.it
	return if type(it) == "function" then (it(value)) else it
end
local chosen = choose({
	name = "crate",
}, {
	it = function(b)
		return #b.name
	end,
}) + #choose(1, {
	it = { 1, 2 },
})
return {
	heard = heard,
	filled = filled,
	count = count,
	chosen = chosen,
}
