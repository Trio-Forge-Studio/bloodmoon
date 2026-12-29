-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
local function sizeValue(value)
	return (if #value < 255 then 1 else 5) + #value * 2
end
local entryValues = { "w000", "w001", "w002", "w003", "w004", "w005", "w006", "w007", "w008", "w009", "w010", "w011", "w012", "w013", "w014", "w015", "w016", "w017", "w018", "w019", "w020", "w021", "w022", "w023", "w024", "w025", "w026", "w027", "w028", "w029", "w030", "w031", "w032", "w033", "w034", "w035", "w036", "w037", "w038", "w039", "w040", "w041", "w042", "w043", "w044", "w045", "w046", "w047", "w048", "w049", "w050", "w051", "w052", "w053", "w054", "w055", "w056", "w057", "w058", "w059", "w060", "w061", "w062", "w063", "w064", "w065", "w066", "w067", "w068", "w069", "w070", "w071", "w072", "w073", "w074", "w075", "w076", "w077", "w078", "w079", "w080", "w081", "w082", "w083", "w084", "w085", "w086", "w087", "w088", "w089", "w090", "w091", "w092", "w093", "w094", "w095", "w096", "w097", "w098", "w099", "w100", "w101", "w102", "w103", "w104", "w105", "w106", "w107", "w108", "w109", "w110", "w111", "w112", "w113", "w114", "w115", "w116", "w117", "w118", "w119", "w120", "w121", "w122", "w123", "w124", "w125", "w126", "w127", "w128", "w129", "w130", "w131", "w132", "w133", "w134", "w135", "w136", "w137", "w138", "w139", "w140", "w141", "w142", "w143", "w144", "w145", "w146", "w147", "w148", "w149", "w150", "w151", "w152", "w153", "w154", "w155", "w156", "w157", "w158", "w159", "w160", "w161", "w162", "w163", "w164", "w165", "w166", "w167", "w168", "w169", "w170", "w171", "w172", "w173", "w174", "w175", "w176", "w177", "w178", "w179", "w180", "w181", "w182", "w183", "w184", "w185", "w186", "w187", "w188", "w189", "w190", "w191", "w192", "w193", "w194", "w195", "w196", "w197", "w198", "w199", "w200", "w201", "w202", "w203", "w204", "w205", "w206", "w207", "w208", "w209", "w210", "w211", "w212", "w213", "w214", "w215", "w216", "w217", "w218", "w219", "w220", "w221", "w222", "w223", "w224", "w225", "w226", "w227", "w228", "w229", "w230", "w231", "w232", "w233", "w234", "w235", "w236", "w237", "w238", "w239", "w240", "w241", "w242", "w243", "w244", "w245", "w246", "w247", "w248", "w249", "w250", "w251", "w252", "w253", "w254", "w255", "w256", "w257", "w258", "w259", "w260", "w261", "w262", "w263", "w264", "w265", "w266", "w267", "w268", "w269", "w270", "w271", "w272", "w273", "w274", "w275", "w276", "w277", "w278", "w279", "w280", "w281", "w282", "w283", "w284", "w285", "w286", "w287", "w288", "w289", "w290", "w291", "w292", "w293", "w294", "w295", "w296", "w297", "w298", "w299" }
local entryNumbers = {
	w000 = 1,
	w001 = 2,
	w002 = 3,
	w003 = 4,
	w004 = 5,
	w005 = 6,
	w006 = 7,
	w007 = 8,
	w008 = 9,
	w009 = 10,
	w010 = 11,
	w011 = 12,
	w012 = 13,
	w013 = 14,
	w014 = 15,
	w015 = 16,
	w016 = 17,
	w017 = 18,
	w018 = 19,
	w019 = 20,
	w020 = 21,
	w021 = 22,
	w022 = 23,
	w023 = 24,
	w024 = 25,
	w025 = 26,
	w026 = 27,
	w027 = 28,
	w028 = 29,
	w029 = 30,
	w030 = 31,
	w031 = 32,
	w032 = 33,
	w033 = 34,
	w034 = 35,
	w035 = 36,
	w036 = 37,
	w037 = 38,
	w038 = 39,
	w039 = 40,
	w040 = 41,
	w041 = 42,
	w042 = 43,
	w043 = 44,
	w044 = 45,
	w045 = 46,
	w046 = 47,
	w047 = 48,
	w048 = 49,
	w049 = 50,
	w050 = 51,
	w051 = 52,
	w052 = 53,
	w053 = 54,
	w054 = 55,
	w055 = 56,
	w056 = 57,
	w057 = 58,
	w058 = 59,
	w059 = 60,
	w060 = 61,
	w061 = 62,
	w062 = 63,
	w063 = 64,
	w064 = 65,
	w065 = 66,
	w066 = 67,
	w067 = 68,
	w068 = 69,
	w069 = 70,
	w070 = 71,
	w071 = 72,
	w072 = 73,
	w073 = 74,
	w074 = 75,
	w075 = 76,
	w076 = 77,
	w077 = 78,
	w078 = 79,
	w079 = 80,
	w080 = 81,
	w081 = 82,
	w082 = 83,
	w083 = 84,
	w084 = 85,
	w085 = 86,
	w086 = 87,
	w087 = 88,
	w088 = 89,
	w089 = 90,
	w090 = 91,
	w091 = 92,
	w092 = 93,
	w093 = 94,
	w094 = 95,
	w095 = 96,
	w096 = 97,
	w097 = 98,
	w098 = 99,
	w099 = 100,
	w100 = 101,
	w101 = 102,
	w102 = 103,
	w103 = 104,
	w104 = 105,
	w105 = 106,
	w106 = 107,
	w107 = 108,
	w108 = 109,
	w109 = 110,
	w110 = 111,
	w111 = 112,
	w112 = 113,
	w113 = 114,
	w114 = 115,
	w115 = 116,
	w116 = 117,
	w117 = 118,
	w118 = 119,
	w119 = 120,
	w120 = 121,
	w121 = 122,
	w122 = 123,
	w123 = 124,
	w124 = 125,
	w125 = 126,
	w126 = 127,
	w127 = 128,
	w128 = 129,
	w129 = 130,
	w130 = 131,
	w131 = 132,
	w132 = 133,
	w133 = 134,
	w134 = 135,
	w135 = 136,
	w136 = 137,
	w137 = 138,
	w138 = 139,
	w139 = 140,
	w140 = 141,
	w141 = 142,
	w142 = 143,
	w143 = 144,
	w144 = 145,
	w145 = 146,
	w146 = 147,
	w147 = 148,
	w148 = 149,
	w149 = 150,
	w150 = 151,
	w151 = 152,
	w152 = 153,
	w153 = 154,
	w154 = 155,
	w155 = 156,
	w156 = 157,
	w157 = 158,
	w158 = 159,
	w159 = 160,
	w160 = 161,
	w161 = 162,
	w162 = 163,
	w163 = 164,
	w164 = 165,
	w165 = 166,
	w166 = 167,
	w167 = 168,
	w168 = 169,
	w169 = 170,
	w170 = 171,
	w171 = 172,
	w172 = 173,
	w173 = 174,
	w174 = 175,
	w175 = 176,
	w176 = 177,
	w177 = 178,
	w178 = 179,
	w179 = 180,
	w180 = 181,
	w181 = 182,
	w182 = 183,
	w183 = 184,
	w184 = 185,
	w185 = 186,
	w186 = 187,
	w187 = 188,
	w188 = 189,
	w189 = 190,
	w190 = 191,
	w191 = 192,
	w192 = 193,
	w193 = 194,
	w194 = 195,
	w195 = 196,
	w196 = 197,
	w197 = 198,
	w198 = 199,
	w199 = 200,
	w200 = 201,
	w201 = 202,
	w202 = 203,
	w203 = 204,
	w204 = 205,
	w205 = 206,
	w206 = 207,
	w207 = 208,
	w208 = 209,
	w209 = 210,
	w210 = 211,
	w211 = 212,
	w212 = 213,
	w213 = 214,
	w214 = 215,
	w215 = 216,
	w216 = 217,
	w217 = 218,
	w218 = 219,
	w219 = 220,
	w220 = 221,
	w221 = 222,
	w222 = 223,
	w223 = 224,
	w224 = 225,
	w225 = 226,
	w226 = 227,
	w227 = 228,
	w228 = 229,
	w229 = 230,
	w230 = 231,
	w231 = 232,
	w232 = 233,
	w233 = 234,
	w234 = 235,
	w235 = 236,
	w236 = 237,
	w237 = 238,
	w238 = 239,
	w239 = 240,
	w240 = 241,
	w241 = 242,
	w242 = 243,
	w243 = 244,
	w244 = 245,
	w245 = 246,
	w246 = 247,
	w247 = 248,
	w248 = 249,
	w249 = 250,
	w250 = 251,
	w251 = 252,
	w252 = 253,
	w253 = 254,
	w254 = 255,
	w255 = 256,
	w256 = 257,
	w257 = 258,
	w258 = 259,
	w259 = 260,
	w260 = 261,
	w261 = 262,
	w262 = 263,
	w263 = 264,
	w264 = 265,
	w265 = 266,
	w266 = 267,
	w267 = 268,
	w268 = 269,
	w269 = 270,
	w270 = 271,
	w271 = 272,
	w272 = 273,
	w273 = 274,
	w274 = 275,
	w275 = 276,
	w276 = 277,
	w277 = 278,
	w278 = 279,
	w279 = 280,
	w280 = 281,
	w281 = 282,
	w282 = 283,
	w283 = 284,
	w284 = 285,
	w285 = 286,
	w286 = 287,
	w287 = 288,
	w288 = 289,
	w289 = 290,
	w290 = 291,
	w291 = 292,
	w292 = 293,
	w293 = 294,
	w294 = 295,
	w295 = 296,
	w296 = 297,
	w297 = 298,
	w298 = 299,
	w299 = 300,
}
local function writeValue(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local entry = value[i]
		local entryNumber = entryNumbers[entry]
		if entryNumber == nil then
			error(`[{i - 1}]: {entry} is not of the type`, level)
		end
		buffer.writeu16(out, at, entryNumber)
		at += 2
	end
	return at
end
local function sizeValue2(value)
	local size = 0
	for i = 1, #value do
		local union = value[i]
		size += 2
	end
	return size + (if #value < 255 then 1 else 5)
end
local function writeValue2(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local union = value[i]
		local kind = union.kind
		if kind == "w000" then
			buffer.writeu16(out, at, 1)
			at += 2
		elseif kind == "w001" then
			buffer.writeu16(out, at, 2)
			at += 2
		elseif kind == "w002" then
			buffer.writeu16(out, at, 3)
			at += 2
		elseif kind == "w003" then
			buffer.writeu16(out, at, 4)
			at += 2
		elseif kind == "w004" then
			buffer.writeu16(out, at, 5)
			at += 2
		elseif kind == "w005" then
			buffer.writeu16(out, at, 6)
			at += 2
		elseif kind == "w006" then
			buffer.writeu16(out, at, 7)
			at += 2
		elseif kind == "w007" then
			buffer.writeu16(out, at, 8)
			at += 2
		elseif kind == "w008" then
			buffer.writeu16(out, at, 9)
			at += 2
		elseif kind == "w009" then
			buffer.writeu16(out, at, 10)
			at += 2
		elseif kind == "w010" then
			buffer.writeu16(out, at, 11)
			at += 2
		elseif kind == "w011" then
			buffer.writeu16(out, at, 12)
			at += 2
		elseif kind == "w012" then
			buffer.writeu16(out, at, 13)
			at += 2
		elseif kind == "w013" then
			buffer.writeu16(out, at, 14)
			at += 2
		elseif kind == "w014" then
			buffer.writeu16(out, at, 15)
			at += 2
		elseif kind == "w015" then
			buffer.writeu16(out, at, 16)
			at += 2
		elseif kind == "w016" then
			buffer.writeu16(out, at, 17)
			at += 2
		elseif kind == "w017" then
			buffer.writeu16(out, at, 18)
			at += 2
		elseif kind == "w018" then
			buffer.writeu16(out, at, 19)
			at += 2
		elseif kind == "w019" then
			buffer.writeu16(out, at, 20)
			at += 2
		elseif kind == "w020" then
			buffer.writeu16(out, at, 21)
			at += 2
		elseif kind == "w021" then
			buffer.writeu16(out, at, 22)
			at += 2
		elseif kind == "w022" then
			buffer.writeu16(out, at, 23)
			at += 2
		elseif kind == "w023" then
			buffer.writeu16(out, at, 24)
			at += 2
		elseif kind == "w024" then
			buffer.writeu16(out, at, 25)
			at += 2
		elseif kind == "w025" then
			buffer.writeu16(out, at, 26)
			at += 2
		elseif kind == "w026" then
			buffer.writeu16(out, at, 27)
			at += 2
		elseif kind == "w027" then
			buffer.writeu16(out, at, 28)
			at += 2
		elseif kind == "w028" then
			buffer.writeu16(out, at, 29)
			at += 2
		elseif kind == "w029" then
			buffer.writeu16(out, at, 30)
			at += 2
		elseif kind == "w030" then
			buffer.writeu16(out, at, 31)
			at += 2
		elseif kind == "w031" then
			buffer.writeu16(out, at, 32)
			at += 2
		elseif kind == "w032" then
			buffer.writeu16(out, at, 33)
			at += 2
		elseif kind == "w033" then
			buffer.writeu16(out, at, 34)
			at += 2
		elseif kind == "w034" then
			buffer.writeu16(out, at, 35)
			at += 2
		elseif kind == "w035" then
			buffer.writeu16(out, at, 36)
			at += 2
		elseif kind == "w036" then
			buffer.writeu16(out, at, 37)
			at += 2
		elseif kind == "w037" then
			buffer.writeu16(out, at, 38)
			at += 2
		elseif kind == "w038" then
			buffer.writeu16(out, at, 39)
			at += 2
		elseif kind == "w039" then
			buffer.writeu16(out, at, 40)
			at += 2
		elseif kind == "w040" then
			buffer.writeu16(out, at, 41)
			at += 2
		elseif kind == "w041" then
			buffer.writeu16(out, at, 42)
			at += 2
		elseif kind == "w042" then
			buffer.writeu16(out, at, 43)
			at += 2
		elseif kind == "w043" then
			buffer.writeu16(out, at, 44)
			at += 2
		elseif kind == "w044" then
			buffer.writeu16(out, at, 45)
			at += 2
		elseif kind == "w045" then
			buffer.writeu16(out, at, 46)
			at += 2
		elseif kind == "w046" then
			buffer.writeu16(out, at, 47)
			at += 2
		elseif kind == "w047" then
			buffer.writeu16(out, at, 48)
			at += 2
		elseif kind == "w048" then
			buffer.writeu16(out, at, 49)
			at += 2
		elseif kind == "w049" then
			buffer.writeu16(out, at, 50)
			at += 2
		elseif kind == "w050" then
			buffer.writeu16(out, at, 51)
			at += 2
		elseif kind == "w051" then
			buffer.writeu16(out, at, 52)
			at += 2
		elseif kind == "w052" then
			buffer.writeu16(out, at, 53)
			at += 2
		elseif kind == "w053" then
			buffer.writeu16(out, at, 54)
			at += 2
		elseif kind == "w054" then
			buffer.writeu16(out, at, 55)
			at += 2
		elseif kind == "w055" then
			buffer.writeu16(out, at, 56)
			at += 2
		elseif kind == "w056" then
			buffer.writeu16(out, at, 57)
			at += 2
		elseif kind == "w057" then
			buffer.writeu16(out, at, 58)
			at += 2
		elseif kind == "w058" then
			buffer.writeu16(out, at, 59)
			at += 2
		elseif kind == "w059" then
			buffer.writeu16(out, at, 60)
			at += 2
		elseif kind == "w060" then
			buffer.writeu16(out, at, 61)
			at += 2
		elseif kind == "w061" then
			buffer.writeu16(out, at, 62)
			at += 2
		elseif kind == "w062" then
			buffer.writeu16(out, at, 63)
			at += 2
		elseif kind == "w063" then
			buffer.writeu16(out, at, 64)
			at += 2
		elseif kind == "w064" then
			buffer.writeu16(out, at, 65)
			at += 2
		elseif kind == "w065" then
			buffer.writeu16(out, at, 66)
			at += 2
		elseif kind == "w066" then
			buffer.writeu16(out, at, 67)
			at += 2
		elseif kind == "w067" then
			buffer.writeu16(out, at, 68)
			at += 2
		elseif kind == "w068" then
			buffer.writeu16(out, at, 69)
			at += 2
		elseif kind == "w069" then
			buffer.writeu16(out, at, 70)
			at += 2
		elseif kind == "w070" then
			buffer.writeu16(out, at, 71)
			at += 2
		elseif kind == "w071" then
			buffer.writeu16(out, at, 72)
			at += 2
		elseif kind == "w072" then
			buffer.writeu16(out, at, 73)
			at += 2
		elseif kind == "w073" then
			buffer.writeu16(out, at, 74)
			at += 2
		elseif kind == "w074" then
			buffer.writeu16(out, at, 75)
			at += 2
		elseif kind == "w075" then
			buffer.writeu16(out, at, 76)
			at += 2
		elseif kind == "w076" then
			buffer.writeu16(out, at, 77)
			at += 2
		elseif kind == "w077" then
			buffer.writeu16(out, at, 78)
			at += 2
		elseif kind == "w078" then
			buffer.writeu16(out, at, 79)
			at += 2
		elseif kind == "w079" then
			buffer.writeu16(out, at, 80)
			at += 2
		elseif kind == "w080" then
			buffer.writeu16(out, at, 81)
			at += 2
		elseif kind == "w081" then
			buffer.writeu16(out, at, 82)
			at += 2
		elseif kind == "w082" then
			buffer.writeu16(out, at, 83)
			at += 2
		elseif kind == "w083" then
			buffer.writeu16(out, at, 84)
			at += 2
		elseif kind == "w084" then
			buffer.writeu16(out, at, 85)
			at += 2
		elseif kind == "w085" then
			buffer.writeu16(out, at, 86)
			at += 2
		elseif kind == "w086" then
			buffer.writeu16(out, at, 87)
			at += 2
		elseif kind == "w087" then
			buffer.writeu16(out, at, 88)
			at += 2
		elseif kind == "w088" then
			buffer.writeu16(out, at, 89)
			at += 2
		elseif kind == "w089" then
			buffer.writeu16(out, at, 90)
			at += 2
		elseif kind == "w090" then
			buffer.writeu16(out, at, 91)
			at += 2
		elseif kind == "w091" then
			buffer.writeu16(out, at, 92)
			at += 2
		elseif kind == "w092" then
			buffer.writeu16(out, at, 93)
			at += 2
		elseif kind == "w093" then
			buffer.writeu16(out, at, 94)
			at += 2
		elseif kind == "w094" then
			buffer.writeu16(out, at, 95)
			at += 2
		elseif kind == "w095" then
			buffer.writeu16(out, at, 96)
			at += 2
		elseif kind == "w096" then
			buffer.writeu16(out, at, 97)
			at += 2
		elseif kind == "w097" then
			buffer.writeu16(out, at, 98)
			at += 2
		elseif kind == "w098" then
			buffer.writeu16(out, at, 99)
			at += 2
		elseif kind == "w099" then
			buffer.writeu16(out, at, 100)
			at += 2
		elseif kind == "w100" then
			buffer.writeu16(out, at, 101)
			at += 2
		elseif kind == "w101" then
			buffer.writeu16(out, at, 102)
			at += 2
		elseif kind == "w102" then
			buffer.writeu16(out, at, 103)
			at += 2
		elseif kind == "w103" then
			buffer.writeu16(out, at, 104)
			at += 2
		elseif kind == "w104" then
			buffer.writeu16(out, at, 105)
			at += 2
		elseif kind == "w105" then
			buffer.writeu16(out, at, 106)
			at += 2
		elseif kind == "w106" then
			buffer.writeu16(out, at, 107)
			at += 2
		elseif kind == "w107" then
			buffer.writeu16(out, at, 108)
			at += 2
		elseif kind == "w108" then
			buffer.writeu16(out, at, 109)
			at += 2
		elseif kind == "w109" then
			buffer.writeu16(out, at, 110)
			at += 2
		elseif kind == "w110" then
			buffer.writeu16(out, at, 111)
			at += 2
		elseif kind == "w111" then
			buffer.writeu16(out, at, 112)
			at += 2
		elseif kind == "w112" then
			buffer.writeu16(out, at, 113)
			at += 2
		elseif kind == "w113" then
			buffer.writeu16(out, at, 114)
			at += 2
		elseif kind == "w114" then
			buffer.writeu16(out, at, 115)
			at += 2
		elseif kind == "w115" then
			buffer.writeu16(out, at, 116)
			at += 2
		elseif kind == "w116" then
			buffer.writeu16(out, at, 117)
			at += 2
		elseif kind == "w117" then
			buffer.writeu16(out, at, 118)
			at += 2
		elseif kind == "w118" then
			buffer.writeu16(out, at, 119)
			at += 2
		elseif kind == "w119" then
			buffer.writeu16(out, at, 120)
			at += 2
		elseif kind == "w120" then
			buffer.writeu16(out, at, 121)
			at += 2
		elseif kind == "w121" then
			buffer.writeu16(out, at, 122)
			at += 2
		elseif kind == "w122" then
			buffer.writeu16(out, at, 123)
			at += 2
		elseif kind == "w123" then
			buffer.writeu16(out, at, 124)
			at += 2
		elseif kind == "w124" then
			buffer.writeu16(out, at, 125)
			at += 2
		elseif kind == "w125" then
			buffer.writeu16(out, at, 126)
			at += 2
		elseif kind == "w126" then
			buffer.writeu16(out, at, 127)
			at += 2
		elseif kind == "w127" then
			buffer.writeu16(out, at, 128)
			at += 2
		elseif kind == "w128" then
			buffer.writeu16(out, at, 129)
			at += 2
		elseif kind == "w129" then
			buffer.writeu16(out, at, 130)
			at += 2
		elseif kind == "w130" then
			buffer.writeu16(out, at, 131)
			at += 2
		elseif kind == "w131" then
			buffer.writeu16(out, at, 132)
			at += 2
		elseif kind == "w132" then
			buffer.writeu16(out, at, 133)
			at += 2
		elseif kind == "w133" then
			buffer.writeu16(out, at, 134)
			at += 2
		elseif kind == "w134" then
			buffer.writeu16(out, at, 135)
			at += 2
		elseif kind == "w135" then
			buffer.writeu16(out, at, 136)
			at += 2
		elseif kind == "w136" then
			buffer.writeu16(out, at, 137)
			at += 2
		elseif kind == "w137" then
			buffer.writeu16(out, at, 138)
			at += 2
		elseif kind == "w138" then
			buffer.writeu16(out, at, 139)
			at += 2
		elseif kind == "w139" then
			buffer.writeu16(out, at, 140)
			at += 2
		elseif kind == "w140" then
			buffer.writeu16(out, at, 141)
			at += 2
		elseif kind == "w141" then
			buffer.writeu16(out, at, 142)
			at += 2
		elseif kind == "w142" then
			buffer.writeu16(out, at, 143)
			at += 2
		elseif kind == "w143" then
			buffer.writeu16(out, at, 144)
			at += 2
		elseif kind == "w144" then
			buffer.writeu16(out, at, 145)
			at += 2
		elseif kind == "w145" then
			buffer.writeu16(out, at, 146)
			at += 2
		elseif kind == "w146" then
			buffer.writeu16(out, at, 147)
			at += 2
		elseif kind == "w147" then
			buffer.writeu16(out, at, 148)
			at += 2
		elseif kind == "w148" then
			buffer.writeu16(out, at, 149)
			at += 2
		elseif kind == "w149" then
			buffer.writeu16(out, at, 150)
			at += 2
		elseif kind == "w150" then
			buffer.writeu16(out, at, 151)
			at += 2
		elseif kind == "w151" then
			buffer.writeu16(out, at, 152)
			at += 2
		elseif kind == "w152" then
			buffer.writeu16(out, at, 153)
			at += 2
		elseif kind == "w153" then
			buffer.writeu16(out, at, 154)
			at += 2
		elseif kind == "w154" then
			buffer.writeu16(out, at, 155)
			at += 2
		elseif kind == "w155" then
			buffer.writeu16(out, at, 156)
			at += 2
		elseif kind == "w156" then
			buffer.writeu16(out, at, 157)
			at += 2
		elseif kind == "w157" then
			buffer.writeu16(out, at, 158)
			at += 2
		elseif kind == "w158" then
			buffer.writeu16(out, at, 159)
			at += 2
		elseif kind == "w159" then
			buffer.writeu16(out, at, 160)
			at += 2
		elseif kind == "w160" then
			buffer.writeu16(out, at, 161)
			at += 2
		elseif kind == "w161" then
			buffer.writeu16(out, at, 162)
			at += 2
		elseif kind == "w162" then
			buffer.writeu16(out, at, 163)
			at += 2
		elseif kind == "w163" then
			buffer.writeu16(out, at, 164)
			at += 2
		elseif kind == "w164" then
			buffer.writeu16(out, at, 165)
			at += 2
		elseif kind == "w165" then
			buffer.writeu16(out, at, 166)
			at += 2
		elseif kind == "w166" then
			buffer.writeu16(out, at, 167)
			at += 2
		elseif kind == "w167" then
			buffer.writeu16(out, at, 168)
			at += 2
		elseif kind == "w168" then
			buffer.writeu16(out, at, 169)
			at += 2
		elseif kind == "w169" then
			buffer.writeu16(out, at, 170)
			at += 2
		elseif kind == "w170" then
			buffer.writeu16(out, at, 171)
			at += 2
		elseif kind == "w171" then
			buffer.writeu16(out, at, 172)
			at += 2
		elseif kind == "w172" then
			buffer.writeu16(out, at, 173)
			at += 2
		elseif kind == "w173" then
			buffer.writeu16(out, at, 174)
			at += 2
		elseif kind == "w174" then
			buffer.writeu16(out, at, 175)
			at += 2
		elseif kind == "w175" then
			buffer.writeu16(out, at, 176)
			at += 2
		elseif kind == "w176" then
			buffer.writeu16(out, at, 177)
			at += 2
		elseif kind == "w177" then
			buffer.writeu16(out, at, 178)
			at += 2
		elseif kind == "w178" then
			buffer.writeu16(out, at, 179)
			at += 2
		elseif kind == "w179" then
			buffer.writeu16(out, at, 180)
			at += 2
		elseif kind == "w180" then
			buffer.writeu16(out, at, 181)
			at += 2
		elseif kind == "w181" then
			buffer.writeu16(out, at, 182)
			at += 2
		elseif kind == "w182" then
			buffer.writeu16(out, at, 183)
			at += 2
		elseif kind == "w183" then
			buffer.writeu16(out, at, 184)
			at += 2
		elseif kind == "w184" then
			buffer.writeu16(out, at, 185)
			at += 2
		elseif kind == "w185" then
			buffer.writeu16(out, at, 186)
			at += 2
		elseif kind == "w186" then
			buffer.writeu16(out, at, 187)
			at += 2
		elseif kind == "w187" then
			buffer.writeu16(out, at, 188)
			at += 2
		elseif kind == "w188" then
			buffer.writeu16(out, at, 189)
			at += 2
		elseif kind == "w189" then
			buffer.writeu16(out, at, 190)
			at += 2
		elseif kind == "w190" then
			buffer.writeu16(out, at, 191)
			at += 2
		elseif kind == "w191" then
			buffer.writeu16(out, at, 192)
			at += 2
		elseif kind == "w192" then
			buffer.writeu16(out, at, 193)
			at += 2
		elseif kind == "w193" then
			buffer.writeu16(out, at, 194)
			at += 2
		elseif kind == "w194" then
			buffer.writeu16(out, at, 195)
			at += 2
		elseif kind == "w195" then
			buffer.writeu16(out, at, 196)
			at += 2
		elseif kind == "w196" then
			buffer.writeu16(out, at, 197)
			at += 2
		elseif kind == "w197" then
			buffer.writeu16(out, at, 198)
			at += 2
		elseif kind == "w198" then
			buffer.writeu16(out, at, 199)
			at += 2
		elseif kind == "w199" then
			buffer.writeu16(out, at, 200)
			at += 2
		elseif kind == "w200" then
			buffer.writeu16(out, at, 201)
			at += 2
		elseif kind == "w201" then
			buffer.writeu16(out, at, 202)
			at += 2
		elseif kind == "w202" then
			buffer.writeu16(out, at, 203)
			at += 2
		elseif kind == "w203" then
			buffer.writeu16(out, at, 204)
			at += 2
		elseif kind == "w204" then
			buffer.writeu16(out, at, 205)
			at += 2
		elseif kind == "w205" then
			buffer.writeu16(out, at, 206)
			at += 2
		elseif kind == "w206" then
			buffer.writeu16(out, at, 207)
			at += 2
		elseif kind == "w207" then
			buffer.writeu16(out, at, 208)
			at += 2
		elseif kind == "w208" then
			buffer.writeu16(out, at, 209)
			at += 2
		elseif kind == "w209" then
			buffer.writeu16(out, at, 210)
			at += 2
		elseif kind == "w210" then
			buffer.writeu16(out, at, 211)
			at += 2
		elseif kind == "w211" then
			buffer.writeu16(out, at, 212)
			at += 2
		elseif kind == "w212" then
			buffer.writeu16(out, at, 213)
			at += 2
		elseif kind == "w213" then
			buffer.writeu16(out, at, 214)
			at += 2
		elseif kind == "w214" then
			buffer.writeu16(out, at, 215)
			at += 2
		elseif kind == "w215" then
			buffer.writeu16(out, at, 216)
			at += 2
		elseif kind == "w216" then
			buffer.writeu16(out, at, 217)
			at += 2
		elseif kind == "w217" then
			buffer.writeu16(out, at, 218)
			at += 2
		elseif kind == "w218" then
			buffer.writeu16(out, at, 219)
			at += 2
		elseif kind == "w219" then
			buffer.writeu16(out, at, 220)
			at += 2
		elseif kind == "w220" then
			buffer.writeu16(out, at, 221)
			at += 2
		elseif kind == "w221" then
			buffer.writeu16(out, at, 222)
			at += 2
		elseif kind == "w222" then
			buffer.writeu16(out, at, 223)
			at += 2
		elseif kind == "w223" then
			buffer.writeu16(out, at, 224)
			at += 2
		elseif kind == "w224" then
			buffer.writeu16(out, at, 225)
			at += 2
		elseif kind == "w225" then
			buffer.writeu16(out, at, 226)
			at += 2
		elseif kind == "w226" then
			buffer.writeu16(out, at, 227)
			at += 2
		elseif kind == "w227" then
			buffer.writeu16(out, at, 228)
			at += 2
		elseif kind == "w228" then
			buffer.writeu16(out, at, 229)
			at += 2
		elseif kind == "w229" then
			buffer.writeu16(out, at, 230)
			at += 2
		elseif kind == "w230" then
			buffer.writeu16(out, at, 231)
			at += 2
		elseif kind == "w231" then
			buffer.writeu16(out, at, 232)
			at += 2
		elseif kind == "w232" then
			buffer.writeu16(out, at, 233)
			at += 2
		elseif kind == "w233" then
			buffer.writeu16(out, at, 234)
			at += 2
		elseif kind == "w234" then
			buffer.writeu16(out, at, 235)
			at += 2
		elseif kind == "w235" then
			buffer.writeu16(out, at, 236)
			at += 2
		elseif kind == "w236" then
			buffer.writeu16(out, at, 237)
			at += 2
		elseif kind == "w237" then
			buffer.writeu16(out, at, 238)
			at += 2
		elseif kind == "w238" then
			buffer.writeu16(out, at, 239)
			at += 2
		elseif kind == "w239" then
			buffer.writeu16(out, at, 240)
			at += 2
		elseif kind == "w240" then
			buffer.writeu16(out, at, 241)
			at += 2
		elseif kind == "w241" then
			buffer.writeu16(out, at, 242)
			at += 2
		elseif kind == "w242" then
			buffer.writeu16(out, at, 243)
			at += 2
		elseif kind == "w243" then
			buffer.writeu16(out, at, 244)
			at += 2
		elseif kind == "w244" then
			buffer.writeu16(out, at, 245)
			at += 2
		elseif kind == "w245" then
			buffer.writeu16(out, at, 246)
			at += 2
		elseif kind == "w246" then
			buffer.writeu16(out, at, 247)
			at += 2
		elseif kind == "w247" then
			buffer.writeu16(out, at, 248)
			at += 2
		elseif kind == "w248" then
			buffer.writeu16(out, at, 249)
			at += 2
		elseif kind == "w249" then
			buffer.writeu16(out, at, 250)
			at += 2
		elseif kind == "w250" then
			buffer.writeu16(out, at, 251)
			at += 2
		elseif kind == "w251" then
			buffer.writeu16(out, at, 252)
			at += 2
		elseif kind == "w252" then
			buffer.writeu16(out, at, 253)
			at += 2
		elseif kind == "w253" then
			buffer.writeu16(out, at, 254)
			at += 2
		elseif kind == "w254" then
			buffer.writeu16(out, at, 255)
			at += 2
		elseif kind == "w255" then
			buffer.writeu16(out, at, 256)
			at += 2
		elseif kind == "w256" then
			buffer.writeu16(out, at, 257)
			at += 2
		elseif kind == "w257" then
			buffer.writeu16(out, at, 258)
			at += 2
		elseif kind == "w258" then
			buffer.writeu16(out, at, 259)
			at += 2
		elseif kind == "w259" then
			buffer.writeu16(out, at, 260)
			at += 2
		elseif kind == "w260" then
			buffer.writeu16(out, at, 261)
			at += 2
		elseif kind == "w261" then
			buffer.writeu16(out, at, 262)
			at += 2
		elseif kind == "w262" then
			buffer.writeu16(out, at, 263)
			at += 2
		elseif kind == "w263" then
			buffer.writeu16(out, at, 264)
			at += 2
		elseif kind == "w264" then
			buffer.writeu16(out, at, 265)
			at += 2
		elseif kind == "w265" then
			buffer.writeu16(out, at, 266)
			at += 2
		elseif kind == "w266" then
			buffer.writeu16(out, at, 267)
			at += 2
		elseif kind == "w267" then
			buffer.writeu16(out, at, 268)
			at += 2
		elseif kind == "w268" then
			buffer.writeu16(out, at, 269)
			at += 2
		elseif kind == "w269" then
			buffer.writeu16(out, at, 270)
			at += 2
		elseif kind == "w270" then
			buffer.writeu16(out, at, 271)
			at += 2
		elseif kind == "w271" then
			buffer.writeu16(out, at, 272)
			at += 2
		elseif kind == "w272" then
			buffer.writeu16(out, at, 273)
			at += 2
		elseif kind == "w273" then
			buffer.writeu16(out, at, 274)
			at += 2
		elseif kind == "w274" then
			buffer.writeu16(out, at, 275)
			at += 2
		elseif kind == "w275" then
			buffer.writeu16(out, at, 276)
			at += 2
		elseif kind == "w276" then
			buffer.writeu16(out, at, 277)
			at += 2
		elseif kind == "w277" then
			buffer.writeu16(out, at, 278)
			at += 2
		elseif kind == "w278" then
			buffer.writeu16(out, at, 279)
			at += 2
		elseif kind == "w279" then
			buffer.writeu16(out, at, 280)
			at += 2
		elseif kind == "w280" then
			buffer.writeu16(out, at, 281)
			at += 2
		elseif kind == "w281" then
			buffer.writeu16(out, at, 282)
			at += 2
		elseif kind == "w282" then
			buffer.writeu16(out, at, 283)
			at += 2
		elseif kind == "w283" then
			buffer.writeu16(out, at, 284)
			at += 2
		elseif kind == "w284" then
			buffer.writeu16(out, at, 285)
			at += 2
		elseif kind == "w285" then
			buffer.writeu16(out, at, 286)
			at += 2
		elseif kind == "w286" then
			buffer.writeu16(out, at, 287)
			at += 2
		elseif kind == "w287" then
			buffer.writeu16(out, at, 288)
			at += 2
		elseif kind == "w288" then
			buffer.writeu16(out, at, 289)
			at += 2
		elseif kind == "w289" then
			buffer.writeu16(out, at, 290)
			at += 2
		elseif kind == "w290" then
			buffer.writeu16(out, at, 291)
			at += 2
		elseif kind == "w291" then
			buffer.writeu16(out, at, 292)
			at += 2
		elseif kind == "w292" then
			buffer.writeu16(out, at, 293)
			at += 2
		elseif kind == "w293" then
			buffer.writeu16(out, at, 294)
			at += 2
		elseif kind == "w294" then
			buffer.writeu16(out, at, 295)
			at += 2
		elseif kind == "w295" then
			buffer.writeu16(out, at, 296)
			at += 2
		elseif kind == "w296" then
			buffer.writeu16(out, at, 297)
			at += 2
		elseif kind == "w297" then
			buffer.writeu16(out, at, 298)
			at += 2
		elseif kind == "w298" then
			buffer.writeu16(out, at, 299)
			at += 2
		elseif kind == "w299" then
			buffer.writeu16(out, at, 300)
			at += 2
		else
			error(`[{i - 1}].kind: {kind} is not of the type`, level)
		end
	end
	return at
end
-- What `buffers_kept.ts` holds, for unions of more than 255: the number of one takes two bytes.
-- Of `packages/library/modules/buffer_text.help.luau`: reads `data` from the text of its type, and compares it with `value`.
local function hex(data)
	return (string.gsub(buffer.tostring(data), ".", function(c)
		return string.format("%02x", (string.byte(c)))
	end))
end
local function kept(value, data, text, wanted)
	assert(hex(data) == wanted, hex(data))
	readsFromText(data, text, value)
end
-- 300 of them, in this order.
local quoted = {}
for i = 0, 299 do
	table.insert(quoted, string.format("'w%03d'", i))
end
local words = { "w000", "w254", "w255", "w299" }
kept(words, bloodmoon.toBuffer(words, 0x2F7E78D1129F, sizeValue, writeValue), `[{table.concat(quoted, "|")}]`, "019f12d1787e2f" .. "04" .. "0100" .. "ff00" .. "0001" .. "2c01")
local union = { {
	kind = "w000",
}, {
	kind = "w254",
}, {
	kind = "w255",
}, {
	kind = "w299",
} }
local _exp = bloodmoon.toBuffer(union, 0x7315E0A2BEB5, sizeValue2, writeValue2)
local _arg0 = function(q)
	return `{q}=\{\}`
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#quoted)
for _k, _v in quoted do
	_newValue[_k] = _arg0(_v, _k - 1, quoted)
end
-- ▲ ReadonlyArray.map ▲
kept(union, _exp, `[by 'kind'<{table.concat(_newValue, ";")}>]`, "01b5bea2e01573" .. "04" .. "0100" .. "ff00" .. "0001" .. "2c01")
return nil
