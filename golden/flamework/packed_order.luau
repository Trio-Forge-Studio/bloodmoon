-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A serializer writes the fields of a message one after the other, in the order of the description
-- that a macro gives it. Another order than stock's reads the numbers and instances of one side of a
-- game as others on the other side.
-- @metadata macro
local function describe(meta)
	return meta
end
-- The fields of this class get their types from the constructor.
local Animator
do
	Animator = setmetatable({}, {
		__tostring = function()
			return "Animator"
		end,
	})
	Animator.__index = Animator
	function Animator.new(...)
		local self = setmetatable({}, Animator)
		return self:constructor(...) or self
	end
	function Animator:constructor(model, owner)
		self.humanoid = model.Humanoid
		self.owner = owner
		self.slot = 1
	end
	function Animator:show()
		self.slot += 1
		print(self.humanoid.Health, self.owner.Name, self.slot)
	end
end
print(Animator)
-- These make the names of fields in an order that no message has.
local seen = {
	target = 1,
	critical = 2,
	amount = 3,
}
for name, value in pairs(seen) do
	print(name, value)
end
print((describe({ "packed", { "object", { { "target", { "blob" } }, { "critical", { "u8" } }, { "amount", { "u16" } }, { "toolID", { "u12" } }, { "humanoid", { "blob" } }, { "owner", { "blob" } } } } })))
print((describe({ "packed", { "object", { { "target", { "blob" } }, { "critical", { "u8" } }, { "amount", { "u16" } }, { "toolID", { "u12" } }, { "humanoid", { "blob" } }, { "owner", { "blob" } }, { "player", { "blob" } }, { "tick", { "u16" } } } } })))
print((describe({ "packed", { "object", { { "owner", { "blob" } }, { "player", { "blob" } }, { "tick", { "u16" } }, { "parent", { "blob" } }, { "slot", { "u8" } }, { "model", { "blob" } }, { "cost", { "u16" } }, { "angle", { "u8" } } } } })))
print((describe({ "packed", { "union", { { "object", { { "parent", { "blob" } }, { "slot", { "u8" } }, { "model", { "blob" } }, { "cost", { "u16" } } } }, { "object", { { "humanoid", { "blob" } }, { "amount", { "u8" } }, { "by", { "optional", { "blob" } } }, { "at", { "f32" } } } } } } })))
print((describe({ "packed", { "object", { { "slot", { "u8" } }, { "what", { "union", { { "object", { { "humanoid", { "blob" } }, { "amount", { "u8" } }, { "by", { "optional", { "blob" } } }, { "at", { "f32" } } } }, { "object", { { "player", { "blob" } }, { "tick", { "u16" } }, { "parent", { "blob" } }, { "slot", { "u8" } }, { "model", { "blob" } }, { "cost", { "u16" } } } } } } }, { "tool", { "blob" } } } } })))
print((describe({ "packed", { "object", { { "target", { "blob" } }, { "amount", { "u16" } }, { "toolID", { "u12" } }, { "humanoid", { "blob" } }, { "owner", { "blob" } }, { "model", { "blob" } }, { "cost", { "u16" } } } } })))
-- What the messages of a game look like to a library: all of them in one type.
-- @metadata macro
local function messages(meta)
	return meta
end
print((messages({
	damage = { "packed", { "object", { { "toolID", { "u12" } }, { "humanoid", { "blob" } } } } },
	swap = { "packed", { "object", { { "target", { "blob" } }, { "owner", { "blob" } }, { "slot", { "u8" } }, { "amount", { "u8" } } } } },
	place = { "packed", { "object", { { "parent", { "blob" } }, { "slot", { "u8" } }, { "model", { "blob" } }, { "cost", { "u16" } } } } },
})))
return nil
