-- What the plugin relies on in Studio, each asked on its own. Put into witness.luau by the script. Each answers what it found, or
-- fails. What they make is in no place: it has no parent.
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

local probes = {
	{
		"this is edit mode, and nothing runs",
		function()
			assert(RunService:IsEdit() and not RunService:IsRunning())
		end,
	},
	{
		"a request to a port where nobody listens fails, and how long that takes",
		function()
			local from = os.clock()
			local ok, why = pcall(HttpService.RequestAsync, HttpService, { Url = "http://127.0.0.1:34876/bloodmoon" })
			assert(not ok, "somebody answers")
			return `{math.round((os.clock() - from) * 1000)} ms: {why}`
		end,
	},
	{
		"the same by the name localhost",
		function()
			local from = os.clock()
			local ok, why = pcall(HttpService.RequestAsync, HttpService, { Url = "http://localhost:34876/bloodmoon" })
			assert(not ok, "somebody answers")
			return `{math.round((os.clock() - from) * 1000)} ms: {why}`
		end,
	},
	{
		"a WebSocket client can be made",
		function()
			local client = HttpService:CreateWebStreamClient(Enum.WebStreamClientType.WebSocket, { Url = "ws://127.0.0.1:34876/bloodmoon/changes" })
			client:Close()
			return client.ClassName
		end,
	},
	{
		"a binary model is written and read, with attributes and tags",
		function()
			local part = fresh("Part", "one")
			part:SetAttribute("Price", 12)
			part:AddTag("Trial")
			local all = there_and_back({ part, fresh("Folder", "two") })
			assert(#all == 2 and all[1].Name == "one" and all[2].Name == "two", "not the same instances in the same order")
			assert(all[1]:GetAttribute("Price") == 12 and all[1]:HasTag("Trial"), "without its attributes or tags")
		end,
	},
	{
		"a service cannot be in a model",
		function()
			local ok, why = pcall(there_and_back, { game:GetService("Lighting") })
			return if ok then "it can" else why
		end,
	},
	{
		"properties can be set back to their default",
		function()
			local part = fresh("Part", "one")
			part.Transparency = 0.5
			part:ResetPropertyToDefault("Transparency")
			assert(part.Transparency == 0)
		end,
	},
	{
		"the source of a script that is not open",
		function()
			local script = fresh("ModuleScript", "one")
			script.Source = "return 1"
			assert(script.Source == "return 1")
		end,
	},
	{
		"a script with more than 200,000 characters",
		function()
			local script = fresh("ModuleScript", "one")
			script.Source = `return "{string.rep("x", 250000)}"`
			assert(#script.Source > 250000)
		end,
	},
	{
		"ScriptEditorService has what is needed",
		function()
			return `{typeof(ScriptEditorService.UpdateSourceAsync)}, {typeof(ScriptEditorService.FindScriptDocument)}, {typeof(ScriptEditorService.GetEditorSource)}`
		end,
	},
	{
		"steps for undo can be recorded",
		function()
			return `{typeof(ChangeHistoryService.TryBeginRecording)}, recording now: {ChangeHistoryService:IsRecordingInProgress()}`
		end,
	},
	{
		"what a plugin keeps is there again",
		function()
			plugin:SetSetting("BloodmoonTrial", { "one" })
			local kept = plugin:GetSetting("BloodmoonTrial")
			plugin:SetSetting("BloodmoonTrial", nil)
			assert(kept[1] == "one")
		end,
	},
	{
		"the numbers of a place that is only a file",
		function()
			return `PlaceId {game.PlaceId}, GameId {game.GameId}, name {game.Name}`
		end,
	},
}
