-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
local _quotedNames = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "quotedNames")
local slash = _quotedNames["back\\slash"]
local quotes = _quotedNames['single\'s "double"']
local letters = _quotedNames.abc
local again = _quotedNames["ab\u{63}"]
local _quotedNames_1 = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "quotedNames")
local changes = _quotedNames_1["chan\\ges"]
local twice = _quotedNames_1.twqice
local plain = _quotedNames_1.plain
local last = _quotedNames_1["end"]
local _quotedNames_2 = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "quotedNames")
exports["re\\slash"] = _quotedNames_2["back\\slash"]
exports.tab = _quotedNames_2["tab\there"]
exports.plain = _quotedNames_2.plain
exports["every\\thing"] = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "quotedNames")
local all = { slash, quotes, letters, again, changes, twice(changes) }
local made = { plain.new(), last.new() }
exports.all = all
exports.made = made
return exports
