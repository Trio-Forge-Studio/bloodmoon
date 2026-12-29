-- Players, Player and Humanoid. Nobody is there until the world is told that a player joins; a client has itself. Where the
-- world is both sides, its client is the first player there is, and one comes when something is sent to the server.

local enum = require("./enum")
local kind = require("./kind")
local missing = require("./missing")

-- parts: instances, clock, on_frame(point, run, count), is_server()
return function(parts: any)
	local instances, clock = parts.instances, parts.clock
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

	function players.count(): number
		return if service then number_of() else 0
	end

	local function local_player(): any
		return clock.player() or own
	end

	local function by_character(_: any, character: any): any
		kind.argument(character, "Instance", 1, "GetPlayerFromCharacter")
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
				kind.argument(id, "number", 1, "GetPlayerByUserId")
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
				-- The character goes first.
				local character = child.Character
				child.Character = nil
				if character then
					character.Parent = nil
				end
				local reasons = enum.library.PlayerExitReason
				local reason = if instances.kept(child).is_kicked then reasons.CreatorKick else reasons.Unknown
				instances.fire(self, "PlayerRemoving", child, reason)
				clock.leave(child)
			end
		end,
	})

	instances.define("Player", {
		methods = {
			Kick = function(self: any)
				kind.itself(self, "Kick")
				if not parts.is_server() then
					missing.raise("Player:Kick on the client", "it would end the game", 2)
				end
				instances.kept(self).is_kicked = true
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

	-- The test that ran when a player came. None for one who came before any.
	local came: { [any]: any } = setmetatable({}, { __mode = "k" }) :: any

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
		came[player] = clock.whose()
		player.Parent = service
		return player
	end

	players.all = all
	-- Those who came while `test` ran, the first first.
	function players.of(test: any): { any }
		local list = {}
		for _, player in all() do
			if came[player] == test then
				table.insert(list, player)
			end
		end
		return list
	end

	-- The player at the world's own computer. `LocalPlayer` stays nil where the world is both sides, as in a place open in Studio.
	function players.client(): any
		return own or all()[1]
	end

	-- The same for what a client sends, which always comes from somebody.
	function players.sender(): any
		return clock.player() or players.client() or players.add()
	end

	-- Humanoid ----------------------------------------------------------------------------------------------------

	-- Those without health that did not die yet.
	local dying: { any } = {}

	local function health(self: any): number
		return instances.get(self, "Health") or math.min(100, self.MaxHealth)
	end

	local function set_health(self: any, given: number)
		local before = health(self)
		local now = math.clamp(given, 0, math.max(self.MaxHealth, 0))
		if now == before then
			return
		end
		instances.set(self, "Health", now)
		instances.fire(self, "HealthChanged", now)
		if now == 0 and not instances.kept(self).dead and not table.find(dying, self) then
			table.insert(dying, self)
		end
	end

	-- Its health may not stay above it.
	local function set_most(self: any, most: number)
		local before = health(self)
		instances.set(self, "MaxHealth", most)
		if before > most then
			-- The default counts as a value now.
			instances.set_quiet(self, "Health", before)
			set_health(self, before)
		end
	end

	-- One that has no HumanoidRootPart, or is not in Workspace, does not die.
	local function can_die(human: any): boolean
		local model = human.Parent
		local root = model and model:FindFirstChild("HumanoidRootPart")
		return health(human) <= 0
			and root ~= nil
			and root:IsA("BasePart")
			and model:FindFirstAncestorOfClass("Workspace") ~= nil
	end

	-- It is the next step of the physics that finds it dead, once: one that got health again does not die a second time.
	parts.on_frame("PostSimulation", function()
		for _, human in table.clone(dying) do
			if can_die(human) then
				instances.kept(human).dead = true
				instances.fire(human, "Died")
			end
			if instances.kept(human).dead or health(human) > 0 then
				local at = table.find(dying, human)
				if at then
					table.remove(dying, at)
				end
			end
		end
	end, function(): (number, number)
		local count = 0
		for _, human in dying do
			if can_die(human) then
				count += 1
			end
		end
		return 0, count
	end)

	instances.define("Humanoid", {
		methods = {
			TakeDamage = function(self: any, amount: any)
				kind.itself(self, "TakeDamage")
				kind.argument(amount, "number", 1, "TakeDamage")
				local model = self.Parent
				if not (model and model:FindFirstChildOfClass("ForceField")) then
					self.Health -= amount
				end
			end,
		},
		get = { Health = health },
		set = { Health = set_health, MaxHealth = set_most },
	})

	return players
end
