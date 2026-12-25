-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a conditional type makes of a type argument decides whether two signals fit, not the
-- arguments themselves: a signal of one value is a signal of a list with that value.
local function signal()
	local listeners = {}
	return {
		connect = function(listener)
			table.insert(listeners, listener)
		end,
		fire = function(...)
			local args = { ... }
			for _, listener in listeners do
				listener(unpack(args))
			end
		end,
	}
end
local focus = {
	changed = signal(),
	left = signal(),
}
local function run()
	focus.changed.connect(function(is)
		return print("changed", not is)
	end)
	focus.left.connect(function()
		return print("left")
	end)
	focus.changed.fire(true)
	focus.left.fire()
end
return {
	run = run,
}
