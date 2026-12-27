--!strict
-- Draws a view into a widget of Studio, in the colors of its theme. It is one column, so that it can be narrow.
local view = require("./view")

export type Window = { draw: (v: view.View) -> () }

local window = {}

local TEXT = 14
local SPACE = 8

-- `color` gives one of Studio's colors by its name in `Enum.StudioStyleGuideColor`.
function window.make(widget: Instance, color: (name: string) -> Color3): Window
	local page = Instance.new("ScrollingFrame")
	page.Size = UDim2.fromScale(1, 1)
	page.CanvasSize = UDim2.new()
	page.AutomaticCanvasSize = Enum.AutomaticSize.Y
	page.ScrollingDirection = Enum.ScrollingDirection.Y
	page.ScrollBarThickness = 6
	page.BorderSizePixel = 0
	page.Parent = widget

	local function row(kind: string, order: number, text: string, name: string): any
		local label: any = Instance.new(kind :: any)
		label.LayoutOrder = order
		label.Size = UDim2.fromScale(1, 0)
		label.AutomaticSize = Enum.AutomaticSize.Y
		label.BackgroundTransparency = 1
		label.BorderSizePixel = 0
		label.Font = Enum.Font.BuilderSans
		label.TextSize = TEXT
		label.TextWrapped = true
		label.TextXAlignment = Enum.TextXAlignment.Left
		label.TextColor3 = color(name)
		label.Text = text
		label.Parent = page
		return label
	end

	local function draw(v: view.View)
		page:ClearAllChildren()
		page.BackgroundColor3 = color("MainBackground")
		page.ScrollBarImageColor3 = color("ScrollBar")
		local list = Instance.new("UIListLayout")
		list.SortOrder = Enum.SortOrder.LayoutOrder
		list.Padding = UDim.new(0, SPACE)
		list.Parent = page
		local edge = Instance.new("UIPadding")
		edge.PaddingTop = UDim.new(0, SPACE)
		edge.PaddingBottom = UDim.new(0, SPACE)
		edge.PaddingLeft = UDim.new(0, SPACE)
		edge.PaddingRight = UDim.new(0, SPACE + 6)
		edge.Parent = page

		local sign = if v.sign == "good" then "InfoText" elseif v.sign == "busy" then "WarningText" else "BrightText"
		local title = row("TextLabel", 1, v.title, sign)
		title.Font = Enum.Font.BuilderSansBold
		title.TextSize = TEXT + 4
		local order = 1
		for _, line in v.lines do
			order += 1
			row("TextLabel", order, line, "MainText")
		end
		for _, button in v.buttons do
			order += 1
			local kind = if button.is_main then "DialogMainButton" else "Button"
			local at = row("TextButton", order, button.text, if button.is_main then "DialogMainButtonText" else "ButtonText")
			at.TextXAlignment = Enum.TextXAlignment.Center
			at.BackgroundTransparency = 0
			at.BackgroundColor3 = color(kind)
			local inside = Instance.new("UIPadding")
			inside.PaddingTop = UDim.new(0, 6)
			inside.PaddingBottom = UDim.new(0, 6)
			inside.PaddingLeft = UDim.new(0, 6)
			inside.PaddingRight = UDim.new(0, 6)
			inside.Parent = at
			local round = Instance.new("UICorner")
			round.CornerRadius = UDim.new(0, 4)
			round.Parent = at
			at.Activated:Connect(button.press)
		end
		for _, problem in v.problems do
			order += 1
			row("TextLabel", order, problem, "ErrorText")
		end
	end

	return { draw = draw }
end

return window
