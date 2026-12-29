-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A callback may use what the call it is given to gives, where nothing needs to know what it returns.
local function states()
	local setState
	local _binding = useState(function()
		return {
			value = 1,
			foo = function(arg)
				return setState(arg)
			end,
			bar = function(arg)
				return setState(arg)
			end,
		}
	end)
	local state = _binding[1]
	setState = _binding[2]
	local setDirect, direct
	local _binding_1 = useState({
		value = 1,
		foo = function(arg)
			return setDirect(arg)
		end,
		bar = function()
			return setDirect(direct)
		end,
	})
	direct = _binding_1[1]
	setDirect = _binding_1[2]
	local setRun, run
	local _binding_2 = useState(function()
		return function()
			return setRun(run)
		end
	end)
	run = _binding_2[1]
	setRun = _binding_2[2]
	local pair
	pair = useState(function()
		return {
			value = 1,
			foo = function(arg)
				return pair[2](arg)
			end,
			bar = function() end,
		}
	end)
	return { state, setState, direct, run, pair }
end
local function refs()
	local ref
	ref = useRef(function()
		return ref.current()
	end)
	local held
	held = useRef({
		run = function()
			return held.current.run()
		end,
	})
	local again
	again = useCallback(function()
		return again()
	end, {})
	local memo
	memo = useMemo(function()
		return {
			value = 1,
			foo = function()
				return memo.bar(1)
			end,
			bar = function()
				return memo.foo(1)
			end,
		}
	end, {})
	return { ref, held, again, memo }
end
local function sounds()
	local sound
	sound = Sound.new({
		onError = function()
			sound:once("unlock", function() end)
			return nil
		end,
	})
	local plain
	plain = Sound.new({
		onError = function()
			return sound:once("unlock", function() end)
		end,
		onAny = function()
			return plain.id
		end,
	})
	local helped
	local function help()
		return helped.id
	end
	helped = Sound.new({
		onError = function()
			return help()
		end,
	})
	return { sound, plain, helped }
end
local function calls(signal)
	local connection
	connection = signal:Connect(function()
		return connection:Disconnect()
	end)
	local timer
	timer = later(function()
		return timer:stop()
	end)
	local object
	object = {
		inner = later(function()
			return object.inner:stop()
		end),
	}
	local second
	local _binding = { later(function()
		return second()
	end), function()
		return 1
	end }
	local first = _binding[1]
	second = _binding[2]
	return { connection, timer, object, first }
end
return {
	states = states,
	refs = refs,
	sounds = sounds,
	calls = calls,
}
