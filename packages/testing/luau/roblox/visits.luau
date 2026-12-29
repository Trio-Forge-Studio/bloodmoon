-- What a test does with players: it lets them join and leave, and runs code at their computers. `players.luau` in the folder
-- above makes `bloodmoon/testing` of it.

-- parts: instances, clock, players, character, service(name)
return function(parts: any)
	local clock, players, character, service = parts.clock, parts.players, parts.character, parts.service
	local visits = {}

	-- The same name gets the same number, so that who comes back finds what was saved. FNV-1a, and far above what tests write out.
	local function number_of(name: string): number
		local hash = 2166136261
		for at = 1, #name do
			hash = bit32.bxor(hash, string.byte(name, at))
			-- Times 16777619, in two halves, as a number holds 53 bits.
			hash = (hash * 403 + bit32.lshift(hash % 256, 24)) % 4294967296
		end
		return 1000000000 + hash
	end

	function visits.is_here(player: any): boolean
		return player.Parent == service("Players")
	end

	function visits.add(name: string, id: number?): any
		local wanted = id or number_of(name)
		for _, player in players.all() do
			if player.Name == name then
				error(`{name} is already in the game`, 0)
			elseif player.UserId == wanted then
				error(`{player.Name} is in the game with the UserId {wanted} already`, 0)
			end
		end
		local player = players.add(name, wanted)
		-- A handler of `PlayerAdded` may have sent them away, or made the character itself.
		if visits.is_here(player) and not player.Character and service("Players").CharacterAutoLoads then
			character.load(player)
		end
		return player
	end

	function visits.remove(player: any)
		player:Destroy()
	end

	-- Runs `work` at the computer of `player` and gives what it gives. `caught` is as for `clock.within`.
	function visits.run_as(player: any, caught: (any) -> any, work: () -> ...any): ...any
		return clock.within(player, caught, work)
	end

	-- Those who came while `test` ran leave. Answers whether there were any.
	function visits.end_of(test: any): boolean
		local list = players.of(test)
		for _, player in list do
			-- The handler of another one can have sent them away.
			if visits.is_here(player) then
				visits.remove(player)
			end
		end
		return #list > 0
	end

	return visits
end
