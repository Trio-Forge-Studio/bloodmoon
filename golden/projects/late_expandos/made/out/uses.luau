-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _keys = TS.import(script, script.Parent, "keys")
local Kind = _keys.Kind
local mark = _keys.mark
local NAME = _keys.NAME
local _views = TS.import(script, script.Parent, "views")
local Arrow = _views.Arrow
local View = _views.View
local names = { View.displayName, View[NAME], Arrow[NAME], View({
	size = 1,
}) }
local others = { View[2], Arrow[mark], Arrow[Kind.Small], View.only }
local both = {
	View = View,
	Arrow = Arrow,
}
print(View.big, View.deep, names, others)
return {
	names = names,
	others = others,
	both = both,
}
