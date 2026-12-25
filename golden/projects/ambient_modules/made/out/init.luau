-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
local _shelf = TS.import(script, TS.getModule(script, "@rbxts", "shelf"))
local Books = _shelf.Books
local Frame = _shelf.Frame
local Ladder = _shelf.Ladder
local Lamps = _shelf.Lamps
local Tools = _shelf.Tools
local label = _shelf.label
local level = _shelf.level
local shelf = TS.import(script, TS.getModule(script, "@rbxts", "shelf"))
local _quiet = TS.import(script, TS.getModule(script, "@rbxts", "quiet"))
local quiet = _quiet
local place = _quiet.place
local loud = _quiet.quiet
local _shelf_1 = TS.import(script, TS.getModule(script, "@rbxts", "shelf"))
exports.Ladder = _shelf_1.Ladder
exports.Library = _shelf_1.Books
local climbed = Ladder:climb(Books.count + level)
local _arg0 = function(lamp)
	return lamp.bright
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#Lamps)
for _k, _v in Lamps do
	_newValue[_k] = _arg0(_v, _k - 1, Lamps)
end
-- ▲ ReadonlyArray.map ▲
local lamps = _newValue
local first = Tools.first
local kit = Tools
local shape = {
	area = 2,
}
local pattern = "p"
local slot = {
	index = 1,
}
local named = label("a")
local frame = Frame.new(1)
local added = {
	text = "a",
	size = Ladder,
	more = { place },
}
local _condition = quiet
if _condition ~= 0 and _condition == _condition and _condition then
	_condition = loud
end
if _condition ~= 0 and _condition == _condition and _condition ~= "" and _condition then
	print(kit.first, shape.area, pattern, slot.index, named.size:climb(1), frame.side, added.more[1].index)
end
for _, lamp in shelf.Lamps do
	print(lamp.bright, shelf.Books.count)
end
TS.Promise.new(function(resolve)
	resolve(TS.import(script, TS.getModule(script, "@rbxts", "shelf")))
end):andThen(function(all)
	return print(all.Ladder:climb(1), #all.Lamps)
end)
exports.climbed = climbed
exports.lamps = lamps
exports.first = first
return exports
