local help = require("./roblox_world")
local same, near, list, raises = help.same, help.near, help.list, help.raises

local env = help.world().env
local Vector2, Vector3, CFrame, Color3 = env.Vector2, env.Vector3, env.CFrame, env.Color3
local UDim, UDim2, Rect, Enum = env.UDim, env.UDim2, env.Rect, env.Enum

local tests = {}

tests["Vector3: parts have 32 bits"] = function()
	same(Vector3.new(0.1, 0, 0).X, 0.10000000149011612)
	same(Vector3.new(16777217, 0, 0).X, 16777216)
	same(Vector3.new(1, 2, 3) * 2, Vector3.new(2, 4, 6))
	same(2 * Vector3.new(1, 2, 3), Vector3.new(2, 4, 6))
	same(1 / Vector3.new(1, 2, 4), Vector3.new(1, 0.5, 0.25))
	same(Vector3.new(7, -7, 5) // 2, Vector3.new(3, -4, 2))
	same(-Vector3.one + Vector3.one, Vector3.zero)
	same(Vector3.new(3, 4, 0).Magnitude, 5)
	same(Vector3.new(0, 0, 9).Unit, Vector3.zAxis)
	same(Vector3.new("5").X, 5)
end

tests["Vector3: equal ones are one key, also with -0"] = function()
	local map = { [Vector3.new(1, 0, 2)] = "found" }
	same(map[Vector3.new(0.5, 0, 1) * 2], "found")
	same(map[-Vector3.new(-1, 0, -2)], "found")
	assert(rawequal(Vector3.new(1, 2, 3), Vector3.new(1, 2, 3)))
end

tests["Vector3: NaN equals nothing, not even itself"] = function()
	local nan = Vector3.zero.Unit
	assert(nan.X ~= nan.X)
	assert(nan ~= nan)
end

tests["Vector3: methods"] = function()
	local a, b = Vector3.new(1, 2, 3), Vector3.new(4, -5, 6)
	same(a:Dot(b), 12)
	same(Vector3.xAxis:Cross(Vector3.yAxis), Vector3.zAxis)
	same(a:Lerp(b, 0.5), Vector3.new(2.5, -1.5, 4.5))
	same(a:Lerp(b, 1), b)
	same(a:Max(b), Vector3.new(4, 2, 6))
	same(a:Min(b, Vector3.zero), Vector3.new(0, -5, 0))
	same(b:Sign(), Vector3.new(1, -1, 1))
	same(Vector3.new(1.5, -1.5, 0):Floor(), Vector3.new(1, -2, 0))
	near(Vector3.xAxis:Angle(Vector3.yAxis), math.pi / 2)
	near(Vector3.xAxis:Angle(Vector3.yAxis, -Vector3.zAxis), -math.pi / 2)
	same(a:FuzzyEq(a + Vector3.new(1e-5, 0, 0)), true)
	same(a:FuzzyEq(a + Vector3.new(1e-4, 0, 0)), false)
	same(Vector3.FromNormalId(Enum.NormalId.Front), Vector3.new(0, 0, -1))
	same(Vector3.FromAxis(Enum.Axis.Y), Vector3.yAxis)
end

tests["Vector3: what a program sees of it"] = function()
	local v = Vector3.new(1, 2.5, -3)
	same(tostring(v), "1, 2.5, -3")
	same(env.typeof(v), "Vector3")
	same(env.type(v), "vector")
	same(env.getmetatable(v), "The metatable is locked")
	same(v == 1, false)
	same(Vector3.nothing, nil)
	raises(function()
		return v.Foo
	end, "Foo is not a valid member of Vector3")
	raises(function()
		v.X = 1
	end, "X cannot be assigned to")
	raises(function()
		return v + 1
	end, "attempt to perform arithmetic (add) on Vector3 and number")
	raises(function()
		Vector3.new({})
	end, "invalid argument #1 to 'new' (number expected, got table)")
	raises(function()
		v:Dot(Vector2.zero)
	end, "invalid argument #1 to 'Dot' (Vector3 expected, got Vector2)")
end

tests["vector: gives and takes Vector3"] = function()
	local v = env.vector.create(1, 2, 2)
	same(v, Vector3.new(1, 2, 2))
	same(env.vector.magnitude(v), 3)
	same(env.vector.max(v, Vector3.new(0, 5, 0)), Vector3.new(1, 5, 2))
	raises(function()
		env.vector.dot(v, Vector2.zero)
	end, "vector expected, got Vector2")
end

tests["Vector2"] = function()
	local a, b = Vector2.new(3, 4), Vector2.new(1, -2)
	same(a.Magnitude, 5)
	same(a + b, Vector2.new(4, 2))
	same(a - b, Vector2.new(2, 6))
	same(a * b, Vector2.new(3, -8))
	same(a * 2, 2 * a)
	same(a / 2, Vector2.new(1.5, 2))
	same(Vector2.new(1, 1) / Vector2.zero, Vector2.new(math.huge, math.huge))
	same(-a, Vector2.new(-3, -4))
	same(a // 2, Vector2.new(1, 2))
	same(a:Dot(b), -5)
	same(a:Cross(b), -10)
	same(a:Lerp(b, 0.5), Vector2.new(2, 1))
	near(Vector2.yAxis:Angle(Vector2.xAxis, true), -math.pi / 2)
	near(Vector2.yAxis:Angle(Vector2.xAxis), math.pi / 2)
	same(tostring(Vector2.new(0.1, 1)), "0.100000001, 1")
	-- Not one key, unlike Vector3: Roblox makes a new value each time.
	same(({ [a] = true })[Vector2.new(3, 4)], nil)
	raises(function()
		return a + 1
	end, "Vector2 expected, got number")
end

tests["UDim and UDim2"] = function()
	local a = UDim2.new(0.5, 10, 1, -5)
	same(a.X, UDim.new(0.5, 10))
	same(a.Height.Offset, -5)
	same(UDim2.new(UDim.new(0.5, 10), UDim.new(1, -5)), a)
	same(a + UDim2.fromOffset(1, 2), UDim2.new(0.5, 11, 1, -3))
	same(a - UDim2.fromScale(0.5, 1), UDim2.fromOffset(10, -5))
	same(a:Lerp(UDim2.new(1, 20, 0, 5), 0.5), UDim2.new(0.75, 15, 0.5, 0))
	same(UDim2.fromOffset(1.9, -1.9), UDim2.fromOffset(1, -1))
	same(tostring(a), "{0.5, 10}, {1, -5}")
	same(UDim.new(0.1, 0).Scale, 0.10000000149011612)
	same(UDim2.new(), UDim2.fromScale(0, 0))
end

tests["Color3"] = function()
	local c = Color3.fromRGB(255, 128, 0)
	same(c:ToHex(), "ff8000")
	same(Color3.fromHex("#FF8000"), c)
	same(Color3.fromHex("fa0"), Color3.fromRGB(255, 170, 0))
	same(Color3.new():Lerp(Color3.new(1, 1, 1), 0.5), Color3.new(0.5, 0.5, 0.5))
	for _, hue in { 0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.95 } do
		local h, s, v = Color3.fromHSV(hue, 0.5, 0.8):ToHSV()
		near(h, hue)
		near(s, 0.5)
		near(v, 0.8)
	end
	same(select("#", Color3.toHSV(c)), 3)
	same(tostring(Color3.fromRGB(25, 175, 255)), "0.0980392, 0.686275, 1")
	raises(function()
		Color3.fromHex("nope")
	end, "Unable to convert characters to hex value")
	raises(function()
		return c.GetLuminance
	end, "Color3.GetLuminance does not exist in bloodmoon test")
end

tests["Rect, NumberRange and the sequences"] = function()
	local rect = Rect.new(5, 1, 2, 3)
	same(rect.Min, Vector2.new(2, 1))
	same(rect.Width, 3)
	same(rect, Rect.new(Vector2.new(2, 1), Vector2.new(5, 3)))
	same(env.NumberRange.new(2), env.NumberRange.new(2, 2))
	raises(function()
		env.NumberRange.new(2, 1)
	end, "invalid range")

	local Point = env.NumberSequenceKeypoint
	local fade = env.NumberSequence.new(0, 1)
	same(fade, env.NumberSequence.new({ Point.new(0, 0), Point.new(1, 1) }))
	same(fade.Keypoints[2].Value, 1)
	table.clear(fade.Keypoints)
	same(#fade.Keypoints, 2)
	raises(function()
		env.NumberSequence.new({ Point.new(0.5, 0), Point.new(1, 1) })
	end, "must start at time=0.0")
	raises(function()
		env.NumberSequence.new({ Point.new(0, 0) })
	end, "at least 2 keypoints")
	same(env.ColorSequence.new(Color3.new()).Keypoints[2].Value, Color3.new())
end

tests["TweenInfo and Enum"] = function()
	local info = env.TweenInfo.new()
	same(info.Time, 1)
	same(info.EasingStyle, Enum.EasingStyle.Quad)
	same(info.EasingDirection, Enum.EasingDirection.Out)
	same(env.TweenInfo.new(2, Enum.EasingStyle.Sine).EasingStyle.Name, "Sine")
	same(tostring(Enum.EasingStyle.Sine), "Enum.EasingStyle.Sine")
	same(Enum.EasingStyle.Sine.EnumType, Enum.EasingStyle)
	same(Enum.EasingStyle:FromValue(1), Enum.EasingStyle.Sine)
	same(Enum.EasingStyle:FromName("Nope"), nil)
	same(#Enum.Axis:GetEnumItems(), 3)
	same(env.typeof(Enum.Axis.X), "EnumItem")
	raises(function()
		return Enum.EasingStyle.Nope
	end, 'Nope is not a valid member of "Enum.EasingStyle"')
	raises(function()
		return Enum.Nope
	end, "bloodmoon test does not know it yet")
end

tests["CFrame: places and directions"] = function()
	local quarter = CFrame.new(1, 2, 3) * CFrame.Angles(0, math.pi / 2, 0)
	same(quarter.Position, Vector3.new(1, 2, 3))
	assert(quarter.LookVector:FuzzyEq(-Vector3.xAxis))
	assert((quarter * Vector3.new(0, 0, -1)):FuzzyEq(Vector3.new(0, 2, 3)))
	assert(quarter:PointToObjectSpace(Vector3.new(0, 2, 3)):FuzzyEq(-Vector3.zAxis))
	assert((quarter * quarter:Inverse()):FuzzyEq(CFrame.identity))
	assert(quarter:ToObjectSpace(quarter):FuzzyEq(CFrame.new()))
	same(CFrame.new(1, 2, 3) + Vector3.one, CFrame.new(2, 3, 4))
	same(quarter.Rotation.Position, Vector3.zero)
	same(tostring(CFrame.new(1, 2, 3)), "1, 2, 3, 1, 0, 0, 0, 1, 0, 0, 0, 1")
	same(tostring(CFrame.Angles(0, math.pi / 2, 0).XVector), tostring(Vector3.new(-4.371138828673793e-08, 0, -1)))
	same(select("#", quarter:GetComponents()), 12)
	same(CFrame.new(quarter:GetComponents()), quarter)
end

tests["CFrame: angles there and back"] = function()
	for _, angles in { { 0.1, 0.2, 0.3 }, { -1, 0.5, 2 }, { 3, -1.2, -2 } } do
		local x, y, z = table.unpack(angles)
		local function check(one: any, two: any)
			assert(one:FuzzyEq(two, 1e-5), `{one} and {two}`)
		end
		local xyz, yxz = CFrame.fromEulerAnglesXYZ(x, y, z), CFrame.fromOrientation(x, y, z)
		check(xyz, CFrame.Angles(x, 0, 0) * CFrame.Angles(0, y, 0) * CFrame.Angles(0, 0, z))
		check(yxz, CFrame.Angles(0, y, 0) * CFrame.Angles(x, 0, 0) * CFrame.Angles(0, 0, z))
		check(CFrame.Angles(xyz:ToEulerAngles()), xyz)
		check(CFrame.fromOrientation(yxz:ToOrientation()), yxz)
		check(CFrame.fromAxisAngle(xyz:ToAxisAngle()), xyz)
		check(CFrame.fromEulerAngles(x, y, z, Enum.RotationOrder.YXZ), yxz)
	end
	for _, y in { math.pi / 2, -math.pi / 2 } do
		local up = CFrame.Angles(0.3, y, 0.2)
		assert(CFrame.Angles(up:ToEulerAnglesXYZ()):FuzzyEq(up, 1e-3))
		local tilt = CFrame.fromOrientation(y, 0.3, 0.2)
		assert(CFrame.fromOrientation(tilt:ToOrientation()):FuzzyEq(tilt, 1e-3))
	end
end

tests["a wrong operand is the fault of the line that has it"] = function()
	for _, work in
		{
			function()
				return Vector2.one * "x"
			end,
			function()
				return Vector2.one + 1
			end,
			function()
				return Vector2.one < Vector2.one
			end,
		}
	do
		local _, thrown = pcall(work)
		assert(string.find(thrown, "roblox_types_tests", 1, true), thrown)
	end
end

tests["CFrame: looking, turning and mixing"] = function()
	local from, to = Vector3.new(1, 1, 1), Vector3.new(4, 5, -2)
	local looking = CFrame.lookAt(from, to)
	assert(looking.LookVector:FuzzyEq((to - from).Unit))
	near(looking.RightVector.Y, 0)
	assert(looking.UpVector.Y > 0)
	same(CFrame.new(from, to), looking)
	assert(CFrame.lookAt(Vector3.zero, -Vector3.zAxis):FuzzyEq(CFrame.identity))
	-- Along its own up direction it takes X as up.
	same(CFrame.lookAt(Vector3.zero, -Vector3.yAxis).UpVector, Vector3.xAxis)
	assert(CFrame.lookAt(Vector3.one, Vector3.one).LookVector ~= CFrame.lookAt(Vector3.one, Vector3.one).LookVector)

	local half = CFrame.new():Lerp(CFrame.new(2, 0, 0) * CFrame.Angles(0, 1, 0), 0.5)
	assert(half:FuzzyEq(CFrame.new(1, 0, 0) * CFrame.Angles(0, 0.5, 0)))
	near(CFrame.new():AngleBetween(CFrame.Angles(0, -1, 0)), 1)
	local s = math.sqrt(0.5)
	assert(CFrame.new(0, 0, 0, 0, s, 0, s):FuzzyEq(CFrame.Angles(0, math.pi / 2, 0)))
	assert(CFrame.fromMatrix(from, Vector3.xAxis, Vector3.yAxis):FuzzyEq(CFrame.new(from)))
	raises(function()
		return CFrame.new() * 2
	end, "Vector3 expected, got number")
	raises(function()
		return CFrame.fromRotationBetweenVectors
	end, "CFrame.fromRotationBetweenVectors does not exist")
end

tests["Random is the generator of math.random"] = function()
	for _, seed in { 0, 1, 1234, -5, 2147483647 } do
		math.randomseed(seed)
		local random = env.Random.new(seed)
		for _ = 1, 20 do
			same(random:NextInteger(1, 100), math.random(1, 100))
			same(random:NextNumber(), math.random())
			same(random:NextInteger(-7, 2000000000), math.random(-7, 2000000000))
		end
	end
end

tests["Random: the same seed gives the same"] = function()
	local a, b = env.Random.new(2 ^ 40 + 7.9), env.Random.new(2 ^ 40 + 7)
	same(a:NextNumber(), b:NextNumber())
	local copy = a:Clone()
	same(copy:NextInteger(1, 1e15), a:NextInteger(1, 1e15))
	same(a:NextInteger(5, 5), 5)
	near(a:NextUnitVector().Magnitude, 1)
	local letters = { "a", "b", "c", "d" }
	a:Shuffle(letters)
	table.sort(letters)
	list(letters, "a b c d")
	for _ = 1, 100 do
		local n = a:NextInteger(3, 1)
		assert(n >= 1 and n <= 3 and n % 1 == 0)
	end
end

tests["DateTime"] = function()
	local DateTime = env.DateTime
	local date = DateTime.fromUniversalTime(2024, 2, 29, 23, 59, 60, 5)
	same(date:ToIsoDate(), "2024-03-01T00:00:00Z")
	same(date.UnixTimestampMillis, 1709251200005)
	same(DateTime.fromIsoDate("2020-01-02T10:30:45Z").UnixTimestamp, 1577961045)
	same(DateTime.fromIsoDate("2020-01-02T10:30:45.250Z").UnixTimestampMillis, 1577961045250)
	same(DateTime.fromIsoDate("yesterday"), nil)
	same(DateTime.fromUnixTimestamp(-1):ToUniversalTime().Year, 1969)
	same(DateTime.now().UnixTimestamp, 1_700_000_000)
	same(DateTime.fromUnixTimestamp(5), DateTime.fromUnixTimestampMillis(5000))
	for seconds = -9e9, 9e9, 123456789 do
		local date = DateTime.fromUnixTimestamp(seconds):ToIsoDate()
		-- Windows has no dates before 1970.
		same(date, os.date("!%Y-%m-%dT%H:%M:%SZ", seconds) or date)
	end
	raises(function()
		DateTime.fromUniversalTime(2023, 2, 29)
	end, "invalid date")
end

return tests
