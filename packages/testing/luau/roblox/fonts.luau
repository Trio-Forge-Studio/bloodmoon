-- What each item of the old `Enum.Font` is as a `Font`: a family, a weight, and `/` when it is italic. As in
-- `packages/rojo/src/place/migrate.blood`, but for Arial, which Roblox has taken away and shows as Arimo.

local FONTS: { [string]: string } = {
	AmaticSC = "AmaticSC 400",
	Antique = "RomanAntique 400",
	Arcade = "PressStart2P 400",
	Arial = "Arimo 400",
	ArialBold = "Arimo 700",
	Arimo = "Arimo 400",
	ArimoBold = "Arimo 700",
	Bangers = "Bangers 400",
	Bodoni = "AccanthisADFStd 400",
	BuilderSans = "BuilderSans 400",
	BuilderSansBold = "BuilderSans 700",
	BuilderSansExtraBold = "BuilderSans 800",
	BuilderSansMedium = "BuilderSans 500",
	Cartoon = "ComicNeueAngular 400",
	Code = "Inconsolata 400",
	Creepster = "Creepster 400",
	DenkOne = "DenkOne 400",
	Fantasy = "Balthazar 400",
	Fondamento = "Fondamento 400",
	FredokaOne = "FredokaOne 400",
	Garamond = "Guru 400",
	Gotham = "GothamSSm 400",
	GothamBlack = "GothamSSm 900",
	GothamBold = "GothamSSm 700",
	GothamMedium = "GothamSSm 500",
	GrenzeGotisch = "GrenzeGotisch 400",
	Highway = "HighwayGothic 400",
	IndieFlower = "IndieFlower 400",
	JosefinSans = "JosefinSans 400",
	Jura = "Jura 400",
	Kalam = "Kalam 400",
	Legacy = "LegacyArial 400",
	LuckiestGuy = "LuckiestGuy 400",
	Merriweather = "Merriweather 400",
	Michroma = "Michroma 400",
	Nunito = "Nunito 400",
	Oswald = "Oswald 400",
	PatrickHand = "PatrickHand 400",
	PermanentMarker = "PermanentMarker 400",
	Roboto = "Roboto 400",
	RobotoCondensed = "RobotoCondensed 400",
	RobotoMono = "RobotoMono 400",
	Sarpanch = "Sarpanch 400",
	SciFi = "Zekton 400",
	SourceSans = "SourceSansPro 400",
	SourceSansBold = "SourceSansPro 700",
	SourceSansItalic = "SourceSansPro 400/",
	SourceSansLight = "SourceSansPro 300",
	SourceSansSemibold = "SourceSansPro 600",
	SpecialElite = "SpecialElite 400",
	TitilliumWeb = "TitilliumWeb 400",
	Ubuntu = "Ubuntu 400",
}

local named: { [string]: string } = {}
for name, said in FONTS do
	if not string.find(name, "^Arial") then
		named[said] = name
	end
end

local fonts = {}

-- The family, the weight and whether it is italic. nil for `Unknown`.
function fonts.face(name: string): (string?, number?, boolean?)
	local said = FONTS[name]
	if not said then
		return nil, nil, nil
	end
	local family, weight, slash = string.match(said, "^(%w+) (%d+)(/?)$")
	return `rbxasset://fonts/families/{family}.json`, tonumber(weight), slash == "/"
end

-- The item that is this font, or `Unknown`.
function fonts.name(font: any): string
	local family = string.match(font.Family, "^rbxasset://fonts/families/(%w+)%.json$")
	local slash = if font.Style.Name == "Italic" then "/" else ""
	return named[`{family} {font.Weight.Value}{slash}`] or "Unknown"
end

return fonts
