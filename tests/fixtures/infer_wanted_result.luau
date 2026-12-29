-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The functions in a literal, given to a call whose result is itself asked to be something.
local function shown()
	show(make(menu, {
		size = 1,
		onPick = function(name, speed)
			return print(#name, speed)
		end,
	}))
	show(make(menu, {
		key = "k",
		size = 2,
		onPick = function(name)
			return print(string.upper(name))
		end,
		admin = if on then {
			onBan = function(id)
				return `{id + 1}`
			end,
		} else nil,
		subscribe = function(listener)
			listener(1)
			return function()
				return print("off")
			end
		end,
	}))
	show(pick(menu, {
		size = 3,
		onPick = function(name)
			return print(#name)
		end,
	}))
	showEmpty(make(menu, {
		size = 4,
		onPick = function(name)
			return print(#name)
		end,
	}))
	show(list(menu, { {
		size = 5,
		onPick = function(name)
			return print(#name)
		end,
	} }))
end
local kept = make(menu, {
	size = 6,
	onPick = function(name)
		return print(#name)
	end,
})
return {
	shown = shown,
	kept = kept,
}
