-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _core = TS.import(script, script, "core")
local main = _core.default
local form = _core.form
local holder = _core.holder
local key = _core.key
local part = _core.part
local piece = _core.part
local parts = _core.parts
local Things = _core.Things
local core = TS.import(script, script, "core")
local passed = TS.import(script, script, "passed").part
-- A test where it stands narrows what is imported.
if part then
	print(part.Name)
end
if part and part.Name == "a" then
	print(part.Name)
end
if main then
	print(main.Name)
end
if piece then
	print(piece.Name)
end
if passed then
	print(passed.Name)
end
if core.part then
	print(core.part.Name)
end
if holder.part then
	print(holder.part.Name)
end
if Things.thing then
	print(Things.thing.Name)
end
if form.kind == "round" then
	print(form.radius)
end
local _exp = form.kind
repeat
	if _exp == "flat" then
		print(form.width)
	end
until true
repeat
	local _caseValue = part ~= nil
	if true == _caseValue then
		print(part.Name)
	end
until true
while part do
	print(part.Name)
	break
end
-- A constant of this file that has what is imported keeps its tests.
local mine = part
local there = mine ~= nil
if there then
	print(mine.Name)
end
local own = form
local kind = own.kind
if kind == "round" then
	print(own.radius)
end
local named = parts[key]
if named then
	print(named.Name)
end
return nil
