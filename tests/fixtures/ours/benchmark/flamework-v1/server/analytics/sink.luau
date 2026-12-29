-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local RingBuffer = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "ring-buffer").RingBuffer
local Logger = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "logger").Logger
local _events = TS.import(script, game:GetService("ServerScriptService"), "TS", "analytics", "events")
local killsByEnemy = _events.killsByEnemy
local summarise = _events.summarise
-- Where analytics events end up.
local AnalyticsSink
do
	AnalyticsSink = {}
	function AnalyticsSink:constructor()
	end
	function AnalyticsSink:close()
		return TS.Promise.resolve()
	end
end
-- Keeps the last events in memory, for the debug panel and tests.
local MemorySink
do
	local super = AnalyticsSink
	MemorySink = setmetatable({}, {
		__tostring = function()
			return "MemorySink"
		end,
		__index = super,
	})
	MemorySink.__index = MemorySink
	function MemorySink.new(...)
		local self = setmetatable({}, MemorySink)
		return self:constructor(...) or self
	end
	function MemorySink:constructor(capacity)
		if capacity == nil then
			capacity = 500
		end
		super.constructor(self)
		self.written = 0
		self.recent = RingBuffer.new(capacity)
	end
	MemorySink.write = TS.async(function(self, batch)
		for _, event in batch do
			self.recent:push(event)
		end
		self.written += #batch
	end)
	function MemorySink:events()
		return self.recent:toArray()
	end
	function MemorySink:total()
		return self.written
	end
end
-- Prints one line per batch: how many of each kind.
local PrintSink
do
	local super = AnalyticsSink
	PrintSink = setmetatable({}, {
		__tostring = function()
			return "PrintSink"
		end,
		__index = super,
	})
	PrintSink.__index = PrintSink
	function PrintSink.new(...)
		local self = setmetatable({}, PrintSink)
		return self:constructor(...) or self
	end
	function PrintSink:constructor(...)
		super.constructor(self, ...)
		self.log = Logger.new("analytics")
	end
	PrintSink.write = TS.async(function(self, batch)
		local parts = {}
		for kind, count in summarise(batch) do
			table.insert(parts, `{kind}={count}`)
		end
		local kills = killsByEnemy(batch)
		if next(kills) ~= nil then
			local byEnemy = {}
			for enemy, count in kills do
				table.insert(byEnemy, `{enemy}:{count}`)
			end
			table.insert(parts, `({table.concat(byEnemy, " ")})`)
		end
		self.log:debug(table.concat(parts, " "))
	end)
end
-- Sends to several sinks; one failing does not stop the others.
local FanoutSink
do
	local super = AnalyticsSink
	FanoutSink = setmetatable({}, {
		__tostring = function()
			return "FanoutSink"
		end,
		__index = super,
	})
	FanoutSink.__index = FanoutSink
	function FanoutSink.new(...)
		local self = setmetatable({}, FanoutSink)
		return self:constructor(...) or self
	end
	function FanoutSink:constructor(sinks)
		super.constructor(self)
		self.sinks = sinks
	end
	FanoutSink.write = TS.async(function(self, batch)
		local _fn = TS.Promise.allSettled
		local _exp = self.sinks
		local _arg0 = function(sink)
			return sink:write(batch)
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		TS.await(_fn(_newValue))
	end)
	FanoutSink.close = TS.async(function(self)
		local _fn = TS.Promise.allSettled
		local _exp = self.sinks
		local _arg0 = function(sink)
			return sink:close()
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		TS.await(_fn(_newValue))
	end)
end
--[[
	Holds events until there are `maxBatch` of them or `interval` seconds have passed, then
	writes them in one go. A write that fails puts its events back, up to `maxHeld`.
]]
local BatchingSink
do
	BatchingSink = setmetatable({}, {
		__tostring = function()
			return "BatchingSink"
		end,
	})
	BatchingSink.__index = BatchingSink
	function BatchingSink.new(...)
		local self = setmetatable({}, BatchingSink)
		return self:constructor(...) or self
	end
	function BatchingSink:constructor(inner, maxBatch, interval, maxHeld)
		if maxBatch == nil then
			maxBatch = 100
		end
		if interval == nil then
			interval = 30
		end
		if maxHeld == nil then
			maxHeld = 5000
		end
		self.inner = inner
		self.maxBatch = maxBatch
		self.interval = interval
		self.maxHeld = maxHeld
		self.buffer = {}
		self.flushing = false
		self.running = true
		task.spawn(function()
			while self.running do
				task.wait(self.interval)
				self:flush()
			end
		end)
	end
	function BatchingSink:push(event)
		table.insert(self.buffer, event)
		if #self.buffer >= self.maxBatch then
			self:flush()
		end
	end
	function BatchingSink:held()
		return #self.buffer
	end
	function BatchingSink:flush()
		if self.flushing or #self.buffer == 0 then
			return TS.Promise.resolve()
		end
		local batch = self.buffer
		self.buffer = {}
		self.flushing = true
		return self.inner:write(batch):catch(function()
			local _array = {}
			local _length = #_array
			local _batchLength = #batch
			table.move(batch, 1, _batchLength, _length + 1, _array)
			_length += _batchLength
			local _array_1 = self.buffer
			table.move(_array_1, 1, #_array_1, _length + 1, _array)
			local kept = _array
			while #kept > self.maxHeld do
				table.remove(kept, 1)
			end
			self.buffer = kept
		end):finally(function()
			self.flushing = false
		end)
	end
	BatchingSink.close = TS.async(function(self)
		self.running = false
		TS.await(self:flush())
		TS.await(self.inner:close())
	end)
end
return {
	AnalyticsSink = AnalyticsSink,
	MemorySink = MemorySink,
	PrintSink = PrintSink,
	FanoutSink = FanoutSink,
	BatchingSink = BatchingSink,
}
