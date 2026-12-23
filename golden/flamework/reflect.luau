-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Classes described without decorators.
-- @metadata reflect identifier flamework:implements
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Tree
do
	Tree = setmetatable({}, {
		__tostring = function()
			return "Tree"
		end,
	})
	Tree.__index = Tree
	function Tree.new(...)
		local self = setmetatable({}, Tree)
		return self:constructor(...) or self
	end
	function Tree:constructor()
		self.size = 3
	end
	function Tree:act(count, name)
		return count > self.size and name ~= nil
	end
	do
		-- (Flamework) Tree metadata
		Reflect.defineMetadata(Tree, "identifier", "reflect@Tree")
		Reflect.defineMetadata(Tree, "flamework:implements", { "reflect@Described" })
		-- (Flamework) Tree.size metadata
		Reflect.defineMetadata(Tree, "flamework:type", "$p:number", "size")
		-- (Flamework) Tree.act metadata
		Reflect.defineMetadata(Tree, "flamework:return_type", "$p:boolean", "act")
		Reflect.defineMetadata(Tree, "flamework:return_guard", t.boolean, "act")
		Reflect.defineMetadata(Tree, "flamework:parameter_guards", { t.number, t.optional(t.string) }, "act")
	end
end
-- @metadata reflect flamework:parameters flamework:parameter_names flamework:parameter_guards
local Leaf
do
	Leaf = setmetatable({}, {
		__tostring = function()
			return "Leaf"
		end,
	})
	Leaf.__index = Leaf
	function Leaf.new(...)
		local self = setmetatable({}, Leaf)
		return self:constructor(...) or self
	end
	function Leaf:constructor(tree, _param, kind)
		local size = _param.size
		if kind == nil then
			kind = "a"
		end
		self.tree = tree
		self.kind = kind
		print(size)
	end
	do
		-- (Flamework) Leaf metadata
		Reflect.defineMetadata(Leaf, "flamework:parameters", { "reflect@Described", "reflect@Size", "$p:string" })
		Reflect.defineMetadata(Leaf, "flamework:parameter_names", { "tree", "_binding_", "kind" })
		Reflect.defineMetadata(Leaf, "flamework:parameter_guards", { t.interface({
			act = t.callback,
			size = t.number,
		}), t.interface({
			size = t.number,
		}), t.string })
	end
end
-- @metadata reflect * ~identifier
local Every
do
	Every = setmetatable({}, {
		__tostring = function()
			return "Every"
		end,
	})
	Every.__index = Every
	function Every.new(...)
		local self = setmetatable({}, Every)
		return self:constructor(...) or self
	end
	function Every:constructor()
		self.list = {}
		self.size = Leaf.new(Tree.new(), {
			size = 1,
		})
	end
	do
		-- (Flamework) Every.list metadata
		Reflect.defineMetadata(Every, "flamework:guard", t.array(t.string), "list")
		-- (Flamework) Every.size metadata
		Reflect.defineMetadata(Every, "flamework:type", "reflect@Leaf", "size")
	end
end
-- @metadata reflect
local Nothing
do
	Nothing = setmetatable({}, {
		__tostring = function()
			return "Nothing"
		end,
	})
	Nothing.__index = Nothing
	function Nothing.new(...)
		local self = setmetatable({}, Nothing)
		return self:constructor(...) or self
	end
	function Nothing:constructor()
		self.a = 1
	end
	do
	end
end
-- @metadata identifier
local Unasked
do
	Unasked = setmetatable({}, {
		__tostring = function()
			return "Unasked"
		end,
	})
	Unasked.__index = Unasked
	function Unasked.new(...)
		local self = setmetatable({}, Unasked)
		return self:constructor(...) or self
	end
	function Unasked:constructor()
	end
end
print(Leaf.new(Tree.new(), {
	size = 1,
}).kind, Nothing.new().a, Unasked.new())
return nil
