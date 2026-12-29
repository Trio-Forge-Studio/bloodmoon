-- `bloodmoon/testing`: players for a test. `make(host)` needs of the host:
--   visits        the world's, `roblox/visits.luau`, or nil in Roblox itself, where no script can make a player
--   typeof        that of the program under test
--   failure_of    runs where something was thrown
--   wait_for      lets the world go on
--   env.game      the world's

-- How long the game goes on after players have left by themselves, so that what `PlayerRemoving` saves arrives.
local AFTER = 1

local function make(host: any)
	local visits = host.visits
	local testing = {}

	local function check(name: string)
		if not visits then
			error(
				`{name} does not work in Roblox Studio, where a script cannot make a player. Take \`// @test-environment\` out of the file, or run it without \`--roblox\``,
				0
			)
		end
	end

	local function check_player(player: any, name: string)
		check(name)
		if host.typeof(player) ~= "Instance" or not player:IsA("Player") then
			error(`{name}: the first argument must be a player, as \`addPlayer\` gives one`, 0)
		elseif not visits.is_here(player) then
			error(`{name}: {player.Name} has left the game`, 0)
		end
	end

	function testing.addPlayer(name: any, id: any): any
		check("addPlayer")
		if type(name) ~= "string" or name == "" then
			error("addPlayer: the first argument must be the name of the player", 0)
		elseif id ~= nil and (type(id) ~= "number" or id % 1 ~= 0) then
			error("addPlayer: the UserId must be a whole number", 0)
		end
		return visits.add(name, id)
	end

	function testing.removePlayer(player: any)
		check_player(player, "removePlayer")
		if player == host.env.game:GetService("Players").LocalPlayer then
			error(`removePlayer: this runs as {player.Name}. Call it outside \`asPlayer\``, 0)
		end
		visits.remove(player)
	end

	function testing.asPlayer(player: any, run: any): ...any
		check_player(player, "asPlayer")
		if type(run) ~= "function" then
			error("asPlayer: the second argument must be a function", 0)
		end
		return visits.run_as(player, host.failure_of, run)
	end

	-- After each test. Whom `beforeAll` has let in, stays.
	local function leave(test: any)
		if visits and visits.end_of(test) then
			host.wait_for(function()
				return false
			end, AFTER)
		end
	end

	return { testing = testing, leave = leave }
end

return { make = make }
