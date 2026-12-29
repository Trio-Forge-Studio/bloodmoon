-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _makes = TS.import(script, script.Parent, "makes")
local boxed = _makes.boxed
local given = _makes.given
local inner = _makes.inner
local shaped = _makes.shaped
local box = boxed(1)
local boxes = { boxed("a"), boxed("b") }
local shape = shaped()
local all = given()
local five = inner()
local again = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script.Parent, "again"))
end)
local makes = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script.Parent, "makes"))
end)
return {
	box = box,
	boxes = boxes,
	shape = shape,
	all = all,
	five = five,
	again = again,
	makes = makes,
}
