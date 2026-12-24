-- Which names of a class are methods, events or callbacks. A name listed here that no part of the stand-ins answers raises
-- "does not exist in bloodmoon test".

local texts = require("./names")

export type Kind = "method" | "event" | "callback"

local KINDS: { Kind } = { "method", "event", "callback" }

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

-- What the declarations leave out, as it is old or only for plugins, or have in another form.
add(
	"Instance",
	"method",
	[[
	children clone destroy findFirstChild GetDebugId GetPropertyChangedSignal getChildren IsA isA isDescendantOf remove
	Remove
]]
)
add("Instance", "event", "Changed")
add("DataModel", "method", "GetJobsInfo GetObjects SetPlaceId SetUniverseId")
add("RunService", "method", "Pause Run Stop")
add("Players", "method", "getPlayers playerFromCharacter players")
add("BasePart", "method", "GetRenderCFrame")
add("Model", "method", "GetModelCFrame GetModelSize GetPrimaryPartCFrame SetPrimaryPartCFrame")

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
