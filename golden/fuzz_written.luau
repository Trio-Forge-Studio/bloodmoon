-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What is written to, or called, in a literal where it stands: its type is widened first.
({ {} })[1] = 1
({
	a = {},
}).a = {
	b = 1,
}
({ {}, {} })[1] = "a"
for _, _v in { 1 } do
	({ {} })[1] = _v
end
({ {} })[1] = 1
({
	a = 1,
}).a += 1
({ {
	a = 1,
}, {
	b = 2,
} })[1].a = 1
local called = ({ {
	f = function()
		return 1
	end,
} })[1].f()
local _maybe = ({ {
	f = function()
		return 1
	end,
}, {} })[1].f
if _maybe ~= nil then
	_maybe = _maybe()
end
local maybe = _maybe
return {
	called = called,
	maybe = maybe,
}
