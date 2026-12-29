-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _react = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "react")
local React = _react
local useMemo = _react.useMemo
local useState = _react.useState
local Modal = TS.import(script, script.Parent.Parent, "components", "modal").Modal
local Tabs = TS.import(script, script.Parent.Parent, "components", "tabs").Tabs
local Text = TS.import(script, script.Parent.Parent, "components", "text").Text
local Button = TS.import(script, script.Parent.Parent, "components", "button").Button
local CODEX_PAGES = TS.import(script, script.Parent.Parent, "codex", "pages").CODEX_PAGES
local groupBy = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "array").groupBy
local THEME = TS.import(script, script.Parent.Parent, "theme").THEME
local CATEGORIES = { {
	id = "bestiary",
	label = "Bestiary",
}, {
	id = "armory",
	label = "Armory",
}, {
	id = "regions",
	label = "Regions",
}, {
	id = "events",
	label = "Events",
} }
-- Everything the player has read about the world, a page per region, creature and event.
local function CodexScreen(props)
	local category, setCategory = useState("bestiary")
	local pageId, setPageId = useState(nil)
	local byCategory = useMemo(function()
		return groupBy(CODEX_PAGES, function(page)
			return page.category
		end)
	end, {})
	local _array = {}
	local _length = #_array
	local _array_1 = (byCategory[category] or {})
	table.move(_array_1, 1, #_array_1, _length + 1, _array)
	TS.sort(_array, function(a, b)
		return a.order < b.order
	end)
	local pages = _array
	local _arg0 = function(p)
		return p.id == pageId
	end
	-- ▼ ReadonlyArray.find ▼
	local _result
	for _i, _v in pages do
		if _arg0(_v, _i - 1, pages) == true then
			_result = _v
			break
		end
	end
	-- ▲ ReadonlyArray.find ▲
	local _condition = _result
	if _condition == nil then
		_condition = pages[1]
	end
	local page = _condition
	local _fn = React.createElement
	local _exp = {
		title = "Codex",
		width = 820,
		height = 560,
		onClose = props.onClose,
	}
	local _exp_1 = React.createElement(Tabs, {
		tabs = CATEGORIES,
		selected = category,
		onSelect = function(id)
			setCategory(id)
			setPageId(nil)
		end,
		order = 0,
	})
	local _fn_1 = React.createElement
	local _exp_2 = {
		BackgroundTransparency = 1,
		Size = UDim2.new(1, 0, 1, -48),
		LayoutOrder = 1,
	}
	local _fn_2 = React.createElement
	local _exp_3 = {
		BackgroundTransparency = 1,
		Size = UDim2.new(0, 220, 1, 0),
		AutomaticCanvasSize = Enum.AutomaticSize.Y,
		CanvasSize = UDim2.new(),
		ScrollBarThickness = 4,
	}
	local _exp_4 = React.createElement("uilistlayout", {
		Padding = UDim.new(0, 4),
		SortOrder = Enum.SortOrder.LayoutOrder,
	})
	local _arg0_1 = function(p, index)
		return React.createElement(Button, {
			key = p.id,
			text = p.title,
			order = index,
			size = UDim2.new(1, -8, 0, 32),
			variant = if p == page then "primary" else "ghost",
			onClick = function()
				return setPageId(p.id)
			end,
		})
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#pages)
	for _k, _v in pages do
		_newValue[_k] = _arg0_1(_v, _k - 1, pages)
	end
	-- ▲ ReadonlyArray.map ▲
	return _fn(Modal, _exp, _exp_1, _fn_1("frame", _exp_2, _fn_2("scrollingframe", _exp_3, _exp_4, _newValue), React.createElement("frame", {
		BackgroundTransparency = 1,
		Position = UDim2.fromOffset(232, 0),
		Size = UDim2.new(1, -232, 1, 0),
	}, if page then page.render() else React.createElement(Text, {
		text = "Nothing written here yet.",
		color = THEME.textMuted,
	}))))
end
return {
	CodexScreen = CodexScreen,
}
