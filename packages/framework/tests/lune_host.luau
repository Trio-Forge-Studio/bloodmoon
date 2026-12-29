-- What `run.luau` and `game.luau` ask of their machine, for Lune, so that a check needs no build. `bloodmoon-luau` has it itself.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local stdio = require("@lune/stdio")

local here = string.gsub((debug.info(1, "s")), "[^/\\]*$", "")

local host = {}

function host.read(what: string): string?
	if what == "script" then
		return here .. "run.luau"
	elseif what == "job" then
		return process.args[1]
	end
	return if fs.isFile(what) then fs.readFile(what) else nil
end

function host.list(folder: string): { string }
	return fs.readDir(folder)
end

function host.compile(source: string): string
	return source
end

function host.load(source: string, name: string, env: any): any
	-- `luau.load` would copy what `env` has itself, without what it reads of another table.
	return setfenv(luau.load(source, { debugName = name }), env)
end

function host.tell(text: string)
	stdio.write(text)
end

return host
