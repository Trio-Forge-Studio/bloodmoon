-- Runs in edit mode, by Studio's `--task RunScript`, with the rights of the command bar. Starts Run mode, then Play mode,
-- each when there are specs for it. The results are said by `studio.luau`, and only go through the output.
local HttpService = game:GetService("HttpService")
local service = game:GetService("StudioTestService")
local own = game:GetService("ServerScriptService").Bloodmoon.studio_run
local BLANKS = string.rep(" ", 4096)

-- The output begins with this source, but none of its lines begins with the mark.
local function say(event: any)
	print("@bloodmoon " .. HttpService:JSONEncode(event))
	print(BLANKS)
end

-- A script in a running game cannot read the source of another.
for _, module in game:GetDescendants() do
	pcall(function()
		if module:IsA("ModuleScript") then
			module:SetAttribute("BloodmoonSource", module.Source)
		end
	end)
end

-- Studio forgets a session that is asked for while it is still opening the place, with its plugins: when it is idle at
-- last, it takes the session for ended, and the call gives `nil`, though the session runs on. Nothing tells a script when
-- that is, but until then its frames are slow.
local quick, began = 0, os.clock()
while (quick < 30 or os.clock() - began < 3) and os.clock() - began < 30 do
	quick = if task.wait() < 0.05 then quick + 1 else 0
end

for _, mode in { "run", "play" } do
	if HttpService:JSONDecode(own:GetAttribute("BloodmoonJob")).specs[mode] then
		own:SetAttribute("BloodmoonMode", mode)
		say({ kind = "starts", mode = mode, waited = os.clock() - began })
		local ok, result = pcall(function()
			if mode == "play" then
				return service:ExecutePlayModeAsync({})
			end
			return service:ExecuteRunModeAsync({})
		end)
		say({ kind = "came back", mode = mode, is_lost = result == nil, why = if ok then nil else tostring(result) })
		if result == nil then
			-- The session may still say its results. Whoever reads them ends Studio.
			task.wait(3600)
		end
	end
end
say({ kind = "done" })
