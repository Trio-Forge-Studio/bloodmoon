--!strict
-- Finds the programs that serve a project for this place.
local types = require("./types")

type Project = types.Project

-- `trouble` is an error that is more than nobody being there, `note` why a program that is there will not do.
export type Found = { projects: { Project }, trouble: string?, note: string? }

local search = {}

local PROTOCOL = 1
local PORTS = { 34872, 34873, 34874, 34875, 34876 }
-- How long the other ports have once a program has answered. Those that are there answer nearly at once.
local AFTER_FIRST = 0.5

local function contains(list: any, id: number): boolean
	return type(list) == "table" and table.find(list, id) ~= nil
end

-- What a program says of itself, or why it will not do. Neither when it is no program of ours.
local function read_project(info: any, port: number, place: number): (Project?, string?)
	if type(info) ~= "table" or type(info.protocol) ~= "number" or type(info.session) ~= "string" then
		return nil, nil
	elseif info.protocol ~= PROTOCOL then
		return nil, `bloodmoon {info.version} on port {port} does not speak with this version of the plugin. Run "bloodmoon studio" and restart Studio.`
	elseif (info.placeIds and not contains(info.placeIds, place)) or contains(info.blockedPlaceIds, place) then
		return nil, `{info.project} on port {port} is not for this place.`
	end
	return {
		name = tostring(info.project), port = port, session = info.session, version = tostring(info.version),
		place = info.placeId, game = info.gameId,
	}, nil
end

-- Whether an error only says that no program listens there, or that it has just ended.
local function is_nobody(why: string): boolean
	local text = string.lower(why)
	for _, sign in { "connectfail", "connectionclosed", "refused", "timedout", "timed out", "timeout", "could not connect", "couldn't connect", "http 404" } do
		if string.find(text, sign, 1, true) then
			return true
		end
	end
	return false
end

-- Asks all ports at once, by the name of this computer: Studio refuses its address, as "private/reserved". All at once, since Windows takes two seconds to say that nobody listens at one.
function search.run(studio: types.Studio, place: number): Found
	local answers: { { is_done: boolean, text: string } } = {}
	local open = #PORTS
	local first_at: number? = nil
	for i, port in PORTS do
		studio.spawn(function()
			local is_done, text = studio.ask(`http://localhost:{port}/bloodmoon`)
			answers[i] = { is_done = is_done, text = text }
			open -= 1
			if is_done then
				first_at = first_at or studio.clock()
			end
		end)
	end
	while open > 0 and not (first_at and studio.clock() - first_at >= AFTER_FIRST) do
		studio.wait(0.05)
	end
	local found: Found = { projects = {} }
	for i, port in PORTS do
		local reply = answers[i]
		if not reply then
			continue
		elseif reply.is_done then
			local is_json, info = pcall(studio.decode, reply.text)
			local project, why = read_project(if is_json then info else nil, port, place)
			if project then
				table.insert(found.projects, project)
			end
			found.note = why or found.note
		elseif not is_nobody(reply.text) then
			found.trouble = reply.text
		end
	end
	return found
end

return search
