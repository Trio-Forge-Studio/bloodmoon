-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Loader
do
	Loader = setmetatable({}, {
		__tostring = function()
			return "Loader"
		end,
	})
	Loader.__index = Loader
	function Loader.new(...)
		local self = setmetatable({}, Loader)
		return self:constructor(...) or self
	end
	function Loader:constructor()
		self.seen = 0
		self.later = TS.async(function(n)
			return (TS.await(get(n))) + self.seen
		end)
	end
	Loader.load = TS.async(function(self, n)
		self.seen += TS.await(get(n))
		return self.seen
	end)
	Loader["with spaces"] = TS.async(function(self) end)
	Loader.typed = TS.async(function(self, n, ...)
		if n == nil then
			n = 1
		end
		local rest = { ... }
		return `{TS.await(self:load(n))}{#rest}`
	end)
	Loader.make = TS.async(function(self, n)
		local made = Loader.new()
		TS.await(made:load(n))
		return made
	end)
	function Loader:plain()
		return self:load(1)
	end
end
local Cached
do
	local super = Loader
	Cached = setmetatable({}, {
		__tostring = function()
			return "Cached"
		end,
		__index = super,
	})
	Cached.__index = Cached
	function Cached.new(...)
		local self = setmetatable({}, Cached)
		return self:constructor(...) or self
	end
	function Cached:constructor(...)
		super.constructor(self, ...)
	end
	Cached.load = TS.async(function(self, n)
		local got = TS.await(super.load(self, n))
		return got * 2
	end)
end
local run = TS.async(function()
	local loader = TS.await(Loader:make(2))
	print(TS.await(loader:load(1)), TS.await(loader:typed()), TS.await(loader.later(3)))
	TS.await(loader["with spaces"](loader))
	print(TS.await(Cached.new():load(4)), (TS.await(Loader:make(1))):plain())
end)
return {
	run = run,
}
