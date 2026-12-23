-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
local renamed = 1
local plain = 2
-- export specifiers reach getExportPair's identifier branch:
-- `renamed as renamedValue` exercises the propertyName path, `plain` the name path
local function initializeLater()
	exports.later = 42
end
local prototype = 42
exports.initializeLater = initializeLater
exports.renamedValue = renamed
exports.plain = plain
exports.game = game
exports.prototype = prototype
return exports
