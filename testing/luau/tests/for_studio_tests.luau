-- What the command puts into the place for Roblox Studio, as `for_studio.luau` hands it out.
local json = require("../roblox/json")
local help = require("./roblox_world")

local home = (string.match(host.read("script"), "^(.*)/") or ".") .. "/../"

local function handed_out(): { [string]: string }
	local told = {}
	local env: any = setmetatable({
		host = setmetatable({
			read = function(path: string): string?
				return if path == "script" then home .. "for_studio.luau" else host.read(path)
			end,
			tell = function(text: string)
				table.insert(told, text)
			end,
		}, { __index = host }),
		require = function(name: string): any
			return require("../" .. string.match(name, "^%./(.*)") :: string)
		end,
	}, { __index = _G })
	assert(host.load(host.compile(host.read(home .. "for_studio.luau")), "@" .. home .. "for_studio.luau", env))()
	return json.decode(table.concat(told))
end

return {
	["Studio gets every file that is needed, whole"] = function()
		local files = handed_out()
		help.same(files.studio_start, host.read(home .. "studio_start.luau"))
		help.same(files.studio_run, host.read(home .. "studio_run.server.luau"))
		assert(files.studio and files.spec, "studio.luau or spec.luau is missing")
		for name, text in files do
			-- They lie side by side, so none can be in a folder, and all are found by `require("./name")`.
			assert(not string.find(name, "/", 1, true), `{name} is in a folder`)
			for asked in string.gmatch(text, "require%(([^%w%s%)][^%s%)]*)%)") do
				local other = string.match(asked, "^\"%./([%w_]+)\"$")
				assert(other and files[other], `{name} asks for {asked}, which Studio does not get`)
			end
			-- What only the machine has.
			assert(not string.find(text, "%f[%w_.]host%.read%f[^%w_]"), `{name} reads a file`)
		end
	end,
}
