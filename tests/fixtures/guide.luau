-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The small examples of the website's page "How TypeScript becomes Luau". Each stands alone there.
local function describeItem(name, count)
	local doubled = count * 2
	return `{name} x{doubled}`
end
local function swapSpeeds(slow, fast)
	local speed = slow
	speed += 5
	speed = if speed ~= fast then fast else slow
	return speed
end
local function canBuy(coins, price, isOpen)
	return isOpen and not (coins < price)
end
local function labelCoins(coins)
	if coins ~= 0 and coins == coins and coins then
		return "rich"
	end
	return "poor"
end
local function labelOwner(owner)
	if owner then
		return owner.name
	end
	return "nobody"
end
local function firstAndLast(names)
	local first = names[1]
	local last = names[#names]
	return `{first}, {last}`
end
local function addAndRemove(names)
	table.insert(names, "moon")
	table.remove(names, 1)
	return #names
end
local function doubleAll(scores)
	local _arg0 = function(score)
		return score * 2
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#scores)
	for _k, _v in scores do
		_newValue[_k] = _arg0(_v, _k - 1, scores)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local function winners(scores)
	local _arg0 = function(score)
		return score > 10
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in scores do
		if _arg0(_v, _k - 1, scores) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	return _newValue
end
local function joinLists(mine, yours)
	local _array = {}
	local _length = #_array
	local _mineLength = #mine
	table.move(mine, 1, _mineLength, _length + 1, _array)
	_length += _mineLength
	_array[_length + 1] = "and"
	table.move(yours, 1, #yours, _length + 2, _array)
	return _array
end
local function countCoins(name)
	local coins = {}
	coins[name] = 10
	local _condition = coins[name]
	if _condition == nil then
		_condition = 0
	end
	coins[name] = _condition + 5
	return coins[name]
end
local function meet(name)
	local seen = {}
	seen[name] = true
	return seen[name] ~= nil
end
local function healPlayer(stats)
	local _object = table.clone(stats)
	setmetatable(_object, nil)
	_object.health = 100
	local healed = _object
	return healed
end
local function shout(text)
	return `{string.upper(text)}! ({#text})`
end
local function splitWords(text)
	local words = string.split(text, " ")
	return table.concat(words, "-")
end
local function sumAll(scores)
	local sum = 0
	for _, score in scores do
		sum += score
	end
	return sum
end
local function countDown()
	for i = 3, 1, -1 do
		print(i)
	end
end
local function eachScore(scores)
	for name, score in scores do
		print(name, score)
	end
end
local function teamName(player)
	local _result = player
	if _result ~= nil then
		_result = _result.team
		if _result ~= nil then
			_result = _result.name
		end
	end
	local _condition = _result
	if _condition == nil then
		_condition = "no team"
	end
	return _condition
end
local function greet(name)
	if name == nil then
		name = "friend"
	end
	return `Hello, {name}`
end
local function worth(drop)
	repeat
		if drop == "coin" then
			return 1
		end
		if drop == "gem" then
			return 50
		end
		return 0
	until true
end
local Sword
do
	Sword = setmetatable({}, {
		__tostring = function()
			return "Sword"
		end,
	})
	Sword.__index = Sword
	function Sword.new(...)
		local self = setmetatable({}, Sword)
		return self:constructor(...) or self
	end
	function Sword:constructor(damage)
		self.damage = damage
		self.uses = 0
		Sword.made += 1
	end
	function Sword:swing()
		self.uses += 1
		return self.damage
	end
	Sword.made = 0
end
local FireSword
do
	local super = Sword
	FireSword = setmetatable({}, {
		__tostring = function()
			return "FireSword"
		end,
		__index = super,
	})
	FireSword.__index = FireSword
	function FireSword.new(...)
		local self = setmetatable({}, FireSword)
		return self:constructor(...) or self
	end
	function FireSword:constructor(...)
		super.constructor(self, ...)
	end
	function FireSword:swing()
		return super.swing(self) + 5
	end
end
local function fight()
	local sword = FireSword.new(10)
	return sword:swing()
end
local Rarity
do
	local _inverse = {}
	Rarity = setmetatable({}, {
		__index = _inverse,
	})
	Rarity.Common = 0
	_inverse[0] = "Common"
	Rarity.Rare = 1
	_inverse[1] = "Rare"
end
local function isRare(rarity)
	return rarity == Rarity.Rare
end
local function hasRoom(players)
	return players < 12
end
local loadCoins = TS.async(function(load)
	local coins = TS.await(load())
	return coins + 1
end)
local function trySave(save)
	local _success, _error = pcall(function()
		save()
	end)
	if not _success then
		local problem = _error
		warn("Not saved:", problem)
	end
end
local function minAndMax(a, b)
	return math.min(a, b), math.max(a, b)
end
local function spread(a, b)
	local low, high = minAndMax(a, b)
	return high - low
end
return {
	describeItem = describeItem,
	swapSpeeds = swapSpeeds,
	canBuy = canBuy,
	labelCoins = labelCoins,
	labelOwner = labelOwner,
	firstAndLast = firstAndLast,
	addAndRemove = addAndRemove,
	doubleAll = doubleAll,
	winners = winners,
	joinLists = joinLists,
	countCoins = countCoins,
	meet = meet,
	healPlayer = healPlayer,
	shout = shout,
	splitWords = splitWords,
	sumAll = sumAll,
	countDown = countDown,
	eachScore = eachScore,
	teamName = teamName,
	greet = greet,
	worth = worth,
	fight = fight,
	isRare = isRare,
	hasRoom = hasRoom,
	loadCoins = loadCoins,
	trySave = trySave,
	minAndMax = minAndMax,
	spread = spread,
	Sword = Sword,
	FireSword = FireSword,
}
