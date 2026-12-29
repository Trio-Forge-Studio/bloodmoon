-- Runs in edit mode, by Studio's `--task RunScript`, for ../studio-place.mjs, which writes in what stands between `@`.
local service = game:GetService("StudioTestService")
local mode = "@MODE@"
local BLANKS = string.rep(" ", 4096)

-- Studio writes its output file 4096 bytes at a time: this brings out what was said before.
task.spawn(function()
	while true do
		print(BLANKS)
		task.wait(2)
	end
end)

-- Studio forgets a playtest that is asked for while it still opens the place. Until it has, its frames are slow.
local quick, began = 0, os.clock()
while (quick < 30 or os.clock() - began < 3) and os.clock() - began < 30 do
	quick = if task.wait() < 0.05 then quick + 1 else 0
end
--@RUN@
if mode ~= "none" then
	print("[place] starts", mode)
	local is_done, why = pcall(function()
		if mode == "run" then
			service:ExecuteRunModeAsync({})
		elseif mode == "1" then
			service:ExecutePlayModeAsync({})
		else
			service:ExecuteMultiplayerTestAsync(tonumber(mode), {})
		end
	end)
	print(if is_done then "[place] is over" else `[place] cannot start: {why}`)
end
