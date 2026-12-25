-- Hands `bloodmoon test` the Luau that runs specs in Roblox Studio, out of `bloodmoon-luau`, which has it in it:
--
--   bloodmoon-luau own/for_studio.luau
--
-- Tells an object with the text of each file by its name: `studio_start`, which Studio runs, `studio_run`, the script in the
-- place, and each module that this one needs, which lies beside it there.
local json = require("./roblox/json")
local machine = host

local home = string.match(machine.read("script"), "^(.*/)[^/]*$") or ""
local texts: { [string]: string } = {}
local function take(name: string, file: string)
	local text = machine.read(`{home}{file}.luau`)
	if not text then
		error(`there is no {file}.luau`, 0)
	end
	texts[name] = text
	for other in string.gmatch(text, 'require%("%./([%w_/]+)"%)') do
		if not texts[other] then
			take(other, other)
		end
	end
end
take("studio_start", "studio_start")
take("studio_run", "studio_run.server")
machine.tell(json.encode(texts) .. "\n")
