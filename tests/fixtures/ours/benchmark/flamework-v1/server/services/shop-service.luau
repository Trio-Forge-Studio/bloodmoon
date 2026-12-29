-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local Service = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Service
local Signal = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "goodsignal", "src")
local _network = TS.import(script, game:GetService("ServerScriptService"), "TS", "network")
local Events = _network.Events
local Functions = _network.Functions
local getItem = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "items").getItem
local _rotation = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "economy", "rotation")
local currentRotation = _rotation.currentRotation
local getOffer = _rotation.getOffer
local isOfferAvailable = _rotation.isOfferAvailable
local rotationIndexAt = _rotation.rotationIndexAt
local _receipts = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "economy", "receipts")
local recordPurchase = _receipts.recordPurchase
local remainingFor = _receipts.remainingFor
local _wallet = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "economy", "wallet")
local canAfford = _wallet.canAfford
local deposit = _wallet.deposit
local inventoryOf = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "inventory", "inventory").inventoryOf
local Logger = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "logger").Logger
local log = Logger.new("shop")
-- The shop: the offers of the current rotation, and buying them.
local ShopService
do
	ShopService = setmetatable({}, {
		__tostring = function()
			return "ShopService"
		end,
	})
	ShopService.__index = ShopService
	function ShopService.new(...)
		local self = setmetatable({}, ShopService)
		return self:constructor(...) or self
	end
	function ShopService:constructor(data, inventory, progression, notifications)
		self.data = data
		self.inventory = inventory
		self.progression = progression
		self.notifications = notifications
		self.spent = Signal.new()
		self.rotation = currentRotation()
		self.busy = {}
	end
	function ShopService:onStart()
		Functions.getRotation:setCallback(function()
			return self:currentRotation()
		end)
		Functions.purchase:setCallback(function(player, offer)
			return self:purchase(player, offer)
		end)
		task.spawn(function()
			while true do
				task.wait(math.clamp(self.rotation.endsAt - os.time(), 1, 60))
				self:turnOver()
			end
		end)
	end
	function ShopService:currentRotation()
		self:turnOver()
		return self.rotation
	end
	function ShopService:turnOver()
		if rotationIndexAt(os.time()) == self.rotation.index then
			return nil
		end
		self.rotation = currentRotation()
		log:info(`rotation {self.rotation.index}: {table.concat(self.rotation.offers, ", ")}`)
		Events.rotationChanged:broadcast(self.rotation)
		self.notifications:notifyAll("info", "The shop has new stock")
	end
	function ShopService:refusal(data, offer)
		if not isOfferAvailable(self.rotation, offer.id) then
			return "unknown-offer"
		end
		if offer.minLevel ~= nil and data.progression.level < offer.minLevel then
			return "level-too-low"
		end
		if remainingFor(data.purchases, self.rotation.index, offer) <= 0 then
			return "limit-reached"
		end
		if not canAfford(data.wallet, offer.price) then
			return "not-enough-currency"
		end
		local definition = getItem(offer.item)
		if not definition or inventoryOf(data):roomFor(definition) < offer.amount then
			return "inventory-full"
		end
		return nil
	end
	function ShopService:purchase(player, id)
		if self.busy[player] ~= nil then
			return {
				ok = false,
				error = "busy",
			}
		end
		self:turnOver()
		local offer = getOffer(id)
		local data = self.data:get(player)
		if not offer or not data then
			return {
				ok = false,
				error = "unknown-offer",
			}
		end
		local refused = self:refusal(data, offer)
		if refused ~= nil then
			return {
				ok = false,
				error = refused,
			}
		end
		self.busy[player] = true
		local _success, _left, _value = xpcall(function()
			if not self.progression:spend(player, offer.price) then
				return true, {
					ok = false,
					error = "not-enough-currency",
				}
			end
			if not self.inventory:give(player, offer.item, offer.amount) then
				-- The inventory filled up between the check and now: give the money back.
				self.data:update(player, function(current)
					local _object = table.clone(current)
					setmetatable(_object, nil)
					_object.wallet = deposit(current.wallet, offer.price.currency, offer.price.amount)
					return _object
				end)
				return true, {
					ok = false,
					error = "inventory-full",
				}
			end
			local updated = self.data:update(player, function(current)
				local _object = table.clone(current)
				setmetatable(_object, nil)
				_object.purchases = recordPurchase(current.purchases, self.rotation.index, offer.id)
				return _object
			end)
			if offer.price.currency == "coins" then
				self.spent:Fire(player, offer.price.amount)
			end
			local _result = updated
			if _result ~= nil then
				_result = _result.wallet[offer.price.currency]
			end
			local _condition = _result
			if _condition == nil then
				_condition = 0
			end
			local balance = _condition
			return true, {
				ok = true,
				offer = offer.id,
				balance = balance,
			}
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		self.busy[player] = nil
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			return _value
		end
	end
	do
		-- (Flamework) ShopService metadata
		Reflect.defineMetadata(ShopService, "identifier", "server/services/shop-service@ShopService")
		Reflect.defineMetadata(ShopService, "flamework:parameters", { "server/services/data-service@DataService", "server/services/inventory-service@InventoryService", "server/services/progression-service@ProgressionService", "server/services/notification-service@NotificationService" })
		Reflect.defineMetadata(ShopService, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) ShopService decorators
Reflect.decorate(ShopService, "$:flamework@Service", Service, {})
return {
	ShopService = ShopService,
}
