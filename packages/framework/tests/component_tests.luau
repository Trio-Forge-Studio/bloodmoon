-- Objects with a tag: a piece for each, from when the tag and the instance are there until one of them goes.
local help = require("./game")
local signal = require("../../testing/luau/roblox/signal")

local same, log, reported = help.same, help.log, help.reported
local tests = {}

-- As a place is set: signals come at once, or at the end of what runs.
local function modes(run: (any) -> ())
	for _, behavior in { "Immediate", "Deferred" } do
		run(help.new({ signal_behavior = behavior }))
	end
end

local function thing(game: any, name: string, parent: any?): any
	local made = game.env.Instance.new("Folder")
	made.Name = name
	made.Parent = parent
	return made
end

-- A component that notes its pieces. Its shape is the name, unless `body` says otherwise.
local function begin(game: any, body: ((any, any) -> any)?): any
	local doors
	local service = game.it.Component("Doors", nil, "Door", function(instance)
		game.note(`+{instance.Name}`)
		game.it.cleanup(function()
			game.note(`-{instance.Name}`)
		end)
		return if body then body(instance, nil) else instance.Name
	end)
	game.it.start({ service, game.it.Service("User", function()
		return { service }
	end, function()
		local _, value = service.run()
		doors = value
		game.note(`all: {table.concat(doors.all(), " ")}`)
	end) })
	return doors
end

tests["a piece begins with the tag, also for what is there already, and ends when the tag or the instance goes"] = function()
	local game = help.new()
	local workspace = game.env.workspace
	local a, away = thing(game, "a", workspace), thing(game, "away")
	a:AddTag("Door")
	away:AddTag("Door")
	local doors = begin(game)
	-- Before those who need the component.
	log(game, "+a, all: a")
	away.Parent = workspace
	local b = thing(game, "b", workspace)
	b:AddTag("Door")
	game.settle()
	log(game, "+away, +b")
	same(doors.of(b), "b")
	same(doors.of(workspace), nil)
	b.Parent = a
	game.settle()
	log(game, "")
	a.Parent = nil
	game.settle()
	log(game, "-a, -b")
	away:RemoveTag("Door")
	game.settle()
	log(game, "-away")
	same(#doors.all(), 0)
	a.Parent = workspace
	game.settle()
	log(game, "+a, +b")
	a:Destroy()
	game.settle()
	log(game, "-a, -b")
	reported(game, "")
end

tests["add and remove act at once, and add gives the attributes first"] = function()
	modes(function(game)
		local workspace = game.env.workspace
		local Door = game.it.tag("Door")
		same(Door.name, "Door")
		local doors
		local service = game.it.Component("Doors", nil, Door, function(instance, attributes)
			game.note(`{instance.Name} {attributes.open}`)
			return { name = instance.Name }
		end)
		game.it.start({ service, game.it.Service("User", function()
			return { service }
		end, function()
			local _, value = service.run()
			doors = value
		end) })
		local a, b = thing(game, "a", workspace), thing(game, "b")
		doors.add(a, { open = true })
		log(game, "a true")
		same(doors.of(a).name, "a")
		doors.add(b, { open = false })
		same(doors.of(b), nil)
		b.Parent = workspace
		game.settle()
		log(game, "b false")
		local first = doors.of(a)
		doors.remove(a)
		same(doors.of(a), nil)
		same(a:HasTag("Door"), false)
		doors.add(a)
		same(doors.of(a) ~= first, true)
		local second = doors.of(a)
		game.settle()
		same(doors.of(a), second)
		log(game, "a true")
		local c = thing(game, "c", workspace)
		Door.add(c, { open = 1 })
		game.settle()
		log(game, "c 1")
		-- An event for one that is still there ends nothing.
		local removed = game.env.game:GetService("CollectionService"):GetInstanceRemovedSignal("Door")
		signal.fire(removed, a)
		game.settle()
		game.settle()
		same(doors.of(a), second)
		same(signal.count(removed), 1)
		game.close()
		same(signal.count(removed), 0)
		for _, call in { doors.all, doors.of, doors.add, doors.remove } do
			help.raises(function()
				call(a)
			end, "Doors has ended")
		end
	end)
end

tests["attributes are followed, and setting one sets it on the instance"] = function()
	modes(function(game)
		local a = thing(game, "a", game.env.workspace)
		a:SetAttribute("open", false)
		a:AddTag("Door")
		local attributes
		game.it.start({ game.it.Component("Doors", nil, "Door", function(_, given)
			attributes = given
			game.core.effect(function()
				game.note(`open {given.open}, color {given.color}`)
			end)
		end) })
		log(game, "open false, color nil")
		attributes.open = true
		log(game, "open true, color nil")
		same(a:GetAttribute("open"), true)
		a:SetAttribute("color", "red")
		game.settle()
		log(game, "open true, color red")
		a:SetAttribute("color", nil)
		game.settle()
		log(game, "open true, color nil")
		a:RemoveTag("Door")
		game.settle()
		same(signal.count(a.AttributeChanged), 0)
		reported(game, "")
	end)
end

tests["an error in one piece ends that piece alone, and a program can fail or wait"] = function()
	local game = help.new()
	local NoPanel = game.effect.TaggedError("NoPanel")
	for _, name in { "bad", "fails", "slow", "good" } do
		thing(game, name, game.env.workspace):AddTag("Door")
	end
	local doors
	local service = game.it.Component("Doors", nil, "Door", function(instance)
		game.it.cleanup(function()
			game.note(`-{instance.Name}`)
		end)
		if instance.Name == "bad" then
			error("boom")
		elseif instance.Name == "fails" then
			return NoPanel.new({})
		elseif instance.Name == "slow" then
			game.task.wait(1)
		end
		return nil, instance.Name
	end, true)
	game.it.start({ service, game.it.Service("User", function()
		return { service }
	end, function()
		local _, value = service.run()
		doors = value
	end) })
	same(table.concat(doors.all(), " "), "good")
	log(game, "-bad, -fails")
	reported(game, "boom\nfailed with NoPanel, and nobody answered it")
	game.pass(1.1)
	same(table.concat(doors.all(), " "), "slow good")
end

tests["a piece may take its own tag away, or that of another"] = function()
	local game = help.new()
	local workspace = game.env.workspace
	local a, b = thing(game, "a", workspace), thing(game, "b", workspace)
	a:AddTag("Door")
	b:AddTag("Door")
	local doors = begin(game, function(instance)
		instance:RemoveTag("Door")
		b:RemoveTag("Door")
		game.note("goes on")
		return "shape"
	end)
	game.settle()
	log(game, "+a, -a, goes on, all: ")
	same(#doors.all(), 0)
	reported(game, "")
end

-- Whatever happens to tags and parents, and whether signals come at once or at the end of the frame: a piece for each that is there.
tests["random tags: there is one piece for each instance in the game with the tag"] = function()
	for seed = 1, 600 do
		local random = seed * 7919 + 13
		local function draw(n: number): number
			random = (random * 1103515245 + 12345) % 2147483648
			return random // 65536 % n + 1
		end
		local function check(ok: any, text: string)
			if not ok then
				error(`seed {seed}: {text}`, 0)
			end
		end
		local game = help.new({ signal_behavior = if seed % 2 == 0 then "Deferred" else nil })
		local workspace = game.env.workspace
		local all: { any } = {}
		for i = 1, 8 do
			all[i] = thing(game, `T{i}`, if draw(2) == 1 then workspace else nil)
			if draw(2) == 1 then
				all[i]:AddTag("Door")
			end
		end
		-- For each instance the pieces that live, those that failed, and what `of` has to give.
		local live, order = {}, {}
		local doors
		local service = game.it.Component("Doors", nil, "Door", function(instance)
			check(not live[instance], `{instance.Name} has one piece`)
			local one: any = { shape = { name = instance.Name } }
			live[instance] = one
			table.insert(order, one)
			local kind = draw(6)
			game.it.cleanup(function()
				check(live[instance] == one, `the piece of {instance.Name} ends once`)
				live[instance] = nil
				one.hasEnded = true
				if kind == 1 then
					game.task.wait(0.5)
				end
			end)
			if kind == 2 then
				one.hasFailed = true
				error("on purpose")
			elseif kind == 3 then
				one.isBusy = true
				game.task.wait(draw(3) / 4)
				check(not one.hasEnded, `the piece of {instance.Name} goes on after its end`)
				one.isBusy = false
			elseif kind == 4 then
				all[draw(8)]:RemoveTag("Door")
			end
			return one.shape
		end)
		game.it.start({ service, game.it.Service("User", function()
			return { service }
		end, function()
			local _, value = service.run()
			doors = value
		end) })
		for _ = 1, 30 do
			local it = all[draw(8)]
			local kind = draw(8)
			if kind == 1 then
				it:AddTag("Door")
			elseif kind == 2 then
				it:RemoveTag("Door")
			elseif kind == 3 then
				it.Parent = nil
			elseif kind == 4 then
				it.Parent = workspace
			elseif kind == 5 then
				local other = all[draw(8)]
				if other ~= it and not other:IsDescendantOf(it) then
					it.Parent = other
				end
			elseif kind == 6 then
				doors.add(it)
			elseif kind == 7 then
				doors.remove(it)
				check(doors.of(it) == nil, "remove acts at once")
			else
				it:RemoveTag("Door")
				it:AddTag("Door")
			end
			if draw(2) == 1 then
				-- A few frames, for what one event brings about in the next.
				game.pass(draw(12) / 12)
				local shapes = {}
				for _, one in all do
					local isHere = one:HasTag("Door") and one:IsDescendantOf(game.env.game)
					local piece = live[one]
					if isHere then
						local hasFailed = false
						for _, other in order do
							hasFailed = hasFailed or other.shape.name == one.Name and other.hasFailed
						end
						check(piece or hasFailed, `{one.Name} is there and has no piece`)
					else
						check(not piece, `{one.Name} is not there and still has a piece`)
					end
					local wanted = if piece and not piece.isBusy then piece.shape else nil
					check(doors.of(one) == wanted, `of gives the shape of {one.Name}`)
				end
				for _, one in order do
					if not one.hasEnded and not one.isBusy then
						table.insert(shapes, one.shape.name)
					end
				end
				local given = {}
				for _, shape in doors.all() do
					table.insert(given, shape.name)
				end
				check(table.concat(given, " ") == table.concat(shapes, " "), `all gives {table.concat(given, " ")}, and not {table.concat(shapes, " ")}`)
			end
		end
		game.close()
		game.pass(3)
		check(next(live) == nil, "all pieces end with the service")
		for _, one in game.reports do
			check(string.find(one.text, "on purpose", 1, true), one.text)
		end
		check(#game.thrown == 0, game.thrown[1])
	end
end

return tests
