-- Runs in edit mode, by `--task RunScript`. Starts Run mode, waits for the `Script` in the place, and says what came
-- back. A place with a `PlayerQuestions` is started in Play mode, which has a player. "nil" though the script ran is
-- the fault that others report.
local service = game:GetService("StudioTestService")
local began = os.clock()
local ok, result = pcall(function()
	if game:GetService("ServerScriptService"):FindFirstChild("PlayerQuestions") then
		return service:ExecutePlayModeAsync({})
	end
	return service:ExecuteRunModeAsync({ sent = "from edit mode" })
end)
print("TRIAL came back", ok, typeof(result), string.format("%.2f s", os.clock() - began))
if type(result) == "table" then
	print("TRIAL result", game:GetService("HttpService"):JSONEncode(result))
else
	print("TRIAL result", result)
end
-- The game may still run after a "nil". Studio quits when this script ends, so leave it the time to say its answers.
if result == nil and game:GetService("ServerScriptService"):FindFirstChild("PlayerQuestions") then
	task.wait(60)
	print("TRIAL waited", string.format("%.2f s", os.clock() - began))
end
-- In two parts, as the output begins with this source.
print("TRIAL " .. "END")
