-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exports = {}
local _quotedExport = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "quotedExport")
exports['re"quoted'] = _quotedExport['a"b']
exports["re\\slash"] = _quotedExport["a\\b"]
exports["re\\'\"mixed"] = _quotedExport["a\\b'\"c"]
exports['namespace"\\'] = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "quotedExport")
local localValue = 7
exports["local\\key"] = localValue
return exports
