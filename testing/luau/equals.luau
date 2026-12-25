-- When two values are equal, as Jest on Roblox decides it: `undefined` is `nil`, so a field that is
-- `undefined` is no field; a class counts only for `toStrictEqual`; a value of Roblox is compared with `==`.

-- `{}` is an empty array and an empty object at once. One with holes is not an array.
local function is_list(value): boolean
	local length = #value
	if length == 0 then
		return next(value) == nil
	end
	local count = 0
	for key in next, value do
		if type(key) ~= "number" or key < 1 or key > length or key % 1 ~= 0 then
			return false
		end
		count += 1
	end
	return count == length
end

-- JavaScript's Object.is: NaN is itself, and 0 is not -0.
local function is(a, b): boolean
	if a == b then
		return a ~= 0 or type(a) ~= "number" or 1 / a == 1 / b
	end
	return a ~= a and b ~= b
end

local function index(value, key)
	return value[key]
end

local function instance_of(value, class): boolean
	if type(value) ~= "table" or type(class) ~= "table" then
		return false
	end
	local seen = {}
	local meta = getmetatable(value)
	while type(meta) == "table" and not seen[meta] do
		seen[meta] = true
		local parent = rawget(meta, "__index")
		if meta == class or parent == class then
			return true
		end
		-- A class is its own `__index`; what it extends is the `__index` of its metatable.
		meta = if type(parent) == "table" then getmetatable(parent) else nil
	end
	-- A class whose `__index` is a function only shows by its constructor.
	local made, constructor = pcall(index, value, "new")
	return made and constructor ~= nil and constructor == rawget(class, "new")
end

local function make(host)
	local show = require("./show").make(host)
	local typeof, asymmetric = host.typeof, show.asymmetric

	-- A tester answers for the pairs it knows, and nil for the others.
	local function compare(a, b, testers, of_a, of_b): boolean
		local a_decides, b_decides = asymmetric(a), asymmetric(b)
		if a_decides and not b_decides then
			return not not a:asymmetricMatch(b)
		elseif b_decides and not a_decides then
			return not not b:asymmetricMatch(a)
		end
		for _, tester in testers do
			local answer = tester(a, b)
			if answer ~= nil then
				return answer
			end
		end
		if is(a, b) then
			return true
		elseif typeof(a) ~= "table" or typeof(b) ~= "table" then
			return false
		end

		-- Inside a cycle, the two must close it at the same place.
		if of_a[a] ~= nil or of_b[b] ~= nil then
			return of_a[a] == b
		elseif is_list(a) ~= is_list(b) then
			return false
		end
		of_a[a], of_b[b] = b, a
		local count = 0
		for key, value in next, a do
			local other = rawget(b, key)
			if other == nil or not compare(value, other, testers, of_a, of_b) then
				return false
			end
			count += 1
		end
		for _ in next, b do
			count -= 1
		end
		of_a[a], of_b[b] = nil, nil
		return count == 0
	end

	local function equals(a, b, testers): boolean
		return compare(a, b, testers or {}, {}, {})
	end

	-- For `toStrictEqual`: the class has to be the same too.
	local function same_class(a, b): boolean?
		if a == nil or b == nil then
			return nil
		elseif typeof(a) ~= typeof(b) then
			return false
		elseif typeof(a) ~= "table" then
			return nil
		end
		local meta_a, meta_b = getmetatable(a), getmetatable(b)
		if meta_a == meta_b then
			return nil
		elseif type(meta_a) == "table" and type(meta_b) == "table" then
			local class = rawget(meta_a, "__index")
			if class ~= nil and class == rawget(meta_b, "__index") then
				return nil
			end
		end
		return false
	end

	-- What a partial comparison looks into field by field. An array has to be complete.
	local function has_fields(value): boolean
		return typeof(value) == "table" and (next(value) == nil or not is_list(value))
	end

	local function read(value, key)
		local found, content = pcall(index, value, key)
		return if found then content else nil
	end

	-- A tester for which `b` only names some of the fields of `a`. `looks_into` says for which `a`.
	local function partial(looks_into)
		local open = {}
		local function tester(a, b): boolean?
			if not has_fields(b) or not looks_into(a, b) then
				return nil
			end
			for key, wanted in next, b do
				local value = read(a, key)
				if value == nil then
					return false
				end
				-- In a cycle, the rest is compared in full, which ends.
				local cycle = open[wanted]
				if type(wanted) == "table" then
					open[wanted] = true
				end
				local equal = equals(value, wanted, if cycle then {} else { tester })
				if not cycle then
					open[wanted] = nil
				end
				if not equal then
					return false
				end
			end
			return true
		end
		return tester
	end

	local function subset(a, b): boolean?
		return partial(function(value, wanted)
			-- `{}` in what is expected accepts anything, as in Jest.
			return typeof(value) == "table" or next(wanted) == nil
		end)(a, b)
	end

	local function instance_subset(a, b): boolean?
		return partial(function(value)
			return typeof(value) == "Instance"
		end)(a, b)
	end

	-- The part of `value` that `wanted` speaks of, to show without the rest.
	local function part(value, wanted, open)
		if typeof(value) ~= "table" or typeof(wanted) ~= "table" or asymmetric(wanted) then
			return value
		elseif equals(value, wanted, { subset }) then
			return wanted
		elseif open[value] then
			return open[value]
		end
		local result = {}
		if is_list(value) then
			if not is_list(wanted) or #wanted ~= #value then
				return value
			end
		end
		open[value] = result
		for key, content in next, wanted do
			result[key] = part(read(value, key), content, open)
		end
		open[value] = nil
		return if next(result) == nil then value else result
	end

	return {
		equals = equals,
		is = is,
		is_list = is_list,
		instance_of = instance_of,
		read = read,
		same_class = same_class,
		subset = subset,
		instance_subset = instance_subset,
		part = function(value, wanted)
			return part(value, wanted, {})
		end,
	}
end

return { make = make }
