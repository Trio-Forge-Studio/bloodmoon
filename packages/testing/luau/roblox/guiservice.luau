-- GuiService: where Roblox's top bar leaves room, and the selected object, which is nil once it is gone.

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
	local service: any = nil
	-- Counted from the top left of the window, as `GetGuiInset` counts, and not from below the bar as `AbsolutePosition`.
	-- Studio has to confirm: TopbarInset
	local topbar = ranges.Rect.new(BUTTONS, 0, parts.window.X, TOPBAR)

	instances.define("GuiService", {
		begin = function(made: any)
			service = made
		end,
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

	-- Studio has to confirm: selected, then Destroy, and selected, then Parent = nil (nil at once). What is only hidden, not
	-- selectable or off the screen stays selected: selected, then Visible = false, Selectable = false, off the screen.
	instances.when_gone(function(object: any)
		if service and instances.get(service, "SelectedObject") == object then
			instances.set(service, "SelectedObject", nil)
		end
	end)
end
