-- Reads a buffer from the text of its type alone, that of `Shapes.layout` in `lower/buffer_layout.blood`: `{coins:u16;items:[string]}`.
--
-- This holds that the text says all that the bytes need. Saves outlive the type they were packed from, and are to be read
-- later by the text that belongs to their code. Something that is missing in it could not be put in then: that would change
-- the codes. So when a value cannot be read here, repair the text, not this file, and only before `toBuffer` is released.
--
-- It is a test and nothing else: `packages/library/run.mjs` gives it to the fixtures `tests/fixtures/kit/buffers_kept*`, and no game gets it. It knows
-- the format 1, checks no limits, and is written after docs/library.md and not after the compiler, so that both must be right.

local roblox = require("@lune/roblox")

local SIZES = {
	u8 = 1, i8 = 1, u16 = 2, i16 = 2, u32 = 4, i32 = 4, f32 = 4, f64 = 8,
	Vector2 = 8, Vector3 = 12, Color3 = 12, UDim = 8, UDim2 = 16, NumberRange = 8, CFrame = 24,
}

-- FNV-1a of 64 bits, in four parts of 16 from the lowest on, and the highest part folded into the lowest.
local function codeOf(text)
	local a, b, c, d = 0x2325, 0x8422, 0x9CE4, 0xCBF2
	for i = 1, #text do
		a = bit32.bxor(a, string.byte(text, i))
		-- Times 0x100000001B3: 0x1B3 in the lowest part, and 0x100 in the third.
		local a2 = a * 0x1B3
		local b2 = b * 0x1B3 + a2 // 65536
		local c2 = c * 0x1B3 + a * 0x100 + b2 // 65536
		local d2 = d * 0x1B3 + b * 0x100 + c2 // 65536
		a, b, c, d = a2 % 65536, b2 % 65536, c2 % 65536, d2 % 65536
	end
	return bit32.bxor(a, d) + b * 65536 + c * 4294967296
end

-- The text as a tree. A `ref` leads to the node with its number, which may not be read to its end yet.
local function parsed(text)
	local at = 1
	local numbered = {}
	local anyOf

	local function eat(sign)
		if string.sub(text, at, at + #sign - 1) ~= sign then return false end
		at += #sign
		return true
	end
	local function need(sign) assert(eat(sign), `no {sign} at {at} of {text}`) end
	local function match(pattern)
		local found = string.match(text, `^{pattern}`, at)
		if found then at += #found end
		return found
	end
	local function literal()
		if eat("'") then
			local out = {}
			while not eat("'") do
				eat("\\")
				assert(at <= #text, `a string without an end in {text}`)
				table.insert(out, string.sub(text, at, at))
				at += 1
			end
			return table.concat(out)
		end
		if eat("true") then return true end
		if eat("false") then return false end
		local number = match("%-?%d+%.?%d*e[%+%-]%d+") or match("%-?%d+%.?%d*")
		assert(number, `no literal at {at} of {text}`)
		return tonumber(number)
	end
	local function literals()
		local all = {}
		repeat table.insert(all, literal()) until not eat("|")
		return all
	end
	-- What `one` reads, with `;` between, up to `close`.
	local function many(close, one)
		local all = {}
		if eat(close) then return all end
		repeat table.insert(all, one()) until not eat(";")
		need(close)
		return all
	end

	local function plain()
		if eat("[") then
			local of = anyOf()
			need("]")
			return { kind = "list", of = of }
		elseif eat("(") then
			return { kind = "tuple", items = many(")", anyOf) }
		elseif eat("{") then
			return { kind = "object", fields = many("}", function()
				local key = match("[%a_][%w_]*") or literal()
				local isOptional = eat("?")
				need(":")
				local of = anyOf()
				return { key = key, of = if isOptional then { kind = "optional", of = of } else of }
			end) }
		elseif eat("map<") then
			local key = anyOf()
			need(";")
			local value = anyOf()
			need(">")
			return { kind = "map", key = key, value = value }
		elseif eat("set<") then
			local of = anyOf()
			need(">")
			return { kind = "set", of = of }
		elseif eat("either<") then
			return { kind = "either", items = many(">", anyOf) }
		elseif eat("by ") then
			local tag = literal()
			need("<")
			return { kind = "tagged", tag = tag, cases = many(">", function()
				local values = literals()
				need("=")
				return { values = values, of = anyOf() }
			end) }
		elseif eat("Enum.") then
			return { kind = "enum", name = match("%w+"), size = if eat(":4") then 4 else 2 }
		end
		for _, name in { "string", "boolean", "buffer", "undefined" } do
			if eat(name) then return { kind = name } end
		end
		-- `UDim2` before `UDim`.
		local start = at
		local name = match("%a%w*")
		if name and SIZES[name] then return { kind = "fixed", name = name, size = SIZES[name] } end
		at = start
		local values = literals()
		return { kind = "choice", values = values, size = if #values == 1 then nil elseif #values > 255 then 2 else 1 }
	end
	function anyOf()
		local node
		if eat("@") then
			node = { kind = "ref", to = assert(numbered[match("%d+")], `a number that is nowhere in {text}`) }
		elseif eat("#") then
			-- Those inside may lead back to it before it is whole.
			node = { holdsItself = true }
			numbered[match("%d+")] = node
			need("=")
			for key, value in plain() do node[key] = value end
		else
			node = plain()
		end
		return if eat("?") then { kind = "optional", of = node } else node
	end

	local whole = anyOf()
	assert(at == #text + 1, `more than a type at {at} of {text}`)
	return whole
end

local function readFixed(data, at, node)
	local function f32(i) return buffer.readf32(data, at + 4 * i) end
	local function i32(i) return buffer.readi32(data, at + 4 * i) end
	local name = node.name
	if node.kind == "enum" then
		local value = if node.size == 4 then buffer.readu32(data, at) else buffer.readu16(data, at)
		return assert(roblox.Enum[name]:FromValue(value), `Enum.{name} has no {value}`)
	elseif node.kind == "choice" then
		return node.values[if node.size == 2 then buffer.readu16(data, at) else buffer.readu8(data, at)]
	elseif name == "Vector2" or name == "NumberRange" then
		return roblox[name].new(f32(0), f32(1))
	elseif name == "Vector3" or name == "Color3" then
		return roblox[name].new(f32(0), f32(1), f32(2))
	elseif name == "UDim" then
		return roblox.UDim.new(f32(0), i32(1))
	elseif name == "UDim2" then
		return roblox.UDim2.new(f32(0), i32(1), f32(2), i32(3))
	elseif name == "CFrame" then
		-- The axis is as long as the angle.
		local turn = roblox.Vector3.new(f32(3), f32(4), f32(5))
		local place = roblox.CFrame.new(f32(0), f32(1), f32(2))
		return if turn.Magnitude == 0 then place else place * roblox.CFrame.fromAxisAngle(turn.Unit, turn.Magnitude)
	end
	return (buffer :: any)[`read{name}`](data, at)
end

local readOpen

-- A value with all that is always inside it: the bits, then what has a fixed size, then the rest. Returns where it ended, and the value.
local function readBlock(data, at, root)
	local held = {}
	local bits = 0
	local booleans, fixed, rest = {}, {}, {}
	local function add(node, into, key, isRoot)
		local there = nil
		if node.kind == "optional" then
			node = node.of
			there = bits
		end
		if node.kind == "ref" then node = node.to end
		if node.kind == "undefined" then return end
		if there then bits += 1 end
		local part = { into = into, key = key, node = node, there = there, bit = bits }
		if node.kind == "boolean" then
			bits += 1
			table.insert(booleans, part)
		elseif there or (node.holdsItself and not isRoot) then
			table.insert(rest, part)
		elseif node.kind == "choice" and #node.values == 1 then
			into[key] = node.values[1]
		elseif node.kind == "object" then
			into[key] = {}
			for _, field in node.fields do add(field.of, into[key], field.key) end
		elseif node.kind == "tuple" then
			into[key] = {}
			for i, item in node.items do add(item, into[key], i) end
		else
			table.insert(if node.size then fixed else rest, part)
		end
	end
	add(root, held, "value", true)

	local flags = at
	at += math.ceil(bits / 8)
	local function isSet(bit) return bit32.btest(buffer.readu8(data, flags + bit // 8), bit32.lshift(1, bit % 8)) end
	for _, part in booleans do
		if not part.there or isSet(part.there) then part.into[part.key] = isSet(part.bit) end
	end
	for _, part in fixed do
		part.into[part.key] = readFixed(data, at, part.node)
		at += part.node.size
	end
	for _, part in rest do
		if part.there and not isSet(part.there) then continue end
		at, part.into[part.key] = readOpen(data, at, part.node)
	end
	return at, held.value
end

local function readCount(data, at)
	local count = buffer.readu8(data, at)
	if count < 255 then return at + 1, count end
	return at + 5, buffer.readu32(data, at + 1)
end

function readOpen(data, at, node)
	local count, value
	if node.kind == "string" then
		at, count = readCount(data, at)
		return at + count, buffer.readstring(data, at, count)
	elseif node.kind == "buffer" then
		at, count = readCount(data, at)
		return at + count, buffer.fromstring(buffer.readstring(data, at, count))
	elseif node.kind == "list" or node.kind == "set" or node.kind == "map" then
		local all = {}
		at, count = readCount(data, at)
		for i = 1, count do
			local start, key = at, nil
			if node.kind == "map" then at, key = readBlock(data, at, node.key) end
			at, value = readBlock(data, at, if node.kind == "map" then node.value else node.of)
			-- An entry with nothing to write takes a byte.
			if at == start then at += 1 end
			if node.kind == "list" then all[i] = value elseif node.kind == "set" then all[value] = true else all[key] = value end
		end
		return at, all
	elseif node.kind == "tagged" then
		local isWide = #node.cases > 255
		local case = node.cases[if isWide then buffer.readu16(data, at) else buffer.readu8(data, at)]
		at, value = readBlock(data, at + (if isWide then 2 else 1), case.of)
		-- The number says already which one it is, unless there are several.
		if #case.values == 1 then value[node.tag] = case.values[1] end
		return at, value
	elseif node.kind == "either" then
		return readBlock(data, at + 1, node.items[buffer.readu8(data, at)])
	end
	-- It is only here because it may be missing or holds itself, so it has bits of its own.
	return readBlock(data, at, node)
end

-- Where `read` is not `packed`, or nothing.
local function difference(read, packed, path)
	local kind = typeof(packed)
	if typeof(read) ~= kind then return `{path} is a {typeof(read)}, not a {kind}` end
	if kind == "table" then
		for key, value in packed do
			local found = difference(read[key], value, `{path}.{key}`)
			if found then return found end
		end
		for key in read do
			if packed[key] == nil then return `{path}.{key} is there` end
		end
		return nil
	elseif kind == "buffer" then
		return if buffer.tostring(read) == buffer.tostring(packed) then nil else `{path} has other bytes`
	elseif kind == "CFrame" then
		if read.Position ~= packed.Position then return `{path} is at {read.Position}, not {packed.Position}` end
		local wanted = { packed:GetComponents() }
		-- About a ten thousandth of a degree, as docs/library.md says.
		for i, part in { read:GetComponents() } do
			if math.abs(part - wanted[i]) > math.rad(0.0001) then return `{path} is turned as {read}, not {packed}` end
		end
		return nil
	end
	return if read == packed then nil else `{path} is {read}, not {packed}`
end

-- `text` has to belong to the code in `data`, and to give `value` from it, up to its last byte.
return function(data, text, value)
	assert(buffer.readu8(data, 0) == 1, "another format")
	local code, wanted = buffer.readu32(data, 1) + buffer.readu16(data, 5) * 4294967296, codeOf(text)
	assert(code == wanted, string.format("the code is 0x%012X, and that of %s is 0x%012X", code, text, wanted))
	local at, read = readBlock(data, 7, parsed(text))
	assert(at == buffer.len(data), `read {at} of {buffer.len(data)} bytes as {text}`)
	local wrong = difference(read, value, "it")
	assert(not wrong, `{wrong}: {text}`)
end
