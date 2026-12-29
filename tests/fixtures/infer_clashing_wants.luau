-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A literal asked to be two of many things at once, which are told apart by a name of their own, as the members of an enum
-- are, on both sides: nothing can be two of them, and something can be the same one twice.
local function binds(all)
	return all
end
local item = function(id)
	return {
		id = id,
		owner = "items",
	}
end
local bound = binds({
	jump = item(3),
	move = {
		key = item(4),
		change = function(by)
			return print(by + 5)
		end,
	},
	turn = {
		up = item(5),
		down = item(6),
		told = function(by)
			return print(string.upper(by))
		end,
	},
})
local function run()
	bound.move.change(1)
	bound.turn.told("told")
	print(bound.jump.id, bound.turn.up.id)
end
return {
	run = run,
}
