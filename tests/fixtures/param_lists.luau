-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Parameters whose context takes one of several lists.
local N0 = {}
do
	local _container = N0
	local f = function(kind, v)
		if kind == "a" then
			print(v + 1)
		else
			print(#v)
		end
	end
	_container.f = f
end
local N1 = {}
do
	local _container = N1
	local f = function(kind, v)
		if kind == "a" then
			print(v + 1)
		else
			print(#v)
		end
	end
	_container.f = f
end
local N2 = {}
do
	local _container = N2
	local f = function(kind, v)
		repeat
			if kind == "a" then
				print(v + 1)
				break
			end
			if kind == "b" then
				print(#v)
			end
		until true
	end
	_container.f = f
end
local N3 = {}
do
	local _container = N3
	local f = function(kind, v)
		print(if kind == "a" then v + 1 else #v)
	end
	_container.f = f
end
local N4 = {}
do
	local _container = N4
	local f = function(kind, v)
		v = 1
		if kind == "a" then
			local _ = v + 1
		end
	end
	_container.f = f
end
local N5 = {}
do
	local _container = N5
	local f = function(kind, v)
		if kind == "a" then
			local _ = v + 1
		end
	end
	_container.f = f
end
local N6 = {}
do
	local _container = N6
	local f = function(kind, v)
		if kind == "a" then
			local _ = v + 1
		end
	end
	_container.f = f
end
local function case7()
	on(function(kind, v)
		if kind == "a" then
			local _ = v + 1
		else
			local _ = #v
		end
	end)
end
local function case8()
	on(function(kind, v)
		if kind ~= "a" then
			return #v
		end
		return v + 1
	end)
end
local function case9()
	gen(args, function(kind, v)
		if kind == "a" then
			local _ = v + 1
		else
			local _ = #v
		end
	end)
end
local function case10()
	on(function(kind, v)
		local g = function()
			if kind == "a" then
				return v + 1
			end
			return #v
		end
		g()
	end)
end
local function case11()
	on(function(kind, v)
		if kind == "a" then
			local _exp = { 1 }
			local _arg0 = function()
				return v + 1
			end
			for _k, _v in _exp do
				_arg0(_v, _k - 1, _exp)
			end
		end
	end)
end
local function case12()
	local o = {
		m = function(self, kind, v)
			if kind == "a" then
				local _ = v + 1
			else
				local _ = #v
			end
		end,
	}
end
local function case13()
	local o = {
		m = function(kind, v)
			if kind == "a" then
				local _ = v + 1
			else
				local _ = #v
			end
		end,
	}
end
local N14 = {}
do
	local _container = N14
	local f = function(self, kind, v)
		if kind == "a" then
			local _ = v + 1
		else
			local _ = #v
		end
	end
	_container.f = f
end
local function case15()
	local f = function(ok, v)
		if ok then
			local _ = v + 1
		else
			local _ = #v
		end
	end
end
local function case16()
	local f = function(ok, v)
		if not ok then
			return nil
		end
		local _ = v + 1
	end
end
local function case17()
	local f = function(ok, v)
		if ok == 1 then
			local _ = v + 1
		end
	end
end
local function case18()
	local f = function(x, v)
		if x then
			local _ = x.Name
			local z = v
		else
			local _ = #v
		end
	end
end
local case19 = {}
do
	run(1, function(ok, v)
		if ok then
			local _ = v + 1
		else
			local _ = #v
		end
	end)
end
local case20 = {}
do
	hub(function(k, v)
		if k == "a" then
			local _ = v + 1
		else
			local _ = #v
		end
	end)
end
local case21 = {}
do
	sig:Connect(function(k, v)
		if k == "a" then
			local _ = v + 1
		else
			local _ = #v
		end
	end)
end
local case22 = {}
do
	local f = function(k, v)
		if k == "a" then
			local _ = v + 1
		end
	end
end
local N23 = {}
do
	local _container = N23
	local function f(k, v)
		if k == "a" then
			local _ = v + 1
		else
			local _ = #v
		end
	end
	_container.f = f
end
local N24 = {}
do
	local _container = N24
	local f = function(k, v)
		if k == "a" then
			local _ = v + 1
		else
			local _ = #v
		end
	end
	_container.f = f
end
local N25 = {}
do
	local _container = N25
	local f = (function(k, v)
		if k == "a" then
			local _ = v + 1
		end
	end)
	_container.f = f
end
local N26 = {}
do
	local _container = N26
	local f = (function(k, v)
		if k == "a" then
			local _ = v + 1
		end
	end)
	_container.f = f
end
local N27 = {}
do
	local _container = N27
	local f = (function(k, v)
		if k == "a" then
			local _ = v + 1
		end
	end)
	_container.f = f
end
local N28 = {}
do
	local _container = N28
	local f = function(k, v)
		while k == "a" do
			local _ = v + 1
			break
		end
	end
	_container.f = f
end
local N29 = {}
do
	local _container = N29
	local f = function(k, v)
		return k == "a" and v + 1
	end
	_container.f = f
end
local N30 = {}
do
	local _container = N30
	local f = TS.async(function(k, v)
		TS.await(TS.Promise.delay(1))
		if k == "a" then
			local _ = v + 1
		end
	end)
	_container.f = f
end
return {
	N0 = N0,
	N1 = N1,
	N2 = N2,
	N3 = N3,
	N4 = N4,
	N5 = N5,
	N6 = N6,
	N14 = N14,
	N23 = N23,
	N24 = N24,
	N25 = N25,
	N26 = N26,
	N27 = N27,
	N28 = N28,
	N29 = N29,
	N30 = N30,
}
