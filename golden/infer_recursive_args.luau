-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A conditional alias given arrays of the type being declared, and keys known by what they extend.
local function total(actions, from)
	local sum = from
	for _, action in actions do
		if action.type == "add" then
			sum += action.payload
		elseif action.type == "clear" then
			sum = 0
		else
			sum = total(action.payload, sum)
		end
	end
	return sum
end
local function depth(nested)
	if type(nested) == "string" then
		return 0
	end
	local most = 0
	for _, inner in nested.held do
		most = math.max(most, depth(inner))
	end
	return most + 1
end
local function count(tree)
	if type(tree.inside) == "number" then
		return tree.inside
	end
	local sum = 0
	local _exp = tree.inside
	local _arg0 = function(inner)
		local _readable = sum
		sum = _readable + count(inner)
		return sum
	end
	for _k, _v in _exp do
		_arg0(_v, _k, _exp)
	end
	return sum
end
-- `string` is no key of `S`, whatever `S` says of its own keys.
local function styled(styles, arg)
	if type(arg) == "string" then
		return styles[arg]
	end
	return "none"
end
local both = function(settings, keys)
	local known = keys
	return settings[known[1]]
end
local function run()
	print(total({ {
		type = "add",
		payload = 5,
	}, {
		type = "clear",
	}, {
		type = "batch",
		payload = { {
			type = "add",
			payload = 2,
		}, {
			type = "add",
			payload = 3,
		} },
	} }, 1))
	print(depth({
		held = { "a", {
			held = { {
				held = {},
			} },
		} },
	}))
	print(count({
		inside = {
			a = {
				inside = 2,
			},
			b = {
				inside = {
					c = {
						inside = 3,
					},
				},
			},
		},
	}))
	print(styled({
		title = "big",
		body = "small",
	}, "body"), styled({
		title = "big",
	}, {
		title = true,
	}))
	local music = "calm"
	print(music, both({
		musicVolume = 1,
		soundVolume = 2,
		musicName = "calm",
	}, { "soundVolume" }))
end
return {
	run = run,
}
