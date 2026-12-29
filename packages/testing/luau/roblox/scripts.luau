-- `Enabled` of a script, which is `Disabled` the other way round. The stand-ins run no scripts.

-- parts: instances
return function(parts: any)
	local instances = parts.instances

	local function set(object: any, is_disabled: boolean)
		if object.Disabled ~= is_disabled then
			instances.set_quiet(object, "Disabled", is_disabled)
			instances.changed(object, "Disabled")
			instances.changed(object, "Enabled")
		end
	end

	instances.define("BaseScript", {
		get = {
			Enabled = function(object: any): boolean
				return not object.Disabled
			end,
		},
		set = {
			Disabled = set,
			Enabled = function(object: any, is_enabled: boolean)
				set(object, not is_enabled)
			end,
		},
	})
end
