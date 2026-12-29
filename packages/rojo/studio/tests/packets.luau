-- Packets made by hand, as `docs/studio.md` says they are.
local roblox = require("@lune/roblox")
local serde = require("@lune/serde")

local packets = {}

-- `nodes` are as in a packet, but `code` is the code of a script itself, and `values` is the table of its properties, with
-- those under `loose` in its folder `Values`. `as` is the class of the instance in the model.
function packets.pack(number: number, nodes: { any }, removed: { string }?, more: { [string]: any }?): string
	local bytes = {}
	local length = 0
	local function put(text)
		table.insert(bytes, text)
		length += #text
		return { length - #text, #text }
	end
	local model = {}
	local list = {}
	for _, node in nodes do
		node = table.clone(node)
		if node.code then
			node.source = put(node.code)
			node.code = nil
		end
		if node.values or node.loose or node.attributes or node.tags then
			local instance = roblox.Instance.new(node.as or node.class)
			instance.Name = node.id
			node.set = node.set or {}
			for name, value in node.values or {} do
				instance[name] = value
				table.insert(node.set, name)
			end
			if node.attributes then
				for name, value in node.attributes do
					instance:SetAttribute(name, value)
				end
				table.insert(node.set, "Attributes")
			end
			if node.tags then
				for _, tag in node.tags do
					instance:AddTag(tag)
				end
				table.insert(node.set, "Tags")
			end
			if node.loose then
				local folder = roblox.Instance.new("Folder")
				folder.Name = "Values"
				for name, value in node.loose do
					folder:SetAttribute(name, value)
					table.insert(node.set, name)
				end
				folder.Parent = instance
			end
			node.values, node.loose, node.attributes, node.tags, node.as = nil, nil, nil, nil, nil
			table.insert(model, instance)
		end
		table.insert(list, node)
	end
	local json: any = { number = number, removed = removed or {}, nodes = list }
	if #model > 0 then
		json.model = put(roblox.serializeModel(model))
	end
	for name, value in more or {} do
		json[name] = value
	end
	local text = serde.encode("json", json)
	return string.pack("<I4", #text) .. text .. table.concat(bytes)
end

-- The nodes of a whole tree, from tables with their children in `[1]`, `[2]`, ... Ids are given in order, from 1, where
-- there is none.
function packets.tree(root: any): { any }
	local nodes = {}
	local last = 0
	local function add(node, parent)
		local own = { new = true, parent = parent }
		for name, value in node do
			if type(name) == "string" then
				own[name] = value
			end
		end
		last += 1
		own.id = own.id or tostring(last)
		own.name = own.name or own.class
		table.insert(nodes, own)
		for _, child in ipairs(node) do
			add(child, own.id)
		end
	end
	add(root, nil)
	return nodes
end

return packets
