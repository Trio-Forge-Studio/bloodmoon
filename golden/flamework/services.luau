-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Dependency injection, lifecycle events and decorators.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local _core = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out")
local Controller = _core.Controller
local Modding = _core.Modding
local Optional = _core.Optional
local Service = _core.Service
-- @metadata flamework:parameters flamework:parameter_names flamework:return_type flamework:parameter_guards flamework:return_guard
local Watched = Modding.createDecorator("Method", function() end)
-- @metadata flamework:type flamework:guard
local Field = Modding.createMetaDecorator("Property")
local Data
do
	Data = setmetatable({}, {
		__tostring = function()
			return "Data"
		end,
	})
	Data.__index = Data
	function Data.new(...)
		local self = setmetatable({}, Data)
		return self:constructor(...) or self
	end
	function Data:constructor()
	end
	function Data:onInit()
	end
	do
		-- (Flamework) Data metadata
		Reflect.defineMetadata(Data, "identifier", "services@Data")
		Reflect.defineMetadata(Data, "flamework:implements", { "$:flamework@OnInit" })
	end
end
-- (Flamework) Data decorators
Reflect.decorate(Data, "$:flamework@Service", Service, {})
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
	function Shop:constructor(data, store, name)
		self.data = data
		self.store = store
		self.name = name
		self.count = 0
		self.title = "shop"
	end
	function Shop:onStart()
		print(self.data, self.store, self.name, self.title)
	end
	function Shop:onTick(dt)
		self.count += dt
	end
	function Shop:sell(item, count)
		return item ~= "" and count > self.count
	end
	Shop.limit = 5
	do
		-- (Flamework) Shop metadata
		Reflect.defineMetadata(Shop, "identifier", "services@Shop")
		Reflect.defineMetadata(Shop, "flamework:parameters", { "services@Data", "services@Store", "$p:string" })
		Reflect.defineMetadata(Shop, "flamework:implements", { "$:flamework@OnStart", "$:flamework@OnTick" })
		-- (Flamework) Shop.title metadata
		Reflect.defineMetadata(Shop, "flamework:type", "$p:string", "title")
		Reflect.defineMetadata(Shop, "flamework:guard", t.string, "title")
		-- (Flamework) Shop.limit metadata
		Reflect.defineMetadata(Shop, "flamework:type", "$p:number", "limit")
		Reflect.defineMetadata(Shop, "flamework:guard", t.number, "limit")
		-- (Flamework) Shop.sell metadata
		Reflect.defineMetadata(Shop, "flamework:return_type", "$p:boolean", "sell")
		Reflect.defineMetadata(Shop, "flamework:return_guard", t.boolean, "sell")
		Reflect.defineMetadata(Shop, "flamework:parameters", { "$p:string", "$p:number" }, "sell")
		Reflect.defineMetadata(Shop, "flamework:parameter_names", { "item", "count" }, "sell")
		Reflect.defineMetadata(Shop, "flamework:parameter_guards", { t.string, t.number }, "sell")
	end
end
-- (Flamework) Shop decorators
Reflect.decorate(Shop, "$:flamework@Service", Service, { {
	loadOrder = 2,
} })
-- (Flamework) Shop.title decorators
Reflect.decorate(Shop, "services@Field", Field, {}, "title", false)
-- (Flamework) Shop.limit decorators
Reflect.decorate(Shop, "services@Field", Field, {}, "limit", true)
-- (Flamework) Shop.sell decorators
Reflect.decorate(Shop, "services@Watched", Watched, { "sell", 3 }, "sell", false)
local View
do
	View = setmetatable({}, {
		__tostring = function()
			return "View"
		end,
	})
	View.__index = View
	function View.new(...)
		local self = setmetatable({}, View)
		return self:constructor(...) or self
	end
	function View:constructor()
	end
	do
		-- (Flamework) View metadata
		Reflect.defineMetadata(View, "identifier", "services@View")
	end
end
-- (Flamework) View decorators
Reflect.decorate(View, "$:flamework@Optional", Optional, {})
Reflect.decorate(View, "$:flamework@Controller", Controller, {})
-- @metadata reflect identifier
local Plain
do
	Plain = setmetatable({}, {
		__tostring = function()
			return "Plain"
		end,
	})
	Plain.__index = Plain
	function Plain.new(...)
		local self = setmetatable({}, Plain)
		return self:constructor(...) or self
	end
	function Plain:constructor()
	end
	do
		-- (Flamework) Plain metadata
		Reflect.defineMetadata(Plain, "identifier", "services@Plain")
	end
end
local Untouched
do
	Untouched = setmetatable({}, {
		__tostring = function()
			return "Untouched"
		end,
	})
	Untouched.__index = Untouched
	function Untouched.new(...)
		local self = setmetatable({}, Untouched)
		return self:constructor(...) or self
	end
	function Untouched:constructor()
	end
end
return {
	Data = Data,
	Shop = Shop,
	View = View,
	Plain = Plain,
	Untouched = Untouched,
}
