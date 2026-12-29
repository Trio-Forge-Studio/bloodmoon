-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local getItem = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "items").getItem
local GAME = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "game").GAME
local slotKey = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "types", "ids").slotKey
local _result = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "result")
local err = _result.err
local ok = _result.ok
--[[
	A player's items, as a list of stacks. Each method works on a copy and answers the new list, so
	that data held elsewhere never changes under anyone's feet.
]]
local Inventory
do
	Inventory = setmetatable({}, {
		__tostring = function()
			return "Inventory"
		end,
	})
	Inventory.__index = Inventory
	function Inventory.new(...)
		local self = setmetatable({}, Inventory)
		return self:constructor(...) or self
	end
	function Inventory:constructor(stacks, nextKey, capacity)
		if capacity == nil then
			capacity = GAME.inventorySize
		end
		self.nextKey = nextKey
		self.capacity = capacity
		local _array = {}
		local _length = #_array
		table.move(stacks, 1, #stacks, _length + 1, _array)
		self.stacks = _array
	end
	function Inventory:list()
		return self.stacks
	end
	function Inventory:nextSlotKey()
		return self.nextKey
	end
	function Inventory:usedSlots()
		return #self.stacks
	end
	function Inventory:freeSlots()
		return math.max(0, self.capacity - #self.stacks)
	end
	function Inventory:find(key)
		local _exp = self.stacks
		local _arg0 = function(stack)
			return stack.key == key
		end
		-- ▼ ReadonlyArray.find ▼
		local _result_1
		for _i, _v in _exp do
			if _arg0(_v, _i - 1, _exp) == true then
				_result_1 = _v
				break
			end
		end
		-- ▲ ReadonlyArray.find ▲
		return _result_1
	end
	function Inventory:findItem(item)
		local _exp = self.stacks
		local _arg0 = function(stack)
			return stack.item == item
		end
		-- ▼ ReadonlyArray.find ▼
		local _result_1
		for _i, _v in _exp do
			if _arg0(_v, _i - 1, _exp) == true then
				_result_1 = _v
				break
			end
		end
		-- ▲ ReadonlyArray.find ▲
		return _result_1
	end
	function Inventory:count(item)
		local total = 0
		for _, stack in self.stacks do
			if stack.item == item then
				total += stack.amount
			end
		end
		return total
	end
	function Inventory:roomFor(definition)
		local room = self:freeSlots() * definition.maxStack
		for _, stack in self.stacks do
			if stack.item == definition.id then
				room += definition.maxStack - stack.amount
			end
		end
		return room
	end
	function Inventory:add(item, amount, quality)
		if amount <= 0 or math.floor(amount) ~= amount then
			return err("bad-amount")
		end
		local definition = getItem(item)
		if not definition then
			return err("unknown-item")
		end
		if self:roomFor(definition) < amount then
			return err("inventory-full")
		end
		local touched = {}
		local left = amount
		-- Equipment never stacks, and keeps its own quality; everything else fills up what is there.
		if definition.maxStack > 1 then
			do
				local i = 0
				local _shouldIncrement = false
				while true do
					if _shouldIncrement then
						i += 1
					else
						_shouldIncrement = true
					end
					if not (i < #self.stacks and left > 0) then
						break
					end
					local stack = self.stacks[i + 1]
					if stack.item ~= item or stack.amount >= definition.maxStack then
						continue
					end
					local taken = math.min(left, definition.maxStack - stack.amount)
					local _exp = self.stacks
					local _object = table.clone(stack)
					setmetatable(_object, nil)
					_object.amount = stack.amount + taken
					_exp[i + 1] = _object
					table.insert(touched, stack.key)
					left -= taken
				end
			end
		end
		while left > 0 do
			local taken = math.min(left, definition.maxStack)
			local _original = self.nextKey
			self.nextKey += 1
			local key = slotKey(_original)
			table.insert(self.stacks, {
				key = key,
				item = item,
				amount = taken,
				quality = if definition.maxStack == 1 then quality else nil,
			})
			table.insert(touched, key)
			left -= taken
		end
		return ok({
			touched = touched,
			added = amount,
		})
	end
	function Inventory:remove(item, amount)
		if amount <= 0 then
			return err("bad-amount")
		end
		if self:count(item) < amount then
			return err("not-enough")
		end
		local _exp = self.stacks
		local _arg0 = function(stack)
			return stack.item == item
		end
		-- ▼ ReadonlyArray.filter ▼
		local _newValue = {}
		local _length = 0
		for _k, _v in _exp do
			if _arg0(_v, _k - 1, _exp) == true then
				_length += 1
				_newValue[_length] = _v
			end
		end
		-- ▲ ReadonlyArray.filter ▲
		TS.sort(_newValue, function(a, b)
			return if a.amount ~= b.amount then a.amount < b.amount else a.key < b.key
		end)
		local holding = _newValue
		local left = amount
		for _, stack in holding do
			if left <= 0 then
				break
			end
			local taken = math.min(left, stack.amount)
			self:setAmount(stack.key, stack.amount - taken)
			left -= taken
		end
		return ok(amount)
	end
	function Inventory:removeFrom(key, amount)
		local stack = self:find(key)
		if not stack then
			return err("unknown-item")
		end
		if amount <= 0 or amount > stack.amount then
			return err("bad-amount")
		end
		self:setAmount(key, stack.amount - amount)
		return ok(stack)
	end
	function Inventory:setAmount(key, amount)
		local _exp = self.stacks
		local _arg0 = function(stack)
			return stack.key == key
		end
		-- ▼ ReadonlyArray.findIndex ▼
		local _result_1 = -1
		for _i, _v in _exp do
			if _arg0(_v, _i - 1, _exp) == true then
				_result_1 = _i - 1
				break
			end
		end
		-- ▲ ReadonlyArray.findIndex ▲
		local index = _result_1
		if index < 0 then
			return nil
		end
		if amount <= 0 then
			table.remove(self.stacks, index + 1)
		else
			local _exp_1 = self.stacks
			local _object = table.clone(self.stacks[index + 1])
			setmetatable(_object, nil)
			_object.amount = amount
			_exp_1[index + 1] = _object
		end
	end
end
-- Builds an inventory from what `data` holds.
local function inventoryOf(data)
	return Inventory.new(data.inventory, data.nextSlotKey)
end
return {
	inventoryOf = inventoryOf,
	Inventory = Inventory,
}
