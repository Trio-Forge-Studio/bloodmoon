-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Functions inside literals passed for a type parameter that is only bounded: they are told
-- what the call has found by then, so that the literals they return keep what they say.
local function createSlice(initial, actions)
	return {
		initial = initial,
		actions = actions,
	}
end
local function side(from, to)
	if from == -1 then
		error("nowhere")
	end
	return if from < to then "right" else "left"
end
local start = {
	page = "home",
	turn = {
		side = "left",
		count = 0,
	},
}
local menu = createSlice(start, {
	turn = function(state, to)
		local _object = table.clone(state)
		setmetatable(_object, nil)
		_object.turn = {
			side = side(1, to),
			count = state.turn.count + 1,
		}
		return _object
	end,
	open = function(self, state, page)
		local _object = table.clone(state)
		setmetatable(_object, nil)
		_object.page = page
		return _object
	end,
	reset = function()
		return {
			page = "home",
			turn = {
				side = "left",
				count = 0,
			},
		}
	end,
})
local function runAll(state, rules)
	local now = state
	for _, rule in rules do
		now = rule.run(now, 2)
	end
	return now
end
local function chain(state, make)
	return make(state)(3)
end
local function slices()
	local turned = menu.actions.turn(start, 5)
	local opened = menu.actions:open(turned, "shop")
	local ran = runAll(start, { {
		run = function(state, by)
			local _object = table.clone(state)
			setmetatable(_object, nil)
			_object.turn = {
				side = side(3, by),
				count = by,
			}
			return _object
		end,
		name = "back",
	}, {
		run = function(state, by)
			local _object = table.clone(state)
			setmetatable(_object, nil)
			_object.turn = {
				side = side(1, by),
				count = state.turn.count + by,
			}
			return _object
		end,
		name = "forth",
	} })
	local chained = chain(start, function(state)
		return function(by)
			return {
				page = state.page,
				turn = {
					side = side(by, 1),
					count = by,
				},
			}
		end
	end)
	return { turned.turn.side, turned.turn.count, opened.page, menu.actions.reset().page, ran.turn.side, ran.turn.count, chained.turn.side, chained.turn.count }
end
return {
	slices = slices,
}
