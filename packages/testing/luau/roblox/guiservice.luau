-- GuiService: where Roblox's top bar leaves room. `SelectedObject` is a property like others: Studio 0.751 showed that a destroyed
-- object stays selected until something else is set.

local kind = require("./kind")
local ranges = require("./range")
local vectors = require("./vector")

-- Of a window on a desktop, as Studio 0.751 showed it at 1543 x 764: Roblox keeps 58 at the top for its buttons, which
-- take the first 164 from the left. A ScreenGui with TopbarSafeInsets was 1379 x 58 at 164,-58.
local TOPBAR = 58
local BUTTONS = 164

-- parts: instances, window (a Vector2)
return function(parts: any)
	local instances = parts.instances
	-- Counted from the top left of the window, as `GetGuiInset` counts, and not from below the bar as `AbsolutePosition`.
	-- Studio has to confirm: TopbarInset
	local topbar = ranges.Rect.new(BUTTONS, 0, parts.window.X, TOPBAR)

	instances.define("GuiService", {
		methods = {
			-- What is kept free at the top left and at the bottom right of the window.
			GetGuiInset = function(self: any): (any, any)
				kind.itself(self, "GetGuiInset")
				-- Studio has to confirm: GetGuiInset
				return vectors.Vector2.new(0, TOPBAR), vectors.Vector2.zero
			end,
		},
		get = {
			TopbarInset = function(): any
				return topbar
			end,
		},
	})
end
