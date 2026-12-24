-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _gear = TS.import(script, TS.getModule(script, "@rbxts", "gear"))
local axle = _gear.axle
local bolt = _gear.bolt
local count = _gear.count
local first = _gear.first
local Holder = _gear.Holder
local kind = _gear.kind
local made = _gear.made
local nut = _gear.nut
local options = _gear.options
local same = _gear.same
local sided = _gear.sided
local use = _gear.use
local wheel = _gear.wheel
local whole = _gear.whole
local w = first
w = same:turn(1)
print(w.size + 1, #sided("left")[1].size)
for _, x in sided("right") do
	print(x.size == "left")
end
local _exp = bolt().width
local _result = nut()
if _result ~= nil then
	_result = _result.width
end
print(_exp, _result, count + 1)
for _, x in axle:wheels() do
	print(x)
end
local other = wheel.Axle.new(2)
print(other, #made:wheels(), kind == wheel.Kind.Small)
print(if options.deep then 1 else 2, #whole(1), whole.version)
print(use({
	a = {
		size = 1,
		turn = function()
			return use(nil)
		end,
	},
}).size)
Holder.new():add(first)
local own = {
	list = {},
}
table.insert(own.list, "a")
local function show(t, thing)
	table.insert(thing.value, t.a)
	for _, v in thing.value do
		print(v, #t.b)
	end
end
print(show)
return nil
