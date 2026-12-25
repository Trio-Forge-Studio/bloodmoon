// Changes to the text of TypeScript 6.0.3, only in memory. Nothing of them goes into what users install.
//
// `asSeven`: 7.1.2 decides the order of types, and roblox-ts cannot run on it. 6.0.3 has nearly that
// order with `stableTypeOrdering`; these lines close what is left. Each says which place of TypeScript 7.1.2
// (`tsc/internal/checker`, Apache-2.0) it does as. Never trust the result alone: `order.mjs` asks 7.1.2 itself.
//
// `keepsReceivers`: what roblox-ts needs and TypeScript 6 dropped.
const changing = text => {
	const change = (from, to) => {
		if (text.split(from).length !== 2) throw new Error(`typescript.js 6.0.3 has this not once: ${from.slice(0, 80)}`);
		text = text.replace(from, () => to);
	};
	return { change, done: () => text };
};

exports.asSeven = text => {
	const { change, done } = changing(text);
	// 1. Properties: a class or interface has its own as they are declared, then those of what it extends; all others
	// are sorted by symbol. checker.go: createMemberLayout, getNamedMembers
	change("function getNamedMembers(members, container) {\n    if (!stableTypeOrdering) {", "function getNamedMembers(members, container, asDeclared) {\n    container = void 0;\n    if (!stableTypeOrdering || asDeclared) {");
	change("type.declaredProperties = getNamedMembers(members, symbol);", "type.declaredProperties = getNamedMembers(members, symbol, true);");
	change("    setStructuredTypeMembers(type, members, callSignatures, constructSignatures, indexInfos);\n  }\n  function resolveClassOrInterfaceMembers", "    setStructuredTypeMembers(type, members, callSignatures, constructSignatures, indexInfos);\n    if (members !== emptySymbols) type.properties = getNamedMembers(members, type.symbol, true);\n  }\n  function resolveClassOrInterfaceMembers");
	change("type.resolvedProperties = getNamedMembers(members, type.symbol);", "type.resolvedProperties = getNamedMembers(members, type.symbol, true);");
	// A property that only another member of a union has: one for each property, not for each name. getUndefinedProperty
	change("undefinedProperties.get(prop.escapedName)", "undefinedProperties.get(prop)");
	change("undefinedProperties.set(prop.escapedName, result)", "undefinedProperties.set(prop, result)");
	// 2. Two aliases or types of one name: by their symbols. utilities.go: compareTypeNames
	change("return compareComparableValues(s1.escapedName, s2.escapedName);\n  }\n  function getTypeNameSymbol", "return compareComparableValues(s1.escapedName, s2.escapedName) || compareSymbols(s1, s2);\n  }\n  function getTypeNameSymbol");
	// 3. Instantiation expressions, reverse-mapped and mapped types. utilities.go: CompareTypes; checker.go: getInstantiationExpressionType
	change("      const c2 = compareSymbols(t1.symbol, t2.symbol);\n      if (c2 !== 0) return c2;\n      if (getObjectFlags(t1) & 4", `      if (getObjectFlags(t1) & getObjectFlags(t2) & 8388608 /* InstantiationExpressionType */) {
        const c1 = compareNodes(t1.applied?.declarations?.[0], t2.applied?.declarations?.[0]) || compareNodes(t1.node, t2.node);
        if (c1 !== 0) return c1;
      } else {
        const c2 = compareSymbols(t1.symbol, t2.symbol);
        if (c2 !== 0) return c2;
      }
      if (getObjectFlags(t1) & 4`);
	change("        c3 = compareTypeMappers(t1.mapper, t2.mapper);\n        if (c3 !== 0) {\n          return c3;\n        }\n      }\n    } else if (t1.flags & 134217728", `        if (getObjectFlags(t1) & 1024 /* ReverseMapped */) {
          c3 = compareTypes(t1.source, t2.source) || compareTypes(t1.mappedType, t2.mappedType) || compareTypes(t1.constraintType, t2.constraintType);
          if (c3 !== 0) return c3;
        }
        const own = (t) => getObjectFlags(t) & 32 /* Mapped */ && t.mapper ? t.mapper.mapper2 : t.mapper;
        c3 = compareTypeMappers(own(t1), own(t2));
        if (c3 !== 0) {
          return c3;
        }
      }
    } else if (t1.flags & 134217728`);
	change("            result3.node = node;", "            result3.node = node;\n            result3.applied = type2.symbol;");
	// 4. Bigints by value. utilities.go: CompareTypes
	change("    } else if (t1.flags & 8192 /* BooleanLiteral */) {\n      const b1 =", `    } else if (t1.flags & 4096 /* BigIntLiteral */) {
      const big = (t) => (t.value.negative ? -1n : 1n) * BigInt(t.value.base10Value), c2 = big(t1) < big(t2) ? -1 : big(t1) > big(t2) ? 1 : 0;
      if (c2 !== 0) return c2;
    } else if (t1.flags & 8192 /* BooleanLiteral */) {
      const b1 =`);
	// 5. Labels of tuples, also when only one has them. utilities.go: compareTupleTypes
	change("i < (((_a = t1.labeledElementDeclarations) == null ? void 0 : _a.length) ?? 0); i++", "i < t1.elementFlags.length; i++");
	change("compareElementLabels(t1.labeledElementDeclarations[i], t2.labeledElementDeclarations[i])", "compareElementLabels(t1.labeledElementDeclarations?.[i], t2.labeledElementDeclarations?.[i])");
	// 6. Only simple, array and merged mappers have an order. utilities.go: compareTypeMappers, comparableMapperKind
	change("const kind1 = m1.kind;\n    const kind2 = m2.kind;", "const rank = (k) => k === 0 ? 1 : k === 1 ? 2 : k === 5 ? 6 : 0;\n    if (rank(m1.kind) !== rank(m2.kind)) return rank(m1.kind) - rank(m2.kind);\n    if (rank(m1.kind) === 0) return 0;\n    const kind1 = m1.kind;\n    const kind2 = m2.kind;");
	// 7. Inference between unions: the target with the deepest type arguments first. This can change a type, not only an order.
	// inference.go: inferFromMatchingTypes, compareTypesAndDepth, getTypeDepth
	change("      let matchedSources;\n      let matchedTargets;\n      for (const t of targets) {\n        for (const s of sources) {\n          if (matches(s, t)) {\n            inferFromTypes(s, t);", "      let matchedSources;\n      let matchedTargets;\n      const sort = matches === isTypeCloselyMatchedBy;\n      for (const t of targets) {\n        for (const s of sources) {\n          if (matches(s, t)) {\n            if (!sort) inferFromTypes(s, t);");
	change("      return [\n        matchedSources ? filter(sources,", `      if (sort && matchedTargets) {
        const list = (types, max) => Math.max(0, ...types.map((t) => depth(t, max)));
        const depth = (t, max) => {
          if (max === 0) return 0;
          if (t.aliasTypeArguments?.length) return list(t.aliasTypeArguments, max - 1) + 1;
          if (getObjectFlags(t) & 4 /* Reference */ && getTypeArguments(t).length) return list(getTypeArguments(t), max - 1) + 1;
          return t.flags & 402653184 /* UnionOrIntersection */ ? list(t.types, max) : 0;
        };
        matchedTargets.sort((a, b) => depth(b, 3) - depth(a, 3) || compareTypes(a, b));
        for (const t of matchedTargets) for (const s of matchedSources) if (matches(s, t)) inferFromTypes(s, t);
      }
      return [
        matchedSources ? filter(sources,`);
	return done();
};

// 5.9.3 gives a function expression that says nothing of `this` the one of the type it is expected to have. 6 and 7 do so only
// when its body has a `this`. roblox-ts makes `self` from it: without this, `make(function (by: string) {})`, where `make` wants a
// `(this: defined, by: string) => void`, becomes `function(by)`, and is called with `:` all the same.
exports.keepsReceivers = text => {
	const { change, done } = changing(text);
	const at = "        if (contextualSignature && !getReturnTypeFromAnnotation(node) && !signature.resolvedReturnType) {\n          const returnType = getReturnTypeFromBody(node, checkMode);";
	change(at, `        if (contextualSignature?.thisParameter && !signature.thisParameter && !node.typeParameters && node.kind !== 220 /* ArrowFunction */ && !isContextSensitive(node)) {
          const wanted = getInferenceContext(node), type = getTypeOfSymbol(contextualSignature.thisParameter);
          signature.thisParameter = createSymbolWithType(contextualSignature.thisParameter, wanted ? instantiateType(type, wanted.nonFixingMapper) : type);
        }
${at}`);
	return done();
};
