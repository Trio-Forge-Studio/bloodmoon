-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
local serialization = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "serialization")
local sizeItem, writeItem, sizeLeaf, writeLeaf, sizeSmallLeaf, writeSmallLeaf, writeNames, sizeLink, writeLink, sizeChain, writeChain, sizeBranch, writeBranch, sizeBranches, writeBranches, writeValue4, sizePile, writePile, writeDeep
local function writePotion(out, at, potion, level)
	local bonus, health, hours = potion.bonus, potion.health, potion.hours
	if bonus % 1 ~= 0 or bonus < 0 or bonus > 255 then
		error(`bonus: {bonus} does not fit in u8`, level)
	end
	if health % 1 ~= 0 or health < 0 or health > 255 then
		error(`health: {health} does not fit in u8`, level)
	end
	if hours % 1 ~= 0 or hours < 0 or hours > 65535 then
		error(`hours: {hours} does not fit in u16`, level)
	end
	buffer.writeu8(out, at, bonus)
	buffer.writeu8(out, at + 1, health)
	buffer.writeu16(out, at + 2, hours)
	return at + 4
end
local function readSkin(data, at)
	local len = buffer.len(data)
	if at + 4 > len then
		return nil, "too short"
	end
	local count = buffer.readi8(data, at)
	local skinId = buffer.readu16(data, at + 1)
	local wood = buffer.readu8(data, at + 3)
	return at + 4, {
		count = count,
		skinId = skinId,
		wood = wood,
	}
end
function sizeItem(item, level, depth)
	if depth > 1000 then
		error("Item: more than 1000 inside each other", level)
	end
	local size = 0
	local inside, name = item.inside, item.name
	for i = 1, #inside do
		local item2 = inside[i]
		size += sizeItem(item2, level + 1, depth + 1)
	end
	return size + (if #inside < 255 then 1 else 5) + (if #name < 255 then 1 else 5) + #name
end
local function sizeOldBag(oldBag, level)
	local size = 2
	local bag = oldBag.bag
	for i = 1, #bag do
		local item = bag[i]
		size += sizeItem(item, level + 1, 1)
	end
	return size + (if #bag < 255 then 1 else 5)
end
function writeItem(out, at, item, level, depth)
	if depth > 1000 then
		error("Item: more than 1000 inside each other", level)
	end
	local inside, name = item.inside, item.name
	at = bloodmoon.writeCount(out, at, #inside)
	for i = 1, #inside do
		local item2 = inside[i]
		at = writeItem(out, at, item2, level + 1, depth + 1)
	end
	at = bloodmoon.writeString(out, at, name)
	return at
end
local function writeOldBag(out, at, oldBag, level)
	local bag, coins = oldBag.bag, oldBag.coins
	if coins % 1 ~= 0 or coins < 0 or coins > 65535 then
		error(`coins: {coins} does not fit in u16`, level)
	end
	buffer.writeu16(out, at, coins)
	at = bloodmoon.writeCount(out, at + 2, #bag)
	for i = 1, #bag do
		local item = bag[i]
		at = writeItem(out, at, item, level + 1, 1)
	end
	return at
end
local function sizeBag(bag, level)
	local size = 3
	local bagBag = bag.bag
	for i = 1, #bagBag do
		local item = bagBag[i]
		size += sizeItem(item, level + 1, 1)
	end
	return size
end
local function writeBag(out, at, bag, level)
	local bagBag, coins = bag.bag, bag.coins
	if coins % 1 ~= 0 or coins < 0 or coins > 100 then
		error(`coins: {coins} is not a u16 from 0 to 100`, level)
	end
	buffer.writeu16(out, at, coins)
	if #bagBag > 2 then
		error(`bag: {#bagBag} entries are more than 2`, level)
	end
	at = bloodmoon.writeCount(out, at + 2, #bagBag)
	for i = 1, #bagBag do
		local item = bagBag[i]
		at = writeItem(out, at, item, level + 1, 1)
	end
	return at
end
local function readItem(data, at, depth)
	if depth > 1000 then
		return nil, "Item: too many inside each other"
	end
	local count
	at, count = bloodmoon.readCount(data, at, 2)
	if not at then
		return nil, count
	end
	local inside = {}
	for i = 1, count do
		local item
		at, item = readItem(data, at, depth + 1)
		if not at then
			return nil, item
		end
		inside[i] = item
	end
	local name
	at, name = bloodmoon.readString(data, at)
	if not at then
		return nil, name
	end
	return at, {
		inside = inside,
		name = name,
	}
end
local function readBag(data, at)
	local len = buffer.len(data)
	if at + 2 > len then
		return nil, "too short"
	end
	local coins = buffer.readu16(data, at)
	if coins > 100 then
		return nil, "coins: outside its limits"
	end
	local count
	at, count = bloodmoon.readCount(data, at + 2, 2)
	if not at then
		return nil, count
	end
	if count > 2 then
		return nil, "bag: more than 2"
	end
	local bag = {}
	for i = 1, count do
		local item
		at, item = readItem(data, at, 1)
		if not at then
			return nil, item
		end
		bag[i] = item
	end
	return at, {
		bag = bag,
		coins = coins,
	}
end
function sizeLeaf(leaf, level, depth)
	if depth > 1000 then
		error("Leaf: more than 1000 inside each other", level)
	end
	local next = leaf.next
	return 2 + (if next == nil then 0 else sizeLeaf(next, level + 1, depth + 1))
end
local function sizeOldTree(oldTree, level)
	local size = 2
	local all, first, last, pair = oldTree.all, oldTree.first, oldTree.last, oldTree.pair
	local pair1 = pair[1]
	for i = 1, #all do
		local leaf = all[i]
		size += sizeLeaf(leaf, level + 1, 1)
	end
	return size + (if #all < 255 then 1 else 5) + sizeLeaf(first, level + 1, 1) + (if last == nil then 0 else sizeLeaf(last, level + 1, 1)) + sizeLeaf(pair1, level + 1, 1)
end
function writeLeaf(out, at, leaf, level, depth)
	if depth > 1000 then
		error("Leaf: more than 1000 inside each other", level)
	end
	local next, on, leafSize = leaf.next, leaf.on, leaf.size
	if on == nil then
		error(`Leaf.on: {on} is not a boolean`, level)
	end
	if leafSize % 1 ~= 0 or leafSize < 0 or leafSize > 255 then
		error(`Leaf.size: {leafSize} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, (if next == nil then 0 else 1) + (if on then 2 else 0))
	buffer.writeu8(out, at + 1, leafSize)
	at += 2
	if next ~= nil then
		at = writeLeaf(out, at, next, level + 1, depth + 1)
	end
	return at
end
local function writeOldTree(out, at, oldTree, level)
	local all, first, last, pair = oldTree.all, oldTree.first, oldTree.last, oldTree.pair
	local pair1, pair2 = pair[1], pair[2]
	if pair2 % 1 ~= 0 or pair2 < 0 or pair2 > 255 then
		error(`pair[1]: {pair2} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, if last == nil then 0 else 1)
	buffer.writeu8(out, at + 1, pair2)
	at = bloodmoon.writeCount(out, at + 2, #all)
	for i = 1, #all do
		local leaf = all[i]
		at = writeLeaf(out, at, leaf, level + 1, 1)
	end
	at = writeLeaf(out, at, first, level + 1, 1)
	if last ~= nil then
		at = writeLeaf(out, at, last, level + 1, 1)
	end
	at = writeLeaf(out, at, pair1, level + 1, 1)
	return at
end
function sizeSmallLeaf(smallLeaf, level, depth)
	if depth > 1000 then
		error("SmallLeaf: more than 1000 inside each other", level)
	end
	local next = smallLeaf.next
	return 2 + (if next == nil then 0 else sizeLeaf(next, level + 1, depth + 1))
end
local function sizeTree(tree, level)
	local size = 2
	local all, first, last, pair = tree.all, tree.first, tree.last, tree.pair
	local pair1 = pair[1]
	for i = 1, #all do
		local smallLeaf = all[i]
		size += sizeSmallLeaf(smallLeaf, level + 1, 1)
	end
	return size + (if #all < 255 then 1 else 5) + sizeSmallLeaf(first, level + 1, 1) + (if last == nil then 0 else sizeSmallLeaf(last, level + 1, 1)) + sizeSmallLeaf(pair1, level + 1, 1)
end
function writeSmallLeaf(out, at, smallLeaf, level, depth)
	if depth > 1000 then
		error("SmallLeaf: more than 1000 inside each other", level)
	end
	local next, on, smallLeafSize = smallLeaf.next, smallLeaf.on, smallLeaf.size
	if on == nil then
		error(`SmallLeaf.on: {on} is not a boolean`, level)
	end
	if smallLeafSize % 1 ~= 0 or smallLeafSize < 0 or smallLeafSize > 9 then
		error(`SmallLeaf.size: {smallLeafSize} is not a u8 from 0 to 9`, level)
	end
	buffer.writeu8(out, at, (if next == nil then 0 else 1) + (if on then 2 else 0))
	buffer.writeu8(out, at + 1, smallLeafSize)
	at += 2
	if next ~= nil then
		at = writeLeaf(out, at, next, level + 1, depth + 1)
	end
	return at
end
local function writeTree(out, at, tree, level)
	local all, first, last, pair = tree.all, tree.first, tree.last, tree.pair
	local pair1, pair2 = pair[1], pair[2]
	if pair2 % 1 ~= 0 or pair2 < 0 or pair2 > 255 then
		error(`pair[1]: {pair2} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, if last == nil then 0 else 1)
	buffer.writeu8(out, at + 1, pair2)
	at = bloodmoon.writeCount(out, at + 2, #all)
	for i = 1, #all do
		local smallLeaf = all[i]
		at = writeSmallLeaf(out, at, smallLeaf, level + 1, 1)
	end
	at = writeSmallLeaf(out, at, first, level + 1, 1)
	if last ~= nil then
		at = writeSmallLeaf(out, at, last, level + 1, 1)
	end
	at = writeSmallLeaf(out, at, pair1, level + 1, 1)
	return at
end
local function readLeaf(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Leaf: too many inside each other"
	end
	if at + 2 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local leafSize = buffer.readu8(data, at + 1)
	at += 2
	local next
	if bit32.btest(flags, 1) then
		at, next = readLeaf(data, at, depth + 1)
		if not at then
			return nil, next
		end
	end
	return at, {
		next = next,
		on = bit32.btest(flags, 2),
		size = leafSize,
	}
end
local function readSmallLeaf(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "SmallLeaf: too many inside each other"
	end
	if at + 2 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local smallLeafSize = buffer.readu8(data, at + 1)
	if smallLeafSize > 9 then
		return nil, "SmallLeaf.size: outside its limits"
	end
	at += 2
	local next
	if bit32.btest(flags, 1) then
		at, next = readLeaf(data, at, depth + 1)
		if not at then
			return nil, next
		end
	end
	return at, {
		next = next,
		on = bit32.btest(flags, 2),
		size = smallLeafSize,
	}
end
local function readTree(data, at)
	local len = buffer.len(data)
	if at + 2 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local pair2 = buffer.readu8(data, at + 1)
	local count
	at, count = bloodmoon.readCount(data, at + 2, 2)
	if not at then
		return nil, count
	end
	local all = {}
	for i = 1, count do
		local smallLeaf
		at, smallLeaf = readSmallLeaf(data, at, 1)
		if not at then
			return nil, smallLeaf
		end
		all[i] = smallLeaf
	end
	local first
	at, first = readSmallLeaf(data, at, 1)
	if not at then
		return nil, first
	end
	local last
	if bit32.btest(flags, 1) then
		at, last = readSmallLeaf(data, at, 1)
		if not at then
			return nil, last
		end
	end
	local pair1
	at, pair1 = readSmallLeaf(data, at, 1)
	if not at then
		return nil, pair1
	end
	return at, {
		all = all,
		first = first,
		last = last,
		pair = { pair1, pair2 },
	}
end
local function writeFromZero(out, at, fromZero, level)
	if not (fromZero >= 0 and fromZero <= 1.7976931348623157e+308) then
		error(`{fromZero} is not a number from 0 to 1.7976931348623157e+308`, level)
	end
	buffer.writef64(out, at, fromZero)
	return at + 8
end
local function readFromZero(data, at)
	local len = buffer.len(data)
	if at + 8 > len then
		return nil, "too short"
	end
	local fromZero = buffer.readf64(data, at)
	if not (fromZero >= 0 and fromZero <= 1.7976931348623157e+308) then
		return nil, "outside its limits"
	end
	return at + 8, fromZero
end
local function sizeEmpty(empty)
	return 1 + #empty
end
local function writeEmpty(out, at, empty, level)
	if #empty > 0 then
		error(`{#empty} bytes are more than 0`, level)
	end
	at = bloodmoon.writeString(out, at, empty)
	return at
end
local function readEmpty(data, at)
	local empty
	at, empty = bloodmoon.readString(data, at)
	if not at then
		return nil, empty
	end
	if #empty > 0 then
		return nil, "longer than 0"
	end
	return at, empty
end
local function sizeEmpty2(empty)
	return (if #empty < 255 then 1 else 5) + #empty
end
local function writeEmpty2(out, at, empty, level)
	at = bloodmoon.writeString(out, at, empty)
	return at
end
local function sizeValue(value)
	return 1 + #value
end
local function writeValue(out, at, value, level)
	if #value > 0 then
		error(`{#value} entries are more than 0`, level)
	end
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local entry = value[i]
		if entry % 1 ~= 0 or entry < 0 or entry > 255 then
			error(`[{i - 1}]: {entry} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, entry)
		at += 1
	end
	return at
end
local function sizeValue2(value)
	local count = 0
	for _ in value do
		count += 1
	end
	return (if count < 255 then 1 else 5) + count
end
local function writeValue2(out, at, value, level)
	local count = 0
	for _ in value do
		count += 1
	end
	at = bloodmoon.writeCount(out, at, count)
	for entry in value do
		if entry % 1 ~= 0 or entry < 0 or entry > 255 then
			error(`[{entry}]: {entry} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, entry)
		at += 1
	end
	return at
end
local function readValue(data, at)
	local count
	at, count = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, count
	end
	if count > 0 then
		return nil, "more than 0"
	end
	local value = {}
	for _ = 1, count do
		local entry = buffer.readu8(data, at)
		value[entry] = true
		at += 1
	end
	return at, value
end
local function sizeKeys(keys)
	local size = 0
	local count = 0
	for key in keys do
		count += 1
		if type(key) == "number" then
			size += 8
		elseif type(key) == "string" then
			size += (if #key < 255 then 1 else 5) + #key
		end
		size += 1
	end
	return size + (if count < 255 then 1 else 5)
end
local function writeKeys(out, at, keys, level)
	local count = 0
	for _ in keys do
		count += 1
	end
	at = bloodmoon.writeCount(out, at, count)
	for key in keys do
		if type(key) == "number" then
			buffer.writeu8(out, at, 1)
			buffer.writef64(out, at + 1, key)
			at += 9
		elseif type(key) == "string" then
			buffer.writeu8(out, at, 2)
			at = bloodmoon.writeString(out, at + 1, key)
		else
			error(`[{key}]: {key} is not of the type`, level)
		end
	end
	return at
end
local function readKeys(data, at)
	local len = buffer.len(data)
	local count
	at, count = bloodmoon.readCount(data, at, 2)
	if not at then
		return nil, count
	end
	local keys = {}
	for _ = 1, count do
		if at + 1 > len then
			return nil, "too short"
		end
		local keyKind = buffer.readu8(data, at)
		local key
		if keyKind == 1 then
			if at + 9 > len then
				return nil, "too short"
			end
			key = buffer.readf64(data, at + 1)
			at += 9
		elseif keyKind == 2 then
			at, key = bloodmoon.readString(data, at + 1)
			if not at then
				return nil, key
			end
		else
			return nil, "[key]: unknown"
		end
		if key ~= key then
			return nil, "[key]: not a number"
		end
		keys[key] = true
	end
	return at, keys
end
local function sizeNames(names)
	local size = 0
	local count = 0
	for key in names do
		count += 1
		if type(key) == "number" then
			size += 8
		end
		size += 1
	end
	return size + (if count < 255 then 1 else 5) + count
end
function writeNames(out, at, names, level)
	local count = 0
	for _ in names do
		count += 1
	end
	at = bloodmoon.writeCount(out, at, count)
	for key, value in names do
		if type(key) == "number" then
			buffer.writeu8(out, at, 1)
			buffer.writef64(out, at + 1, key)
			at += 9
		elseif type(key) == "string" then
			buffer.writeu8(out, at, 2)
			if key ~= "a" then
				error(`[{key}]: {key} is not of the type`, level)
			end
			at += 1
		else
			error(`[{key}]: {key} is not of the type`, level)
		end
		if value % 1 ~= 0 or value < 0 or value > 255 then
			error(`[{key}]: {value} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, value)
		at += 1
	end
	return at
end
local function readNames(data, at)
	local len = buffer.len(data)
	local count
	at, count = bloodmoon.readCount(data, at, 2)
	if not at then
		return nil, count
	end
	local names = {}
	for _ = 1, count do
		if at + 1 > len then
			return nil, "too short"
		end
		local keyKind = buffer.readu8(data, at)
		local key
		if keyKind == 1 then
			if at + 9 > len then
				return nil, "too short"
			end
			key = buffer.readf64(data, at + 1)
			at += 9
		elseif keyKind == 2 then
			key = "a"
			at += 1
		else
			return nil, "[key]: unknown"
		end
		if key ~= key then
			return nil, "[key]: not a number"
		end
		if at + 1 > len then
			return nil, "too short"
		end
		local value = buffer.readu8(data, at)
		names[key] = value
		at += 1
	end
	return at, names
end
local materialNames = {
	Plastic = true,
	Wood = true,
}
local function writeTwo(out, at, two, level)
	if not materialNames[two.Name] then
		error(`{two} is not of the type`, level)
	end
	local twoNumber = two.Value
	if twoNumber > 65535 then
		error(`{two} needs a newer version of Bloodmoon, as its number is above 65535`, level)
	end
	buffer.writeu16(out, at, twoNumber)
	return at + 2
end
function sizeLink(link, level, depth)
	if depth > 1000 then
		error("Link: more than 1000 inside each other", level)
	end
	local next = link.next
	return 1 + (if next == nil then 0 else sizeLink(next, level + 1, depth + 1))
end
function writeLink(out, at, link, level, depth)
	if depth > 1000 then
		error("Link: more than 1000 inside each other", level)
	end
	local next, on = link.next, link.on
	if on == nil then
		error(`Link.on: {on} is not a boolean`, level)
	end
	buffer.writeu8(out, at, (if next == nil then 0 else 1) + (if on then 2 else 0))
	at += 1
	if next ~= nil then
		at = writeLink(out, at, next, level + 1, depth + 1)
	end
	return at
end
local function readLink(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Link: too many inside each other"
	end
	if at + 1 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	at += 1
	local next
	if bit32.btest(flags, 1) then
		at, next = readLink(data, at, depth + 1)
		if not at then
			return nil, next
		end
	end
	return at, {
		next = next,
		on = bit32.btest(flags, 2),
	}
end
local function sizeHolder(holder, level)
	local link = holder.link
	return sizeLink(link, level + 1, 1)
end
local function writeHolder(out, at, holder, level)
	local link = holder.link
	at = writeLink(out, at, link, level + 1, 1)
	return at
end
local function readHolder(data, at)
	local link
	at, link = readLink(data, at, 1)
	if not at then
		return nil, link
	end
	return at, {
		link = link,
	}
end
function sizeChain(chain, level, depth)
	if depth > 1000 then
		error("Chain: more than 1000 inside each other", level)
	end
	local next = chain.next
	return 2 + (if next == nil then 0 else sizeChain(next, level + 1, depth + 1))
end
local function sizeLowChain(lowChain, level, depth)
	if depth > 1000 then
		error("LowChain: more than 1000 inside each other", level)
	end
	local next = lowChain.next
	return 2 + (if next == nil then 0 else sizeChain(next, level + 1, depth + 1))
end
function writeChain(out, at, chain, level, depth)
	if depth > 1000 then
		error("Chain: more than 1000 inside each other", level)
	end
	local n, next = chain.n, chain.next
	if n % 1 ~= 0 or n < 0 or n > 255 then
		error(`Chain.n: {n} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, if next == nil then 0 else 1)
	buffer.writeu8(out, at + 1, n)
	at += 2
	if next ~= nil then
		at = writeChain(out, at, next, level + 1, depth + 1)
	end
	return at
end
local function writeLowChain(out, at, lowChain, level, depth)
	if depth > 1000 then
		error("LowChain: more than 1000 inside each other", level)
	end
	local n, next = lowChain.n, lowChain.next
	if n % 1 ~= 0 or n < 0 or n > 9 then
		error(`LowChain.n: {n} is not a u8 from 0 to 9`, level)
	end
	buffer.writeu8(out, at, if next == nil then 0 else 1)
	buffer.writeu8(out, at + 1, n)
	at += 2
	if next ~= nil then
		at = writeChain(out, at, next, level + 1, depth + 1)
	end
	return at
end
local function readChain(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Chain: too many inside each other"
	end
	if at + 2 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local n = buffer.readu8(data, at + 1)
	at += 2
	local next
	if bit32.btest(flags, 1) then
		at, next = readChain(data, at, depth + 1)
		if not at then
			return nil, next
		end
	end
	return at, {
		n = n,
		next = next,
	}
end
local function sizeLowLink(lowLink, level)
	local n, next = lowLink.n, lowLink.next
	return 1 + (if n == nil then 0 else 1) + (if next == nil then 0 else sizeLink(next, level + 1, 1))
end
local function writeLowLink(out, at, lowLink, level)
	local n, next, on = lowLink.n, lowLink.next, lowLink.on
	if on == nil then
		error(`on: {on} is not a boolean`, level)
	end
	buffer.writeu8(out, at, (if n == nil then 0 else 1) + (if next == nil then 0 else 2) + (if on then 4 else 0))
	at += 1
	if n ~= nil then
		if n % 1 ~= 0 or n < 0 or n > 255 then
			error(`n: {n} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, n)
		at += 1
	end
	if next ~= nil then
		at = writeLink(out, at, next, level + 1, 1)
	end
	return at
end
local function readLowLink(data, at)
	local len = buffer.len(data)
	if at + 1 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	at += 1
	local n
	if bit32.btest(flags, 1) then
		if at + 1 > len then
			return nil, "too short"
		end
		n = buffer.readu8(data, at)
		if n > 9 then
			return nil, "n: outside its limits"
		end
		at += 1
	end
	local next
	if bit32.btest(flags, 2) then
		at, next = readLink(data, at, 1)
		if not at then
			return nil, next
		end
	end
	return at, {
		n = n,
		next = next,
		on = bit32.btest(flags, 4),
	}
end
function sizeBranch(branch, level, depth)
	if depth > 1000 then
		error("Branch: more than 1000 inside each other", level)
	end
	local size = 2
	local children = branch.children
	for i = 1, #children do
		local branch2 = children[i]
		size += sizeBranch(branch2, level + 1, depth + 1)
	end
	return size
end
function sizeBranches(branches, level)
	local size = 0
	for i = 1, #branches do
		local branch = branches[i]
		size += sizeBranch(branch, level + 1, 1)
	end
	return size + (if #branches < 255 then 1 else 5)
end
function writeBranch(out, at, branch, level, depth)
	if depth > 1000 then
		error("Branch: more than 1000 inside each other", level)
	end
	local children, n = branch.children, branch.n
	if n % 1 ~= 0 or n < 0 or n > 255 then
		error(`Branch.n: {n} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, n)
	if #children > 3 then
		error(`Branch.children: {#children} entries are more than 3`, level)
	end
	at = bloodmoon.writeCount(out, at + 1, #children)
	for i = 1, #children do
		local branch2 = children[i]
		at = writeBranch(out, at, branch2, level + 1, depth + 1)
	end
	return at
end
function writeBranches(out, at, branches, level)
	at = bloodmoon.writeCount(out, at, #branches)
	for i = 1, #branches do
		local branch = branches[i]
		at = writeBranch(out, at, branch, level + 1, 1)
	end
	return at
end
local function readBranch(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Branch: too many inside each other"
	end
	if at + 1 > len then
		return nil, "too short"
	end
	local n = buffer.readu8(data, at)
	local count
	at, count = bloodmoon.readCount(data, at + 1, 2)
	if not at then
		return nil, count
	end
	if count > 3 then
		return nil, "Branch.children: more than 3"
	end
	local children = {}
	for i = 1, count do
		local branch
		at, branch = readBranch(data, at, depth + 1)
		if not at then
			return nil, branch
		end
		children[i] = branch
	end
	return at, {
		children = children,
		n = n,
	}
end
local function readBranches(data, at)
	local count
	at, count = bloodmoon.readCount(data, at, 2)
	if not at then
		return nil, count
	end
	local branches = {}
	for i = 1, count do
		local branch
		at, branch = readBranch(data, at, 1)
		if not at then
			return nil, branch
		end
		branches[i] = branch
	end
	return at, branches
end
local function writeMuted(out, at, muted, level)
	local mutedMuted, n = muted.muted, muted.n
	if mutedMuted == nil then
		error(`muted: {mutedMuted} is not a boolean`, level)
	end
	if n % 1 ~= 0 or n < 0 or n > 255 then
		error(`n: {n} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, if mutedMuted then 1 else 0)
	buffer.writeu8(out, at + 1, n)
	return at + 2
end
local function writeValue3(out, at, value, level)
	local valueValue = value["1"]
	if valueValue == nil then
		error(`['1']: {valueValue} is not a boolean`, level)
	end
	buffer.writeu8(out, at, if valueValue then 1 else 0)
	return at + 1
end
local function sizeMarks(marks)
	local value, three = marks[2], marks.three
	return 1 + (if value == nil then 0 else 1) + (if three == nil then 0 else 1)
end
local function writeMarks(out, at, marks, level)
	local value, marksValue, three = marks["1"], marks[2], marks.three
	if value == nil and marks[1] ~= nil then
		error(`['1']: {"1"} is the key here, and that of the type is '1'`, level)
	end
	if marksValue == nil and marks["2"] ~= nil then
		error(`[2]: {"'2'"} is the key here, and that of the type is 2`, level)
	end
	buffer.writeu8(out, at, (if value == nil then 0 else 1) + (if value then 2 else 0) + (if marksValue == nil then 0 else 4) + (if three == nil then 0 else 8))
	at += 1
	if marksValue ~= nil then
		if marksValue % 1 ~= 0 or marksValue < 0 or marksValue > 255 then
			error(`[2]: {marksValue} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, marksValue)
		at += 1
	end
	if three ~= nil then
		if three % 1 ~= 0 or three < 0 or three > 255 then
			error(`three: {three} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, three)
		at += 1
	end
	return at
end
local function readMarks(data, at)
	local len = buffer.len(data)
	if at + 1 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	at += 1
	local value
	if bit32.btest(flags, 4) then
		if at + 1 > len then
			return nil, "too short"
		end
		value = buffer.readu8(data, at)
		at += 1
	end
	local three
	if bit32.btest(flags, 8) then
		if at + 1 > len then
			return nil, "too short"
		end
		three = buffer.readu8(data, at)
		at += 1
	end
	return at, {
		["1"] = if bit32.btest(flags, 1) then bit32.btest(flags, 2) else nil,
		[2] = value,
		three = three,
	}
end
local function readMuted(data, at)
	local len = buffer.len(data)
	if at + 2 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local n = buffer.readu8(data, at + 1)
	return at + 2, {
		muted = bit32.btest(flags, 1),
		n = n,
	}
end
local function sizeValue3(value)
	return (if #value < 255 then 1 else 5) + #value
end
function writeValue4(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local entry = value[i]
		if entry ~= "a" then
			error(`[{i - 1}]: {entry} is not of the type`, level)
		end
		buffer.writeu8(out, at, 0)
		at += 1
	end
	return at
end
local function readValue2(data, at)
	local count
	at, count = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, count
	end
	local value = table.create(count)
	for i = 1, count do
		value[i] = "a"
		at += 1
	end
	return at, value
end
function sizePile(pile, level, depth)
	if depth > 1000 then
		error("Pile: more than 1000 inside each other", level)
	end
	local size = 1
	local piles = pile.piles
	for i = 1, #piles do
		local pile2 = piles[i]
		size += sizePile(pile2, level + 1, depth + 1)
	end
	return size + (if #piles < 255 then 1 else 5)
end
function writePile(out, at, pile, level, depth)
	if depth > 1000 then
		error("Pile: more than 1000 inside each other", level)
	end
	local n, piles = pile.n, pile.piles
	if n % 1 ~= 0 or n < 0 or n > 255 then
		error(`Pile.n: {n} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, n)
	at = bloodmoon.writeCount(out, at + 1, #piles)
	for i = 1, #piles do
		local pile2 = piles[i]
		at = writePile(out, at, pile2, level + 1, depth + 1)
	end
	return at
end
local function readPile(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Pile: too many inside each other"
	end
	if at + 1 > len then
		return nil, "too short"
	end
	local n = buffer.readu8(data, at)
	local count
	at, count = bloodmoon.readCount(data, at + 1, 2)
	if not at then
		return nil, count
	end
	local piles = {}
	for i = 1, count do
		local pile
		at, pile = readPile(data, at, depth + 1)
		if not at then
			return nil, pile
		end
		piles[i] = pile
	end
	return at, {
		n = n,
		piles = piles,
	}
end
local function sizeDeep(deep)
	local size = 0
	for i = 1, #deep do
		local entry = deep[i]
		for i2 = 1, #entry do
			local entry2 = entry[i2]
			for i3 = 1, #entry2 do
				local entry3 = entry2[i3]
				for i4 = 1, #entry3 do
					local entry4 = entry3[i4]
					for i5 = 1, #entry4 do
						local entry5 = entry4[i5]
						for i6 = 1, #entry5 do
							local entry6 = entry5[i6]
							for i7 = 1, #entry6 do
								local entry7 = entry6[i7]
								for i8 = 1, #entry7 do
									local entry8 = entry7[i8]
									for i9 = 1, #entry8 do
										local entry9 = entry8[i9]
										for i10 = 1, #entry9 do
											local entry10 = entry9[i10]
											for i11 = 1, #entry10 do
												local entry11 = entry10[i11]
												for i12 = 1, #entry11 do
													local entry12 = entry11[i12]
													for i13 = 1, #entry12 do
														local entry13 = entry12[i13]
														for i14 = 1, #entry13 do
															local entry14 = entry13[i14]
															for i15 = 1, #entry14 do
																local entry15 = entry14[i15]
																for i16 = 1, #entry15 do
																	local empty = entry15[i16]
																	size += (if #empty < 255 then 1 else 5) + #empty
																end
																size += if #entry15 < 255 then 1 else 5
															end
															size += if #entry14 < 255 then 1 else 5
														end
														size += if #entry13 < 255 then 1 else 5
													end
													size += if #entry12 < 255 then 1 else 5
												end
												size += if #entry11 < 255 then 1 else 5
											end
											size += if #entry10 < 255 then 1 else 5
										end
										size += if #entry9 < 255 then 1 else 5
									end
									size += if #entry8 < 255 then 1 else 5
								end
								size += if #entry7 < 255 then 1 else 5
							end
							size += if #entry6 < 255 then 1 else 5
						end
						size += if #entry5 < 255 then 1 else 5
					end
					size += if #entry4 < 255 then 1 else 5
				end
				size += if #entry3 < 255 then 1 else 5
			end
			size += if #entry2 < 255 then 1 else 5
		end
		size += if #entry < 255 then 1 else 5
	end
	return size + (if #deep < 255 then 1 else 5)
end
function writeDeep(out, at, deep, level)
	at = bloodmoon.writeCount(out, at, #deep)
	for i = 1, #deep do
		local entry = deep[i]
		at = bloodmoon.writeCount(out, at, #entry)
		for i2 = 1, #entry do
			local entry2 = entry[i2]
			at = bloodmoon.writeCount(out, at, #entry2)
			for i3 = 1, #entry2 do
				local entry3 = entry2[i3]
				at = bloodmoon.writeCount(out, at, #entry3)
				for i4 = 1, #entry3 do
					local entry4 = entry3[i4]
					at = bloodmoon.writeCount(out, at, #entry4)
					for i5 = 1, #entry4 do
						local entry5 = entry4[i5]
						at = bloodmoon.writeCount(out, at, #entry5)
						for i6 = 1, #entry5 do
							local entry6 = entry5[i6]
							at = bloodmoon.writeCount(out, at, #entry6)
							for i7 = 1, #entry6 do
								local entry7 = entry6[i7]
								at = bloodmoon.writeCount(out, at, #entry7)
								for i8 = 1, #entry7 do
									local entry8 = entry7[i8]
									at = bloodmoon.writeCount(out, at, #entry8)
									for i9 = 1, #entry8 do
										local entry9 = entry8[i9]
										at = bloodmoon.writeCount(out, at, #entry9)
										for i10 = 1, #entry9 do
											local entry10 = entry9[i10]
											at = bloodmoon.writeCount(out, at, #entry10)
											for i11 = 1, #entry10 do
												local entry11 = entry10[i11]
												at = bloodmoon.writeCount(out, at, #entry11)
												for i12 = 1, #entry11 do
													local entry12 = entry11[i12]
													at = bloodmoon.writeCount(out, at, #entry12)
													for i13 = 1, #entry12 do
														local entry13 = entry12[i13]
														at = bloodmoon.writeCount(out, at, #entry13)
														for i14 = 1, #entry13 do
															local entry14 = entry13[i14]
															at = bloodmoon.writeCount(out, at, #entry14)
															for i15 = 1, #entry14 do
																local entry15 = entry14[i15]
																at = bloodmoon.writeCount(out, at, #entry15)
																for i16 = 1, #entry15 do
																	local empty = entry15[i16]
																	at = bloodmoon.writeString(out, at, empty)
																end
															end
														end
													end
												end
											end
										end
									end
								end
							end
						end
					end
				end
			end
		end
	end
	return at
end
local function readDeep(data, at)
	local count
	at, count = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, count
	end
	local deep = {}
	for i = 1, count do
		local entryCount
		at, entryCount = bloodmoon.readCount(data, at, 1)
		if not at then
			return nil, entryCount
		end
		local entry = {}
		for i2 = 1, entryCount do
			local entry2Count
			at, entry2Count = bloodmoon.readCount(data, at, 1)
			if not at then
				return nil, entry2Count
			end
			local entry2 = {}
			for i3 = 1, entry2Count do
				local entry3Count
				at, entry3Count = bloodmoon.readCount(data, at, 1)
				if not at then
					return nil, entry3Count
				end
				local entry3 = {}
				for i4 = 1, entry3Count do
					local entry4Count
					at, entry4Count = bloodmoon.readCount(data, at, 1)
					if not at then
						return nil, entry4Count
					end
					local entry4 = {}
					for i5 = 1, entry4Count do
						local entry5Count
						at, entry5Count = bloodmoon.readCount(data, at, 1)
						if not at then
							return nil, entry5Count
						end
						local entry5 = {}
						for i6 = 1, entry5Count do
							local entry6Count
							at, entry6Count = bloodmoon.readCount(data, at, 1)
							if not at then
								return nil, entry6Count
							end
							local entry6 = {}
							for i7 = 1, entry6Count do
								local entry7Count
								at, entry7Count = bloodmoon.readCount(data, at, 1)
								if not at then
									return nil, entry7Count
								end
								local entry7 = {}
								for i8 = 1, entry7Count do
									local entry8Count
									at, entry8Count = bloodmoon.readCount(data, at, 1)
									if not at then
										return nil, entry8Count
									end
									local entry8 = {}
									for i9 = 1, entry8Count do
										local entry9Count
										at, entry9Count = bloodmoon.readCount(data, at, 1)
										if not at then
											return nil, entry9Count
										end
										local entry9 = {}
										for i10 = 1, entry9Count do
											local entry10Count
											at, entry10Count = bloodmoon.readCount(data, at, 1)
											if not at then
												return nil, entry10Count
											end
											local entry10 = {}
											for i11 = 1, entry10Count do
												local entry11Count
												at, entry11Count = bloodmoon.readCount(data, at, 1)
												if not at then
													return nil, entry11Count
												end
												local entry11 = {}
												for i12 = 1, entry11Count do
													local entry12Count
													at, entry12Count = bloodmoon.readCount(data, at, 1)
													if not at then
														return nil, entry12Count
													end
													local entry12 = {}
													for i13 = 1, entry12Count do
														local entry13Count
														at, entry13Count = bloodmoon.readCount(data, at, 1)
														if not at then
															return nil, entry13Count
														end
														local entry13 = {}
														for i14 = 1, entry13Count do
															local entry14Count
															at, entry14Count = bloodmoon.readCount(data, at, 1)
															if not at then
																return nil, entry14Count
															end
															local entry14 = {}
															for i15 = 1, entry14Count do
																local entry15Count
																at, entry15Count = bloodmoon.readCount(data, at, 1)
																if not at then
																	return nil, entry15Count
																end
																local entry15 = {}
																for i16 = 1, entry15Count do
																	local empty
																	at, empty = bloodmoon.readString(data, at)
																	if not at then
																		return nil, empty
																	end
																	entry15[i16] = empty
																end
																entry14[i15] = entry15
															end
															entry13[i14] = entry14
														end
														entry12[i13] = entry13
													end
													entry11[i12] = entry12
												end
												entry10[i11] = entry11
											end
											entry9[i10] = entry10
										end
										entry8[i9] = entry9
									end
									entry7[i8] = entry8
								end
								entry6[i7] = entry7
							end
							entry5[i6] = entry6
						end
						entry4[i5] = entry5
					end
					entry3[i4] = entry4
				end
				entry2[i3] = entry3
			end
			entry[i2] = entry2
		end
		deep[i] = entry
	end
	return at, deep
end
-- The cases that two reviews of the format found: each was packed wrong, read wrong, or an error of Luau.
local function fails(run, why)
	local ok, said = pcall(run)
	assert(not ok and (string.find(tostring(said), why, 1, true)) ~= nil, `{said}, and not {why}`)
end
-- Two types of a game that had the same code of 32 bits.
local potion = bloodmoon.toBuffer({
	bonus = 255,
	health = 2,
	hours = 3,
}, 0x30C0F9CD9205, 4, writePotion)
assert(not bloodmoon.isBufferOf(potion, 0xA3746CFF204A))
fails(function()
	return bloodmoon.fromBuffer(potion, 0xA3746CFF204A, readSkin)
end, "this was packed as another type")
-- A limit changes nothing for a type that holds itself: neither its code, nor where its bytes are.
local item = {
	name = "box",
	inside = { {
		name = "key",
		inside = {},
	} },
}
local old = bloodmoon.toBuffer({
	bag = { item },
	coins = 7,
}, 0x533001BBA3E9, sizeOldBag, writeOldBag)
assert(buffer.tostring(old) == buffer.tostring(bloodmoon.toBuffer({
	bag = { item },
	coins = 7,
}, 0x533001BBA3E9, sizeBag, writeBag)))
local bag = bloodmoon.fromBuffer(old, 0x533001BBA3E9, readBag)
assert(bag.coins == 7 and bag.bag[1].inside[1].name == "key")
fails(function()
	return bloodmoon.fromBuffer(bloodmoon.toBuffer({
		bag = { item, item, item },
		coins = 7,
	}, 0x533001BBA3E9, sizeOldBag, writeOldBag), 0x533001BBA3E9, readBag)
end, "bag: more than 2")
-- The same where an object has the limit, alone, in a list and where it may be missing.
local leaf = {
	size = 3,
	on = true,
	next = {
		size = 200,
		on = false,
	},
}
local tree = {
	first = leaf,
	all = { leaf, {
		size = 1,
		on = false,
	} },
	last = leaf,
	pair = { leaf, 5 },
}
local grown = bloodmoon.toBuffer(tree, 0xEBB19F86482B, sizeOldTree, writeOldTree)
assert(buffer.tostring(grown) == buffer.tostring(bloodmoon.toBuffer(tree, 0xEBB19F86482B, sizeTree, writeTree)))
local read = bloodmoon.fromBuffer(grown, 0xEBB19F86482B, readTree)
assert(read.first.next.size == 200 and read.first.on and not read.first.next.on and #read.all == 2 and read.last.next.size == 200)
assert(read.pair[1].size == 3 and read.pair[2] == 5)
fails(function()
	local _object = table.clone(tree)
	setmetatable(_object, nil)
	_object.first = {
		size = 10,
		on = true,
	}
	return bloodmoon.fromBuffer(bloodmoon.toBuffer(_object, 0xEBB19F86482B, sizeOldTree, writeOldTree), 0xEBB19F86482B, readTree)
end, "SmallLeaf.size: outside its limits")
fails(function()
	local _object = table.clone(tree)
	setmetatable(_object, nil)
	_object.last = {
		size = 10,
		on = true,
	}
	return bloodmoon.toBuffer(_object, 0xEBB19F86482B, sizeTree, writeTree)
end, "SmallLeaf.size: 10 is not a u8 from 0 to 9")
-- A limit that no number reaches.
local _condition = bloodmoon.fromBuffer(bloodmoon.toBuffer(1e300, 0x4C18FF7E7CDF, 8, writeFromZero), 0x4C18FF7E7CDF, readFromZero) == 1e300
if _condition then
	local _value = 0
	_condition = typeof(_value) == "number" and _value >= 0 and _value <= 1.7976931348623157e+308
	if _condition then
		local _value_1 = math.huge
		_condition = not (typeof(_value_1) == "number" and _value_1 >= 0 and _value_1 <= 1.7976931348623157e+308)
	end
end
assert(_condition)
fails(function()
	return bloodmoon.toBuffer(-1, 0x4C18FF7E7CDF, 8, writeFromZero)
end, "-1 is not a number from 0 to")
fails(function()
	return bloodmoon.toBuffer(math.huge, 0x4C18FF7E7CDF, 8, writeFromZero)
end, "inf is not a number from 0 to")
-- Nothing at all is a limit too.
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer("", 0xE0D8FAAF8C13, sizeEmpty, writeEmpty), 0xE0D8FAAF8C13, readEmpty) == "")
fails(function()
	return bloodmoon.toBuffer("x", 0xE0D8FAAF8C13, sizeEmpty, writeEmpty)
end, "1 bytes are more than 0")
fails(function()
	return bloodmoon.fromBuffer(bloodmoon.toBuffer("x", 0xE0D8FAAF8C13, sizeEmpty2, writeEmpty2), 0xE0D8FAAF8C13, readEmpty)
end, "longer than 0")
fails(function()
	return bloodmoon.toBuffer({ 1 }, 0xEF67379A67CD, sizeValue, writeValue)
end, "1 entries are more than 0")
fails(function()
	return bloodmoon.fromBuffer(bloodmoon.toBuffer({
		[1] = true,
	}, 0x4D17C83F7A9F, sizeValue2, writeValue2), 0x4D17C83F7A9F, readValue)
end, "more than 0")
-- `NaN` where a key may be a number or something else.
local nan = bloodmoon.toBuffer({
	[1.5] = true,
}, 0x0B6D92E8004E, sizeKeys, writeKeys)
buffer.writeu8(nan, buffer.len(nan) - 1, 0x7f)
fails(function()
	return bloodmoon.fromBuffer(nan, 0x0B6D92E8004E, readKeys)
end, "fromBuffer: [key]: not a number")
local names = {
	code = 0x8A730C174052,
	header = 0xBA099677AC20,
	size = sizeNames,
	write = writeNames,
	read = readNames,
}
local body = buffer.create(11)
assert(names.write(body, 0, {
	[1.5] = 1,
}, 2, 1) == 11)
buffer.writeu8(body, 9, 0x7f)
assert((select(2, names.read(body, 0, 1))) == "[key]: not a number")
-- An item that Roblox may add, in a union of only some.
local late = setmetatable({
	Value = 65536 + 256,
	Name = "Wood",
}, {
	__tostring = function()
		return "Enum.Material.Late"
	end,
})
fails(function()
	return bloodmoon.toBuffer(late, 0x72A93B7E12B6, 2, writeTwo)
end, "Enum.Material.Late needs a newer version of Bloodmoon")
-- As deep as it may be, for all that count it.
local chainOf = function(links)
	local link = {
		on = false,
	}
	do
		local i = 1
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < links) then
				break
			end
			link = {
				on = false,
				next = link,
			}
		end
	end
	return link
end
local links = {
	code = 0x04B56B27867A,
	header = 0xE1828C9A016F,
	size = sizeLink,
	write = writeLink,
	read = readLink,
}
local room = buffer.create(2000)
local deepest = chainOf(1000)
assert(serialization.size(links, deepest) == 1000 and links.write(room, 0, deepest, 2, 1) == 1000 and (links.read(room, 0, 1)) == 1000)
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer(deepest, 0xE1828C9A016F, sizeLink, writeLink), 0xE1828C9A016F, readLink).next ~= nil)
local deeper = chainOf(1001)
fails(function()
	return serialization.size(links, deeper)
end, "Link: more than 1000 inside each other")
fails(function()
	return links.write(room, 0, deeper, 2, 1)
end, "Link: more than 1000 inside each other")
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer({
	link = deepest,
}, 0x98FDD9C5DECE, sizeHolder, writeHolder), 0x98FDD9C5DECE, readHolder).link.next ~= nil)
fails(function()
	return bloodmoon.toBuffer({
		link = deeper,
	}, 0x98FDD9C5DECE, sizeHolder, writeHolder)
end, "Link: more than 1000 inside each other")
-- A limit on the outermost one alone makes it no deeper.
local chained = function(count)
	local chain = {
		n = 1,
	}
	do
		local i = 1
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < count) then
				break
			end
			chain = {
				n = 1,
				next = chain,
			}
		end
	end
	return chain
end
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer(chained(1000), 0xA9FA46F92497, sizeLowChain, writeLowChain), 0xA9FA46F92497, readChain).next ~= nil)
fails(function()
	return bloodmoon.toBuffer(chained(1001), 0xA9FA46F92497, sizeLowChain, writeLowChain)
end, "more than 1000 inside each other")
fails(function()
	return bloodmoon.toBuffer(chained(1001), 0xA9FA46F92497, sizeChain, writeChain)
end, "more than 1000 inside each other")
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer({
	on = true,
	n = 3,
	next = deepest,
}, 0x84EA5CFD2953, sizeLowLink, writeLowLink), 0x84EA5CFD2953, readLowLink).next ~= nil)
-- A type that holds a list of itself with a limit, asked for from its list first.
local branches = {
	code = 0xEAD27D8F5471,
	header = 0x6F3C936D5B8C,
	size = sizeBranches,
	write = writeBranches,
	read = readBranches,
}
local forest = { {
	n = 1,
	children = { {
		n = 2,
		children = {},
	} },
} }
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer(forest, branches.header, branches.size, branches.write), branches.header, branches.read)[1].children[1].n == 2)
fails(function()
	return bloodmoon.toBuffer({ {
		n = 1,
		children = { forest[1], forest[1], forest[1], forest[1] },
	} }, branches.header, branches.size, branches.write)
end, "children: 4 entries are more than 3")
-- A boolean that is not there is not `false`: from an old table, and where TypeScript has one name for `1` and `"1"`.
fails(function()
	return bloodmoon.toBuffer({
		n = 1,
	}, 0xFC5DEA28BADE, 2, writeMuted)
end, "muted: nil is not a boolean")
fails(function()
	return bloodmoon.toBuffer({
		[1] = true,
	}, 0xE8ECA16EAF22, 1, writeValue3)
end, "nil is not a boolean")
fails(function()
	return bloodmoon.toBuffer({
		[1] = true,
	}, 0x2266A335FE28, sizeMarks, writeMarks)
end, "1 is the key here, and that of the type is '1'")
fails(function()
	return bloodmoon.toBuffer({
		["2"] = 7,
	}, 0x2266A335FE28, sizeMarks, writeMarks)
end, "'2' is the key here, and that of the type is 2")
local marks = bloodmoon.fromBuffer(bloodmoon.toBuffer({
	["1"] = true,
	[2] = 7,
}, 0x2266A335FE28, sizeMarks, writeMarks), 0x2266A335FE28, readMarks)
assert(marks["1"] == true and marks[2] == 7)
assert(not bloodmoon.fromBuffer(bloodmoon.toBuffer({
	n = 1,
	muted = false,
}, 0xFC5DEA28BADE, 2, writeMuted), 0xFC5DEA28BADE, readMuted).muted)
-- What is skipped is written as well, in a buffer that had something else in it.
local used = buffer.create(3)
buffer.fill(used, 0, 0x55)
assert(({
	code = 0xC043F620D1D5,
	header = 0xE8C316E45807,
	size = sizeValue3,
	write = writeValue4,
	read = readValue2,
}).write(used, 0, { "a", "a" }, 2, 1) == 3)
assert(buffer.tostring(used) == "\x02\0\0")
-- Lists inside lists that each claim all the bytes there are.
local piles = {
	code = 0x04E0935B478D,
	header = 0x34771DBCE67F,
	size = sizePile,
	write = writePile,
	read = readPile,
}
local claims = buffer.create(8192)
for i = 0, 899 do
	buffer.writeu8(claims, i * 6 + 1, 255)
	buffer.writeu32(claims, i * 6 + 2, 1000)
end
local before = gcinfo()
assert((piles.read(claims, 0, 1)) == nil)
assert(gcinfo() - before < 1000, "a table for entries that are not there")
local layers = buffer.create(8192)
for i = 0, 15 do
	buffer.writeu8(layers, i * 5, 255)
	buffer.writeu32(layers, i * 5 + 1, 8192 - i * 5 - 5)
end
buffer.fill(layers, 80, 255, 5)
local sooner = gcinfo()
assert((({
	code = 0x3612C48F1F37,
	header = 0xBF2D167646A9,
	size = sizeDeep,
	write = writeDeep,
	read = readDeep,
}).read(layers, 0, 1)) == nil)
assert(gcinfo() - sooner < 200, "a table for entries that are not there, in lists that end")
return nil
