-- The character of a player: what a game finds in `Player.Character`, and when it comes. It has the parts of an R15 character by
-- name, but neither joints nor looks, and only its root and its head have a size. What no recording from Studio holds yet is in
-- `docs/testing/standins.md`.

local cframe = require("./cframe")
local vectors = require("./vector")

local LIMBS = {
	"UpperTorso",
	"LowerTorso",
	"LeftUpperArm",
	"LeftLowerArm",
	"LeftHand",
	"RightUpperArm",
	"RightLowerArm",
	"RightHand",
	"LeftUpperLeg",
	"LeftLowerLeg",
	"LeftFoot",
	"RightUpperLeg",
	"RightLowerLeg",
	"RightFoot",
}
-- From the ground to the middle of the root.
local HEIGHT = 3

-- parts: instances, clock, service(name)
return function(parts: any)
	local instances, clock, service = parts.instances, parts.clock, parts.service
	local character = {}

	-- What a player got of StarterGui and StarterPack, to be taken away for the next character.
	local given: { [any]: { any } } = setmetatable({}, { __mode = "k" }) :: any

	local function made(class: string, name: string, parent: any): any
		local object = instances.create(class)
		object.Name = name
		object.Parent = parent
		return object
	end

	local function new_body(): any
		local model = instances.create("Model")
		local root = made("Part", "HumanoidRootPart", model)
		root.Size, root.Transparency = vectors.Vector3.new(2, 2, 1), 1
		made("Part", "Head", model).Size = vectors.Vector3.new(1, 1, 1)
		for _, name in LIMBS do
			made("MeshPart", name, model)
		end
		made("Animator", "Animator", made("Humanoid", "Humanoid", model))
		model.PrimaryPart = root
		return model
	end

	-- Above the first SpawnLocation that is on, or else above the middle of the world.
	local function start(): any
		for _, object in service("Workspace"):GetDescendants() do
			if object:IsA("SpawnLocation") and object.Enabled then
				return object.CFrame + vectors.Vector3.new(0, object.Size.Y / 2 + HEIGHT, 0)
			end
		end
		return cframe.new(0, HEIGHT, 0)
	end

	local function hand_out(player: any)
		for _, object in given[player] or {} do
			object:Destroy()
		end
		local all = {}
		for from, to in { StarterGui = "PlayerGui", StarterPack = "Backpack" } do
			local there = player:FindFirstChild(to)
			for _, object in if there then service(from):GetChildren() else {} do
				-- One that does not come back with each character is given once.
				local stays = object:IsA("LayerCollector") and not object.ResetOnSpawn
				if stays and given[player] then
					continue
				end
				local copy = object:Clone()
				if copy then
					copy.Parent = there
					if not stays then
						table.insert(all, copy)
					end
				end
			end
		end
		given[player] = all
	end

	-- Gives the player a new character in the place of the one before.
	function character.load(player: any)
		local before = player.Character
		if before then
			player.Character = nil
			before:Destroy()
		end
		local starter = service("StarterPlayer")
		local own = starter:FindFirstChild("StarterCharacter")
		local model = if own and own:IsA("Model") then own:Clone() else new_body()
		model.Name = player.Name
		local scripts = starter:FindFirstChild("StarterCharacterScripts")
		for _, object in if scripts then scripts:GetChildren() else {} do
			local copy = object:Clone()
			if copy then
				copy.Parent = model
			end
		end
		if model.PrimaryPart then
			model:PivotTo(start())
		end
		hand_out(player)
		model.Parent = service("Workspace")
		player.Character = model
		instances.fire(player, "CharacterAppearanceLoaded", model)

		local human = model:FindFirstChildOfClass("Humanoid")
		if human then
			human.Died:Once(function()
				local players = service("Players")
				if not players.CharacterAutoLoads then
					return
				end
				clock.after(players.RespawnTime, false, function()
					if player.Character == model and player.Parent == players then
						character.load(player)
					end
				end)
			end)
		end
	end

	local function load(self: any)
		if self.Parent ~= service("Players") then
			error("Player:LoadCharacter can only be called when Player is in the world", 0)
		end
		character.load(self)
	end
	instances.define("Player", { methods = { LoadCharacter = load, LoadCharacterAsync = load } })

	return character
end
