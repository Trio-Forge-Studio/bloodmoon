-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local GAME = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "game").GAME
local _result = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "result")
local err = _result.err
local ok = _result.ok
local withinCone = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "math").withinCone
--[[
	Checks an attack a client claims to have made: in order, not faster than the weapon allows,
	from about where the server thinks the attacker stands. Answers the direction to use.
]]
local function checkAttack(request, state, actual, reach, now)
	if request.sequence <= state.lastSequence then
		return err("out-of-order")
	end
	if now - state.lastAttackAt < reach.cooldown / GAME.attackLeniency then
		return err("too-fast")
	end
	if (request.origin - actual).Magnitude > 10 * GAME.attackLeniency then
		return err("too-far")
	end
	local direction = request.direction
	if direction.Magnitude < 0.5 or direction.Magnitude > 1.5 then
		return err("bad-direction")
	end
	state.lastSequence = request.sequence
	state.lastAttackAt = now
	return ok(direction.Unit)
end
-- The candidates within `range` in front of `origin`, nearest first.
local function targetsInReach(origin, direction, range, candidates, angle)
	if angle == nil then
		angle = 70
	end
	local _arg0 = function(candidate)
		return (candidate.position - origin).Magnitude <= range * GAME.attackLeniency and withinCone(origin, direction, candidate.position, angle)
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in candidates do
		if _arg0(_v, _k - 1, candidates) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	local found = _newValue
	TS.sort(found, function(a, b)
		return (a.position - origin).Magnitude < (b.position - origin).Magnitude
	end)
	return found
end
return {
	checkAttack = checkAttack,
	targetsInReach = targetsInReach,
}
