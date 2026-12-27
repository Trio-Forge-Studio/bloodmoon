--!strict
-- Everything of Studio that the plugin uses. No other module but the window and `main` knows it.
local types = require("./types")

local ChangeHistoryService = game:GetService("ChangeHistoryService")
local HttpService = game:GetService("HttpService")
local RunService = game:GetService("RunService")
local ScriptEditorService = game:GetService("ScriptEditorService")
local Selection = game:GetService("Selection")
local SerializationService = game:GetService("SerializationService")

local studio = {}

local function connect(address: string, on: types.Listener): types.Socket
	local client = HttpService:CreateWebStreamClient(Enum.WebStreamClientType.WebSocket, { Url = address })
	client.Opened:Connect(function()
		on.opened()
	end)
	client.MessageReceived:Connect(on.message)
	client.Closed:Connect(function()
		on.closed("")
	end)
	client.Error:Connect(function(status, message)
		on.closed(if message ~= "" then message else `status {status}`)
	end)
	return {
		send = function(text)
			client:Send(text)
		end,
		close = function()
			client:Close()
		end,
	}
end

function studio.make(plugin: Plugin): types.Studio
	return {
		game = game,
		service = function(class)
			local is_there, service = pcall(game.GetService, game, class)
			return if is_there then service else nil
		end,
		place_id = function()
			return game.PlaceId
		end,
		take_ids = function(place, universe)
			if place and place ~= game.PlaceId then
				game:SetPlaceId(place)
			end
			if universe and universe ~= game.GameId then
				game:SetUniverseId(universe)
			end
		end,
		is_edit = function()
			return RunService:IsEdit()
		end,

		new = function(class)
			return Instance.new(class :: any)
		end,
		reset = function(instance, property)
			instance:ResetPropertyToDefault(property)
		end,
		content = function(uri)
			return Content.fromUri(uri)
		end,
		open_model = function(bytes)
			return SerializationService:DeserializeInstancesAsync(bytes)
		end,

		open_scripts = function()
			local open = {}
			for _, document in ScriptEditorService:GetScriptDocuments() :: { ScriptDocument } do
				local script = if document:IsCommandBar() then nil else document:GetScript()
				if script then
					open[script :: Instance] = true
				end
			end
			return open
		end,
		is_open = function(script)
			return ScriptEditorService:FindScriptDocument(script :: LuaSourceContainer) ~= nil
		end,
		seen_code = function(script)
			return ScriptEditorService:GetEditorSource(script :: LuaSourceContainer)
		end,
		change_open = function(script, code)
			ScriptEditorService:UpdateSourceAsync(script :: LuaSourceContainer, function()
				return code
			end)
		end,

		begin_step = function(name)
			return ChangeHistoryService:TryBeginRecording(name, name)
		end,
		end_step = function(step)
			ChangeHistoryService:FinishRecording(step, Enum.FinishRecordingOperation.Commit)
		end,
		on_undo = function(on)
			ChangeHistoryService.OnUndo:Connect(on)
		end,
		selected = function()
			return Selection:Get()
		end,
		select = function(instances)
			Selection:Set(instances)
		end,

		ask = function(address)
			local is_done, reply = pcall(HttpService.RequestAsync, HttpService, { Url = address, Method = "GET" })
			if not is_done then
				return false, tostring(reply)
			elseif not reply.Success then
				return false, `HTTP {reply.StatusCode} {reply.StatusMessage}`
			end
			return true, reply.Body
		end,
		connect = connect,
		decode = function(json)
			return HttpService:JSONDecode(json)
		end,
		encode = function(value)
			return HttpService:JSONEncode(value)
		end,

		recall = function(key)
			return plugin:GetSetting(key)
		end,
		remember = function(key, value)
			plugin:SetSetting(key, value)
		end,
		clock = os.clock,
		time = function()
			return os.date("%H:%M:%S") :: string
		end,
		wait = function(seconds)
			task.wait(seconds)
		end,
		spawn = function(f)
			task.spawn(f)
		end,
	}
end

return studio
