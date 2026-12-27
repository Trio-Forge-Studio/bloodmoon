--!strict
-- Starts the plugin, in the place that is edited only: Studio also runs plugins in the server and the clients of a playtest.
local link = require("./link")
local make_studio = require("./studio").make
local view = require("./view")
local window = require("./window")

local studio = make_studio(plugin)
if not studio.is_edit() then
	return
end

local version = (script.Parent :: Instance):GetAttribute("Version") :: string
local toolbar = plugin:CreateToolbar("Bloodmoon")
local button = toolbar:CreateButton("Bloodmoon", "Shows the connection with bloodmoon serve", "")
button.ClickableWhenViewportHidden = true

local info = DockWidgetPluginGuiInfo.new(Enum.InitialDockState.Float, false, false, 300, 260, 180, 120)
local widget = plugin:CreateDockWidgetPluginGuiAsync("Bloodmoon", info)
widget.Name = "Bloodmoon"
widget.Title = "Bloodmoon"

local theme = (settings() :: any).Studio
local page = window.make(widget, function(name)
	local is_done, color = pcall(function()
		return theme.Theme:GetColor((Enum.StudioStyleGuideColor :: any)[name])
	end)
	-- Plain black on white is still a window.
	return if is_done then color else Color3.new(if name == "MainBackground" or string.find(name, "Button$") then 1 else 0)
end)

local connection: link.Link
local was_urgent = false
local told: { [string]: boolean } = {}
-- The window may be closed, so the Output window has it too, once.
local function tell(text: string?)
	if text and not told[text] then
		told[text] = true
		warn(`Bloodmoon: {text}`)
	end
end
local function draw()
	local v = view.of(connection)
	tell(connection.state.trouble)
	tell(connection.state.note)
	if v.is_urgent and not was_urgent then
		widget.Enabled = true
	end
	was_urgent = v.is_urgent
	page.draw(v)
end
connection = link.make(studio, version, draw)

button.Click:Connect(function()
	widget.Enabled = not widget.Enabled
end)
widget:GetPropertyChangedSignal("Enabled"):Connect(function()
	button:SetActive(widget.Enabled)
end)
button:SetActive(widget.Enabled)
theme.ThemeChanged:Connect(draw)
plugin.Unloading:Connect(connection.stop)

draw()
connection.run()
