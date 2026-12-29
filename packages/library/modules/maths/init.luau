-- The source of `bloodmoon/maths`. It only declares functions, as every module of the library:
-- a game gets those it uses, and those they call. After a change, run `node packages/library/write.mjs`.

local function roundTo(value: number, step: number): number
	if not (step > 0 and step < math.huge) then
		if step == 0 then
			return value
		end
		error(`roundTo: the step cannot be {step}`, 2)
	end
	local count = value / step
	local size = math.abs(count)
	if size >= 4503599627370496 then
		-- So far out, numbers are no closer together than the steps.
		return value
	elseif size < 1099511627776 then
		-- 1.005 is held as a little less, and is still meant as a half of 0.01.
		count += count * 2 ^ -50
	end
	count = math.round(count)
	-- 3 * 0.1 is 0.30000000000000004, and 3 * 100000 / 1000000 is 0.3. Adding 0 makes 0 of -0.
	local millionths = math.round(step * 1000000)
	local product = count * millionths
	if millionths / 1000000 == step and math.abs(product) <= 9007199254740992 then
		return product / 1000000 + 0
	end
	return count * step + 0
end

local function moveTowards(from: number, to: number, most: number): number
	if not (most >= 0) then
		error(`moveTowards: it cannot go {most} far`, 2)
	end
	local way = to - from
	if math.abs(way) <= most then
		return to
	end
	return if way > 0 then from + most else from - most
end

-- `moveTowards` for a Vector3 or a Vector2.
local function moveTowardsVector(from: any, to: any, most: number): any
	if not (most >= 0) then
		error(`moveTowards: it cannot go {most} far`, 2)
	end
	local way = to - from
	local distance = way.Magnitude
	if distance <= most then
		return to
	end
	return from + way * (most / distance)
end

-- A Vector3 and a Vector2 have the same operators as a number.
local function damp(from: any, to: any, halfLife: number, dt: number): any
	if not (dt > 0 and halfLife > 0) then
		if dt == 0 then
			return from
		elseif dt > 0 and halfLife == 0 then
			return to
		end
		error(`damp: the half-life cannot be {halfLife} and the time {dt}`, 2)
	end
	return to + (from - to) * 0.5 ^ (dt / halfLife)
end

-- `damp` for a CFrame, which turns the short way round.
local function dampCFrame(from: CFrame, to: CFrame, halfLife: number, dt: number): CFrame
	if not (dt > 0 and halfLife > 0) then
		if dt == 0 then
			return from
		elseif dt > 0 and halfLife == 0 then
			return to
		end
		error(`damp: the half-life cannot be {halfLife} and the time {dt}`, 2)
	end
	return from:Lerp(to, 1 - 0.5 ^ (dt / halfLife))
end
