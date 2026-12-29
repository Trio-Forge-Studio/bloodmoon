-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local random = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "maths", "random")
-- Every call of `bloodmoon/maths/random`, as people write them. `node packages/library/run.mjs` runs what becomes of it.
local worldSeed = 1234
local loot = random.stream(worldSeed, "loot")
local trees = random.stream(worldSeed, "trees", 3, -7)
local anything = random.stream()
-- Numbers
local die = random.integer(loot, 1, 6)
local part = random.number(loot)
local scale = random.number(loot, 0.8, 1.2)
local height = random.normal(trees, 12, 2)
if random.chance(loot, 0.25) then
	print("one time in four")
end
assert(die >= 1 and die <= 6 and part < 1 and scale >= 0.8 and scale <= 1.2 and height > 0)
assert(random.integer(anything, 5, 5) == 5)
-- Lists
local names = { "Ada", "Ben", "Cleo", "Dan" }
local winner = random.pick(loot, names)
local always = random.pick(loot, { "red", "blue" })
local three = random.sample(loot, names, 3)
random.shuffle(loot, names)
local pieces = random.bag(loot, { "I", "O", "T", "S", "Z" })
local piece = random.draw(pieces)
assert(winner ~= nil and always ~= piece and #three == 3 and #names == 4)
-- Weights
local enemies = { {
	name = "bat",
	weight = 3,
}, {
	name = "bear",
	weight = 1,
} }
local enemy = random.weighted(loot, enemies, function(e)
	return e.weight
end)
local _drawn = random.integer(loot, 1, 100)
local prize = if _drawn <= 70 then "common" elseif _drawn <= 95 then "rare" else "legendary"
local _drawn_1 = random.number(loot, 0, 1.75)
local share = if _drawn_1 < 0.5 then "a" else "b c"
local luck = 2
local rare = 25
local _original = luck
luck += 1
local _drawn_2 = random.choose(loot, 70, rare, 0, 5 * _original)
local better = if _drawn_2 == 1 then "common" elseif _drawn_2 == 2 then "rare" elseif _drawn_2 == 3 then "never" else "legendary"
assert(luck == 3 and better ~= "never" and enemy ~= nil)
-- It makes no difference to the draw whether a weight is written as a number.
local one = random.stream(7)
local other = random.stream(7)
for _ = 1, 100 do
	local _drawn_3 = random.integer(one, 1, 100)
	local _drawn_4 = random.choose(other, 70, rare, 5)
	assert((if _drawn_3 <= 70 then "common" elseif _drawn_3 <= 95 then "rare" else "legendary") == (if _drawn_4 == 1 then "common" elseif _drawn_4 == 2 then "rare" else "legendary"))
end
local function reward(from)
	local _found = from
	if _found ~= nil then
		local _drawn_3 = random.integer(_found, 1, 4)
		_found = if _drawn_3 <= 3 then "coin" else "gem"
	end
	local found = _found
	return `{found} {prize} {share}`
end
reward(loot)
random.integer(loot, 1, 1)
random.choose(loot, luck, 1)
-- Bad luck protection
local legendary = random.pity({
	chance = 0.01,
	sureOn = 100,
})
local misses = 99
local won = random.roll(legendary, loot, misses)
misses = if won then 0 else misses + 1
assert(won and math.abs(legendary.odds - 0.0158) < 0.0001)
-- Places
local place = random.inDisk(trees, 50)
local away = random.onSphere(loot)
local shot = random.inCone(loot, Vector3.new(0, 0, -1), math.rad(3))
assert(place.Magnitude <= 50 and math.abs(away.Magnitude - 1) < 0.001 and shot.Z < -0.99)
local hills = random.noise(trees, {
	size = 80,
	octaves = 4,
})
local ground = 20 * random.at(hills, 10, 20)
assert(math.abs(ground) < 22 and random.at(random.noise(trees), 1, 2, 3) < 1.1)
-- Keeping
local data = {}
data.loot = random.save(loot)
local again = random.restore(data.loot)
assert(random.integer(again, 1, 1e6) == random.integer(loot, 1, 1e6))
return nil
