-- HttpService, without what goes to the network.

local json = require("./json")
local kind = require("./kind")

-- parts: instances, random
return function(parts: any)
	local random = parts.random

	-- Version 4, variant 1: two of the digits say so. Not by chance but from a fixed row, so that a run can be repeated.
	local function guid(): string
		return (
			string.gsub("xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx", "[xy]", function(digit)
				return string.format("%x", if digit == "x" then random:NextInteger(0, 15) else random:NextInteger(8, 11))
			end)
		)
	end

	parts.instances.define("HttpService", {
		methods = {
			GenerateGUID = function(_: any, wrap: any): string
				if wrap ~= nil then
					kind.argument(wrap, "boolean", 1, "GenerateGUID")
				end
				return if wrap == false then guid() else `\{{guid()}}`
			end,
			JSONEncode = function(_: any, value: any): string
				if value == nil then
					error("Argument 1 missing or nil", 0)
				end
				return json.encode(value)
			end,
			JSONDecode = function(_: any, text: any): any
				kind.argument(text, "string", 1, "JSONDecode")
				return json.decode(text)
			end,
			UrlEncode = function(_: any, text: any): string
				kind.argument(text, "string", 1, "UrlEncode")
				return (
					string.gsub(text, "[^%w]", function(byte)
						return string.format("%%%02X", string.byte(byte))
					end)
				)
			end,
		},
	})
end
