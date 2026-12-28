-- Debris: destroys what it is given after a time.

local kind = require("./kind")
local value = require("./value")

-- Above this many the oldest go at once.
local MOST = 1000

-- parts: instances, clock
return function(parts: any)
	-- What waits, the oldest first.
	local waiting: { { item: any, cancel: () -> () } } = {}

	local function add(_: any, item: any, lifetime: any)
		kind.argument(item, "Instance", 1, "AddItem")
		local entry: any = { item = item }
		entry.cancel = parts.clock.after(value.number(lifetime, 2, "AddItem", 10), false, function()
			table.remove(waiting, table.find(waiting, entry))
			item:Destroy()
		end)
		table.insert(waiting, entry)
		if #waiting > MOST then
			local oldest = table.remove(waiting, 1) :: any
			oldest.cancel()
			oldest.item:Destroy()
		end
	end

	parts.instances.define("Debris", {
		methods = { AddItem = add, addItem = add },
		set = {
			MaxItems = function()
				error(`Debris.MaxItems is always {MOST} in Roblox and cannot be set`, 0)
			end,
		},
	})
end
