-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exports = {}
for _k, _v in TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "renamedExport") or {} do
	exports[_k] = _v
end
exports.mixedValue = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "renamedExport").plain
return exports
