-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- What roblox-ts makes of the names a namespace or a file cannot give away.
local Some = {}
do
	local _container = Some
	local y = 1
	_container.y = y
end
local Changes = {}
do
	local _container = Changes
	_container.z = 1
	local step = function()
		local _original = _container.z
		_container.z += 1
		return _original
	end
	_container.step = step
end
local kept = Some.y
local constant = Some.Fixed
local lost = Changes.z
local Again = {}
do
	local _container = Again
	local lost = Changes.z
	local step = Changes.step
	_container.step = step
	print(lost)
end
print(kept, 1, 0)
exports.OnlyConstants = OnlyConstants
exports.Some = Some
exports.Changes = Changes
exports.kept = kept
exports.Again = Again
return exports
