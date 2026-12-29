-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Methods that call themselves on another object, whose return types nobody wrote down.
local Node1
do
	Node1 = setmetatable({}, {
		__tostring = function()
			return "Node1"
		end,
	})
	Node1.__index = Node1
	function Node1.new(...)
		local self = setmetatable({}, Node1)
		return self:constructor(...) or self
	end
	function Node1:constructor()
		self.count = 0
	end
	function Node1:fire()
		self.count += 1
		local _result = self.next
		if _result ~= nil then
			_result:fire()
		end
	end
	function Node1:all()
		local me = self
		if me ~= self then
			me:all()
		end
	end
	function Node1:first()
		self.next:second()
	end
	function Node1:second()
		local _result = self.next
		if _result ~= nil then
			_result = _result.count
		end
		return _result
	end
end
local Watcher
local Watched
do
	Watched = {}
	function Watched:constructor()
		self.by = Watcher.new(self)
		self.seen = 0
	end
	function Watched:fire()
		self.seen += 1
		local _result = self.parent
		if _result ~= nil then
			_result:fire()
		end
	end
end
do
	Watcher = setmetatable({}, {
		__tostring = function()
			return "Watcher"
		end,
	})
	Watcher.__index = Watcher
	function Watcher.new(...)
		local self = setmetatable({}, Watcher)
		return self:constructor(...) or self
	end
	function Watcher:constructor(of)
		self.of = of
	end
	function Watcher:up()
		self.of:fire()
	end
end
local Leaf
do
	local super = Watched
	Leaf = setmetatable({}, {
		__tostring = function()
			return "Leaf"
		end,
		__index = super,
	})
	Leaf.__index = Leaf
	function Leaf.new(...)
		local self = setmetatable({}, Leaf)
		return self:constructor(...) or self
	end
	function Leaf:constructor(...)
		super.constructor(self, ...)
	end
	function Leaf:set(value)
		self.value = value
		self:fire()
		return self
	end
end
local function run()
	local a = Node1.new()
	local b = Node1.new()
	a.next = b
	a:fire()
	b:fire()
	a:all()
	b.next = a
	a:first()
	print(a.count, b.count, (a:second()))
	local leaf = Leaf.new()
	leaf.parent = Leaf.new()
	leaf:set(3).by:up()
	print(leaf.seen, leaf.parent.seen, leaf.value)
end
return {
	run = run,
}
