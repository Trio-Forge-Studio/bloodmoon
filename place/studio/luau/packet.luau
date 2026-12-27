--!strict
-- Reads a packet: a length of 4 bytes, so much JSON, and the bytes that the JSON points into.
local types = require("./types")

local packet = {}

local NONE: any = table.freeze({})

-- Whether this message is a packet, and not one of the short ones in JSON alone: their first letters are a length
-- that no message has.
function packet.is(text: string): boolean
	return #text >= 4 and 4 + (string.unpack("<I4", text)) <= #text
end

-- Raises when something is missing.
function packet.read(text: string, decode: (json: string) -> any): types.Packet
	if not packet.is(text) then
		error(`a packet of {#text} bytes is cut off`, 0)
	end
	local start = 4 + (string.unpack("<I4", text))
	local json = decode(string.sub(text, 5, start))
	if type(json) ~= "table" or type(json.number) ~= "number" then
		error("a packet without a number", 0)
	end

	local function piece(range: { number }): string
		local from, length = range[1], range[2]
		if type(from) ~= "number" or type(length) ~= "number" or from < 0 or length < 0 or start + from + length > #text then
			error(`packet {json.number} is cut off`, 0)
		end
		return string.sub(text, start + from + 1, start + from + length)
	end

	local nodes: { types.Node } = json.nodes or {}
	for _, node in nodes do
		if type(node.id) ~= "string" then
			error(`packet {json.number} has a node without an id`, 0)
		end
		node.set = node.set or NONE
		node.cleared = node.cleared or NONE
		node.refs = node.refs or NONE
	end
	return {
		number = json.number,
		removed = json.removed or {},
		nodes = nodes,
		code = function(node)
			return piece(node.source :: { number })
		end,
		model = if json.model then buffer.fromstring(piece(json.model)) else nil,
	}
end

return packet
