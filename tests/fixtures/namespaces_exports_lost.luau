-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What roblox-ts makes of a class that a namespace exports, behind a namespace of its name that only holds types:
-- the export goes behind the first of the two, where the class is not there yet, or nowhere when that stands
-- in another block. The class behind them is the way round it.
local Early = {}
do
	local _container = Early
	_container.Point = Point
	local Point
	do
		Point = setmetatable({}, {
			__tostring = function()
				return "Point"
			end,
		})
		Point.__index = Point
		function Point.new(...)
			local self = setmetatable({}, Point)
			return self:constructor(...) or self
		end
		function Point:constructor()
			self.x = 1
		end
	end
end
local Apart = {}
do
	local _container = Apart
	local Point
	do
		Point = setmetatable({}, {
			__tostring = function()
				return "Point"
			end,
		})
		Point.__index = Point
		function Point.new(...)
			local self = setmetatable({}, Point)
			return self:constructor(...) or self
		end
		function Point:constructor()
			self.x = 2
		end
	end
	local made = Point.new()
	_container.made = made
end
local Right = {}
do
	local _container = Right
	local Point
	do
		Point = setmetatable({}, {
			__tostring = function()
				return "Point"
			end,
		})
		Point.__index = Point
		function Point.new(...)
			local self = setmetatable({}, Point)
			return self:constructor(...) or self
		end
		function Point:constructor()
			self.x = 3
		end
	end
	_container.Point = Point
end
local axis = "x"
print(axis)
print("Early", Early.Point ~= nil)
print("Apart", Apart.Point ~= nil)
print("Right", Right.Point ~= nil)
print(Apart.made.x, Right.Point.new().x)
return nil
