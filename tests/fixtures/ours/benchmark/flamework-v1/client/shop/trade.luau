-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Buying and selling, shared by the shop controller and the screens, which cannot reach controllers.
local Functions = TS.import(script, script.Parent.Parent, "network").Functions
local pushNotification = TS.import(script, script.Parent.Parent, "store", "ui").pushNotification
local getOffer = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "economy", "rotation").getOffer
local getItem = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "items").getItem
local withCommas = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "format").withCommas
local PURCHASE_ERRORS = {
	["unknown-offer"] = "That offer is gone.",
	["not-enough-currency"] = "You cannot afford that.",
	["limit-reached"] = "You have bought all of those for now.",
	["level-too-low"] = "You are not high enough level.",
	["inventory-full"] = "Your inventory is full.",
	busy = "Still working on your last purchase.",
}
local pending = {}
local purchaseOffer = TS.async(function(offer)
	if pending[offer] ~= nil then
		return {
			ok = false,
			error = "busy",
		}
	end
	pending[offer] = true
	local _success, _left, _value = xpcall(function()
		local result = TS.await(Functions.purchase:invoke(offer))
		if result.ok then
			local bought = getOffer(offer)
			local _result
			if bought then
				local _result_1 = getItem(bought.item)
				if _result_1 ~= nil then
					_result_1 = _result_1.name
				end
				_result = _result_1
			else
				_result = nil
			end
			local name = _result
			pushNotification({
				tone = "success",
				title = "Purchased",
				body = name,
				duration = 3,
			})
		else
			pushNotification({
				tone = "error",
				title = "Could not buy",
				body = PURCHASE_ERRORS[result.error],
				duration = 3,
			})
		end
		return true, result
	end, TS.keep)
	local _thrown = not _success and TS.kept(_left)
	pending[offer] = nil
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
end)
local sellStack = TS.async(function(key, amount)
	local earned = TS.await(Functions.sell:invoke(key, amount))
	if earned ~= nil then
		pushNotification({
			tone = "success",
			title = `Sold for {withCommas(earned)} coins`,
			duration = 3,
		})
	else
		pushNotification({
			tone = "warning",
			title = "That cannot be sold",
			duration = 3,
		})
	end
	return earned
end)
return {
	purchaseOffer = purchaseOffer,
	sellStack = sellStack,
	PURCHASE_ERRORS = PURCHASE_ERRORS,
}
