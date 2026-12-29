-- Comparing the place with packets, and changing it.
local roblox = require("@lune/roblox")
local apply = require("../luau/apply")
local check = require("./check")
local packet = require("../luau/packet")
local packets = require("./packets")
local plan = require("../luau/plan")
local stand_in = require("./stand_in")

local Instance = roblox.Instance
local same, has = check.same, check.has

local function nothing() end

-- A place and what is held of it.
local function world(game: any?)
	local place = game or Instance.new("DataModel")
	local time = stand_in.time()
	local studio, seen = stand_in.make(place, time)
	local w: any = { game = place, studio = studio, seen = seen, time = time, held = { session = "", number = 0, of = {}, ours = {} } }

	-- What waits in the middle, such as an editor, gets its time.
	local function finish(f)
		local result
		time.spawn(function()
			result = table.pack(f())
		end)
		time.pass(30)
		assert(result, "it never ended")
		return table.unpack(result, 1, result.n)
	end
	function w.look(root, session, spares)
		local read = packet.read(packets.pack(1, packets.tree(root)), studio.decode)
		return finish(function()
			return plan.make(studio, w.held, read, { session = session or "s", spares = spares or false }, nothing)
		end)
	end
	-- Puts a whole tree into the place.
	function w.whole(root, session, spares)
		local p, held = w.look(root, session, spares)
		w.failed = finish(function()
			return apply.run(studio, held, p, true, nothing)
		end)
		w.held = held
		return p
	end
	-- Applies one change.
	function w.change(nodes, removed)
		local read = packet.read(packets.pack(2, nodes, removed), studio.decode)
		local p, held = finish(function()
			return plan.make(studio, w.held, read, nil, nothing)
		end)
		w.failed = finish(function()
			return apply.run(studio, held, p, false, nothing)
		end)
		return p
	end
	return w
end

local function add(parent: any, class: string, name: string): any
	local instance = Instance.new(class)
	instance.Name = name
	instance.Parent = parent
	return instance
end

local function count(p)
	return { p.added, p.changed, p.removed, #p.foreign }
end

local function game_of(...)
	return { class = "DataModel", name = "game", { class = "ReplicatedStorage", ... } }
end

local function module(name, code)
	return { class = "ModuleScript", name = name, code = code }
end

local tests = {}

tests["an empty place gets everything"] = function()
	local w = world()
	local p = w.whole(game_of({ class = "Folder", name = "a", module("m", "return 1"), module("n", "return 2") }))
	same(count(p), { 3, 0, 0, 0 })
	same(w.failed, {})
	same(check.lines(w.game), "ReplicatedStorage ReplicatedStorage\n  Folder a\n    ModuleScript m: return 1\n    ModuleScript n: return 2")
end

tests["what is the same is not touched"] = function()
	local w = world()
	local storage = w.game:GetService("ReplicatedStorage")
	local folder = add(storage, "Folder", "a")
	local script = add(folder, "ModuleScript", "m")
	script.Source = "return 1"
	local p = w.whole(game_of({ class = "Folder", name = "a", module("m", "return 1") }))
	same(count(p), { 0, 0, 0, 0 })
	same(#p.steps, 0)
	same(w.held.of["4"] == script, true)
	-- In a new session too, with other ids.
	p = w.whole(game_of({ class = "Folder", name = "a", id = "77", module("m", "return 1") }), "t")
	same(count(p), { 0, 0, 0, 0 })
	same(w.held.of["77"] == folder, true)
end

tests["the person's own is removed, unless its parent keeps it"] = function()
	local w = world()
	local storage = w.game:GetService("ReplicatedStorage")
	local folder = add(storage, "Folder", "a")
	add(add(folder, "Model", "mine"), "Part", "p")
	add(storage, "Folder", "kept")
	local tree = game_of({ class = "Folder", name = "a" })
	tree[1].keepsUnknown = true
	local p = w.look(tree)
	same(count(p), { 0, 0, 2, 2 })
	same(check.lines(storage), "Folder a\n  Model mine\n    Part p\nFolder kept", "a plan changes nothing")
	w.whole(tree)
	same(check.lines(storage), "Folder a\nFolder kept")
end

tests["what we put there goes without being the person's"] = function()
	local w = world()
	w.whole(game_of({ class = "Folder", name = "a", module("m", "1") }, { id = "9", class = "ModuleScript", name = "n", code = "2" }))
	local less = game_of({ id = "9", class = "ModuleScript", name = "n", code = "2" })
	local p = w.look(less, "t")
	same(count(p), { 0, 0, 2, 0 })
	-- But something of the person's in it is theirs.
	add(w.held.of["3"], "Part", "mine")
	same(count(w.look(less, "t")), { 0, 0, 3, 1 })
	-- When only the state is to be made good again, all of that stays.
	same(count(w.look(less, "s", true)), { 0, 0, 0, 0 })
	-- And what the person has moved is theirs too.
	w.held.of["4"].Parent = w.game:GetService("ServerStorage")
	same(count(w.look(less, "t")), { 0, 0, 2, 1 })
end

tests["what we put there goes also from a parent that keeps the rest"] = function()
	local w = world()
	local tree = game_of(module("m", "1"), module("n", "2"))
	tree[1].keepsUnknown = true
	w.whole(tree)
	add(w.held.of["2"], "Part", "mine")
	local less = game_of(module("n", "2"))
	less[1].keepsUnknown = true
	same(count(w.whole(less, "t")), { 0, 0, 1, 0 })
	same(check.lines(w.game), "ReplicatedStorage ReplicatedStorage\n  Part mine\n  ModuleScript n: 2")
	-- A service that the project does not name any more is emptied of ours.
	same(count(w.whole({ class = "DataModel", name = "game" }, "u")), { 0, 0, 1, 0 })
	same(check.lines(w.game), "ReplicatedStorage ReplicatedStorage\n  Part mine")
end

tests["several of one name are taken in order"] = function()
	local w = world()
	local storage = w.game:GetService("ReplicatedStorage")
	for _, code in { "1", "2", "3" } do
		add(storage, "ModuleScript", "m").Source = code
	end
	local p = w.whole(game_of(module("m", "1"), module("m", "2")))
	same(count(p), { 0, 0, 1, 1 })
	same(check.lines(storage), "ModuleScript m: 1\nModuleScript m: 2")
end

tests["what a place has once is found by its class"] = function()
	local w = world()
	local player = w.game:GetService("StarterPlayer")
	local scripts = add(player, "StarterPlayerScripts", "Renamed")
	add(player, "StarterCharacterScripts", "StarterCharacterScripts")
	local workspace = w.game:GetService("Workspace")
	add(workspace, "Terrain", "Terrain")
	local camera = add(workspace, "Camera", "MyCamera")
	local p = w.whole({ class = "DataModel", name = "game",
		{ class = "StarterPlayer", { class = "StarterPlayerScripts", { class = "LocalScript", name = "s", code = "x" } } },
		{ class = "Workspace", { class = "Camera", name = "Camera" } } })
	same(count(p), { 1, 0, 0, 0 })
	same(scripts.Name, "Renamed")
	same(#scripts:GetChildren(), 1)
	same(w.held.of["6"] == camera, true)
	same(#workspace:GetChildren(), 2)
	-- The project does not have them any more: they stay, without ours in them.
	w.whole({ class = "DataModel", name = "game", { class = "StarterPlayer" } }, "t")
	same(check.lines(player), "StarterPlayerScripts Renamed\nStarterCharacterScripts StarterCharacterScripts")
end

tests["properties, attributes and tags"] = function()
	local w = world()
	local part = { class = "Part", name = "p",
		values = { Color = roblox.Color3.new(1, 0, 0), Material = roblox.Enum.Material.Neon },
		loose = { Position = roblox.Vector3.new(1, 2, 3) }, attributes = { a = 1, b = "x" }, tags = { "t", "u" } }
	w.whole(game_of(part))
	same(w.failed, {})
	local at = w.held.of["3"]
	same(at.Name, "p")
	same(at.Position, roblox.Vector3.new(1, 2, 3))
	same(#at:GetChildren(), 0, "the folder with the values is gone")
	same(at:GetAttributes(), { a = 1, b = "x" })
	same(count(w.look(game_of(part))), { 0, 0, 0, 0 })

	-- Only what is different is set, and what the person has added stays.
	at:SetAttribute("mine", true)
	at:AddTag("mine")
	at.Transparency = 0.5
	part.values = { Color = roblox.Color3.new(0, 1, 0), Material = roblox.Enum.Material.Neon }
	part.attributes, part.tags = { a = 2 }, { "u" }
	local p = w.whole(game_of(part))
	same(p.steps[1].set, { "Color", "Attributes", "Tags" })
	same(at:GetAttributes(), { a = 2, mine = true })
	local tags = at:GetTags()
	table.sort(tags)
	same(tags, { "mine", "u" })
	same(at.Transparency, 0.5)
	same(w.held.of["3"] == at, true)
end

tests["what the project does not say any more goes back"] = function()
	local w = world()
	w.whole(game_of({ class = "Part", name = "p", values = { Transparency = 0.5 }, attributes = { a = 1 }, tags = { "t" } }))
	local at = w.held.of["3"]
	at.Reflectance = 1
	local p = w.whole(game_of({ class = "Part", name = "p" }), "t")
	same(count(p), { 0, 1, 0, 0 })
	same(w.failed, {})
	same({ at.Transparency, at.Reflectance, at:GetAttribute("a") == nil, #at:GetTags() }, { 0, 1, true, 0 })
	-- The same in a change.
	w.change({ { id = "3", set = {}, values = { Transparency = 0.25 }, as = "Part" } })
	same(at.Transparency, 0.25)
	w.change({ { id = "3", cleared = { "Transparency" } } })
	same(at.Transparency, 0)
	same(w.failed, {})
end

tests["a service has its values in a folder"] = function()
	local w = world()
	local lighting = { class = "Lighting", as = "Folder", loose = { Ambient = roblox.Color3.new(1, 1, 1), Technology = 4, Brightness = 0.1 },
		attributes = { Ambient = "own" } }
	local tree = { class = "DataModel", name = "game", lighting }
	same(count(w.whole(tree)), { 0, 1, 0, 0 })
	same(w.failed, {})
	local at = w.game:GetService("Lighting")
	same({ at.Ambient, at.Technology, at:GetAttribute("Ambient") }, { roblox.Color3.new(1, 1, 1), roblox.Enum.Technology.Future, "own" })
	-- 0.1 is another number in 32 bits.
	same(count(w.look(tree)), { 0, 0, 0, 0 })
end

tests["what a service has by itself comes with the change"] = function()
	local w = world()
	local function lighting(loose)
		return { class = "DataModel", name = "game", { class = "Lighting", as = "Folder", loose = loose } }
	end
	w.whole(lighting({ Brightness = 3 }))
	local at = w.game:GetService("Lighting")
	w.change({ { id = "2", cleared = { "Brightness" }, as = "Folder", loose = { Brightness = 1 } } })
	same({ at.Brightness, #w.failed }, { 1, 0 })
	-- It is not from us any more.
	same(count(w.whole(lighting(nil), "t")), { 0, 0, 0, 0 })
	same(w.failed, {})
end

tests["references are set when all is there"] = function()
	local w = world()
	w.whole(game_of({ class = "Model", name = "m", refs = { PrimaryPart = "4" }, { class = "Part", name = "p" }, { class = "Part", name = "q" } }))
	same(w.failed, {})
	local model = w.held.of["3"]
	same(model.PrimaryPart == w.held.of["4"], true)
	same(count(w.change({ { id = "3", refs = { PrimaryPart = "5" } } })), { 0, 1, 0, 0 })
	same(model.PrimaryPart == w.held.of["5"], true)
	w.change({ { id = "3", refs = { PrimaryPart = "" } } })
	same(model.PrimaryPart, nil)
	w.change({ { id = "3", refs = { PrimaryPart = "99" } } })
	has(w.failed[1].what, "PrimaryPart: what it refers to is not in the place")
	w.whole(game_of({ class = "Model", name = "m", refs = { PrimaryPart = "4" }, { class = "Part", name = "p" }, { class = "Part", name = "q" } }))
	-- Without the reference in the project it goes away again.
	w.whole(game_of({ class = "Model", name = "m", { class = "Part", name = "p" }, { class = "Part", name = "q" } }), "t")
	same(model.PrimaryPart, nil)
	same(w.failed, {})
end

tests["a change: removed, new, renamed and new code"] = function()
	local w = world()
	w.whole(game_of({ class = "Folder", name = "a", module("m", "1"), module("n", "2") }))
	local folder, n = w.held.of["3"], w.held.of["5"]
	local p = w.change({
		{ id = "5", name = "o", code = "3" },
		{ id = "6", new = true, parent = "3", name = "b", class = "Folder" },
		{ id = "7", new = true, parent = "6", name = "x", class = "Script", code = "4" },
	}, { "4" })
	same(count(p), { 2, 1, 1, 0 })
	same(w.failed, {})
	same(check.lines(folder), "Folder b\n  Script x: 4\nModuleScript o: 3")
	same(n.Name, "o")
	same(w.held.of["4"], nil)
	-- With a folder goes all that is in it.
	w.change({}, { "3" })
	same({ w.held.of["3"], w.held.of["6"], w.held.of["7"] }, {})
	same(check.lines(w.game), "ReplicatedStorage ReplicatedStorage")
end

tests["a class that changes"] = function()
	local w = world()
	w.whole(game_of({ class = "Folder", name = "a", module("m", "1") }, { class = "ObjectValue", name = "v", refs = { Value = "3" } }))
	local old, m = w.held.of["3"], w.held.of["4"]
	local own = add(old, "Part", "mine")
	w.seen.selected = { m, old }
	w.change({ { id = "3", class = "ModuleScript", code = "2" }, { id = "5", refs = { Value = "3" } } })
	same(w.failed, {})
	local new = w.held.of["3"]
	same({ new.ClassName, new.Name, new.Source, new.Parent.Name }, { "ModuleScript", "a", "2", "ReplicatedStorage" })
	same({ m.Parent == new, own.Parent == new, old.Parent == nil }, { true, true, true })
	same(w.held.of["5"].Value == new, true)
	same({ w.seen.selected[1] == m, w.seen.selected[2] == new }, { true, true })
	-- What was moved with it is still ours.
	same(count(w.look(game_of(), "t")), { 0, 0, 4, 1 })
	-- When all is compared, the ids tell of it too.
	w.whole(game_of({ class = "Script", name = "a", code = "2", module("m", "1") }, { class = "ObjectValue", name = "v", refs = { Value = "3" } }), "s", true)
	same({ w.held.of["3"].ClassName, m.Parent == w.held.of["3"], w.held.of["5"].Value == w.held.of["3"] }, { "Script", true, true })
end

tests["a property that no script can set"] = function()
	local w = world()
	local values = require("../luau/values")
	local set = values.set
	local tree = game_of({ class = "MeshPart", name = "p", values = { DoubleSided = true, Transparency = 0.5 }, { class = "Part", name = "in" } })
	w.whole(tree)
	local old, inside = w.held.of["3"], w.held.of["4"]
	old.DoubleSided = false
	-- As it is with `MeshId`, which Lune does not have.
	values.set = function(studio, at, given, name, ours)
		return if name == "DoubleSided" then "The current thread cannot write 'DoubleSided'" else set(studio, at, given, name, ours)
	end
	local is_done, why = pcall(function()
		w.whole(tree, "t")
		same(w.failed, {})
		local new = w.held.of["3"]
		same({ new ~= old, new.DoubleSided, new.Transparency, new.Name, inside.Parent == new, old.Parent == nil }, { true, true, 0.5, "p", true, true })
		-- In a change, only the server can say so.
		w.change({ { id = "3", values = { DoubleSided = false }, as = "MeshPart" } })
		same(w.failed, { { id = "3", what = "DoubleSided: The current thread cannot write 'DoubleSided'" } })
	end)
	values.set = set
	assert(is_done, why)
end

tests["a script that is open is changed in its editor"] = function()
	local w = world()
	w.whole(game_of(module("m", "1"), module("n", "1")))
	local m = w.held.of["3"]
	w.seen.editors[m] = "typed by hand"
	w.change({ { id = "3", code = "2" }, { id = "4", code = "2" } })
	same({ w.seen.updates, w.seen.editors[m], m.Source, w.held.of["4"].Source }, { 1, "2", "2", "2" })
	-- What the editor shows counts when all is compared.
	w.seen.editors[m] = "typed again"
	same(count(w.look(game_of(module("m", "2"), module("n", "2")))), { 0, 1, 0, 0 })
	-- An editor that never answers does not hold up the rest.
	w.seen.editor_hangs = true
	w.change({ { id = "3", code = "3" }, { id = "4", code = "3" } })
	same({ m.Source, w.held.of["4"].Source, #w.failed }, { "3", "3", 0 })
end

tests["what fails is said, and the rest goes on"] = function()
	local w = world()
	local p = w.whole(game_of({ class = "Nonsense", name = "x", { class = "Folder", name = "in" } }, module("m", "1")))
	same(count(p), { 3, 0, 0, 0 })
	same({ #w.failed, w.failed[1].id }, { 1, "3" })
	has(w.failed[1].what, "cannot make a Nonsense")
	same(check.lines(w.game:GetService("ReplicatedStorage")), "ModuleScript m: 1")
	-- A model that Studio cannot read leaves the scripts.
	w.seen.model_error = "broken"
	w.whole(game_of({ class = "Part", name = "p", values = { Transparency = 1 } }, module("m", "2")))
	same(w.failed, { { id = "", what = "Studio cannot read the properties: broken" } })
	same(check.lines(w.game:GetService("ReplicatedStorage")), "ModuleScript m: 2\nPart p")
end

tests["a model that lost its names is read by its order"] = function()
	local w = world()
	w.seen.loses_names = true
	w.whole(game_of({ class = "Part", name = "p", values = { Transparency = 0.5 } }, module("m", "1"), { class = "Part", name = "q", values = { Transparency = 1 } }))
	same({ w.failed, w.held.of["3"].Transparency, w.held.of["5"].Transparency, w.held.of["5"].Name }, { {}, 0.5, 1, "q" })
end

tests["a place that is not as we left it"] = function()
	local w = world()
	w.whole(game_of({ class = "Folder", name = "a", module("m", "1") }))
	w.held.of["4"].Parent = nil
	same(w.change({ { id = "4", code = "2" } }).is_lost, true)
	same(count(w.whole(game_of({ class = "Folder", name = "a", module("m", "2") }), "s", true)), { 1, 0, 0, 0 })
	w.held.of["3"].Parent = nil
	same(w.change({ { id = "9", new = true, parent = "3", class = "Folder", name = "x" } }).is_lost, true)
	-- To remove what is gone already is nothing.
	local p = w.change({}, { "3" })
	same({ p.is_lost, #w.failed }, { false, 0 })
	-- Below what the person took away everything still has its parent.
	w = world()
	w.whole(game_of({ class = "Folder", name = "a", { class = "Folder", name = "b", module("m", "1") } }, { class = "ObjectValue", name = "o" }))
	w.held.of["3"].Parent = nil
	same(w.held.of["5"].Parent ~= nil, true)
	same(w.change({ { id = "5", code = "2" } }).is_lost, true)
	same(w.change({ { id = "9", new = true, parent = "4", class = "Folder", name = "x" } }).is_lost, true)
	same(w.change({ { id = "6", refs = { Value = "5" } } }).is_lost, true)
end

tests["something new takes the place of what the person made alike"] = function()
	local w = world()
	w.whole(game_of(module("m", "1")))
	local mine = add(w.held.of["2"], "ModuleScript", "n")
	w.change({ { id = "9", new = true, parent = "2", class = "ModuleScript", name = "n", code = "2" }, { id = "10", new = true, parent = "2", class = "ModuleScript", name = "m", code = "3" } })
	same(w.held.of["9"] == mine, true)
	same(check.lines(w.held.of["2"]), "ModuleScript m: 1\nModuleScript m: 3\nModuleScript n: 2")
end

tests["a project that is a model is refused"] = function()
	local w = world()
	local is_done, why = pcall(w.look, { class = "Folder", name = "lib" })
	same(is_done, false)
	has(why, "is a model, not a place")
end

tests["a packet that is cut off"] = function()
	local w = world()
	local text = packets.pack(3, { { id = "1", code = "return 1" } })
	same(packet.is(text), true)
	same(packet.is('{"here":42}'), false)
	same(packet.is(""), false)
	local read = packet.read(text, w.studio.decode)
	same({ read.number, read.code(read.nodes[1]) }, { 3, "return 1" })
	read = packet.read(string.sub(text, 1, -2), w.studio.decode)
	has(select(2, pcall(read.code, read.nodes[1])), "cut off")
	has(select(2, pcall(packet.read, string.sub(text, 1, 10), w.studio.decode)), "cut off")
end

return tests
