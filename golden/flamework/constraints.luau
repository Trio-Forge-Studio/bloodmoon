-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What the things a decorator is put on must be: `@metadata {@link TYPE constraint}`.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
-- @metadata {@link Handler constraint}
-- @metadata {@link Shape constraint} reflect
-- @metadata {@link Tagged constraint}
-- @metadata {@link Base constraint}
-- @metadata {@link Callback constraint}
local Player
do
	Player = setmetatable({}, {
		__tostring = function()
			return "Player"
		end,
	})
	Player.__index = Player
	function Player.new(...)
		local self = setmetatable({}, Player)
		return self:constructor(...) or self
	end
	function Player:constructor()
	end
	function Player:tag()
		return "player"
	end
	function Player:receive(id)
		print(id)
	end
	function Player:ignore()
	end
	Player.make = function(id)
		return id
	end
	do
		-- (Flamework) Player metadata
		Reflect.defineMetadata(Player, "identifier", "constraints@Player")
	end
end
-- (Flamework) Player decorators
Reflect.decorate(Player, "constraints@Loose", Loose, {})
Reflect.decorate(Player, "constraints@Extends", Extends, {})
Reflect.decorate(Player, "constraints@NeedsTag", NeedsTag, {})
-- (Flamework) Player.receive decorators
Reflect.decorate(Player, "constraints@OnMessage", OnMessage, {}, "receive", false)
-- (Flamework) Player.ignore decorators
Reflect.decorate(Player, "constraints@Anything", Anything, {}, "ignore", false)
Reflect.decorate(Player, "constraints@OnMessage", OnMessage, {}, "ignore", false)
-- (Flamework) Player.make decorators
Reflect.decorate(Player, "constraints@Anything", Anything, {}, "make", true)
local Untagged
do
	Untagged = setmetatable({}, {
		__tostring = function()
			return "Untagged"
		end,
	})
	Untagged.__index = Untagged
	function Untagged.new(...)
		local self = setmetatable({}, Untagged)
		return self:constructor(...) or self
	end
	function Untagged:constructor()
	end
	do
		-- (Flamework) Untagged metadata
		Reflect.defineMetadata(Untagged, "identifier", "constraints@Untagged")
	end
end
-- (Flamework) Untagged decorators
Reflect.decorate(Untagged, "constraints@Loose", Loose, {})
return {
	Player = Player,
	Untagged = Untagged,
}
