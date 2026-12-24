-- Asks the stand-ins what Studio was asked, and holds the answers against Studio's own: `testing/notes/studio/questions.luau`
-- and `results/questions.txt`. A new answer there is tested here without a word more.

local fs = require("@lune/fs")
local luau = require("@lune/luau")

local help = require("./roblox_world")

local own = string.match(string.gsub(debug.info(1, "s"), '^%[string "(.*)"%]$', "%1"), "^(.*)[/\\]") or "."
local NOTES = own .. "/../../notes/studio/"
local tests = {}

-- Lines of Studio that ours cannot or must not have, and why. Each must be in its file.
local OTHER: { [string]: string } = {
	["tostring Vector3 => 0.3333333432674408, -0, 10000000000 | type vector"] = "0 and -0 are one key of a table, so one object",
	["Attempt to connect failed: Passed value is not a function  -  Studio"] = "written by the output window",
	["Stack Begin"] = "written by the output window",
	["Script 'RunScript', Line 55"] = "written by the output window",
	["Script 'RunScript', Line 4"] = "written by the output window",
	["Stack End"] = "written by the output window",
	["GUID {4ffeaa71-d161-4b27-a658-d164479aad19}"] = "by chance",
	["AssetQualityValidation Loaded!"] = "a plugin",
	["ContentId: rbxassetid://203785492 failed due to: Asset type does not match requested type"] = "a plugin",
}

local function ask(): { string }
	local said = {}
	local world = help.world(false, {
		is_client = true,
		print = function(_, text)
			-- The results have this name in short.
			table.insert(said, (string.gsub(text, string.rep("a", 101), "<a*>")))
		end,
	})
	local env = table.clone(world.env)
	local language: { [string]: any } = {
		coroutine = coroutine,
		math = math,
		pcall = pcall,
		select = select,
		string = string,
		table = table,
		tostring = tostring,
	}
	for name, value in language do
		env[name] = env[name] or value
	end
	local code = luau.compile(fs.readFile(NOTES .. "questions.luau"), { debugLevel = 1 })
	local work = luau.load(code, { debugName = "=RunScript", environment = env, injectGlobals = false })
	world.on_error = function(thrown)
		-- It ends with the one question that Studio did not answer.
		if not string.find(tostring(thrown), "A tween with both DelayTime and RepeatCount", 1, true) then
			table.insert(said, `threw {tostring(thrown)}`)
		end
	end
	env.task.spawn(work)
	world.wait_for(function()
		return false
	end, 6)
	return said
end

tests["the stand-ins answer as Studio does"] = function()
	local wanted, given, wrong = {}, {}, {}
	for _, line in string.split((string.gsub(fs.readFile(NOTES .. "results/questions.txt"), "\r", "")), "\n") do
		local text = string.gsub(line, "%s+$", "")
		if text ~= "" and string.sub(text, 1, 2) ~= "# " then
			wanted[text] = true
		end
	end
	for _, line in ask() do
		given[(string.gsub(line, "%s+$", ""))] = true
	end
	for line in wanted do
		if not given[line] and not OTHER[line] then
			table.insert(wrong, `Studio alone: {line}`)
		elseif given[line] and OTHER[line] then
			table.insert(wrong, `no longer different: {line}`)
		end
	end
	for line in OTHER do
		if not wanted[line] then
			table.insert(wrong, `no longer in Studio's answers: {line}`)
		end
	end
	if #wrong > 0 then
		table.sort(wrong)
		error(table.concat(wrong, "\n"), 0)
	end
end

tests["connections and delays go in Studio's order"] = function()
	local order = {}
	for _, line in ask() do
		if string.match(line, "^connection %d") or string.match(line, "^delay ") then
			table.insert(order, (string.gsub(string.gsub(line, "connection ", ""), "event ", "")))
		end
	end
	help.same(table.concat(order, ", "), "3 1, 2 1, 1 1, 3 2, 2 2, 1 2, delay 0, delay 0.005, delay 0.01")
end

-- `results/play-mode.txt`, line for line, up to the player who leaves.
tests["the events of a character come as in Play mode"] = function()
	local w = help.world()
	local env, seen = w.env, {}
	local player = w.add_player("Player")
	local first = env.Instance.new("Model")
	first.Name, first.Parent = "Player", env.workspace
	player.Character = first
	local function where(name)
		return function(model)
			table.insert(seen, `character event {name} {model} Character is {player.Character} parent {model.Parent}`)
		end
	end
	player.CharacterAdded:Connect(where("added"))
	player.CharacterRemoving:Connect(where("removing"))
	local function set(what, model)
		table.insert(seen, `set {what}`)
		player.Character = model
		table.insert(seen, `was set {what}`)
	end
	local other, third = env.Instance.new("Model"), env.Instance.new("Model")
	other.Name, third.Name = "Other", "Third"
	first.Parent = env.workspace
	set("a model without parent", other)
	set("the same again", other)
	set("nil", nil)
	third.Parent = env.workspace
	set("a model in Workspace", third)
	first.Parent = nil
	set("another in its place", first)
	table.insert(seen, "destroy")
	first:Destroy()
	table.insert(seen, "was destroyed")

	local wanted = {}
	for _, line in string.split((string.gsub(fs.readFile(NOTES .. "results/play-mode.txt"), "\r", "")), "\n") do
		if string.match(line, "^health") then
			break
		elseif #wanted > 0 or string.match(line, "^set ") then
			if not string.match(line, "^later") then
				table.insert(wanted, line)
			end
		end
	end
	help.same(table.concat(seen, "\n"), table.concat(wanted, "\n"))

	-- Its last lines: one who leaves loses the character first or then, but does lose it.
	table.clear(seen)
	player:Kick()
	help.same(#seen, 1)
	help.same(string.match(seen[1], "^character event removing Player") ~= nil, true)
end

tests["a Humanoid alone in a model does not die"] = function()
	local env = help.world().env
	local human, model, seen = env.Instance.new("Humanoid"), env.Instance.new("Model"), {}
	human.HealthChanged:Connect(function(now)
		table.insert(seen, now)
	end)
	human.Died:Connect(function()
		table.insert(seen, "died")
	end)
	human.Parent, model.Parent = model, env.workspace
	human.Health = 0
	human.Health = 100
	help.list(seen, "0 100")
end

return tests
