-- Run by `../dealt.mjs`: runs `main.luau` in a folder that Bloodmoon wrote, whose files import each other.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")

local out = process.args[1]
local loaded: { [string]: { value: any } } = {}

-- Whatever a path leads to: the last name in an import says which file it is.
local place: any = {}
function place.GetService()
	return place
end
function place.WaitForChild()
	return place
end

local env = setmetatable({ game = place, script = place }, { __index = getfenv() }) :: any
local function load(name: string): any
	if not loaded[name] then
		-- A file that comes back to itself finds nothing, as with roblox-ts's own library it stops there.
		loaded[name] = { value = nil }
		loaded[name].value = luau.load(fs.readFile(`{out}/{name}.luau`), { debugName = name, environment = env, injectGlobals = false })()
	end
	return loaded[name].value
end
local TS = {
	import = function(_, _, ...: string)
		return load((select(select("#", ...), ...)))
	end,
}
env.require = function()
	return TS
end
load("main")
