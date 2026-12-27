-- Studio, as far as the plugin asks for it, in Lune: its instances are those of Lune's `roblox` library, the rest is made here.
local roblox = require("@lune/roblox")
local serde = require("@lune/serde")
local task = require("@lune/task")

local stand_in = {}

-- A property that Roblox computes from another, and Lune does not know.
pcall(roblox.implementProperty, "BasePart", "Position", function(part)
	return part.CFrame.Position
end, function(part, value)
	part.CFrame = part.CFrame - part.CFrame.Position + value
end)

-- Time as it is.
function stand_in.real_time()
	return {
		clock = os.clock,
		wait = task.wait,
		spawn = task.spawn,
		outside = function(work)
			return work()
		end,
	}
end

-- Time that only goes on when it is told. What waits is resumed in order.
function stand_in.time()
	local time: any = { now = 0 }
	function time.clock()
		return time.now
	end
	local waiting: { { at: number, order: number, thread: thread, work: (() -> any)? } } = {}
	local order = 0

	local function resume(thread, ...)
		local is_done, why = coroutine.resume(thread, ...)
		if not is_done then
			error(debug.traceback(thread, tostring(why)), 0)
		end
	end
	function time.spawn(f)
		resume(coroutine.create(f))
	end
	function time.wait(seconds)
		order += 1
		table.insert(waiting, { at = time.now + seconds, order = order, thread = coroutine.running() })
		coroutine.yield()
	end
	-- What Lune does in its own time: only the thread that has `pass` may wait for that.
	function time.outside(work)
		order += 1
		table.insert(waiting, { at = time.now, order = order, thread = coroutine.running(), work = work })
		local reply = coroutine.yield()
		return if reply[1] then reply[2] else error(reply[2], 0)
	end
	-- Lets so many seconds pass.
	function time.pass(seconds)
		local until_then = time.now + seconds
		while true do
			local first
			for i, w in waiting do
				local best = waiting[first]
				if w.at <= until_then and (not first or w.at < best.at or (w.at == best.at and w.order < best.order)) then
					first = i
				end
			end
			if not first then
				break
			end
			local w = table.remove(waiting, first) :: any
			-- A wait of nothing takes a frame.
			time.now = math.max(time.now + 0.001, w.at)
			if w.work then
				resume(w.thread, { pcall(w.work) })
			else
				resume(w.thread)
			end
		end
		time.now = math.max(time.now, until_then)
	end
	return time
end

-- A Studio with the place `game`. What a test wants to see or to change is in the second table.
function stand_in.make(game: any, time: any): (any, any)
	local seen = {
		is_edit = true, place_id = 0, steps = 0, open_steps = 0, settings = {}, selected = {},
		-- By script: what its editor shows.
		editors = {}, updates = 0,
		-- Properties that no script can set, `Class.Name`.
		locked = {},
	}
	local studio: any = {
		game = game,
		service = function(class)
			local is_there, service = pcall(function()
				return game:GetService(class)
			end)
			return if is_there then service else nil
		end,
		place_id = function()
			return seen.place_id
		end,
		take_ids = function(place, universe)
			seen.taken = { place, universe }
		end,
		is_edit = function()
			return seen.is_edit
		end,
		new = function(class)
			return roblox.Instance.new(class)
		end,
		reset = function(instance, property)
			if typeof(instance[property]) == "Instance" then
				-- Lune takes no nil for a reference, but forgets one to what is destroyed.
				local nobody = roblox.Instance.new("Folder")
				instance[property] = nobody
				nobody:Destroy()
			else
				error("Lune cannot do that")
			end
		end,
		content = function(uri)
			return roblox.Content.fromUri(uri)
		end,
		open_model = function(bytes)
			if seen.model_error then
				error(seen.model_error, 0)
			end
			local instances = time.outside(function()
				return roblox.deserializeModel(buffer.tostring(bytes))
			end)
			if seen.loses_names then
				for i, instance in instances do
					instance.Name = "Instance" .. i
				end
			end
			return instances
		end,
		open_scripts = function()
			local open = {}
			for script in seen.editors do
				open[script] = true
			end
			return open
		end,
		is_open = function(script)
			return seen.editors[script] ~= nil
		end,
		seen_code = function(script)
			return seen.editors[script]
		end,
		change_open = function(script, code)
			if seen.editor_hangs then
				coroutine.yield()
			end
			time.wait(0.01)
			seen.updates += 1
			if seen.editors[script] then
				seen.editors[script] = code
			end
			script.Source = code
		end,
		begin_step = function()
			if seen.no_steps or seen.open_steps > 0 then
				return nil
			end
			seen.open_steps += 1
			return "step"
		end,
		end_step = function()
			seen.steps += 1
			seen.open_steps -= 1
		end,
		on_undo = function(on)
			seen.undo = on
		end,
		selected = function()
			return table.clone(seen.selected)
		end,
		select = function(instances)
			seen.selected = instances
		end,
		decode = function(json)
			return serde.decode("json", json)
		end,
		encode = function(value)
			return serde.encode("json", value)
		end,
		recall = function(key)
			return seen.settings[key]
		end,
		remember = function(key, value)
			seen.settings[key] = value
		end,
		clock = time.clock,
		time = function()
			return "12:00:00"
		end,
		wait = time.wait,
		spawn = time.spawn,
	}
	return studio, seen
end

return stand_in
