-- Random: PCG32, with the constants and the ways of seeding and choosing that Luau's `math.random` has. The numbers are those of
-- Roblox: `NextInteger`, `NextNumber`, `NextUnitVector` and `Shuffle` were compared there with five seeds.

local value = require("./value")
local vectors = require("./vector")

local float = value.float
local LIMIT = 2 ^ 32
-- 6364136223846793005 and 105, the numbers of PCG32, in two halves of 32 bits.
local MULTIPLY_HIGH, MULTIPLY_LOW = 0x5851F42D, 0x4C957F2D
local INCREASE = 105

type State = { high: number, low: number }

-- The whole product of two numbers of 32 bits, as its upper and lower half.
local function product(a: number, b: number): (number, number)
	local a_high, a_low = a // 65536, a % 65536
	local b_high, b_low = b // 65536, b % 65536
	local low = a_low * b_low
	local middle = a_high * b_low + low // 65536
	local other = a_low * b_high + middle % 65536
	return a_high * b_high + middle // 65536 + other // 65536, (other % 65536) * 65536 + low % 65536
end

local function next_bits(state: State): number
	local high, low = state.high, state.low
	local carry, new_low = product(low, MULTIPLY_LOW)
	new_low += INCREASE
	carry += new_low // LIMIT
	local _, cross_a = product(high, MULTIPLY_LOW)
	local _, cross_b = product(low, MULTIPLY_HIGH)
	state.low = new_low % LIMIT
	state.high = (carry + cross_a + cross_b) % LIMIT

	-- uint32(((old >> 18) ^ old) >> 27), turned right by the five upper bits of the old state.
	local mixed_low = bit32.bxor(bit32.bor(bit32.rshift(low, 18), bit32.lshift(high, 14)), low)
	local mixed_high = bit32.bxor(bit32.rshift(high, 18), high)
	local shifted = bit32.bor(bit32.rshift(mixed_low, 27), bit32.lshift(mixed_high, 5))
	return bit32.rrotate(shifted, bit32.rshift(high, 27))
end

local function seeded(seed: number): State
	local state = { high = 0, low = 0 }
	next_bits(state)
	-- A negative seed is taken as a number of 64 bits with a sign.
	local low = state.low + seed % LIMIT
	state.high = (state.high + math.floor(seed / LIMIT) + low // LIMIT) % LIMIT
	state.low = low % LIMIT
	next_bits(state)
	return state
end

local function fraction(state: State): number
	local low = next_bits(state)
	local high = next_bits(state)
	return (high + low / LIMIT) / LIMIT
end

local function integer(state: State, low: number, high: number): number
	local span = high - low + 1
	if span == LIMIT then
		return low + next_bits(state)
	elseif span < LIMIT then
		-- The upper half of the product is the even choice of one of `span`.
		return low + (product(next_bits(state), span))
	end
	-- The same with 64 bits, but Roblox adds up the parts of the product without what they carry over.
	local below = next_bits(state)
	local above = next_bits(state)
	local whole, rest = span // LIMIT, span % LIMIT
	return low + above * whole + (product(above, rest)) + (product(below, whole))
end

local function truncate(given: number): number
	return if given < 0 then math.ceil(given) else math.floor(given)
end

local M: any
local methods = {}

local function state_of(self: any, method: string): State
	return value.expect(self, M, "Random", 1, method)
end

function methods.NextInteger(self: any, low: any, high: any): number
	local state = state_of(self, "NextInteger")
	local a = truncate(value.number(low, 1, "NextInteger"))
	local b = truncate(value.number(high, 2, "NextInteger"))
	return integer(state, math.min(a, b), math.max(a, b))
end

function methods.NextNumber(self: any, low: any, high: any): number
	local state = state_of(self, "NextNumber")
	if low == nil and high == nil then
		return fraction(state)
	end
	local a, b = value.number(low, 1, "NextNumber"), value.number(high, 2, "NextNumber")
	-- The wrong way round it turns them, as `NextInteger` does.
	return math.min(a, b) + math.abs(b - a) * fraction(state)
end

function methods.NextUnitVector(self: any): any
	local state = state_of(self, "NextUnitVector")
	-- Even over the ball: the angle is even, and so is the height. Each step is rounded to 32 bits, as Roblox does.
	local angle = float(float(next_bits(state) / LIMIT) * float(2 * math.pi))
	local height = float(float(next_bits(state) / LIMIT) * 2 - 1)
	local radius = float(math.sqrt(float(1 - float(height * height))))
	return vectors.Vector3.new(radius * float(math.cos(angle)), radius * float(math.sin(angle)), height)
end

function methods.Shuffle(self: any, list: any)
	local state = state_of(self, "Shuffle")
	if type(list) ~= "table" then
		error(`invalid argument #1 to 'Shuffle' (table expected, got {typeof(list)})`, 2)
	end
	local count = #list
	for at = 1, count do
		if rawget(list, at) == nil then
			error("invalid argument #1 to 'Shuffle' (array contains nil)", 2)
		end
	end
	for at = count, 2, -1 do
		local other = integer(state, 1, at)
		list[at], list[other] = list[other], list[at]
	end
end

function methods.Clone(self: any): any
	return value.new(M, table.clone(state_of(self, "Clone")))
end

M = value.define("Random", {
	get = {},
	methods = methods,
	tostring = function(): string
		return "Random"
	end,
})

-- One without a seed gets the next of a fixed row, so that a run of the tests can be repeated.
return function(): any
	local unseeded = 0
	return value.library("Random", {
		new = function(seed: any): any
			if seed == nil then
				unseeded += 1
				return value.new(M, seeded(unseeded * 7919))
			end
			local number = truncate(value.number(seed, 1, "new"))
			return value.new(M, seeded(if math.abs(number) <= 9007199254740991 then number else 0))
		end,
	})
end
