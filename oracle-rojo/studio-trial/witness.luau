-- The second plugin of the trial (../studio-trial.mjs): it looks at the place and tells the script what it sees. It changes nothing in
-- the place. It asks the script for a question, answers it, and asks for the next.

-- What is Studio's comes in as `studio`, so that the same code runs in Lune (stand_in.luau).
local function witness(studio)
	local game = studio.game

	-- The instance at the end of a way of names from `game`, or nil.
	local function find(way)
		local at = nil
		for i, name in way do
			if i == 1 then
				local ok, service = pcall(game.GetService, game, name)
				at = if ok then service else nil
			else
				at = at:FindFirstChild(name)
			end
			if at == nil then
				return nil
			end
		end
		return at
	end

	local function short(n)
		return string.format("%.4g", n)
	end

	-- A value as a string that JavaScript can compare.
	local function shown(value)
		local kind = typeof(value)
		if kind == "number" then
			return short(value)
		elseif kind == "Vector3" then
			return `{short(value.X)}, {short(value.Y)}, {short(value.Z)}`
		elseif kind == "CFrame" then
			return shown(value.Position)
		elseif kind == "Color3" then
			return `{math.round(value.R * 255)}, {math.round(value.G * 255)}, {math.round(value.B * 255)}`
		elseif kind == "Instance" then
			return value:GetFullName()
		end
		return tostring(value)
	end

	-- `@name` is an attribute, `#name` whether it has a tag, anything else a property.
	local function value_of(instance, what)
		local first, rest = string.sub(what, 1, 1), string.sub(what, 2)
		if first == "@" then
			return instance:GetAttribute(rest)
		elseif first == "#" then
			return instance:HasTag(rest)
		end
		return instance[what]
	end

	-- What is at `way`: nil when there is no such instance.
	local function see(way, what)
		local instance = find(way)
		if instance == nil then
			return nil
		end
		local ok, value = pcall(value_of, instance, what)
		return if ok then shown(value) else `cannot be read: {value}`
	end

	-- The sum of Adler-32, as the script counts it too.
	local function sum_of(text)
		local a, b = 1, 0
		for from = 1, #text, 4096 do
			for _, byte in { string.byte(text, from, math.min(from + 4095, #text)) } do
				a += byte
				b += a
			end
			a %= 65521
			b %= 65521
		end
		return `{#text}:{a}:{b}`
	end

	local function tree(instance)
		local below = {}
		for _, child in instance:GetChildren() do
			table.insert(below, tree(child))
		end
		return {
			n = instance.Name,
			c = instance.ClassName,
			s = if instance:IsA("LuaSourceContainer") then sum_of(instance.Source) else nil,
			b = if #below > 0 then below else nil,
		}
	end

	local held = nil
	local answers = {
		hello = function()
			return { version = studio.version, isEdit = studio.is_edit(), playing = studio.playing() }
		end,
		probe = function()
			local out = {}
			for _, probe in studio.probes do
				local ok, said = pcall(probe[2])
				table.insert(out, { name = probe[1], ok = ok and said ~= false, said = if ok and said == nil then "" else tostring(said) })
			end
			return out
		end,
		see = function(q)
			local out = {}
			for i, one in q.all do
				out[i] = see(one[1], one[2]) or "nothing there"
			end
			return out
		end,
		-- Looks at each frame until it is so, and says when that was.
		await = function(q)
			local from = studio.now()
			while true do
				local value = see(q.way, q.what)
				local is_so = if q.gone then value == nil
					elseif q.has then value ~= nil and string.find(value, q.has, 1, true) ~= nil
					else value == q.is
				local now = studio.now()
				if is_so or now - from > q.limit then
					return { isSo = is_so, at = now, value = if value then string.sub(value, 1, 300) else nil }
				end
				studio.wait()
			end
		end,
		tree = function(q)
			local out = {}
			for i, way in q.ways do
				local instance = find(way)
				out[i] = if instance then tree(instance) else { n = "nothing there", c = "" }
			end
			return out
		end,
		-- Keeps an instance, to tell later whether it is still the same one that stands there.
		hold = function(q)
			held = find(q.way)
			return held ~= nil
		end,
		isHeld = function(q)
			return held ~= nil and find(q.way) == held
		end,
		open = function(q)
			return studio.open(find(q.way))
		end,
		-- What the editor shows of a script, or nil when it is not open.
		editor = function(q)
			return studio.editor(find(q.way))
		end,
		-- What a person does, where none is: only Lune has it.
		person = function(q)
			return studio.person(q)
		end,
	}

	local said = { }
	while true do
		local ok, question = pcall(studio.ask, said)
		said = {}
		if not ok then
			-- The script is not there, or no longer.
			studio.wait(1)
		elseif question.id then
			local is_fine, answer = pcall(answers[question.ask], question)
			said = { id = question.id, ok = is_fine, answer = answer }
			if not is_fine then
				said.answer = tostring(answer)
			end
		end
	end
end

if not plugin then
	return witness
end

-- In Studio. The script writes in what stands between `@`.
local HttpService = game:GetService("HttpService")
local RunService = game:GetService("RunService")
local ScriptEditorService = game:GetService("ScriptEditorService")

local function post(said)
	return HttpService:RequestAsync({
		Url = "http://127.0.0.1:@PORT@/@TOKEN@",
		Method = "POST",
		Headers = { ["Content-Type"] = "application/json" },
		Body = HttpService:JSONEncode(said),
	})
end

-- The server and the client of a playtest have plugins of their own.
if not RunService:IsEdit() then
	pcall(post, { note = `runs in a playtest too, server: {RunService:IsServer()}, client: {RunService:IsClient()}` })
	return
end
pcall(post, { note = "started, of generation @GENERATION@" })
plugin.Unloading:Connect(function()
	pcall(post, { note = "unloading, of generation @GENERATION@" })
end)

--@PROBES@

witness({
	game = game,
	version = version(),
	probes = probes,
	is_edit = function()
		return RunService:IsEdit()
	end,
	playing = function()
		return `IsEdit {RunService:IsEdit()}, IsRunning {RunService:IsRunning()}`
	end,
	now = function()
		return DateTime.now().UnixTimestampMillis
	end,
	wait = task.wait,
	ask = function(said)
		local reply = post(said)
		if not reply.Success then
			error(reply.StatusMessage)
		end
		return HttpService:JSONDecode(reply.Body)
	end,
	open = function(script)
		return (ScriptEditorService:OpenScriptDocumentAsync(script))
	end,
	editor = function(script)
		return if ScriptEditorService:FindScriptDocument(script) then ScriptEditorService:GetEditorSource(script) else nil
	end,
})
