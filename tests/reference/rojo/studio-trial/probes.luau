-- What the plugin relies on in Studio, each asked on its own. Put into witness.luau by the script. Each answers what it found, or
-- fails. The list is that of packages/rojo/studio/README.md, but for what the edits of the trial show. What they make has no parent, so the
-- place stays as it is.
local ChangeHistoryService = game:GetService("ChangeHistoryService")
local SerializationService = game:GetService("SerializationService")

local function fresh(class: string, name: string)
	local instance = Instance.new(class)
	instance.Name = name
	return instance
end

-- The model of these instances, read again.
local function there_and_back(all)
	return SerializationService:DeserializeInstancesAsync(SerializationService:SerializeInstancesAsync(all))
end

-- How long a request takes to fail, and with which words: the plugin knows by them that only nobody listens.
local function nobody_at_a_port()
	local from = os.clock()
	local ok, why = pcall(HttpService.RequestAsync, HttpService, { Url = "http://localhost:34876/bloodmoon" })
	assert(not ok, "somebody answers")
	local took = math.round((os.clock() - from) * 1000)
	local text = string.lower(why)
	assert(string.find(text, "connectfail") or string.find(text, "refused") or string.find(text, "timeout") or string.find(text, "timedout"), `other words, after {took} ms: {why}`)
	return `after {took} ms: {why}`
end

-- What comes through a WebSocket that sends all 256 bytes.
local function through_a_socket()
	local client = HttpService:CreateWebStreamClient(Enum.WebStreamClientType.WebSocket, { Url = "ws://localhost:@PORT@/@TOKEN@" })
	local got, wrong
	client.MessageReceived:Connect(function(message)
		got = message
	end)
	client.Error:Connect(function(status, message)
		wrong = `status {status}: {message}`
	end)
	local from = os.clock()
	while not got and not wrong and os.clock() - from < 5 do
		task.wait()
	end
	client:Close()
	assert(got, wrong or "nothing came for 5 seconds")
	assert(typeof(got) == "string", `a message is a {typeof(got)}`)
	assert(#got == 256, `{#got} bytes came of 256`)
	for i = 1, 256 do
		assert(string.byte(got, i) == i - 1, `byte {i - 1} came as {string.byte(got, i)}`)
	end
end

local probes = {
	{
		"this is edit mode, and nothing runs",
		function()
			assert(RunService:IsEdit() and not RunService:IsRunning())
		end,
	},
	{
		"\"Allow HTTP Requests\" is off, and a plugin may ask all the same",
		function()
			return `HttpEnabled is {HttpService.HttpEnabled}`
		end,
	},
	{
		"nobody listens at a port of localhost",
		function()
			return nobody_at_a_port()
		end,
	},
	{
		"an answer of 20 MB comes whole",
		function()
			local from = os.clock()
			local body = HttpService:RequestAsync({ Url = "http://localhost:@PORT@/@TOKEN@/big" }).Body
			assert(#body == 20 * 1024 * 1024 and string.sub(body, -4) == "cdef", `{#body} bytes`)
			return `in {math.round((os.clock() - from) * 1000)} ms`
		end,
	},
	{
		"a binary message of a WebSocket is a string with the same bytes",
		function()
			through_a_socket()
		end,
	},
	{
		"a binary model is read: names, order, attributes and tags",
		function()
			local part = fresh("Part", "17")
			part:SetAttribute("Price", 12)
			part:AddTag("Trial")
			local all = there_and_back({ part, fresh("Folder", "2") })
			assert(#all == 2 and all[1].Name == "17" and all[2].Name == "2", "not the same instances in the same order")
			assert(all[1]:GetAttribute("Price") == 12 and all[1]:HasTag("Trial"), "without its attributes or tags")
		end,
	},
	{
		"Enum:FromValue gives the item for a number",
		function()
			assert(Enum.Material:FromValue(288) == Enum.Material.Neon)
		end,
	},
	{
		"MeshId can be read, and gives an error when it is assigned",
		function()
			local part = fresh("MeshPart", "one") :: any
			assert(part.MeshId == "")
			local ok, why = pcall(function()
				part.MeshId = "rbxasset://fonts/sword.mesh"
			end)
			assert(not ok, `it could be assigned, and is {part.MeshId}`)
			return why
		end,
	},
	{
		"ResetPropertyToDefault, for a number and for a reference",
		function()
			local part, value = fresh("Part", "one") :: any, fresh("ObjectValue", "two") :: any
			part.Transparency = 0.5
			part:ResetPropertyToDefault("Transparency")
			assert(part.Transparency == 0)
			value.Value = part
			value:ResetPropertyToDefault("Value")
			assert(value.Value == nil, "the reference stays")
		end,
	},
	{
		"a script takes 250,000 characters by UpdateSourceAsync, though Source does not",
		function()
			local script = fresh("ModuleScript", "one") :: any
			local code = `return "{string.rep("x", 250000)}"`
			local ok, why = pcall(function()
				script.Source = code
			end)
			game:GetService("ScriptEditorService"):UpdateSourceAsync(script, function()
				return code
			end)
			assert(script.Source == code, `{#script.Source} characters`)
			return if ok then "Source takes them too" else why
		end,
	},
	{
		"steps for undo",
		function()
			return `TryBeginRecording is a {typeof(ChangeHistoryService.TryBeginRecording)}, one is open: {ChangeHistoryService:IsRecordingInProgress()}`
		end,
	},
	{
		"what a plugin keeps is there again",
		function()
			plugin:SetSetting("BloodmoonTrial", "one|two")
			local kept = plugin:GetSetting("BloodmoonTrial")
			plugin:SetSetting("BloodmoonTrial", nil)
			assert(kept == "one|two", tostring(kept))
		end,
	},
	{
		"the colors of Studio's theme",
		function()
			return tostring((settings() :: any).Studio.Theme:GetColor(Enum.StudioStyleGuideColor.MainBackground))
		end,
	},
	{
		"the ids of a place that is only a file",
		function()
			return `PlaceId {game.PlaceId}, GameId {game.GameId}, name {game.Name}`
		end,
	},
}
