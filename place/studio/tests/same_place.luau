-- Whether two places are the same: the one the plugin keeps, and the one that `bloodmoon pack` makes.
local roblox = require("@lune/roblox")

local database = roblox.getReflectionDatabase()

-- What `pack` leaves out and we send, or that is another way to say what is compared already.
local COMPUTED = {
	-- By `frame_of`.
	["BasePart.Position"] = true, ["BasePart.Rotation"] = true, ["BasePart.Orientation"] = true,
	-- By `different` itself.
	["Instance.Name"] = true, ["Instance.Parent"] = true, ["Instance.ClassName"] = true, ["Instance.Archivable"] = false,
}

-- The properties of a class that can be compared, with those of the classes above it.
local known: { [string]: { string } } = {}
local function properties_of(class: string): { string }
	local list = known[class]
	if list then
		return list
	end
	list = {}
	local at: any = class
	while at do
		local described = database:FindClass(at)
		if not described then
			break
		end
		for name, property in described.Properties do
			local access = property.Scriptability
			if not COMPUTED[`{at}.{name}`] and (access == "ReadWrite" or access == "Read" or access == "Custom") then
				table.insert(list, name)
			end
		end
		at = described.Superclass
	end
	known[class] = list
	return list
end

local function path_of(instance: any): string
	return if instance then instance:GetFullName() else "nil"
end

-- A value as text, a reference by where it leads.
local function text_of(value: any): string
	if typeof(value) == "Instance" then
		return `-> {path_of(value)}`
	elseif typeof(value) == "Vector3" then
		-- Lune gives the `Size` of a part back as 1.199997 when it is set to 1.2.
		return string.format("%.4f, %.4f, %.4f", value.X, value.Y, value.Z)
	elseif typeof(value) == "CFrame" then
		local parts = { value:GetComponents() }
		for i, x in parts do
			-- Without a zero below zero.
			parts[i] = string.format("%.4f", math.round(x * 10000) / 10000 + 0)
		end
		return table.concat(parts, ", ")
	elseif type(value) == "table" then
		local parts = {}
		for name, v in value do
			table.insert(parts, `{tostring(name)}={typeof(v)} {tostring(v)}`)
		end
		table.sort(parts)
		return table.concat(parts, ", ")
	end
	return tostring(value)
end

-- Where a part stands. Lune keeps `Position` and `Orientation` beside the `CFrame`, where Studio turns them into it; a part that was
-- not given them has none.
local function frame_of(part: any): any
	local function given(name: string): any
		local is_there, value = pcall(function()
			return part[name]
		end)
		return if is_there and typeof(value) == "Vector3" then value else nil
	end
	local position, turned = given("Position"), given("Orientation")
	local frame = part.CFrame
	if turned then
		local at = frame.Position
		frame = roblox.CFrame.fromOrientation(math.rad(turned.X), math.rad(turned.Y), math.rad(turned.Z)) + at
	end
	return if position then frame - frame.Position + position else frame
end

local function read(instance: any, name: string): string?
	local can_read, value = pcall(function()
		return if name == "CFrame" and instance:IsA("BasePart") then frame_of(instance) else instance[name]
	end)
	return if can_read then text_of(value) else nil
end

local function tags_of(instance: any): string
	local tags = instance:GetTags()
	table.sort(tags)
	return table.concat(tags, ", ")
end

-- Everything an instance has itself, for telling twins apart.
local function own_text(instance: any): string
	local parts = {}
	for _, name in properties_of(instance.ClassName) do
		local text = read(instance, name)
		if text then
			table.insert(parts, `{name}={text}`)
		end
	end
	table.sort(parts)
	return table.concat(parts, "\n") .. text_of(instance:GetAttributes()) .. tags_of(instance)
end

-- Where `live` is not as `packed`, a line each. What `is_own` says of an instance of `live` is the person's, and may be there.
return function(live: any, packed: any, is_own: (instance: any) -> boolean): { string }
	local list = {}

	local function by_name(parent: any, is_live: boolean): { [string]: { any } }
		local children = {}
		for _, child in parent:GetChildren() do
			if not (is_live and is_own(child)) then
				local key = `{child.ClassName} {child.Name}`
				children[key] = children[key] or {}
				table.insert(children[key], child)
			end
		end
		for _, twins in children do
			if #twins > 1 then
				local texts = {}
				for _, twin in twins do
					texts[twin] = own_text(twin)
				end
				table.sort(twins, function(a, b)
					return texts[a] < texts[b]
				end)
			end
		end
		return children
	end

	local function compare(a: any, b: any)
		if a ~= live then
			for _, name in properties_of(b.ClassName) do
				local now, wanted = read(a, name), read(b, name)
				if now ~= wanted then
					table.insert(list, `{path_of(b)}.{name}: {now} and not {wanted}`)
				end
			end
			if text_of(a:GetAttributes()) ~= text_of(b:GetAttributes()) then
				table.insert(list, `{path_of(b)}: attributes {text_of(a:GetAttributes())} and not {text_of(b:GetAttributes())}`)
			end
			if tags_of(a) ~= tags_of(b) then
				table.insert(list, `{path_of(b)}: tags {tags_of(a)} and not {tags_of(b)}`)
			end
		end
		local there, wanted = by_name(a, true), by_name(b, false)
		for key, children in wanted do
			for i, child in children do
				local own = if there[key] then there[key][i] else nil
				if own then
					compare(own, child)
				else
					table.insert(list, `{path_of(child)} is missing`)
				end
			end
		end
		for key, children in there do
			local count = if wanted[key] then #wanted[key] else 0
			for i = count + 1, #children do
				-- A service is there as soon as somebody has asked for it.
				if a ~= live or #children[i]:GetChildren() > 0 then
					table.insert(list, `{path_of(children[i])} should not be there`)
				end
			end
		end
	end
	compare(live, packed)
	return list
end
