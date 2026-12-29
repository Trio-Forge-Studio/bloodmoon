-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _kit = TS.import(script, TS.getModule(script, "@rbxts", "kit").out)
local createPart = _kit.createPart
local createSlot = _kit.createSlot
local createStore = _kit.createStore
local _plain = TS.import(script, TS.getModule(script, "@rbxts", "plain"))
local plain = _plain.default
local tool = _plain.tool
local make = TS.import(script, script, "make")
local shape = make.shape()
local round = make.round()
local rounds = make.rounds()
local kind = make.kind()
local later = make.later()
local hammer = make.hammer()
local far = make.far()
local farther = make.farther()
local function named()
	return make.named()
end
local Holder
do
	Holder = setmetatable({}, {
		__tostring = function()
			return "Holder"
		end,
	})
	Holder.__index = Holder
	function Holder.new(...)
		local self = setmetatable({}, Holder)
		return self:constructor(...) or self
	end
	function Holder:constructor()
		self.far = make.far()
		self.list = { make.far() }
		self.store = createStore()
	end
end
local store = createStore()
local slot = createSlot()
local part = createPart()
local thing = plain()
local used = tool()
return {
	named = named,
	shape = shape,
	round = round,
	rounds = rounds,
	kind = kind,
	later = later,
	hammer = hammer,
	far = far,
	farther = farther,
	Holder = Holder,
	store = store,
	slot = slot,
	part = part,
	thing = thing,
	used = used,
}
