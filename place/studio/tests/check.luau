-- What the tests share.
local check = {}

local function show(value: any): string
	if type(value) ~= "table" then
		return if type(value) == "string" then string.format("%q", value) else tostring(value)
	end
	local names = {}
	for name in value do
		table.insert(names, name)
	end
	table.sort(names, function(a, b)
		return tostring(a) < tostring(b)
	end)
	local parts = {}
	for _, name in names do
		table.insert(parts, `{tostring(name)}={show(value[name])}`)
	end
	return "{" .. table.concat(parts, ", ") .. "}"
end

function check.same(received: any, expected: any, what: string?)
	local a, b = show(received), show(expected)
	if a ~= b then
		error(`{what or "a value"}\n  expected: {b}\n  received: {a}`, 2)
	end
end

function check.has(text: any, part: string)
	if not string.find(tostring(text), part, 1, true) then
		error(`{show(text)}\n  has no {show(part)}`, 2)
	end
end

-- The instances below `at` with class and name, one a line, and the code of scripts.
function check.lines(at: any): string
	local lines = {}
	local function sorted(instance)
		local children = instance:GetChildren()
		table.sort(children, function(a, b)
			return a.Name .. a.ClassName < b.Name .. b.ClassName
		end)
		return children
	end
	local function add(instance, depth)
		local line = string.rep("  ", depth) .. `{instance.ClassName} {instance.Name}`
		if instance:IsA("LuaSourceContainer") then
			line ..= `: {instance.Source}`
		end
		table.insert(lines, line)
		for _, child in sorted(instance) do
			add(child, depth + 1)
		end
	end
	for _, child in sorted(at) do
		add(child, 0)
	end
	return table.concat(lines, "\n")
end

return check
