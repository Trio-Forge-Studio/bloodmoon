-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exports = {}
-- Its default export, under other names. roblox-ts asks the value for its `default`.
local _whole = TS.import(script, game:GetService("ReplicatedStorage"), "code", "whole")
exports.whole = _whole.default
exports.again = _whole.default
return exports
