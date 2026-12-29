-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local Ui = TS.import(script, TS.getModule(script, "@rbxts", "ui"))
local plain = Ui.make("frame", {
	Ref = function(held)
		return print(held.size)
	end,
})
local node = current()
local props = {
	Ref = function(held)
		return print(string.upper(held))
	end,
	[Ui.Children] = { node },
}
local _exp = node.kind
local _result = props[Ui.Children]
if _result ~= nil then
	_result = #_result
end
print(_exp, _result, making("a").kind)
return {
	plain = plain,
}
