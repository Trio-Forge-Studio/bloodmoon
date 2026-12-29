-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
local sizeA, sizeB, writeA, writeB, sizeChain, writeChain
local function writeOne(out, at, one, level)
	local n = one.n
	if n % 1 ~= 0 or n < 0 or n > 255 then
		error(`n: {n} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, n)
	return at + 1
end
function sizeB(b, level, depth)
	if depth > 1000 then
		error("B: more than 1000 inside each other", level)
	end
	local a = b.a
	return 1 + (if a == nil then 0 else sizeA(a, level + 1, depth + 1))
end
function sizeA(a, level, depth)
	if depth > 1000 then
		error("A: more than 1000 inside each other", level)
	end
	local b = a.b
	return 2 + (if b == nil then 0 else sizeB(b, level + 1, depth + 1))
end
function writeB(out, at, b, level, depth)
	if depth > 1000 then
		error("B: more than 1000 inside each other", level)
	end
	local a = b.a
	buffer.writeu8(out, at, if a == nil then 0 else 1)
	at += 1
	if a ~= nil then
		at = writeA(out, at, a, level + 1, depth + 1)
	end
	return at
end
function writeA(out, at, a, level, depth)
	if depth > 1000 then
		error("A: more than 1000 inside each other", level)
	end
	local b, n = a.b, a.n
	if n % 1 ~= 0 or n < 0 or n > 255 then
		error(`A.n: {n} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, if b == nil then 0 else 1)
	buffer.writeu8(out, at + 1, n)
	at += 2
	if b ~= nil then
		at = writeB(out, at, b, level + 1, depth + 1)
	end
	return at
end
function sizeChain(chain, level, depth)
	if depth > 1000 then
		error("Chain: more than 1000 inside each other", level)
	end
	local next = chain.next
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
local function sizeHolder(holder, level)
	local chain = holder.chain
	return 1 + (if chain == nil then 0 else sizeChain(chain, level + 1, 1))
end
local function writeHolder(out, at, holder, level)
	local chain = holder.chain
	buffer.writeu8(out, at, if chain == nil then 0 else 1)
	at += 1
	if chain ~= nil then
		at = writeChain(out, at, chain, level + 1, 1)
	end
	return at
end
local function sizeValue(value, level)
	local size = 0
	for i = 1, #value do
		local chain = value[i]
		size += sizeChain(chain, level + 1, 1)
	end
	return size + (if #value < 255 then 1 else 5)
end
local function writeValue(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local chain = value[i]
		at = writeChain(out, at, chain, level + 1, 1)
	end
	return at
end
-- The error of a value that does not fit names the line of the author, however small the functions are that find it. Luau puts
-- such functions into their caller when it optimizes: `packages/library/run.mjs` runs this at level 1 and at level 2.
local line = 0
local function refuses(run, why)
	local ok, said = pcall(run)
	local whole = `:{line + 1}: {why}`
	assert(not ok and string.sub(tostring(said), -#whole) == whole, `{said}, and not {whole}`)
end
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer({
		n = 256,
	}, 0xEEE0161E6601, 1, writeOne)
end, "n: 256 does not fit in u8")
-- Two that hold each other. The functions of `B` are the smallest there can be.
local wrong = {
	n = 256,
}
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer({
		n = 1,
		b = {
			a = wrong,
		},
	}, 0x6BA1B9EEDF95, sizeA, writeA)
end, "A.n: 256 does not fit in u8")
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer({
		n = 1,
		b = {
			a = {
				n = 1,
				b = {
					a = wrong,
				},
			},
		},
	}, 0x6BA1B9EEDF95, sizeA, writeA)
end, "A.n: 256 does not fit in u8")
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer({
		a = wrong,
	}, 0x116FE44134C2, sizeB, writeB)
end, "A.n: 256 does not fit in u8")
-- What tells the size is the first to see one that never ends.
local endless = {}
endless.a = {
	n = 1,
	b = endless,
}
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer(endless, 0x116FE44134C2, sizeB, writeB)
end, "B: more than 1000 inside each other")
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer(endless.a, 0x6BA1B9EEDF95, sizeA, writeA)
end, "A: more than 1000 inside each other")
-- One that holds itself, alone and in another one.
local chain = {
	n = 1,
	next = {
		n = 1,
		next = {
			n = 256,
		},
	},
}
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer(chain, 0xA9FA46F92497, sizeChain, writeChain)
end, "Chain.n: 256 does not fit in u8")
local round = {
	n = 1,
}
round.next = round
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer(round, 0xA9FA46F92497, sizeChain, writeChain)
end, "Chain: more than 1000 inside each other")
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer({
		chain = {
			n = 256,
		},
	}, 0x7EA526BD093B, sizeHolder, writeHolder)
end, "Chain.n: 256 does not fit in u8")
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer({ {
		n = 1,
	}, {
		n = 256,
	} }, 0xBD94EA01197E, sizeValue, writeValue)
end, "Chain.n: 256 does not fit in u8")
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.toBuffer({
		chain = round,
	}, 0x7EA526BD093B, sizeHolder, writeHolder)
end, "Chain: more than 1000 inside each other")
return nil
