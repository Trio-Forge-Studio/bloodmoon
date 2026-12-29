// How `types.mjs` and `order.mjs` write a type. `packages/compiler/src/check/dump.blood` has the other half.

/** Gives a function that writes the types of `checker`. */
export function typeWriter(ts, checker) {
	/** A type, written so that two equal types are always written the same. */
	function sameType(type, depth = 0) {
		const flags = type.flags;
		// It acts as `any`, but is none to roblox-ts and to lint rules.
		if (type.intrinsicName === "error") return "error";
		if (depth > 4) return "…";
		if (type.isUnion()) {
			const parts = type.types.map(t => {
				const text = sameType(t, depth);
				return text.includes("=>") && !text.startsWith("{") ? `(${text})` : text;
			});
			if (parts.includes("true") && parts.includes("false")) parts.push("boolean");
			return [...new Set(parts)].filter(p => !parts.includes("boolean") || (p !== "true" && p !== "false")).sort().join(" | ");
		}
		if (type.isIntersection()) return type.types.map(t => sameType(t, depth)).sort().join(" & ");
		if (type.isStringLiteral()) return JSON.stringify(type.value);
		if (flags & ts.TypeFlags.Conditional) return "a conditional type";
		if (flags & ts.TypeFlags.EnumLiteral) return checker.typeToString(type);
		if (flags & ts.TypeFlags.Object) {
			const list = types => `<${types.map(t => sameType(t, depth + 1)).join(", ")}>`;
			// The alias of a type written with braces is its name; any other is only short for its type.
			const alias = type.aliasSymbol;
			if (alias?.declarations.some(d => ts.isTypeAliasDeclaration(d) && ts.isTypeLiteralNode(d.type) && d.type.members.length > 0)) return alias.name + (type.aliasTypeArguments ? list(type.aliasTypeArguments) : "");
			if (checker.isTupleType(type)) {
				const kinds = type.target.elementFlags;
				const items = checker.getTypeArguments(type).map((t, i) => {
					const text = sameType(t, depth + 1);
					if (kinds[i] & ts.ElementFlags.Rest) return `...${text}[]`;
					if (kinds[i] & ts.ElementFlags.Variadic) return `...${text}`;
					return kinds[i] & ts.ElementFlags.Optional ? `${slot(t, t, true, depth).slice(3)}?` : text;
				});
				return `${type.target.readonly ? "readonly " : ""}[${items.join(", ")}]`;
			}
			if (type.objectFlags & ts.ObjectFlags.Reference) {
				const own = checker.getTypeArguments(type).slice(0, type.target.typeParameters?.length ?? 0);
				return type.symbol.name + (own.length > 0 ? list(own) : "");
			}
			if (type.isClassOrInterface()) return type.symbol.name;
			if (type.symbol && type.symbol.flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Enum | ts.SymbolFlags.ValueModule)) {
				return `typeof ${type.symbol.name}`;
			}
			const calls = type.getCallSignatures();
			const props = type.getProperties();
			const makes = type.getConstructSignatures();
			const indexes = checker.getIndexInfosOfType(type);
			if (calls.length === 1 && props.length + makes.length + indexes.length === 0) return signature(calls[0], " => ", depth);
			const out = [];
			for (const s of calls) out.push(signature(s, ": ", depth));
			for (const s of makes) out.push(`new ${signature(s, ": ", depth)}`);
			for (const i of indexes) out.push(`[${sameType(i.keyType, depth + 1)}]: ${sameType(i.type, depth + 1)}`);
			for (const p of props) out.push(`${p.name.replace(/^__@(.*)@\d+$/, "@@$1")}${slot(p, checker.getTypeOfSymbol(p), !!(p.flags & ts.SymbolFlags.Optional), depth)}`);
			return out.length > 0 ? `{ ${out.sort().join("; ")} }` : "{}";
		}
		return checker.typeToString(type);
	}

	/** `: type`, leaving out the `undefined` that `?` adds. */
	function slot(_, type, optional, depth) {
		if (!optional) return `: ${sameType(type, depth + 1)}`;
		const bare = type.isUnion() ? checker.getUnionType?.(type.types.filter(t => !(t.flags & ts.TypeFlags.Undefined))) : type;
		const text = bare ? sameType(bare, depth + 1) : sameType(type, depth + 1).split(" | ").filter(t => t !== "undefined").join(" | ");
		return `?: ${text}`;
	}

	function signature(s, arrow, depth) {
		const params = s.getParameters().map(p => {
			const decl = p.valueDeclaration;
			const param = decl && ts.isParameter(decl) ? decl : undefined;
			const name = param && !ts.isIdentifier(param.name) ? "param" : p.name;
			const optional = param !== undefined && checker.isOptionalParameter(param);
			return `${param?.dotDotDotToken ? "..." : ""}${name}${slot(p, checker.getTypeOfSymbol(p), optional, depth)}`;
		});
		const guard = checker.getTypePredicateOfSignature(s);
		let ret = sameType(s.getReturnType(), depth + 1);
		if (guard) {
			const asserts = guard.kind === ts.TypePredicateKind.AssertsIdentifier || guard.kind === ts.TypePredicateKind.AssertsThis;
			ret = `${asserts ? "asserts " : ""}${guard.parameterName ?? "this"}${guard.type ? ` is ${sameType(guard.type, depth + 1)}` : ""}`;
		}
		return `(${params.join(", ")})${arrow}${ret}`;
	}
	return sameType;
}
