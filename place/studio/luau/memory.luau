--!strict
-- Which projects a person has let into a place, the last one first. Studio keeps it for a place that is published; for one
-- that is not, which has no id, it lasts as long as this run of the plugin.
local types = require("./types")

export type Memory = {
	-- The project this place had last.
	last: () -> string?,
	is_known: (project: string) -> boolean,
	add: (project: string) -> (),
}

local memory = {}

-- Studio's settings are JSON that some signs damage, so a name is written without them.
local function write(name: string): string
	return (string.gsub(name, "[^%w%-_ ]", function(sign)
		return string.format("%%%02X", string.byte(sign))
	end))
end

local function read(name: string): string
	return (string.gsub(name, "%%(%x%x)", function(digits)
		return string.char(tonumber(digits, 16) :: number)
	end))
end

function memory.make(studio: types.Studio): Memory
	-- As it was at the start: a project may give the place another id.
	local place = studio.place_id()
	local key = string.format("place_%.0f", place)
	local projects: { string } = {}
	if place ~= 0 then
		local is_done, text = pcall(studio.recall, key)
		if is_done and type(text) == "string" then
			for _, name in string.split(text, "|") do
				if name ~= "" then
					table.insert(projects, read(name))
				end
			end
		end
	end

	return {
		last = function()
			return projects[1]
		end,
		is_known = function(project)
			return table.find(projects, project) ~= nil
		end,
		add = function(project)
			local at = table.find(projects, project)
			if at == 1 then
				return
			elseif at then
				table.remove(projects, at)
			end
			table.insert(projects, 1, project)
			if place ~= 0 then
				local names = table.create(#projects)
				for i, name in projects do
					names[i] = write(name)
				end
				-- Should it not be kept, it is asked again next time.
				pcall(studio.remember, key, table.concat(names, "|"))
			end
		end,
	}
end

return memory
