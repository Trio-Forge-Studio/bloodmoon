-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _react = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "react")
local React = _react
local useEffect = _react.useEffect
local useState = _react.useState
local useAtom = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "react-charm", "src").useAtom
local _data = TS.import(script, script.Parent.Parent.Parent, "store", "data")
local playerData = _data.playerData
local wallet = _data.wallet
local rotation = TS.import(script, script.Parent.Parent.Parent, "store", "ui").rotation
local getItem = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "items").getItem
local rarityStyle = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "rarity").rarityStyle
local getOffer = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "economy", "rotation").getOffer
local remainingFor = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "economy", "receipts").remainingFor
local canAfford = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "economy", "wallet").canAfford
local duration = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "format").duration
local purchaseOffer = TS.import(script, script.Parent.Parent.Parent, "shop", "trade").purchaseOffer
local Modal = TS.import(script, script.Parent.Parent, "components", "modal").Modal
local Button = TS.import(script, script.Parent.Parent, "components", "button").Button
local Text = TS.import(script, script.Parent.Parent, "components", "text").Text
local CurrencyLabel = TS.import(script, script.Parent.Parent, "components", "currency-label").CurrencyLabel
local _corner = TS.import(script, script.Parent.Parent, "components", "corner")
local Corner = _corner.Corner
local Padding = _corner.Padding
local Stroke = _corner.Stroke
local THEME = TS.import(script, script.Parent.Parent, "theme").THEME
local function OfferCard(_param)
	local offer = _param.offer
	local rotationIndex = _param.rotationIndex
	local order = _param.order
	local data = useAtom(playerData)
	local money = useAtom(wallet)
	local buying, setBuying = useState(false)
	local definition = getItem(offer.item)
	if not definition then
		return React.createElement("frame", {
			BackgroundTransparency = 1,
		})
	end
	local style = rarityStyle(definition.rarity)
	local left = if data then remainingFor(data.purchases, rotationIndex, offer) else 0
	local _condition = offer.minLevel ~= nil
	if _condition then
		local _result = data
		if _result ~= nil then
			_result = _result.progression.level
		end
		local _condition_1 = _result
		if _condition_1 == nil then
			_condition_1 = 1
		end
		_condition = _condition_1 < offer.minLevel
	end
	local lowLevel = _condition
	local affordable = canAfford(money, offer.price)
	local label = if lowLevel then `Level {offer.minLevel}` elseif left <= 0 then "Sold out" elseif buying then "..." else "Buy"
	return React.createElement("frame", {
		BackgroundColor3 = THEME.surfaceRaised,
		LayoutOrder = order,
	}, React.createElement(Corner), React.createElement(Stroke, {
		color = if offer.featured then THEME.accent else style.color,
		thickness = if offer.featured then 2 else 1,
	}), React.createElement(Padding, {
		all = 10,
	}), React.createElement("uilistlayout", {
		Padding = UDim.new(0, 4),
		SortOrder = Enum.SortOrder.LayoutOrder,
	}), React.createElement(Text, {
		text = if offer.amount > 1 then `{definition.name} x{offer.amount}` else definition.name,
		bold = true,
		color = style.color,
		order = 0,
	}), React.createElement(Text, {
		text = definition.description,
		size = "small",
		color = THEME.textMuted,
		wrap = true,
		width = UDim.new(1, 0),
		order = 1,
	}), React.createElement(CurrencyLabel, {
		currency = offer.price.currency,
		amount = offer.price.amount,
		unaffordable = not affordable,
		order = 2,
	}), offer.limit ~= nil and React.createElement(Text, {
		text = `{left} left`,
		size = "small",
		color = THEME.textMuted,
		order = 3,
	}), React.createElement(Button, {
		text = label,
		order = 4,
		size = UDim2.fromOffset(120, 32),
		disabled = buying or lowLevel or left <= 0 or not affordable,
		onClick = function()
			setBuying(true)
			purchaseOffer(offer.id):finally(function()
				return setBuying(false)
			end)
		end,
	}))
end
local function ShopScreen(props)
	local current = useAtom(rotation)
	local money = useAtom(wallet)
	local now, setNow = useState(os.time())
	useEffect(function()
		local alive = true
		task.spawn(function()
			while alive do
				task.wait(1)
				setNow(os.time())
			end
		end)
		return function()
			alive = false
		end
	end, {})
	local offers = {}
	if current then
		for _, id in current.offers do
			local offer = getOffer(id)
			if offer then
				table.insert(offers, offer)
			end
		end
	end
	TS.sort(offers, function(a, b)
		return if (a.featured == true) ~= (b.featured == true) then a.featured == true else a.price.amount < b.price.amount
	end)
	local _fn = React.createElement
	local _exp = {
		title = "Shop",
		width = 820,
		height = 560,
		onClose = props.onClose,
	}
	local _exp_1 = React.createElement("frame", {
		BackgroundTransparency = 1,
		Size = UDim2.new(1, 0, 0, 24),
		LayoutOrder = 0,
	}, React.createElement("uilistlayout", {
		FillDirection = Enum.FillDirection.Horizontal,
		Padding = UDim.new(0, 16),
		SortOrder = Enum.SortOrder.LayoutOrder,
	}), React.createElement(CurrencyLabel, {
		currency = "coins",
		amount = money.coins,
		order = 0,
	}), React.createElement(CurrencyLabel, {
		currency = "gems",
		amount = money.gems,
		order = 1,
	}), current and React.createElement(Text, {
		text = `New stock in {duration(current.endsAt - now)}`,
		size = "small",
		color = THEME.textMuted,
		order = 2,
	}))
	local _fn_1 = React.createElement
	local _exp_2 = {
		BackgroundTransparency = 1,
		Size = UDim2.new(1, 0, 1, -32),
		CanvasSize = UDim2.new(),
		AutomaticCanvasSize = Enum.AutomaticSize.Y,
		ScrollBarThickness = 6,
		LayoutOrder = 1,
	}
	local _exp_3 = React.createElement("uigridlayout", {
		CellSize = UDim2.fromOffset(240, 170),
		CellPadding = UDim2.fromOffset(10, 10),
		SortOrder = Enum.SortOrder.LayoutOrder,
	})
	local _exp_4 = current == nil and React.createElement(Text, {
		text = "Loading the shop...",
		color = THEME.textMuted,
	})
	local _condition = current
	if _condition then
		local _arg0 = function(offer, index)
			return React.createElement(OfferCard, {
				key = offer.id,
				offer = offer,
				rotationIndex = current.index,
				order = index,
			})
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#offers)
		for _k, _v in offers do
			_newValue[_k] = _arg0(_v, _k - 1, offers)
		end
		-- ▲ ReadonlyArray.map ▲
		_condition = _newValue
	end
	return _fn(Modal, _exp, _exp_1, _fn_1("scrollingframe", _exp_2, _exp_3, _exp_4, _condition))
end
return {
	ShopScreen = ShopScreen,
}
