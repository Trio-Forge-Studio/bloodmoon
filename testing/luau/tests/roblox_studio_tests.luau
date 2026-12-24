-- Asks the stand-ins what Studio was asked, and holds the answers against Studio's own: `questions.luau` and `more.luau` in
-- `testing/notes/studio/`, and their files in `results/`. A new answer there is tested here without a word more.

local fs = require("@lune/fs")
local luau = require("@lune/luau")

local classes = require("../roblox/classes")
local help = require("./roblox_world")

local own = string.match(string.gsub(debug.info(1, "s"), '^%[string "(.*)"%]$', "%1"), "^(.*)[/\\]") or "."
local NOTES = own .. "/../../notes/studio/"
local tests = {}

local OUTPUT = "written by the output window"
local ZERO = "0 and -0 are one key of a table, so one object"
local ADDRESS = "an address"

-- Lines of Studio that ours cannot or must not have, and why. Each must be in its file.
local OTHER: { [string]: { [string]: string } } = {
	questions = {
		["tostring Vector3 => 0.3333333432674408, -0, 10000000000 | type vector"] = ZERO,
		["Attempt to connect failed: Passed value is not a function  -  Studio"] = OUTPUT,
		["Stack Begin"] = OUTPUT,
		["Script 'RunScript', Line 55"] = OUTPUT,
		["Script 'RunScript', Line 4"] = OUTPUT,
		["Stack End"] = OUTPUT,
		["GUID {4ffeaa71-d161-4b27-a658-d164479aad19}"] = "by chance",
		["AssetQualityValidation Loaded!"] = "a plugin",
		["ContentId: rbxassetid://203785492 failed due to: Asset type does not match requested type"] = "a plugin",
	},
	more = {
		["lookAt down => 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0"] = ZERO,
		["Vector2 less number => RunScript:118: attempt to compare Vector2 < number"] = "Luau says it before it asks us",
		["old method => function"] = "BasePart:GetMass is absent",
		["boolean from table table: 0x760f4daebb285c56 => true"] = ADDRESS,
		["bindable with function => string f = function function: 0x11f69b3f92016474"] = ADDRESS,
		["tween in edit mode, later 4.5 s Completed 1"] = "how fast Studio was",
		["Attempt to connect failed: Passed value is not a function  -  Studio"] = OUTPUT,
		["Stack Begin"] = OUTPUT,
		["Script 'RunScript', Line 150"] = OUTPUT,
		["Script 'RunScript', Line 151"] = OUTPUT,
		["Script 'RunScript', Line 169"] = OUTPUT,
		["Script 'RunScript', Line 176"] = OUTPUT,
		["Script 'RunScript', Line 4"] = OUTPUT,
		["Stack End"] = OUTPUT,
	},
}

local function answers(name: string): { string }
	local lines = {}
	for _, line in string.split((string.gsub(fs.readFile(`{NOTES}results/{name}.txt`), "\r", "")), "\n") do
		local text = string.gsub(line, "%s+$", "")
		if text ~= "" and string.sub(text, 1, 1) ~= "#" then
			table.insert(lines, text)
		end
	end
	return lines
end

local function ask(name: string): { string }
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
	for global, value in language do
		env[global] = env[global] or value
	end
	local code = luau.compile(fs.readFile(`{NOTES}{name}.luau`), { debugLevel = 1 })
	local work = luau.load(code, { debugName = "=RunScript", environment = env, injectGlobals = false })
	world.on_error = function(thrown)
		table.insert(said, `threw {tostring(thrown)}`)
	end
	env.task.spawn(work)
	world.wait_for(function()
		return false
	end, 20)
	return said
end

local function compare(name: string)
	local other, wanted, given, wrong = OTHER[name], {}, {}, {}
	for _, line in answers(name) do
		-- Classes that the excerpt of the database does not have, yet or ever.
		local class = string.match(line, "^name of a new (%w+) =>")
		if not class or classes.class(class) then
			wanted[line] = true
		end
	end
	for _, line in ask(name) do
		-- Ours may say more in a second line: what to do.
		for _, text in string.split(line, "\n") do
			given[(string.gsub(text, "%s+$", ""))] = true
		end
		if string.sub(line, 1, 6) == "threw " then
			table.insert(wrong, line)
		end
	end
	for line in wanted do
		if not given[line] and not other[line] then
			table.insert(wrong, `Studio alone: {line}`)
		elseif given[line] and other[line] then
			table.insert(wrong, `no longer different: {line}`)
		end
	end
	for line in other do
		if not wanted[line] then
			table.insert(wrong, `no longer in Studio's answers: {line}`)
		end
	end
	if #wrong > 0 then
		table.sort(wrong)
		error(table.concat(wrong, "\n"), 0)
	end
end

tests["the stand-ins answer the first questions as Studio does"] = function()
	compare("questions")
end

tests["the stand-ins answer the second questions as Studio does"] = function()
	compare("more")
end

tests["connections and delays go in Studio's order"] = function()
	local order = {}
	for _, line in ask("questions") do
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

-- The lines of `results/more-play.txt` that begin so.
local function lines_of(start: string): string
	local found = {}
	for _, line in answers("more-play") do
		if string.sub(line, 1, #start) == start then
			table.insert(found, line)
		end
	end
	assert(#found > 0, `Studio said nothing of "{start}"`)
	return table.concat(found, "\n")
end

tests["a Humanoid dies as in Play mode"] = function()
	for _, parts in { { "HumanoidRootPart" }, { "Head" }, { "HumanoidRootPart", "Head" } } do
		local w = help.world()
		local env, seen = w.env, {}
		local name = `with {table.concat(parts, " and ")}`
		local model, human = env.Instance.new("Model"), env.Instance.new("Humanoid")
		for _, part in parts do
			local made = env.Instance.new("Part")
			made.Name, made.Parent = part, model
		end
		human.Parent, model.Parent = model, env.workspace
		human.HealthChanged:Connect(function(now)
			table.insert(seen, `{name} health is {now}`)
		end)
		human.Died:Connect(function()
			table.insert(seen, `{name} died, health {human.Health}`)
		end)
		help.run(w, function()
			table.insert(seen, `{name} set to 0`)
			human.Health = 0
			table.insert(seen, `{name} was set`)
			env.task.wait(1)
			human.Health = 50
			table.insert(seen, `{name} set to 50, is {human.Health}`)
			human.Health = 0
			env.task.wait(0.5)
			table.insert(seen, `{name} END`)
		end)
		-- The states are those of the physics.
		local wanted = string.gsub(string.gsub(lines_of(name .. " "), ", state %w+", ""), " state %w+", "")
		if name == "with HumanoidRootPart" then
			wanted = string.gsub("\n" .. wanted, "\nwith HumanoidRootPart and [^\n]*", "")
			wanted = string.sub(wanted, 2)
		end
		help.same(table.concat(seen, "\n"), wanted)
	end
end

-- The usual world of a spec. A place that is open in Studio and not playing most likely differs: `testing/notes/differences.md`.
tests["a Humanoid dies on a server that is a client too"] = function()
	local w = help.world(false, { is_client = true })
	local env = w.env
	local model, root, human = env.Instance.new("Model"), env.Instance.new("Part"), env.Instance.new("Humanoid")
	root.Name, root.Parent, human.Parent, model.Parent = "HumanoidRootPart", model, model, env.workspace
	human.Health = 0
	help.same(help.run(w, function()
		human.Died:Wait()
	end), "done")
	help.same(env.game:GetService("RunService"):IsRunning(), false)
end

tests["a Humanoid that is hurt twice in a frame dies once"] = function()
	local w = help.world()
	local env, deaths = w.env, 0
	local model, root, human = env.Instance.new("Model"), env.Instance.new("Part"), env.Instance.new("Humanoid")
	root.Name, root.Parent, human.Parent, model.Parent = "HumanoidRootPart", model, model, env.workspace
	human.Died:Connect(function()
		deaths += 1
	end)
	human.Health = 0
	human.Health = 50
	human.Health = 0
	-- Waiting for nothing but the death must not be taken for a wait that never ends.
	help.same(help.run(w, function()
		human.Died:Wait()
	end), "done")
	help.same(deaths, 1)
end

tests["a player leaves as in Play mode"] = function()
	local w = help.world()
	local env, seen = w.env, {}
	local players = env.game:GetService("Players")
	local player = w.add_player("Player")
	local model = env.Instance.new("Model")
	model.Parent = env.workspace
	player.Character = model
	players.PlayerRemoving:Connect(function(one)
		table.insert(seen, `leaving: PlayerRemoving, character {one.Character} parent {one.Parent}`)
	end)
	players.ChildRemoved:Connect(function(one)
		table.insert(seen, `leaving: ChildRemoved, character {one.Character}`)
	end)
	player.CharacterRemoving:Connect(function(it)
		table.insert(seen, `leaving: CharacterRemoving {it.Parent}`)
	end)
	player:Kick("the end")
	help.same(table.concat(seen, "\n"), lines_of("leaving: "))
end

-- Studio's frames are not even, so of a tween only what comes after what is compared, and its length.
tests["a tween waits before each turn as in Play mode"] = function()
	local studio: { [string]: { string } } = {}
	local back = ""
	for _, line in answers("more-play") do
		back = string.match(line, "^tween with a delay, back: (%w+)") or back
		local state = string.match(line, "^tween [%d.]+ [%d.]+ (%w+)$")
		if state then
			studio[back] = studio[back] or {}
			local list = studio[back]
			if list[#list] ~= state then
				table.insert(list, state)
			end
		end
	end
	for _, reverses in { false, true } do
		local w = help.world()
		local env, states, between = w.env, {}, {}
		local value = env.Instance.new("NumberValue")
		local info = env.TweenInfo.new(0.4, env.Enum.EasingStyle.Linear, env.Enum.EasingDirection.In, 2, reverses, 0.6)
		local tween = env.game:GetService("TweenService"):Create(value, info, { Value = 1 })
		local took = 0
		help.run(w, function()
			local from = env.time()
			tween:Play()
			while tween.PlaybackState ~= env.Enum.PlaybackState.Completed do
				local state = tween.PlaybackState.Name
				if states[#states] ~= state then
					table.insert(states, state)
				end
				if state == "Delayed" and #states > 1 then
					between[value.Value] = true
				end
				env.task.wait()
			end
			took = env.time() - from
		end)
		help.same(table.concat(states, " "), table.concat(studio[tostring(reverses)], " "))
		help.near(took, if reverses then 4.2 else 3, 0.05)
		-- What it has while it waits again: where the turn before ended.
		help.same(next(between), if reverses then 0 else 1)
		help.same(next(between, next(between)), nil)
		help.same(value.Value, if reverses then 0 else 1)
	end
end

tests["a tween of a whole number gives each number once, as in Play mode"] = function()
	local w = help.world()
	local env, seen = w.env, {}
	local value = env.Instance.new("IntValue")
	value.Changed:Connect(function(now)
		table.insert(seen, `tween of IntValue {now}`)
	end)
	local info = env.TweenInfo.new(0.5, env.Enum.EasingStyle.Linear)
	env.game:GetService("TweenService"):Create(value, info, { Value = 10 }):Play()
	help.run(w, function()
		env.task.wait(0.8)
	end)
	help.same("tween of IntValue taken: true\n" .. table.concat(seen, "\n"), lines_of("tween of IntValue "))
end

return tests
