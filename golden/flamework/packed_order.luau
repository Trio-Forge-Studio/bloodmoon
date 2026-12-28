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
print((describe({ "packed", { "object", { { "amount", { "u16" } }, { "critical", { "u8" } }, { "humanoid", { "blob" } }, { "owner", { "blob" } }, { "target", { "blob" } }, { "toolID", { "u12" } } } } })))
print((describe({ "packed", { "object", { { "amount", { "u16" } }, { "critical", { "u8" } }, { "humanoid", { "blob" } }, { "owner", { "blob" } }, { "player", { "blob" } }, { "target", { "blob" } }, { "tick", { "u16" } }, { "toolID", { "u12" } } } } })))
print((describe({ "packed", { "object", { { "angle", { "u8" } }, { "cost", { "u16" } }, { "model", { "blob" } }, { "owner", { "blob" } }, { "parent", { "blob" } }, { "player", { "blob" } }, { "slot", { "u8" } }, { "tick", { "u16" } } } } })))
print((describe({ "packed", { "union", { { "object", { { "amount", { "u8" } }, { "at", { "f32" } }, { "by", { "optional", { "blob" } } }, { "humanoid", { "blob" } } } }, { "object", { { "cost", { "u16" } }, { "model", { "blob" } }, { "parent", { "blob" } }, { "slot", { "u8" } } } } } } })))
print((describe({ "packed", { "object", { { "slot", { "u8" } }, { "tool", { "blob" } }, { "what", { "union", { { "object", { { "amount", { "u8" } }, { "at", { "f32" } }, { "by", { "optional", { "blob" } } }, { "humanoid", { "blob" } } } }, { "object", { { "cost", { "u16" } }, { "model", { "blob" } }, { "parent", { "blob" } }, { "player", { "blob" } }, { "slot", { "u8" } }, { "tick", { "u16" } } } } } } } } } })))
print((describe({ "packed", { "object", { { "amount", { "u16" } }, { "cost", { "u16" } }, { "humanoid", { "blob" } }, { "model", { "blob" } }, { "owner", { "blob" } }, { "target", { "blob" } }, { "toolID", { "u12" } } } } })))
-- What the messages of a game look like to a library: all of them in one type.
-- @metadata macro
local function messages(meta)
	return meta
end
print((messages({
	damage = { "packed", { "object", { { "humanoid", { "blob" } }, { "toolID", { "u12" } } } } },
	swap = { "packed", { "object", { { "amount", { "u8" } }, { "owner", { "blob" } }, { "slot", { "u8" } }, { "target", { "blob" } } } } },
	place = { "packed", { "object", { { "cost", { "u16" } }, { "model", { "blob" } }, { "parent", { "blob" } }, { "slot", { "u8" } } } } },
})))
return nil
