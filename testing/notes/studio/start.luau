-- Runs in edit mode, by `--task RunScript`. Starts Run mode, waits for the `Script` in `trial.rbxlx`, and says what
-- came back. "nil" though the script ran is the fault that others report.
local service = game:GetService("StudioTestService")
local began = os.clock()
local ok, result = pcall(function()
	return service:ExecuteRunModeAsync({ sent = "from edit mode" })
end)
print("TRIAL came back", ok, typeof(result), string.format("%.2f s", os.clock() - began))
if type(result) == "table" then
	print("TRIAL result", game:GetService("HttpService"):JSONEncode(result))
else
	print("TRIAL result", result)
end
print("TRIAL END")
