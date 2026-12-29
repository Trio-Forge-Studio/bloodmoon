-- What `./layout` loads when somebody first asks for a place or a size: what the machine is told of the interface around that object, and later
-- only what changed, and who hears of what comes out.

local kind = require("./kind")
local missing = require("./missing")
local vectors = require("./vector")

local Vector2 = vectors.Vector2

-- What `packages/layout/src/slots.blood` calls them.
local OTHER, BOX, TEXT, SCROLL, ROOT, LIST, GRID, PADDING, SCALING = 0, 1, 2, 3, 4, 5, 6, 7, 8
local SIZE_LIMIT, TEXT_LIMIT, ASPECT, FLEX_ITEM, STRANGE = 9, 10, 11, 12, 13
local NOBODY = 0xffffffff
-- Of the numbers of an answer, `answer` in `packages/layout/src/changes.blood`.
local ANSWER = 18 * 8

local KINDS = {
	LayerCollector = ROOT, TextLabel = TEXT, TextButton = TEXT, TextBox = TEXT, ScrollingFrame = SCROLL, GuiObject = BOX,
	UIListLayout = LIST, UIGridLayout = GRID, UILayout = STRANGE, UIPadding = PADDING, UIScale = SCALING,
	UISizeConstraint = SIZE_LIMIT, UITextSizeConstraint = TEXT_LIMIT, UIAspectRatioConstraint = ASPECT, UIFlexItem = FLEX_ITEM,
}
-- The first that an object is.
local ORDER = {
	"TextLabel", "TextButton", "TextBox", "ScrollingFrame", "GuiObject", "LayerCollector", "UIListLayout", "UIGridLayout", "UILayout",
	"UIPadding", "UIScale", "UISizeConstraint", "UITextSizeConstraint", "UIAspectRatioConstraint", "UIFlexItem",
}

local BOXES = {
	"Size", "Position", "AnchorPoint", "Visible", "SizeConstraint", "AutomaticSize", "Rotation", "LayoutOrder", "BorderSizePixel", "BorderMode",
}
-- What each kind is told, in the order of its slots, and from which one on.
local TOLD: { [number]: { { from: number, names: { string } } } } = {
	[BOX] = { { from = 0, names = BOXES } },
	[TEXT] = {
		{ from = 0, names = BOXES },
		{ from = 20, names = { "TextSize", "TextWrapped", "TextScaled", "TextTruncate", "LineHeight", "RichText" } },
	},
	[SCROLL] = {
		{ from = 0, names = BOXES },
		{
			from = 20,
			names = {
				"CanvasSize", "CanvasPosition", "AutomaticCanvasSize", "ScrollBarThickness", "VerticalScrollBarInset",
				"HorizontalScrollBarInset", "ScrollingEnabled",
			},
		},
	},
	[LIST] = {
		{
			from = 0,
			names = {
				"Padding", "FillDirection", "SortOrder", "HorizontalAlignment", "VerticalAlignment", "Wraps", "HorizontalFlex", "VerticalFlex",
				"ItemLineAlignment",
			},
		},
	},
	[GRID] = {
		{ from = 2, names = { "FillDirection", "SortOrder", "HorizontalAlignment", "VerticalAlignment" } },
		{ from = 10, names = { "CellSize", "CellPadding", "StartCorner", "FillDirectionMaxCells" } },
	},
	[PADDING] = { { from = 0, names = { "PaddingLeft", "PaddingRight", "PaddingTop", "PaddingBottom" } } },
	[SCALING] = { { from = 0, names = { "Scale" } } },
	[SIZE_LIMIT] = { { from = 0, names = { "MinSize", "MaxSize" } } },
	[TEXT_LIMIT] = { { from = 0, names = { "MinTextSize", "MaxTextSize" } } },
	[ASPECT] = { { from = 0, names = { "AspectRatio", "AspectType", "DominantAxis" } } },
	[FLEX_ITEM] = { { from = 0, names = { "FlexMode", "GrowRatio", "ShrinkRatio", "ItemLineAlignment" } } },
}

-- A change of these is worth telling.
local COUNTS: { [string]: boolean } = {
	Name = true, Text = true, PlaceholderText = true, FontFace = true, ScreenInsets = true, IgnoreGuiInset = true, SizingMode = true,
}
for _, groups in TOLD do
	for _, group in groups do
		for _, name in group.names do
			COUNTS[name] = true
		end
	end
end

-- What Roblox keeps free at the top of a window for its own buttons.
local TOPBAR = 58
-- And from the left, where its buttons are.
local BUTTONS = 164

-- Why a number is not certain, by the number of `slots.blood`. `%s` is the object that is the cause.
local NO_FONT = 1
local WHY = {
	"the font %s is not in it, which %s has",
	"the font of %s has no such letter",
	"%s has rich text with tags",
	"what %s does is not worked out",
	"%s takes its size from what it holds, which takes a share of that size",
}

-- `whose`: the object that is the cause, or its text. `face`: its Font.
local function reason(why: number, whose: string, face: any): string
	if why ~= NO_FONT then
		return string.format(WHY[why], whose)
	end
	local family = string.match(face.Family, "([^/]+)%.json$") or face.Family
	return string.format(WHY[why], `{family} {face.Weight.Name}{if face.Style.Name == "Normal" then "" else " " .. face.Style.Name}`, whose)
end

-- How often those who listen may change something that others listen to, in one go, and one after the other.
local MOST_ROUNDS = 10
local MOST_DEEP = 1000

-- parts: instances, clock, engine, window (a Vector2), all: what is worked out, by its name, and where in an answer
return function(parts: any): any
	local instances, engine, all = parts.instances, parts.engine, parts.all

	local scene: any
	local answers: buffer
	-- The number of each object that the scene knows, the objects by number, and the numbers to use again.
	local ids: { [any]: number } = {}
	local objects: { [number]: any } = {}
	local kinds: { [number]: number } = {}
	local of_class: { [string]: number } = {}
	local count = 0
	local free: { number } = {}
	-- Those that stand in nothing the scene knows.
	local roots: { [any]: boolean } = {}
	-- What was changed since, each once, and what got another parent, in turn.
	local changed: { any } = {}
	local is_changed: { [any]: boolean } = {}
	local moved: { any } = {}
	-- What nobody can say of an object, and with it of all in its screen: the size of a screen, or a value that a place file has for a
	-- property and that is not known here, with the error that reading it raises.
	local unknown: { [any]: { why: string?, thrown: any } } = {}
	-- Something above a root may have moved.
	local is_unsure = false
	-- Something was worked out anew since those who listen were last looked after.
	local is_due = false

	local out = buffer.create(4096)
	local size = 0

	local function reset()
		scene, answers = nil, nil :: any
		ids, objects, kinds, count, free, roots = {}, {}, {}, 0, {}, {}
		changed, is_changed, moved, unknown, is_unsure, size = {}, {}, {}, {}, false, 0
	end
	reset()

	local function need(more: number)
		if size + more > buffer.len(out) then
			local larger = buffer.create(math.max(2 * buffer.len(out), size + more))
			buffer.copy(larger, 0, out, 0, size)
			out = larger
		end
	end

	local function head(what: number, about: number, length: number, id: number)
		need(8)
		buffer.writeu8(out, size, what)
		buffer.writeu8(out, size + 1, about)
		buffer.writeu16(out, size + 2, length)
		buffer.writeu32(out, size + 4, id)
		size += 8
	end

	local function number(value: number)
		need(8)
		buffer.writef64(out, size, value)
		size += 8
	end

	local function text(id: number, which: number, value: string)
		head(3, which, 0, id)
		need(4 + #value)
		buffer.writeu32(out, size, #value)
		buffer.writestring(out, size + 4, value)
		size += 4 + #value
	end

	local function put(id: number, above: number)
		head(4, 0, 0, id)
		need(4)
		buffer.writeu32(out, size, above)
		size += 4
	end

	-- A value as the numbers it has.
	local function value(of: any)
		local basic = type(of)
		if basic == "number" then
			number(of)
		elseif basic == "boolean" then
			number(if of then 1 else 0)
		else
			local name = kind.typeof(of)
			if name == "UDim2" then
				number(of.X.Scale)
				number(of.X.Offset)
				number(of.Y.Scale)
				number(of.Y.Offset)
			elseif name == "UDim" then
				number(of.Scale)
				number(of.Offset)
			elseif name == "EnumItem" then
				number(of.Value)
			else
				number(of.X)
				number(of.Y)
			end
		end
	end

	-- The place and the size of what is not in another object: x, y, width, height. Or why these are not known.
	local function screen(object: any): (number, number, number, number, string?)
		local class = object.ClassName
		if class == "SurfaceGui" then
			if object.SizingMode.Name ~= "FixedSize" then
				return 0, 0, 0, 0, "it is a SurfaceGui with PixelsPerStud"
			end
			return 0, 0, object.CanvasSize.X, object.CanvasSize.Y
		elseif class == "BillboardGui" then
			local wanted = object.Size
			if wanted.X.Scale ~= 0 or wanted.Y.Scale ~= 0 then
				return 0, 0, 0, 0, "it is a BillboardGui whose Size has a scale, and nothing looks at the world"
			end
			return 0, 0, wanted.X.Offset, wanted.Y.Offset
		end
		local window = parts.window
		local insets = if class == "ScreenGui" then object.ScreenInsets.Name else "None"
		if insets == "CoreUISafeInsets" and instances.get(object, "IgnoreGuiInset") == true then
			insets = "DeviceSafeInsets"
		end
		if insets == "TopbarSafeInsets" then
			return BUTTONS, -TOPBAR, window.X - BUTTONS, TOPBAR
		elseif insets ~= "None" and insets ~= "DeviceSafeInsets" then
			return 0, 0, window.X, window.Y - TOPBAR
		end
		return 0, -TOPBAR, window.X, window.Y
	end

	local function tell_all(object: any, id: number)
		local is = kinds[id]
		text(id, 0, object.Name)
		if is == ROOT then
			local x, y, width, height, why = screen(object)
			if why then
				unknown[object] = { why = why }
			end
			head(2, 0, 4, id)
			number(x)
			number(y)
			number(width)
			number(height)
		end
		for _, group in TOLD[is] or {} do
			local at = size
			head(2, group.from, 0, id)
			for _, name in group.names do
				value(object[name])
			end
			buffer.writeu16(out, at + 2, (size - at - 8) // 8)
		end
		if is == TEXT then
			local words, face = object.Text, object.FontFace
			if words == "" and object.ClassName == "TextBox" then
				words = object.PlaceholderText
			end
			text(id, 1, words)
			text(id, 2, string.match(face.Family, "([^/]+)%.json$") or face.Family)
			head(2, 26, 2, id)
			number(face.Weight.Value)
			number(face.Style.Value)
		end
	end

	local function tell(object: any, id: number)
		local from = size
		unknown[object] = nil
		local ok, thrown = pcall(tell_all, object, id)
		if not ok then
			size = from
			unknown[object] = { thrown = thrown }
		end
	end

	local function add(object: any, above: number)
		-- It moved into one that is new here.
		if ids[object] then
			put(ids[object], above)
			roots[object] = nil
			return
		end
		local class = object.ClassName
		local is = of_class[class]
		if not is then
			is = OTHER
			for _, name in ORDER do
				if instances.is_a(object, name) then
					is = (KINDS :: any)[name]
					break
				end
			end
			of_class[class] = is
		end
		local id: number = table.remove(free) or count
		if id == count then
			count += 1
		end
		ids[object], objects[id], kinds[id] = id, object, is
		head(1, is, 0, id)
		tell(object, id)
		if above ~= NOBODY then
			put(id, above)
		else
			roots[object] = true
		end
		for _, child in instances.children(object) do
			add(child, id)
		end
	end

	-- What is taken away with it still stands in it.
	local function forget(object: any)
		local id = ids[object]
		if not id then
			return
		end
		ids[object], objects[id], kinds[id], roots[object], unknown[object] = nil, nil, nil, nil, nil
		head(5, 0, 0, id)
		table.insert(free, id)
		for _, child in instances.children(object) do
			forget(child)
		end
	end

	-- The object with which a scene begins that has this one in it: the nearest screen, itself if it is one, or the last that has a place.
	local function top(object: any): any
		local found, above = object, object.Parent
		while above and not instances.is_a(found, "LayerCollector") do
			if instances.is_a(above, "GuiBase2d") then
				found = above
			end
			above = above.Parent
		end
		return found
	end

	local function tell_changes()
		if is_unsure then
			is_unsure = false
			for root in table.clone(roots) do
				if top(root) ~= root then
					forget(root)
				end
			end
		end
		-- One that moved twice stands where it came last.
		local last = {}
		for at, object in moved do
			last[object] = at
		end
		-- Two may have changed places. Without the old ties no order of the new ones makes a circle.
		for object in last do
			if ids[object] then
				put(ids[object], NOBODY)
			end
		end
		for at, object in moved do
			if last[object] ~= at then
				continue
			end
			local id, above = ids[object], ids[object.Parent]
			if above and id then
				put(id, above)
				roots[object] = nil
			elseif above then
				add(object, above)
			elseif id then
				forget(object)
			end
		end
		table.clear(moved)
		for _, object in changed do
			if ids[object] then
				tell(object, ids[object])
			end
		end
		table.clear(changed)
		table.clear(is_changed)
		-- A value that could not be read may be the default now, and nothing says so.
		if next(unknown) then
			for object, about in table.clone(unknown) do
				if about.thrown then
					tell(object, ids[object])
				end
			end
		end
	end

	-- Has the scene know this object, and everything worked out.
	local function solve(object: any): number
		scene = scene or engine.open()
		local ok, why = pcall(function()
			tell_changes()
			if not ids[object] then
				add(top(object), NOBODY)
			end
			if size > 0 then
				answers = engine.solve(scene, out, size, answers)
				size, is_due = 0, true
			end
		end)
		if not ok then
			reset()
			error(why, 0)
		end
		return ids[object]
	end

	local function read(object: any, name: string, level: number): any
		local about = all[name]
		local at = solve(object) * ANSWER
		if next(unknown) then
			local root = top(object)
			for one, about_it in unknown do
				if top(one) ~= root then
					continue
				elseif about_it.thrown then
					error(about_it.thrown, 0)
				end
				missing.raise(`This {name}`, if root == object then about_it.why else `{root:GetFullName()}: {about_it.why}`, level + 1)
			end
		end
		local doubt = if about.is_inner then 16 else 14
		local why = buffer.readf64(answers, at + doubt * 8)
		if why ~= 0 then
			local cause = objects[buffer.readf64(answers, at + doubt * 8 + 8)] or object
			missing.raise(`This {name}`, reason(why, cause:GetFullName(), if why == NO_FONT then cause.FontFace else nil), level + 1)
		end
		local from = at + about.at * 8
		if about.kind == "pair" then
			return Vector2.new(buffer.readf64(answers, from), buffer.readf64(answers, from + 8))
		elseif about.kind == "boolean" then
			return buffer.readf64(answers, from) ~= 0
		end
		return buffer.readf64(answers, from)
	end

	local tell_heard: () -> ()
	-- Whoever listens hears before the one who asks goes on.
	local function get(object: any, name: string, level: number): any
		local found = read(object, name, level + 1)
		if is_due then
			tell_heard()
		end
		return found
	end

	-- Those who listen to a property that follows, and what it was when they last heard.
	local heard: { { object: any, name: string, last: any } } = {}
	local is_heard: { [any]: { [string]: boolean } } = setmetatable({}, { __mode = "k" }) :: any
	-- The ScrollingFrames whose CanvasPosition is not 0.
	local scrolled: { [any]: boolean } = {}
	local is_telling, is_waiting = false, false

	local function now(one: any): any
		local ok, found = pcall(read, one.object, one.name, 0)
		return if ok then found else nil
	end

	local function depth(object: any): number
		local count = 0
		while object do
			count += 1
			object = object.Parent
		end
		return count
	end

	-- Those above hear first. Whoever hears may ask for more, which makes others due.
	function tell_heard()
		if is_telling then
			return
		end
		is_telling = true
		local rounds = 0
		while is_due and rounds < MOST_ROUNDS do
			is_due = false
			rounds += 1
			local news = {}
			for at = #heard, 1, -1 do
				if instances.is_destroyed(heard[at].object) then
					table.remove(heard, at)
				end
			end
			for at, one in heard do
				local found = now(one)
				if found ~= nil and found ~= one.last then
					one.last = found
					table.insert(news, { one = one, depth = depth(one.object), at = at })
				end
			end
			table.sort(news, function(a, b)
				return if a.depth ~= b.depth then a.depth < b.depth else a.at < b.at
			end)
			for _, new in news do
				instances.changed(new.one.object, new.one.name)
			end
		end
		is_telling = false
	end

	-- A place in a canvas as far as there is canvas. Outside a screen there is none.
	local function reach(object: any, wanted: any): any
		if not instances.is_a(top(object), "LayerCollector") then
			return Vector2.zero
		end
		local ok, canvas = pcall(read, object, "AbsoluteCanvasSize", 0)
		if not ok then
			return wanted
		end
		local window = read(object, "AbsoluteWindowSize", 0)
		local whole = read(object, "AbsoluteSize", 0)
		-- Where the bar of the other side covers something, but this side has no bar, nothing scrolls.
		local x = if canvas.X > whole.X or window.Y < whole.Y then canvas.X - window.X else 0
		local y = if canvas.Y > whole.Y or window.X < whole.X then canvas.Y - window.Y else 0
		return Vector2.new(math.max(0, math.min(wanted.X, x)), math.max(0, math.min(wanted.Y, y)))
	end

	local function scroll(object: any, wanted: any)
		local place = reach(object, wanted)
		scrolled[object] = if place ~= Vector2.zero then true else nil
		if object.CanvasPosition ~= place then
			instances.set_quiet(object, "CanvasPosition", place)
			instances.changed(object, "CanvasPosition")
		end
	end

	-- When the code that changed something gives way: a canvas that became smaller moves back, and those who listen hear.
	local function look_after()
		is_waiting = false
		for object in table.clone(scrolled) do
			scroll(object, object.CanvasPosition)
		end
		if #heard > 0 then
			-- One of each root is enough to have everything worked out.
			for root in table.clone(roots) do
				pcall(solve, root)
			end
			tell_heard()
		end
	end

	local function wait()
		if not is_waiting and (#heard > 0 or next(scrolled)) then
			is_waiting = true
			parts.clock.defer(look_after, MOST_DEEP, "a size")
		end
	end

	local function hear(object: any, name: string)
		local names = is_heard[object] or {}
		is_heard[object] = names
		if all[name] and not names[name] then
			names[name] = true
			local one = { object = object, name = name, last = nil :: any }
			one.last = now(one)
			table.insert(heard, one)
		end
	end

	instances.watch(function(object: any, name: string)
		if name == "Parent" then
			local parent = object.Parent
			if ids[object] or (parent and ids[parent]) then
				table.insert(moved, object)
			elseif next(roots) then
				is_unsure = true
			else
				return
			end
			wait()
		elseif COUNTS[name] and ids[object] then
			if not is_changed[object] then
				is_changed[object] = true
				table.insert(changed, object)
			end
			wait()
		end
	end)

	-- The size of a text in no object, which has a scene of its own.
	local ruler: any
	local function measure(what: string, words: string, height: number, face: any, width: number, is_rich: boolean): any
		ruler = ruler or engine.open()
		-- What waits to be told to the other scene stays.
		local before, had = out, size
		out, size = buffer.create(256), 0
		head(1, ROOT, 0, 0)
		head(1, TEXT, 0, 1)
		put(1, 0)
		head(2, 0, 4, 1)
		number(0)
		number(width)
		number(0)
		number(1e6)
		head(2, 20, 8, 1)
		for _, one in { height, if width > 0 then 1 else 0, 0, 0, 1, if is_rich then 1 else 0, face.Weight.Value, face.Style.Value } do
			number(one)
		end
		text(1, 1, words)
		text(1, 2, string.match(face.Family, "([^/]+)%.json$") or face.Family)
		local told, length = out, size
		out, size = before, had
		local found = engine.solve(ruler, told, length)
		local why = buffer.readf64(found, ANSWER + 16 * 8)
		if why ~= 0 then
			missing.raise(what, reason(why, `"{words}"`, face), 3)
		end
		return Vector2.new(buffer.readf64(found, ANSWER + 5 * 8), buffer.readf64(found, ANSWER + 6 * 8))
	end

	return { get = get, hear = hear, scroll = scroll, measure = measure }
end
