-- Players, Player and Humanoid. Nobody is there until the world is told that a player joins; a client has itself.

local kind = require("./kind")
local missing = require("./missing")

-- parts: instances, is_server, is_client
return function(parts: any)
	local instances = parts.instances
	local service: any = nil
	local own: any = nil
	local players = {}

	local function all(): { any }
		local list = {}
		for _, child in service:GetChildren() do
			if child:IsA("Player") then
				table.insert(list, child)
			end
		end
		return list
	end

	local function find(test: (any) -> boolean): any
		for _, player in all() do
			if test(player) then
				return player
			end
		end
		return nil
	end

	local function number_of(): number
		return #all()
	end

	local function local_player(): any
		return own
	end

	local function by_character(_: any, character: any): any
		kind.check(character, "Instance", 1, "GetPlayerFromCharacter")
		return find(function(player)
			return player.Character == character
		end)
	end

	instances.define("Players", {
		methods = {
			GetPlayers = all,
			getPlayers = all,
			players = all,
			GetPlayerByUserId = function(_: any, id: any): any
				kind.check(id, "number", 1, "GetPlayerByUserId")
				return find(function(player)
					return player.UserId == id
				end)
			end,
			GetPlayerFromCharacter = by_character,
			playerFromCharacter = by_character,
		},
		get = {
			LocalPlayer = local_player,
			localPlayer = local_player,
			NumPlayers = number_of,
			numPlayers = number_of,
		},
		begin = function(made: any)
			service = made
		end,
		arrived = function(self: any, child: any)
			if child:IsA("Player") then
				instances.fire(self, "PlayerAdded", child)
			end
		end,
		leaves = function(self: any, child: any)
			if child:IsA("Player") then
				instances.fire(self, "PlayerRemoving", child)
			end
		end,
	})

	instances.define("Player", {
		methods = {
			Kick = function(self: any)
				kind.check(self, "Instance", 1, "Kick")
				if not parts.is_server then
					missing.raise("Player:Kick on the client", "it would end the game", 2)
				end
				self:Destroy()
			end,
		},
		get = {
			UserId = function(self: any): number
				return instances.get(self, "UserId") or 0
			end,
			DisplayName = function(self: any): string
				return instances.get(self, "DisplayName") or self.Name
			end,
		},
		set = {
			Character = function(self: any, character: any)
				local before = instances.get(self, "Character")
				if before == character then
					return
				end
				if before then
					instances.fire(self, "CharacterRemoving", before)
				end
				instances.set(self, "Character", character)
				if character then
					instances.fire(self, "CharacterAdded", character)
				end
			end,
		},
	})

	-- Studio gives those who test a place there numbers below zero.
	local count = 0

	function players.add(name: string?, id: number?, is_own: boolean?): any
		count += 1
		local player = instances.create("Player")
		player.Name = name or `Player{count}`
		instances.set(player, "UserId", id or -count)
		for _, class in { "Backpack", "PlayerGui", "StarterGear" } do
			instances.create(class).Parent = player
		end
		if is_own then
			instances.create("PlayerScripts").Parent = player
			own = player
		end
		player.Parent = service
		return player
	end

	function players.local_player(): any
		return own
	end

	-- Humanoid ----------------------------------------------------------------------------------------------------

	local function health(self: any): number
		return instances.get(self, "Health") or 100
	end

	local function set_health(self: any, given: number)
		local before = health(self)
		local now = math.clamp(given, 0, self.MaxHealth)
		if now == before then
			return
		end
		instances.set(self, "Health", now)
		instances.fire(self, "HealthChanged", now)
		-- Dead is for ever, and Roblox lets only those in the Workspace die.
		if now == 0 and not instances.kept(self).is_dead and self:FindFirstAncestorOfClass("Workspace") then
			instances.kept(self).is_dead = true
			instances.fire(self, "Died")
		end
	end

	instances.define("Humanoid", {
		methods = {
			TakeDamage = function(self: any, amount: any)
				kind.check(self, "Instance", 1, "TakeDamage")
				kind.check(amount, "number", 1, "TakeDamage")
				local model = self.Parent
				if not (model and model:FindFirstChildOfClass("ForceField")) then
					self.Health -= amount
				end
			end,
		},
		get = { Health = health },
		set = { Health = set_health },
	})

	return players
end
