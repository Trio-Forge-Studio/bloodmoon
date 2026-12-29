-- How long the plugin takes with a large game, and how long Studio would stand still in one piece: `lune run
-- packages/rojo/studio/tests/speed [SCRIPTS] [KILOBYTES]`. Time in Lune, whose instances are slower or quicker than Studio's: it shows
-- what the plugin itself costs, and whether something grows faster than the game.
local link = require("../luau/link")
local packets = require("./packets")
local process = require("@lune/process")
local roblox = require("@lune/roblox")
local serde = require("@lune/serde")
local stand_in = require("./stand_in")
local task = require("@lune/task")

local scripts = tonumber(process.args[1]) or 2400
local kilobytes = tonumber(process.args[2]) or 5000

local line = "local value = require(script.Parent.other).value -- as long as a line of code is\n"
local function code_of(i: number, version: number): string
	return `-- {i} {version}\n` .. string.rep(line, math.floor(kilobytes * 1024 / scripts / #line))
end

local storage: any = { class = "ReplicatedStorage" }
local folder: any
for i = 1, scripts do
	if i % 20 == 1 then
		folder = { class = "Folder", name = "folder" .. i }
		table.insert(storage, folder)
	end
	table.insert(folder, { class = "ModuleScript", name = "module" .. i, code = code_of(i, 1), id = "m" .. i })
end
-- Some parts too, whose values come in a model.
for i = 1, 500 do
	table.insert(folder, { class = "Part", name = "part" .. i, values = { Transparency = 0.5, Color = roblox.Color3.new(i / 500, 0, 0) }, attributes = { n = i } })
end
local tree = packets.pack(1, packets.tree({ class = "DataModel", name = "game", storage }))

local game = roblox.Instance.new("DataModel")
local studio, seen = stand_in.make(game, stand_in.real_time())
local on: any, applied = nil, 0
studio.ask = function(address)
	if string.find(address, "34872/bloodmoon$") then
		return true, serde.encode("json", { protocol = 1, version = "1", session = "s" .. seen.session, project = "game" })
	elseif string.find(address, "/tree$") then
		return true, tree
	end
	return false, "HttpError: ConnectFail"
end
studio.connect = function(_, listener)
	on = listener
	task.defer(listener.opened)
	return {
		send = function(text)
			local said = serde.decode("json", text)
			if said.applied then
				applied = said.applied
				assert(#said.failed == 0, text)
			end
		end,
		close = function() end,
	}
end
seen.place_id = 1

-- The longest time between two frames.
local longest, last = 0, os.clock()
task.spawn(function()
	while true do
		task.wait()
		longest = math.max(longest, os.clock() - last)
		last = os.clock()
	end
end)

local current: any
local function measure(what: string, number: number, begin: () -> ())
	task.wait(0.1)
	applied, longest, last = 0, 0, os.clock()
	local began = os.clock()
	begin()
	local compared = ""
	while applied ~= number do
		if current.state.status == "asking" then
			compared = string.format(", the question after %.0f ms", (os.clock() - began) * 1000)
			current.answer(true)
		end
		task.wait()
	end
	print(string.format("%-30s %5.0f ms%s; the longest piece %.0f ms", what, (os.clock() - began) * 1000, compared, longest * 1000))
end

local function open(session: number)
	return function()
		seen.session = session
		current = link.make(studio, "1", function() end)
		task.spawn(current.run)
	end
end

print(`{scripts} scripts with {kilobytes} KB, 500 parts; the packet has {#tree // 1024} KB`)
measure("an empty place", 1, open(1))
measure("the program starts again", 1, function()
	seen.session = 2
	on.closed("")
end)
measure("one changed script", 2, function()
	on.message(packets.pack(2, { { id = "m7", code = code_of(7, 2) } }))
end)
current.stop()
measure("Studio is opened again", 1, open(3))
process.exit(0)
