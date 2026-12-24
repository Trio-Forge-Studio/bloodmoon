-- Which names of a class are methods, events or callbacks, or "closed": only Roblox itself or plugins may use those. A name
-- listed here that no part of the stand-ins answers raises "does not exist in bloodmoon test".

local texts = require("./names")

export type Kind = "method" | "event" | "callback" | "closed"

local KINDS: { Kind } = { "method", "event", "callback", "closed" }

local names: { [string]: { [string]: Kind } } = {}

local function add(class: string, kind: Kind, list: string)
	names[class] = names[class] or {}
	for name in string.gmatch(list, "%S+") do
		names[class][name] = kind
	end
end

-- Those that were not asked for yet.
local unread: { [string]: string } = {}
for _, text in texts.classes do
	unread[string.match(text, "^%w+") :: string] = text
end

return function(class: string, name: string): Kind?
	local text = unread[class]
	if text then
		unread[class] = nil
		local fields = string.split(text, "\t")
		for at, kind in KINDS do
			add(class, kind, fields[at + 1])
		end
	end
	local found = names[class]
	return if found then found[name] else nil
end
