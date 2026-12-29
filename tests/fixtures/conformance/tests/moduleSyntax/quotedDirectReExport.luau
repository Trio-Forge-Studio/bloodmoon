-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exports = {}
local _quotedExport = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "quotedExport")
exports[""] = _quotedExport[""]
exports['a"b'] = _quotedExport['a"b']
exports["a\\b"] = _quotedExport["a\\b"]
exports["a\\b'\"c"] = _quotedExport["a\\b'\"c"]
exports["end"] = _quotedExport["end"]
exports["line\nbreak"] = _quotedExport["line\nbreak"]
return exports
