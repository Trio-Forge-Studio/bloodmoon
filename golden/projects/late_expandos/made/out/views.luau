-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _keys = TS.import(script, script.Parent, "keys")
local only = _keys.default
local KEYS = _keys.KEYS
local Kind = _keys.Kind
local mark = _keys.mark
local NAME = _keys.NAME
local PLACE = _keys.PLACE
local keys = TS.import(script, script.Parent, "keys")
local function View(props)
	return `{View[NAME]} {props.size}`
end
View[NAME] = "View"
View[PLACE] = 1
View[KEYS.deep] = true
View[Kind.Big] = "big"
View[only] = 1
local Arrow
Arrow = function()
	return Arrow[NAME]
end
Arrow[keys.NAME] = "Arrow"
Arrow[mark] = 1
Arrow[keys.Kind.Small] = 2
return {
	View = View,
	Arrow = Arrow,
}
