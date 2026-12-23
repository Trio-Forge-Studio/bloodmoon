-- Compiled with roblox-ts v3.0.0
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Flamework's decorators, declared here as its library does.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
--* What the transformer's calls are checked against. 
--[[
	*
	 * Registers a class.
	 * @metadata flamework:implements flamework:parameters injectable
	 
]]
--* @metadata flamework:return_type flamework:parameters flamework:parameter_names 
--* @metadata flamework:type flamework:guard 
--* @metadata macro 
--* Sells. 
local Shop
do
	Shop = setmetatable({}, {
		__tostring = function()
			return "Shop"
		end,
	})
	Shop.__index = Shop
	function Shop.new(...)
		local self = setmetatable({}, Shop)
		return self:constructor(...) or self
	end
	function Shop:constructor(bank, count, names)
		self.bank = bank
		self.price = 3
		print(bank, count, names)
	end
	function Shop:start()
	end
	function Shop:make(shop, _param, count)
		local first = _param.first
		if count == nil then
			count = 2
		end
		print(first, count)
		return shop
	end
	function Shop:stop(value)
		print(value, id("decorators@Shop"))
	end
	do
		-- (Flamework) Shop metadata
		Reflect.defineMetadata(Shop, "identifier", "decorators@Shop")
		Reflect.defineMetadata(Shop, "flamework:parameters", { "decorators@Bank", "$p:number", "$p:string" })
		Reflect.defineMetadata(Shop, "flamework:implements", { "decorators@Starts", "decorators@Stops" })
		-- (Flamework) Shop.price metadata
		Reflect.defineMetadata(Shop, "flamework:type", "$p:number", "price")
		Reflect.defineMetadata(Shop, "flamework:guard", t.number, "price")
		-- (Flamework) Shop.start metadata
		Reflect.defineMetadata(Shop, "flamework:return_type", "$p:void", "start")
		-- (Flamework) Shop.make metadata
		Reflect.defineMetadata(Shop, "flamework:return_type", "decorators@Shop", "make")
		Reflect.defineMetadata(Shop, "flamework:parameters", { "decorators@Shop", "decorators@Names", "$p:number" }, "make")
		Reflect.defineMetadata(Shop, "flamework:parameter_names", { "shop", "_binding_", "count" }, "make")
	end
end
-- (Flamework) Shop decorators
Reflect.decorate(Shop, "decorators@Service", Service, { {
	order = 1,
	id = id("decorators@Starts"),
} })
-- (Flamework) Shop.price decorators
Reflect.decorate(Shop, "decorators@Field", Field, {}, "price", false)
-- (Flamework) Shop.start decorators
Reflect.decorate(Shop, "decorators@Method", Method, { "a", "b" }, "start", false)
-- (Flamework) Shop.make decorators
Reflect.decorate(Shop, "decorators@Plain", Plain, {}, "make", true)
Reflect.decorate(Shop, "decorators@Method", Method, {}, "make", true)
-- Another.
local Bank
do
	Bank = setmetatable({}, {
		__tostring = function()
			return "Bank"
		end,
	})
	Bank.__index = Bank
	function Bank.new(...)
		local self = setmetatable({}, Bank)
		return self:constructor(...) or self
	end
	function Bank:constructor()
	end
	do
		-- (Flamework) Bank metadata
		Reflect.defineMetadata(Bank, "identifier", "decorators@Bank")
	end
end
-- (Flamework) Bank decorators
Reflect.decorate(Bank, "decorators@Service", Service, {})
Reflect.decorate(Bank, "decorators@Plain", Plain, {})
local function inside()
	local Inner
	do
		Inner = setmetatable({}, {
			__tostring = function()
				return "Inner"
			end,
		})
		Inner.__index = Inner
		function Inner.new(...)
			local self = setmetatable({}, Inner)
			return self:constructor(...) or self
		end
		function Inner:constructor()
			self.size = 1
		end
		do
			-- (Flamework) Inner metadata
			Reflect.defineMetadata(Inner, "identifier", "decorators@inside.Inner")
		end
	end
	-- (Flamework) Inner decorators
	Reflect.decorate(Inner, "decorators@Plain", Plain, {})
	return Inner.new().size
end
local Partly
do
	Partly = setmetatable({}, {
		__tostring = function()
			return "Partly"
		end,
	})
	Partly.__index = Partly
	function Partly.new(...)
		local self = setmetatable({}, Partly)
		return self:constructor(...) or self
	end
	function Partly:constructor()
		self.name = "a"
	end
	do
		-- (Flamework) Partly metadata
		Reflect.defineMetadata(Partly, "identifier", "decorators@Partly")
		-- (Flamework) Partly.name metadata
		Reflect.defineMetadata(Partly, "flamework:type", "$p:string", "name")
		Reflect.defineMetadata(Partly, "flamework:guard", t.string, "name")
	end
end
-- (Flamework) Partly.name decorators
Reflect.decorate(Partly, "decorators@Field", Field, {}, "name", false)
-- (Flamework) Partly.other decorators
Reflect.decorate(Partly, "decorators@Plain", Plain, {}, "other", false)
print(inside(), Partly.new().name)
return {
	Shop = Shop,
}
