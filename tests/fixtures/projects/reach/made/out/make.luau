-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local Shape = TS.import(script, script.Parent, "shapes").Shape
local _round = TS.import(script, script.Parent, "shapes", "round")
local Main = _round.default
local Kind = _round.Kind
local Later = _round.Later
local Round = _round.Round
local function shape()
	return Shape.new()
end
local function round()
	return Round.new()
end
local function rounds()
	return {}
end
local function kind()
	return Kind.Flat
end
local function handler()
	return function() end
end
local function named()
	return nil
end
local function later()
	return Later.new()
end
local function main()
	return Main.new()
end
local function hammer()
	return {
		weight = 1,
	}
end
local function far()
	return {
		far = true,
	}
end
local function farther()
	return {}
end
return {
	shape = shape,
	round = round,
	rounds = rounds,
	kind = kind,
	handler = handler,
	named = named,
	later = later,
	main = main,
	hammer = hammer,
	far = far,
	farther = farther,
}
