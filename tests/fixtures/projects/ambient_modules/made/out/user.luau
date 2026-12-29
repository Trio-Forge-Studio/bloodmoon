-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _again = TS.import(script, script.Parent, "again")
local Ladder = _again.Ladder
local Lamps = _again.Lamps
local quiet = _again.quiet
print(Ladder:climb(2), #Lamps, quiet.place.index)
return nil
