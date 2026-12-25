-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local dark = TS.import(script, script.Parent).dark
local function gap(count)
	local _condition = count
	if _condition == nil then
		_condition = 0
	end
	return if _condition > 1 then dark.step else nil
end
return {
	gap = gap,
}
