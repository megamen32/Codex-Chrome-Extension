(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();function d(n){return typeof n!="object"||n==null||!("id"in n)||typeof n.id!="string"||!("type"in n)?!1:n.type==="js-kernel:cancel"||n.type==="js-kernel:reset"?!0:n.type==="js-kernel:execute"&&"script"in n&&typeof n.script=="string"}function l(n){return typeof n=="object"&&n!=null&&"id"in n&&typeof n.id=="string"&&"ok"in n&&typeof n.ok=="boolean"}function u(n){return n instanceof Error?{message:n.message,name:n.name,stack:n.stack}:{message:typeof n=="string"?n:"JavaScript execution failed",name:"Error"}}var c=`(function() {
	var sa = Object.defineProperty, u = (e, t) => {
		let a = {};
		for (var r in e) sa(a, r, {
			get: e[r],
			enumerable: !0
		});
		return t || sa(a, Symbol.toStringTag, { value: "Module" }), a;
	};
	const _l = (e) => {
		if (e === null) return null;
		if (typeof e == "string" || typeof e == "boolean") return e;
		if (typeof e == "number") return Number.isFinite(e) ? e : void 0;
		if (e instanceof String || e instanceof Boolean) return e.valueOf();
		if (e instanceof Number) {
			const t = e.valueOf();
			return Number.isFinite(t) ? t : void 0;
		}
	}, bl = (e) => typeof e == "number" && Number.isInteger(e) && e > 0, ia = (e, t) => {
		if (!bl(t)) return e;
		const a = t;
		if (e.length <= a) return e;
		const r = e.length - a;
		return \`\${e.slice(0, a)}[truncated \${r} chars]\`;
	}, wl = (e, t) => {
		switch (e.type) {
			case "function": return e;
			case "error":
			case "object": return {
				...e,
				value: ia(e.value, t)
			};
			case "value": return typeof e.value != "string" ? e : {
				...e,
				value: ia(e.value, t)
			};
		}
	}, gl = async (e, t, a) => {
		const { displayImage: r, displayValue: s } = e;
		let o = null;
		try {
			if (t instanceof Uint8Array) {
				await r(t);
				return;
			} else if (t === void 0) o = {
				type: "value",
				value: void 0
			};
			else if (typeof t == "function") o = {
				type: "function",
				value: void 0
			};
			else {
				const c = _l(t);
				c !== void 0 && (o = {
					type: "value",
					value: c
				});
			}
			if (o === null) {
				let c = JSON.stringify(t);
				c === void 0 && (c = String(t)), o = {
					type: "object",
					value: c
				};
			}
		} catch (c) {
			o = {
				type: "error",
				value: String(c)
			};
		}
		o && await s(wl(o, a));
	};
	function vl({ displayBridge: e, displayTruncateMaxChars: t }) {
		return (a) => gl(e, a, t);
	}
	var h = class {
		constructor(e, t, a) {
			this.type = e, this.schema = t, this.payload = a;
		}
		parse() {
			return this.schema.parse(this.payload);
		}
		toJSON() {
			return {
				type: this.type,
				...this.payload
			};
		}
	}, C;
	(function(e) {
		e.assertEqual = (s) => {};
		function t(s) {}
		e.assertIs = t;
		function a(s) {
			throw new Error();
		}
		e.assertNever = a, e.arrayToEnum = (s) => {
			const o = {};
			for (const c of s) o[c] = c;
			return o;
		}, e.getValidEnumValues = (s) => {
			const o = e.objectKeys(s).filter((d) => typeof s[s[d]] != "number"), c = {};
			for (const d of o) c[d] = s[d];
			return e.objectValues(c);
		}, e.objectValues = (s) => e.objectKeys(s).map(function(o) {
			return s[o];
		}), e.objectKeys = typeof Object.keys == "function" ? (s) => Object.keys(s) : (s) => {
			const o = [];
			for (const c in s) Object.prototype.hasOwnProperty.call(s, c) && o.push(c);
			return o;
		}, e.find = (s, o) => {
			for (const c of s) if (o(c)) return c;
		}, e.isInteger = typeof Number.isInteger == "function" ? (s) => Number.isInteger(s) : (s) => typeof s == "number" && Number.isFinite(s) && Math.floor(s) === s;
		function r(s, o = " | ") {
			return s.map((c) => typeof c == "string" ? \`'\${c}'\` : c).join(o);
		}
		e.joinValues = r, e.jsonStringifyReplacer = (s, o) => typeof o == "bigint" ? o.toString() : o;
	})(C || (C = {}));
	var na;
	(function(e) {
		e.mergeShapes = (t, a) => ({
			...t,
			...a
		});
	})(na || (na = {}));
	const b = C.arrayToEnum([
		"string",
		"nan",
		"number",
		"integer",
		"float",
		"boolean",
		"date",
		"bigint",
		"symbol",
		"function",
		"undefined",
		"null",
		"array",
		"object",
		"unknown",
		"promise",
		"void",
		"never",
		"map",
		"set"
	]), K = (e) => {
		switch (typeof e) {
			case "undefined": return b.undefined;
			case "string": return b.string;
			case "number": return Number.isNaN(e) ? b.nan : b.number;
			case "boolean": return b.boolean;
			case "function": return b.function;
			case "bigint": return b.bigint;
			case "symbol": return b.symbol;
			case "object": return Array.isArray(e) ? b.array : e === null ? b.null : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function" ? b.promise : typeof Map < "u" && e instanceof Map ? b.map : typeof Set < "u" && e instanceof Set ? b.set : typeof Date < "u" && e instanceof Date ? b.date : b.object;
			default: return b.unknown;
		}
	}, p = C.arrayToEnum([
		"invalid_type",
		"invalid_literal",
		"custom",
		"invalid_union",
		"invalid_union_discriminator",
		"invalid_enum_value",
		"unrecognized_keys",
		"invalid_arguments",
		"invalid_return_type",
		"invalid_date",
		"invalid_string",
		"too_small",
		"too_big",
		"invalid_intersection_types",
		"not_multiple_of",
		"not_finite"
	]);
	var j = class ll extends Error {
		get errors() {
			return this.issues;
		}
		constructor(t) {
			super(), this.issues = [], this.addIssue = (r) => {
				this.issues = [...this.issues, r];
			}, this.addIssues = (r = []) => {
				this.issues = [...this.issues, ...r];
			};
			const a = new.target.prototype;
			Object.setPrototypeOf ? Object.setPrototypeOf(this, a) : this.__proto__ = a, this.name = "ZodError", this.issues = t;
		}
		format(t) {
			const a = t || function(o) {
				return o.message;
			}, r = { _errors: [] }, s = (o) => {
				for (const c of o.issues) if (c.code === "invalid_union") c.unionErrors.map(s);
				else if (c.code === "invalid_return_type") s(c.returnTypeError);
				else if (c.code === "invalid_arguments") s(c.argumentsError);
				else if (c.path.length === 0) r._errors.push(a(c));
				else {
					let d = r, m = 0;
					for (; m < c.path.length;) {
						const f = c.path[m];
						m !== c.path.length - 1 ? d[f] = d[f] || { _errors: [] } : (d[f] = d[f] || { _errors: [] }, d[f]._errors.push(a(c))), d = d[f], m++;
					}
				}
			};
			return s(this), r;
		}
		static assert(t) {
			if (!(t instanceof ll)) throw new Error(\`Not a ZodError: \${t}\`);
		}
		toString() {
			return this.message;
		}
		get message() {
			return JSON.stringify(this.issues, C.jsonStringifyReplacer, 2);
		}
		get isEmpty() {
			return this.issues.length === 0;
		}
		flatten(t = (a) => a.message) {
			const a = {}, r = [];
			for (const s of this.issues) if (s.path.length > 0) {
				const o = s.path[0];
				a[o] = a[o] || [], a[o].push(t(s));
			} else r.push(t(s));
			return {
				formErrors: r,
				fieldErrors: a
			};
		}
		get formErrors() {
			return this.flatten();
		}
	};
	j.create = (e) => new j(e);
	const ue = (e, t) => {
		let a;
		switch (e.code) {
			case p.invalid_type:
				e.received === b.undefined ? a = "Required" : a = \`Expected \${e.expected}, received \${e.received}\`;
				break;
			case p.invalid_literal:
				a = \`Invalid literal value, expected \${JSON.stringify(e.expected, C.jsonStringifyReplacer)}\`;
				break;
			case p.unrecognized_keys:
				a = \`Unrecognized key(s) in object: \${C.joinValues(e.keys, ", ")}\`;
				break;
			case p.invalid_union:
				a = "Invalid input";
				break;
			case p.invalid_union_discriminator:
				a = \`Invalid discriminator value. Expected \${C.joinValues(e.options)}\`;
				break;
			case p.invalid_enum_value:
				a = \`Invalid enum value. Expected \${C.joinValues(e.options)}, received '\${e.received}'\`;
				break;
			case p.invalid_arguments:
				a = "Invalid function arguments";
				break;
			case p.invalid_return_type:
				a = "Invalid function return type";
				break;
			case p.invalid_date:
				a = "Invalid date";
				break;
			case p.invalid_string:
				typeof e.validation == "object" ? "includes" in e.validation ? (a = \`Invalid input: must include "\${e.validation.includes}"\`, typeof e.validation.position == "number" && (a = \`\${a} at one or more positions greater than or equal to \${e.validation.position}\`)) : "startsWith" in e.validation ? a = \`Invalid input: must start with "\${e.validation.startsWith}"\` : "endsWith" in e.validation ? a = \`Invalid input: must end with "\${e.validation.endsWith}"\` : C.assertNever(e.validation) : e.validation !== "regex" ? a = \`Invalid \${e.validation}\` : a = "Invalid";
				break;
			case p.too_small:
				e.type === "array" ? a = \`Array must contain \${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} \${e.minimum} element(s)\` : e.type === "string" ? a = \`String must contain \${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} \${e.minimum} character(s)\` : e.type === "number" ? a = \`Number must be \${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}\${e.minimum}\` : e.type === "bigint" ? a = \`Number must be \${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}\${e.minimum}\` : e.type === "date" ? a = \`Date must be \${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}\${new Date(Number(e.minimum))}\` : a = "Invalid input";
				break;
			case p.too_big:
				e.type === "array" ? a = \`Array must contain \${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} \${e.maximum} element(s)\` : e.type === "string" ? a = \`String must contain \${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} \${e.maximum} character(s)\` : e.type === "number" ? a = \`Number must be \${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} \${e.maximum}\` : e.type === "bigint" ? a = \`BigInt must be \${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} \${e.maximum}\` : e.type === "date" ? a = \`Date must be \${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} \${new Date(Number(e.maximum))}\` : a = "Invalid input";
				break;
			case p.custom:
				a = "Invalid input";
				break;
			case p.invalid_intersection_types:
				a = "Intersection results could not be merged";
				break;
			case p.not_multiple_of:
				a = \`Number must be a multiple of \${e.multipleOf}\`;
				break;
			case p.not_finite:
				a = "Number must be finite";
				break;
			default: a = t.defaultError, C.assertNever(e);
		}
		return { message: a };
	};
	let Sl = ue;
	function et() {
		return Sl;
	}
	const tt = (e) => {
		const { data: t, path: a, errorMaps: r, issueData: s } = e, o = [...a, ...s.path || []], c = {
			...s,
			path: o
		};
		if (s.message !== void 0) return {
			...s,
			path: o,
			message: s.message
		};
		let d = "";
		const m = r.filter((f) => !!f).slice().reverse();
		for (const f of m) d = f(c, {
			data: t,
			defaultError: d
		}).message;
		return {
			...s,
			path: o,
			message: d
		};
	};
	function y(e, t) {
		const a = et(), r = tt({
			issueData: t,
			data: e.data,
			path: e.path,
			errorMaps: [
				e.common.contextualErrorMap,
				e.schemaErrorMap,
				a,
				a === ue ? void 0 : ue
			].filter((s) => !!s)
		});
		e.common.issues.push(r);
	}
	var D = class ul {
		constructor() {
			this.value = "valid";
		}
		dirty() {
			this.value === "valid" && (this.value = "dirty");
		}
		abort() {
			this.value !== "aborted" && (this.value = "aborted");
		}
		static mergeArray(t, a) {
			const r = [];
			for (const s of a) {
				if (s.status === "aborted") return T;
				s.status === "dirty" && t.dirty(), r.push(s.value);
			}
			return {
				status: t.value,
				value: r
			};
		}
		static async mergeObjectAsync(t, a) {
			const r = [];
			for (const s of a) {
				const o = await s.key, c = await s.value;
				r.push({
					key: o,
					value: c
				});
			}
			return ul.mergeObjectSync(t, r);
		}
		static mergeObjectSync(t, a) {
			const r = {};
			for (const s of a) {
				const { key: o, value: c } = s;
				if (o.status === "aborted" || c.status === "aborted") return T;
				o.status === "dirty" && t.dirty(), c.status === "dirty" && t.dirty(), o.value !== "__proto__" && (typeof c.value < "u" || s.alwaysSet) && (r[o.value] = c.value);
			}
			return {
				status: t.value,
				value: r
			};
		}
	};
	const T = Object.freeze({ status: "aborted" }), he = (e) => ({
		status: "dirty",
		value: e
	}), M = (e) => ({
		status: "valid",
		value: e
	}), oa = (e) => e.status === "aborted", ca = (e) => e.status === "dirty", se = (e) => e.status === "valid", $e = (e) => typeof Promise < "u" && e instanceof Promise;
	var g;
	(function(e) {
		e.errToObj = (t) => typeof t == "string" ? { message: t } : t || {}, e.toString = (t) => typeof t == "string" ? t : t?.message;
	})(g || (g = {}));
	var V = class {
		constructor(e, t, a, r) {
			this._cachedPath = [], this.parent = e, this.data = t, this._path = a, this._key = r;
		}
		get path() {
			return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
		}
	};
	const da = (e, t) => {
		if (se(t)) return {
			success: !0,
			data: t.value
		};
		if (!e.common.issues.length) throw new Error("Validation failed but no issues detected.");
		return {
			success: !1,
			get error() {
				if (this._error) return this._error;
				const a = new j(e.common.issues);
				return this._error = a, this._error;
			}
		};
	};
	function k(e) {
		if (!e) return {};
		const { errorMap: t, invalid_type_error: a, required_error: r, description: s } = e;
		if (t && (a || r)) throw new Error(\`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.\`);
		return t ? {
			errorMap: t,
			description: s
		} : {
			errorMap: (c, d) => {
				const { message: m } = e;
				return c.code === "invalid_enum_value" ? { message: m ?? d.defaultError } : typeof d.data > "u" ? { message: m ?? r ?? d.defaultError } : c.code !== "invalid_type" ? { message: d.defaultError } : { message: m ?? a ?? d.defaultError };
			},
			description: s
		};
	}
	var R = class {
		get description() {
			return this._def.description;
		}
		_getType(e) {
			return K(e.data);
		}
		_getOrReturnCtx(e, t) {
			return t || {
				common: e.parent.common,
				data: e.data,
				parsedType: K(e.data),
				schemaErrorMap: this._def.errorMap,
				path: e.path,
				parent: e.parent
			};
		}
		_processInputParams(e) {
			return {
				status: new D(),
				ctx: {
					common: e.parent.common,
					data: e.data,
					parsedType: K(e.data),
					schemaErrorMap: this._def.errorMap,
					path: e.path,
					parent: e.parent
				}
			};
		}
		_parseSync(e) {
			const t = this._parse(e);
			if ($e(t)) throw new Error("Synchronous parse encountered promise.");
			return t;
		}
		_parseAsync(e) {
			const t = this._parse(e);
			return Promise.resolve(t);
		}
		parse(e, t) {
			const a = this.safeParse(e, t);
			if (a.success) return a.data;
			throw a.error;
		}
		safeParse(e, t) {
			const a = {
				common: {
					issues: [],
					async: t?.async ?? !1,
					contextualErrorMap: t?.errorMap
				},
				path: t?.path || [],
				schemaErrorMap: this._def.errorMap,
				parent: null,
				data: e,
				parsedType: K(e)
			};
			return da(a, this._parseSync({
				data: e,
				path: a.path,
				parent: a
			}));
		}
		"~validate"(e) {
			const t = {
				common: {
					issues: [],
					async: !!this["~standard"].async
				},
				path: [],
				schemaErrorMap: this._def.errorMap,
				parent: null,
				data: e,
				parsedType: K(e)
			};
			if (!this["~standard"].async) try {
				const a = this._parseSync({
					data: e,
					path: [],
					parent: t
				});
				return se(a) ? { value: a.value } : { issues: t.common.issues };
			} catch (a) {
				a?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), t.common = {
					issues: [],
					async: !0
				};
			}
			return this._parseAsync({
				data: e,
				path: [],
				parent: t
			}).then((a) => se(a) ? { value: a.value } : { issues: t.common.issues });
		}
		async parseAsync(e, t) {
			const a = await this.safeParseAsync(e, t);
			if (a.success) return a.data;
			throw a.error;
		}
		async safeParseAsync(e, t) {
			const a = {
				common: {
					issues: [],
					contextualErrorMap: t?.errorMap,
					async: !0
				},
				path: t?.path || [],
				schemaErrorMap: this._def.errorMap,
				parent: null,
				data: e,
				parsedType: K(e)
			}, r = this._parse({
				data: e,
				path: a.path,
				parent: a
			});
			return da(a, await ($e(r) ? r : Promise.resolve(r)));
		}
		refine(e, t) {
			const a = (r) => typeof t == "string" || typeof t > "u" ? { message: t } : typeof t == "function" ? t(r) : t;
			return this._refinement((r, s) => {
				const o = e(r), c = () => s.addIssue({
					code: p.custom,
					...a(r)
				});
				return typeof Promise < "u" && o instanceof Promise ? o.then((d) => d ? !0 : (c(), !1)) : o ? !0 : (c(), !1);
			});
		}
		refinement(e, t) {
			return this._refinement((a, r) => e(a) ? !0 : (r.addIssue(typeof t == "function" ? t(a, r) : t), !1));
		}
		_refinement(e) {
			return new J({
				schema: this,
				typeName: $.ZodEffects,
				effect: {
					type: "refinement",
					refinement: e
				}
			});
		}
		superRefine(e) {
			return this._refinement(e);
		}
		constructor(e) {
			this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
				version: 1,
				vendor: "zod",
				validate: (t) => this["~validate"](t)
			};
		}
		optional() {
			return X.create(this, this._def);
		}
		nullable() {
			return ae.create(this, this._def);
		}
		nullish() {
			return this.nullable().optional();
		}
		array() {
			return ne.create(this);
		}
		promise() {
			return me.create(this, this._def);
		}
		or(e) {
			return Ie.create([this, e], this._def);
		}
		and(e) {
			return Pe.create(this, e, this._def);
		}
		transform(e) {
			return new J({
				...k(this._def),
				schema: this,
				typeName: $.ZodEffects,
				effect: {
					type: "transform",
					transform: e
				}
			});
		}
		default(e) {
			const t = typeof e == "function" ? e : () => e;
			return new De({
				...k(this._def),
				innerType: this,
				defaultValue: t,
				typeName: $.ZodDefault
			});
		}
		brand() {
			return new ma({
				typeName: $.ZodBranded,
				type: this,
				...k(this._def)
			});
		}
		catch(e) {
			const t = typeof e == "function" ? e : () => e;
			return new Ne({
				...k(this._def),
				innerType: this,
				catchValue: t,
				typeName: $.ZodCatch
			});
		}
		describe(e) {
			const t = this.constructor;
			return new t({
				...this._def,
				description: e
			});
		}
		pipe(e) {
			return pa.create(this, e);
		}
		readonly() {
			return Be.create(this);
		}
		isOptional() {
			return this.safeParse(void 0).success;
		}
		isNullable() {
			return this.safeParse(null).success;
		}
	};
	const xl = /^c[^\\s-]{8,}$/i, Tl = /^[0-9a-z]+$/, $l = /^[0-9A-HJKMNP-TV-Z]{26}$/i, kl = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, Rl = /^[a-z0-9_-]{21}$/i, Cl = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, Il = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, Pl = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, Al = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
	let at;
	const El = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Ol = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, Ml = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Dl = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Nl = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Bl = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, la = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", jl = new RegExp(\`^\${la}$\`);
	function ua(e) {
		let t = "[0-5]\\\\d";
		e.precision ? t = \`\${t}\\\\.\\\\d{\${e.precision}}\` : e.precision == null && (t = \`\${t}(\\\\.\\\\d+)?\`);
		const a = e.precision ? "+" : "?";
		return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${t})\${a}\`;
	}
	function ql(e) {
		return new RegExp(\`^\${ua(e)}$\`);
	}
	function Ll(e) {
		let t = \`\${la}T\${ua(e)}\`;
		const a = [];
		return a.push(e.local ? "Z?" : "Z"), e.offset && a.push("([+-]\\\\d{2}:?\\\\d{2})"), t = \`\${t}(\${a.join("|")})\`, new RegExp(\`^\${t}$\`);
	}
	function Zl(e, t) {
		return !!((t === "v4" || !t) && El.test(e) || (t === "v6" || !t) && Ml.test(e));
	}
	function Ul(e, t) {
		if (!Cl.test(e)) return !1;
		try {
			const [a] = e.split(".");
			if (!a) return !1;
			const r = a.replace(/-/g, "+").replace(/_/g, "/").padEnd(a.length + (4 - a.length % 4) % 4, "="), s = JSON.parse(atob(r));
			return !(typeof s != "object" || s === null || "typ" in s && s?.typ !== "JWT" || !s.alg || t && s.alg !== t);
		} catch {
			return !1;
		}
	}
	function Fl(e, t) {
		return !!((t === "v4" || !t) && Ol.test(e) || (t === "v6" || !t) && Dl.test(e));
	}
	var ke = class Te extends R {
		_parse(t) {
			if (this._def.coerce && (t.data = String(t.data)), this._getType(t) !== b.string) {
				const s = this._getOrReturnCtx(t);
				return y(s, {
					code: p.invalid_type,
					expected: b.string,
					received: s.parsedType
				}), T;
			}
			const a = new D();
			let r;
			for (const s of this._def.checks) if (s.kind === "min") t.data.length < s.value && (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.too_small,
				minimum: s.value,
				type: "string",
				inclusive: !0,
				exact: !1,
				message: s.message
			}), a.dirty());
			else if (s.kind === "max") t.data.length > s.value && (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.too_big,
				maximum: s.value,
				type: "string",
				inclusive: !0,
				exact: !1,
				message: s.message
			}), a.dirty());
			else if (s.kind === "length") {
				const o = t.data.length > s.value, c = t.data.length < s.value;
				(o || c) && (r = this._getOrReturnCtx(t, r), o ? y(r, {
					code: p.too_big,
					maximum: s.value,
					type: "string",
					inclusive: !0,
					exact: !0,
					message: s.message
				}) : c && y(r, {
					code: p.too_small,
					minimum: s.value,
					type: "string",
					inclusive: !0,
					exact: !0,
					message: s.message
				}), a.dirty());
			} else if (s.kind === "email") Pl.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "email",
				code: p.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "emoji") at || (at = new RegExp(Al, "u")), at.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "emoji",
				code: p.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "uuid") kl.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "uuid",
				code: p.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "nanoid") Rl.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "nanoid",
				code: p.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "cuid") xl.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "cuid",
				code: p.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "cuid2") Tl.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "cuid2",
				code: p.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "ulid") $l.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "ulid",
				code: p.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "url") try {
				new URL(t.data);
			} catch {
				r = this._getOrReturnCtx(t, r), y(r, {
					validation: "url",
					code: p.invalid_string,
					message: s.message
				}), a.dirty();
			}
			else s.kind === "regex" ? (s.regex.lastIndex = 0, s.regex.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "regex",
				code: p.invalid_string,
				message: s.message
			}), a.dirty())) : s.kind === "trim" ? t.data = t.data.trim() : s.kind === "includes" ? t.data.includes(s.value, s.position) || (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.invalid_string,
				validation: {
					includes: s.value,
					position: s.position
				},
				message: s.message
			}), a.dirty()) : s.kind === "toLowerCase" ? t.data = t.data.toLowerCase() : s.kind === "toUpperCase" ? t.data = t.data.toUpperCase() : s.kind === "startsWith" ? t.data.startsWith(s.value) || (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.invalid_string,
				validation: { startsWith: s.value },
				message: s.message
			}), a.dirty()) : s.kind === "endsWith" ? t.data.endsWith(s.value) || (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.invalid_string,
				validation: { endsWith: s.value },
				message: s.message
			}), a.dirty()) : s.kind === "datetime" ? Ll(s).test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.invalid_string,
				validation: "datetime",
				message: s.message
			}), a.dirty()) : s.kind === "date" ? jl.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.invalid_string,
				validation: "date",
				message: s.message
			}), a.dirty()) : s.kind === "time" ? ql(s).test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.invalid_string,
				validation: "time",
				message: s.message
			}), a.dirty()) : s.kind === "duration" ? Il.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "duration",
				code: p.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "ip" ? Zl(t.data, s.version) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "ip",
				code: p.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "jwt" ? Ul(t.data, s.alg) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "jwt",
				code: p.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "cidr" ? Fl(t.data, s.version) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "cidr",
				code: p.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "base64" ? Nl.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "base64",
				code: p.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "base64url" ? Bl.test(t.data) || (r = this._getOrReturnCtx(t, r), y(r, {
				validation: "base64url",
				code: p.invalid_string,
				message: s.message
			}), a.dirty()) : C.assertNever(s);
			return {
				status: a.value,
				value: t.data
			};
		}
		_regex(t, a, r) {
			return this.refinement((s) => t.test(s), {
				validation: a,
				code: p.invalid_string,
				...g.errToObj(r)
			});
		}
		_addCheck(t) {
			return new Te({
				...this._def,
				checks: [...this._def.checks, t]
			});
		}
		email(t) {
			return this._addCheck({
				kind: "email",
				...g.errToObj(t)
			});
		}
		url(t) {
			return this._addCheck({
				kind: "url",
				...g.errToObj(t)
			});
		}
		emoji(t) {
			return this._addCheck({
				kind: "emoji",
				...g.errToObj(t)
			});
		}
		uuid(t) {
			return this._addCheck({
				kind: "uuid",
				...g.errToObj(t)
			});
		}
		nanoid(t) {
			return this._addCheck({
				kind: "nanoid",
				...g.errToObj(t)
			});
		}
		cuid(t) {
			return this._addCheck({
				kind: "cuid",
				...g.errToObj(t)
			});
		}
		cuid2(t) {
			return this._addCheck({
				kind: "cuid2",
				...g.errToObj(t)
			});
		}
		ulid(t) {
			return this._addCheck({
				kind: "ulid",
				...g.errToObj(t)
			});
		}
		base64(t) {
			return this._addCheck({
				kind: "base64",
				...g.errToObj(t)
			});
		}
		base64url(t) {
			return this._addCheck({
				kind: "base64url",
				...g.errToObj(t)
			});
		}
		jwt(t) {
			return this._addCheck({
				kind: "jwt",
				...g.errToObj(t)
			});
		}
		ip(t) {
			return this._addCheck({
				kind: "ip",
				...g.errToObj(t)
			});
		}
		cidr(t) {
			return this._addCheck({
				kind: "cidr",
				...g.errToObj(t)
			});
		}
		datetime(t) {
			return typeof t == "string" ? this._addCheck({
				kind: "datetime",
				precision: null,
				offset: !1,
				local: !1,
				message: t
			}) : this._addCheck({
				kind: "datetime",
				precision: typeof t?.precision > "u" ? null : t?.precision,
				offset: t?.offset ?? !1,
				local: t?.local ?? !1,
				...g.errToObj(t?.message)
			});
		}
		date(t) {
			return this._addCheck({
				kind: "date",
				message: t
			});
		}
		time(t) {
			return typeof t == "string" ? this._addCheck({
				kind: "time",
				precision: null,
				message: t
			}) : this._addCheck({
				kind: "time",
				precision: typeof t?.precision > "u" ? null : t?.precision,
				...g.errToObj(t?.message)
			});
		}
		duration(t) {
			return this._addCheck({
				kind: "duration",
				...g.errToObj(t)
			});
		}
		regex(t, a) {
			return this._addCheck({
				kind: "regex",
				regex: t,
				...g.errToObj(a)
			});
		}
		includes(t, a) {
			return this._addCheck({
				kind: "includes",
				value: t,
				position: a?.position,
				...g.errToObj(a?.message)
			});
		}
		startsWith(t, a) {
			return this._addCheck({
				kind: "startsWith",
				value: t,
				...g.errToObj(a)
			});
		}
		endsWith(t, a) {
			return this._addCheck({
				kind: "endsWith",
				value: t,
				...g.errToObj(a)
			});
		}
		min(t, a) {
			return this._addCheck({
				kind: "min",
				value: t,
				...g.errToObj(a)
			});
		}
		max(t, a) {
			return this._addCheck({
				kind: "max",
				value: t,
				...g.errToObj(a)
			});
		}
		length(t, a) {
			return this._addCheck({
				kind: "length",
				value: t,
				...g.errToObj(a)
			});
		}
		nonempty(t) {
			return this.min(1, g.errToObj(t));
		}
		trim() {
			return new Te({
				...this._def,
				checks: [...this._def.checks, { kind: "trim" }]
			});
		}
		toLowerCase() {
			return new Te({
				...this._def,
				checks: [...this._def.checks, { kind: "toLowerCase" }]
			});
		}
		toUpperCase() {
			return new Te({
				...this._def,
				checks: [...this._def.checks, { kind: "toUpperCase" }]
			});
		}
		get isDatetime() {
			return !!this._def.checks.find((t) => t.kind === "datetime");
		}
		get isDate() {
			return !!this._def.checks.find((t) => t.kind === "date");
		}
		get isTime() {
			return !!this._def.checks.find((t) => t.kind === "time");
		}
		get isDuration() {
			return !!this._def.checks.find((t) => t.kind === "duration");
		}
		get isEmail() {
			return !!this._def.checks.find((t) => t.kind === "email");
		}
		get isURL() {
			return !!this._def.checks.find((t) => t.kind === "url");
		}
		get isEmoji() {
			return !!this._def.checks.find((t) => t.kind === "emoji");
		}
		get isUUID() {
			return !!this._def.checks.find((t) => t.kind === "uuid");
		}
		get isNANOID() {
			return !!this._def.checks.find((t) => t.kind === "nanoid");
		}
		get isCUID() {
			return !!this._def.checks.find((t) => t.kind === "cuid");
		}
		get isCUID2() {
			return !!this._def.checks.find((t) => t.kind === "cuid2");
		}
		get isULID() {
			return !!this._def.checks.find((t) => t.kind === "ulid");
		}
		get isIP() {
			return !!this._def.checks.find((t) => t.kind === "ip");
		}
		get isCIDR() {
			return !!this._def.checks.find((t) => t.kind === "cidr");
		}
		get isBase64() {
			return !!this._def.checks.find((t) => t.kind === "base64");
		}
		get isBase64url() {
			return !!this._def.checks.find((t) => t.kind === "base64url");
		}
		get minLength() {
			let t = null;
			for (const a of this._def.checks) a.kind === "min" && (t === null || a.value > t) && (t = a.value);
			return t;
		}
		get maxLength() {
			let t = null;
			for (const a of this._def.checks) a.kind === "max" && (t === null || a.value < t) && (t = a.value);
			return t;
		}
	};
	ke.create = (e) => new ke({
		checks: [],
		typeName: $.ZodString,
		coerce: e?.coerce ?? !1,
		...k(e)
	});
	function Vl(e, t) {
		const a = (e.toString().split(".")[1] || "").length, r = (t.toString().split(".")[1] || "").length, s = a > r ? a : r;
		return Number.parseInt(e.toFixed(s).replace(".", "")) % Number.parseInt(t.toFixed(s).replace(".", "")) / 10 ** s;
	}
	var rt = class Qt extends R {
		constructor() {
			super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
		}
		_parse(t) {
			if (this._def.coerce && (t.data = Number(t.data)), this._getType(t) !== b.number) {
				const s = this._getOrReturnCtx(t);
				return y(s, {
					code: p.invalid_type,
					expected: b.number,
					received: s.parsedType
				}), T;
			}
			let a;
			const r = new D();
			for (const s of this._def.checks) s.kind === "int" ? C.isInteger(t.data) || (a = this._getOrReturnCtx(t, a), y(a, {
				code: p.invalid_type,
				expected: "integer",
				received: "float",
				message: s.message
			}), r.dirty()) : s.kind === "min" ? (s.inclusive ? t.data < s.value : t.data <= s.value) && (a = this._getOrReturnCtx(t, a), y(a, {
				code: p.too_small,
				minimum: s.value,
				type: "number",
				inclusive: s.inclusive,
				exact: !1,
				message: s.message
			}), r.dirty()) : s.kind === "max" ? (s.inclusive ? t.data > s.value : t.data >= s.value) && (a = this._getOrReturnCtx(t, a), y(a, {
				code: p.too_big,
				maximum: s.value,
				type: "number",
				inclusive: s.inclusive,
				exact: !1,
				message: s.message
			}), r.dirty()) : s.kind === "multipleOf" ? Vl(t.data, s.value) !== 0 && (a = this._getOrReturnCtx(t, a), y(a, {
				code: p.not_multiple_of,
				multipleOf: s.value,
				message: s.message
			}), r.dirty()) : s.kind === "finite" ? Number.isFinite(t.data) || (a = this._getOrReturnCtx(t, a), y(a, {
				code: p.not_finite,
				message: s.message
			}), r.dirty()) : C.assertNever(s);
			return {
				status: r.value,
				value: t.data
			};
		}
		gte(t, a) {
			return this.setLimit("min", t, !0, g.toString(a));
		}
		gt(t, a) {
			return this.setLimit("min", t, !1, g.toString(a));
		}
		lte(t, a) {
			return this.setLimit("max", t, !0, g.toString(a));
		}
		lt(t, a) {
			return this.setLimit("max", t, !1, g.toString(a));
		}
		setLimit(t, a, r, s) {
			return new Qt({
				...this._def,
				checks: [...this._def.checks, {
					kind: t,
					value: a,
					inclusive: r,
					message: g.toString(s)
				}]
			});
		}
		_addCheck(t) {
			return new Qt({
				...this._def,
				checks: [...this._def.checks, t]
			});
		}
		int(t) {
			return this._addCheck({
				kind: "int",
				message: g.toString(t)
			});
		}
		positive(t) {
			return this._addCheck({
				kind: "min",
				value: 0,
				inclusive: !1,
				message: g.toString(t)
			});
		}
		negative(t) {
			return this._addCheck({
				kind: "max",
				value: 0,
				inclusive: !1,
				message: g.toString(t)
			});
		}
		nonpositive(t) {
			return this._addCheck({
				kind: "max",
				value: 0,
				inclusive: !0,
				message: g.toString(t)
			});
		}
		nonnegative(t) {
			return this._addCheck({
				kind: "min",
				value: 0,
				inclusive: !0,
				message: g.toString(t)
			});
		}
		multipleOf(t, a) {
			return this._addCheck({
				kind: "multipleOf",
				value: t,
				message: g.toString(a)
			});
		}
		finite(t) {
			return this._addCheck({
				kind: "finite",
				message: g.toString(t)
			});
		}
		safe(t) {
			return this._addCheck({
				kind: "min",
				inclusive: !0,
				value: Number.MIN_SAFE_INTEGER,
				message: g.toString(t)
			})._addCheck({
				kind: "max",
				inclusive: !0,
				value: Number.MAX_SAFE_INTEGER,
				message: g.toString(t)
			});
		}
		get minValue() {
			let t = null;
			for (const a of this._def.checks) a.kind === "min" && (t === null || a.value > t) && (t = a.value);
			return t;
		}
		get maxValue() {
			let t = null;
			for (const a of this._def.checks) a.kind === "max" && (t === null || a.value < t) && (t = a.value);
			return t;
		}
		get isInt() {
			return !!this._def.checks.find((t) => t.kind === "int" || t.kind === "multipleOf" && C.isInteger(t.value));
		}
		get isFinite() {
			let t = null, a = null;
			for (const r of this._def.checks) {
				if (r.kind === "finite" || r.kind === "int" || r.kind === "multipleOf") return !0;
				r.kind === "min" ? (a === null || r.value > a) && (a = r.value) : r.kind === "max" && (t === null || r.value < t) && (t = r.value);
			}
			return Number.isFinite(a) && Number.isFinite(t);
		}
	};
	rt.create = (e) => new rt({
		checks: [],
		typeName: $.ZodNumber,
		coerce: e?.coerce || !1,
		...k(e)
	});
	var st = class ea extends R {
		constructor() {
			super(...arguments), this.min = this.gte, this.max = this.lte;
		}
		_parse(t) {
			if (this._def.coerce) try {
				t.data = BigInt(t.data);
			} catch {
				return this._getInvalidInput(t);
			}
			if (this._getType(t) !== b.bigint) return this._getInvalidInput(t);
			let a;
			const r = new D();
			for (const s of this._def.checks) s.kind === "min" ? (s.inclusive ? t.data < s.value : t.data <= s.value) && (a = this._getOrReturnCtx(t, a), y(a, {
				code: p.too_small,
				type: "bigint",
				minimum: s.value,
				inclusive: s.inclusive,
				message: s.message
			}), r.dirty()) : s.kind === "max" ? (s.inclusive ? t.data > s.value : t.data >= s.value) && (a = this._getOrReturnCtx(t, a), y(a, {
				code: p.too_big,
				type: "bigint",
				maximum: s.value,
				inclusive: s.inclusive,
				message: s.message
			}), r.dirty()) : s.kind === "multipleOf" ? t.data % s.value !== BigInt(0) && (a = this._getOrReturnCtx(t, a), y(a, {
				code: p.not_multiple_of,
				multipleOf: s.value,
				message: s.message
			}), r.dirty()) : C.assertNever(s);
			return {
				status: r.value,
				value: t.data
			};
		}
		_getInvalidInput(t) {
			const a = this._getOrReturnCtx(t);
			return y(a, {
				code: p.invalid_type,
				expected: b.bigint,
				received: a.parsedType
			}), T;
		}
		gte(t, a) {
			return this.setLimit("min", t, !0, g.toString(a));
		}
		gt(t, a) {
			return this.setLimit("min", t, !1, g.toString(a));
		}
		lte(t, a) {
			return this.setLimit("max", t, !0, g.toString(a));
		}
		lt(t, a) {
			return this.setLimit("max", t, !1, g.toString(a));
		}
		setLimit(t, a, r, s) {
			return new ea({
				...this._def,
				checks: [...this._def.checks, {
					kind: t,
					value: a,
					inclusive: r,
					message: g.toString(s)
				}]
			});
		}
		_addCheck(t) {
			return new ea({
				...this._def,
				checks: [...this._def.checks, t]
			});
		}
		positive(t) {
			return this._addCheck({
				kind: "min",
				value: BigInt(0),
				inclusive: !1,
				message: g.toString(t)
			});
		}
		negative(t) {
			return this._addCheck({
				kind: "max",
				value: BigInt(0),
				inclusive: !1,
				message: g.toString(t)
			});
		}
		nonpositive(t) {
			return this._addCheck({
				kind: "max",
				value: BigInt(0),
				inclusive: !0,
				message: g.toString(t)
			});
		}
		nonnegative(t) {
			return this._addCheck({
				kind: "min",
				value: BigInt(0),
				inclusive: !0,
				message: g.toString(t)
			});
		}
		multipleOf(t, a) {
			return this._addCheck({
				kind: "multipleOf",
				value: t,
				message: g.toString(a)
			});
		}
		get minValue() {
			let t = null;
			for (const a of this._def.checks) a.kind === "min" && (t === null || a.value > t) && (t = a.value);
			return t;
		}
		get maxValue() {
			let t = null;
			for (const a of this._def.checks) a.kind === "max" && (t === null || a.value < t) && (t = a.value);
			return t;
		}
	};
	st.create = (e) => new st({
		checks: [],
		typeName: $.ZodBigInt,
		coerce: e?.coerce ?? !1,
		...k(e)
	});
	var it = class extends R {
		_parse(e) {
			if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== b.boolean) {
				const t = this._getOrReturnCtx(e);
				return y(t, {
					code: p.invalid_type,
					expected: b.boolean,
					received: t.parsedType
				}), T;
			}
			return M(e.data);
		}
	};
	it.create = (e) => new it({
		typeName: $.ZodBoolean,
		coerce: e?.coerce || !1,
		...k(e)
	});
	var nt = class hl extends R {
		_parse(t) {
			if (this._def.coerce && (t.data = new Date(t.data)), this._getType(t) !== b.date) {
				const s = this._getOrReturnCtx(t);
				return y(s, {
					code: p.invalid_type,
					expected: b.date,
					received: s.parsedType
				}), T;
			}
			if (Number.isNaN(t.data.getTime())) return y(this._getOrReturnCtx(t), { code: p.invalid_date }), T;
			const a = new D();
			let r;
			for (const s of this._def.checks) s.kind === "min" ? t.data.getTime() < s.value && (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.too_small,
				message: s.message,
				inclusive: !0,
				exact: !1,
				minimum: s.value,
				type: "date"
			}), a.dirty()) : s.kind === "max" ? t.data.getTime() > s.value && (r = this._getOrReturnCtx(t, r), y(r, {
				code: p.too_big,
				message: s.message,
				inclusive: !0,
				exact: !1,
				maximum: s.value,
				type: "date"
			}), a.dirty()) : C.assertNever(s);
			return {
				status: a.value,
				value: new Date(t.data.getTime())
			};
		}
		_addCheck(t) {
			return new hl({
				...this._def,
				checks: [...this._def.checks, t]
			});
		}
		min(t, a) {
			return this._addCheck({
				kind: "min",
				value: t.getTime(),
				message: g.toString(a)
			});
		}
		max(t, a) {
			return this._addCheck({
				kind: "max",
				value: t.getTime(),
				message: g.toString(a)
			});
		}
		get minDate() {
			let t = null;
			for (const a of this._def.checks) a.kind === "min" && (t === null || a.value > t) && (t = a.value);
			return t != null ? new Date(t) : null;
		}
		get maxDate() {
			let t = null;
			for (const a of this._def.checks) a.kind === "max" && (t === null || a.value < t) && (t = a.value);
			return t != null ? new Date(t) : null;
		}
	};
	nt.create = (e) => new nt({
		checks: [],
		coerce: e?.coerce || !1,
		typeName: $.ZodDate,
		...k(e)
	});
	var ot = class extends R {
		_parse(e) {
			if (this._getType(e) !== b.symbol) {
				const t = this._getOrReturnCtx(e);
				return y(t, {
					code: p.invalid_type,
					expected: b.symbol,
					received: t.parsedType
				}), T;
			}
			return M(e.data);
		}
	};
	ot.create = (e) => new ot({
		typeName: $.ZodSymbol,
		...k(e)
	});
	var Re = class extends R {
		_parse(e) {
			if (this._getType(e) !== b.undefined) {
				const t = this._getOrReturnCtx(e);
				return y(t, {
					code: p.invalid_type,
					expected: b.undefined,
					received: t.parsedType
				}), T;
			}
			return M(e.data);
		}
	};
	Re.create = (e) => new Re({
		typeName: $.ZodUndefined,
		...k(e)
	});
	var Ce = class extends R {
		_parse(e) {
			if (this._getType(e) !== b.null) {
				const t = this._getOrReturnCtx(e);
				return y(t, {
					code: p.invalid_type,
					expected: b.null,
					received: t.parsedType
				}), T;
			}
			return M(e.data);
		}
	};
	Ce.create = (e) => new Ce({
		typeName: $.ZodNull,
		...k(e)
	});
	var ct = class extends R {
		constructor() {
			super(...arguments), this._any = !0;
		}
		_parse(e) {
			return M(e.data);
		}
	};
	ct.create = (e) => new ct({
		typeName: $.ZodAny,
		...k(e)
	});
	var ie = class extends R {
		constructor() {
			super(...arguments), this._unknown = !0;
		}
		_parse(e) {
			return M(e.data);
		}
	};
	ie.create = (e) => new ie({
		typeName: $.ZodUnknown,
		...k(e)
	});
	var Y = class extends R {
		_parse(e) {
			const t = this._getOrReturnCtx(e);
			return y(t, {
				code: p.invalid_type,
				expected: b.never,
				received: t.parsedType
			}), T;
		}
	};
	Y.create = (e) => new Y({
		typeName: $.ZodNever,
		...k(e)
	});
	var dt = class extends R {
		_parse(e) {
			if (this._getType(e) !== b.undefined) {
				const t = this._getOrReturnCtx(e);
				return y(t, {
					code: p.invalid_type,
					expected: b.void,
					received: t.parsedType
				}), T;
			}
			return M(e.data);
		}
	};
	dt.create = (e) => new dt({
		typeName: $.ZodVoid,
		...k(e)
	});
	var ne = class Ye extends R {
		_parse(t) {
			const { ctx: a, status: r } = this._processInputParams(t), s = this._def;
			if (a.parsedType !== b.array) return y(a, {
				code: p.invalid_type,
				expected: b.array,
				received: a.parsedType
			}), T;
			if (s.exactLength !== null) {
				const c = a.data.length > s.exactLength.value, d = a.data.length < s.exactLength.value;
				(c || d) && (y(a, {
					code: c ? p.too_big : p.too_small,
					minimum: d ? s.exactLength.value : void 0,
					maximum: c ? s.exactLength.value : void 0,
					type: "array",
					inclusive: !0,
					exact: !0,
					message: s.exactLength.message
				}), r.dirty());
			}
			if (s.minLength !== null && a.data.length < s.minLength.value && (y(a, {
				code: p.too_small,
				minimum: s.minLength.value,
				type: "array",
				inclusive: !0,
				exact: !1,
				message: s.minLength.message
			}), r.dirty()), s.maxLength !== null && a.data.length > s.maxLength.value && (y(a, {
				code: p.too_big,
				maximum: s.maxLength.value,
				type: "array",
				inclusive: !0,
				exact: !1,
				message: s.maxLength.message
			}), r.dirty()), a.common.async) return Promise.all([...a.data].map((c, d) => s.type._parseAsync(new V(a, c, a.path, d)))).then((c) => D.mergeArray(r, c));
			const o = [...a.data].map((c, d) => s.type._parseSync(new V(a, c, a.path, d)));
			return D.mergeArray(r, o);
		}
		get element() {
			return this._def.type;
		}
		min(t, a) {
			return new Ye({
				...this._def,
				minLength: {
					value: t,
					message: g.toString(a)
				}
			});
		}
		max(t, a) {
			return new Ye({
				...this._def,
				maxLength: {
					value: t,
					message: g.toString(a)
				}
			});
		}
		length(t, a) {
			return new Ye({
				...this._def,
				exactLength: {
					value: t,
					message: g.toString(a)
				}
			});
		}
		nonempty(t) {
			return this.min(1, t);
		}
	};
	ne.create = (e, t) => new ne({
		type: e,
		minLength: null,
		maxLength: null,
		exactLength: null,
		typeName: $.ZodArray,
		...k(t)
	});
	function oe(e) {
		if (e instanceof q) {
			const t = {};
			for (const a in e.shape) {
				const r = e.shape[a];
				t[a] = X.create(oe(r));
			}
			return new q({
				...e._def,
				shape: () => t
			});
		} else return e instanceof ne ? new ne({
			...e._def,
			type: oe(e.element)
		}) : e instanceof X ? X.create(oe(e.unwrap())) : e instanceof ae ? ae.create(oe(e.unwrap())) : e instanceof te ? te.create(e.items.map((t) => oe(t))) : e;
	}
	var q = class F extends R {
		constructor() {
			super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
		}
		_getCached() {
			if (this._cached !== null) return this._cached;
			const t = this._def.shape(), a = C.objectKeys(t);
			return this._cached = {
				shape: t,
				keys: a
			}, this._cached;
		}
		_parse(t) {
			if (this._getType(t) !== b.object) {
				const m = this._getOrReturnCtx(t);
				return y(m, {
					code: p.invalid_type,
					expected: b.object,
					received: m.parsedType
				}), T;
			}
			const { status: a, ctx: r } = this._processInputParams(t), { shape: s, keys: o } = this._getCached(), c = [];
			if (!(this._def.catchall instanceof Y && this._def.unknownKeys === "strip")) for (const m in r.data) o.includes(m) || c.push(m);
			const d = [];
			for (const m of o) {
				const f = s[m], S = r.data[m];
				d.push({
					key: {
						status: "valid",
						value: m
					},
					value: f._parse(new V(r, S, r.path, m)),
					alwaysSet: m in r.data
				});
			}
			if (this._def.catchall instanceof Y) {
				const m = this._def.unknownKeys;
				if (m === "passthrough") for (const f of c) d.push({
					key: {
						status: "valid",
						value: f
					},
					value: {
						status: "valid",
						value: r.data[f]
					}
				});
				else if (m === "strict") c.length > 0 && (y(r, {
					code: p.unrecognized_keys,
					keys: c
				}), a.dirty());
				else if (m !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
			} else {
				const m = this._def.catchall;
				for (const f of c) {
					const S = r.data[f];
					d.push({
						key: {
							status: "valid",
							value: f
						},
						value: m._parse(new V(r, S, r.path, f)),
						alwaysSet: f in r.data
					});
				}
			}
			return r.common.async ? Promise.resolve().then(async () => {
				const m = [];
				for (const f of d) {
					const S = await f.key, P = await f.value;
					m.push({
						key: S,
						value: P,
						alwaysSet: f.alwaysSet
					});
				}
				return m;
			}).then((m) => D.mergeObjectSync(a, m)) : D.mergeObjectSync(a, d);
		}
		get shape() {
			return this._def.shape();
		}
		strict(t) {
			return g.errToObj, new F({
				...this._def,
				unknownKeys: "strict",
				...t !== void 0 ? { errorMap: (a, r) => {
					const s = this._def.errorMap?.(a, r).message ?? r.defaultError;
					return a.code === "unrecognized_keys" ? { message: g.errToObj(t).message ?? s } : { message: s };
				} } : {}
			});
		}
		strip() {
			return new F({
				...this._def,
				unknownKeys: "strip"
			});
		}
		passthrough() {
			return new F({
				...this._def,
				unknownKeys: "passthrough"
			});
		}
		extend(t) {
			return new F({
				...this._def,
				shape: () => ({
					...this._def.shape(),
					...t
				})
			});
		}
		merge(t) {
			return new F({
				unknownKeys: t._def.unknownKeys,
				catchall: t._def.catchall,
				shape: () => ({
					...this._def.shape(),
					...t._def.shape()
				}),
				typeName: $.ZodObject
			});
		}
		setKey(t, a) {
			return this.augment({ [t]: a });
		}
		catchall(t) {
			return new F({
				...this._def,
				catchall: t
			});
		}
		pick(t) {
			const a = {};
			for (const r of C.objectKeys(t)) t[r] && this.shape[r] && (a[r] = this.shape[r]);
			return new F({
				...this._def,
				shape: () => a
			});
		}
		omit(t) {
			const a = {};
			for (const r of C.objectKeys(this.shape)) t[r] || (a[r] = this.shape[r]);
			return new F({
				...this._def,
				shape: () => a
			});
		}
		deepPartial() {
			return oe(this);
		}
		partial(t) {
			const a = {};
			for (const r of C.objectKeys(this.shape)) {
				const s = this.shape[r];
				t && !t[r] ? a[r] = s : a[r] = s.optional();
			}
			return new F({
				...this._def,
				shape: () => a
			});
		}
		required(t) {
			const a = {};
			for (const r of C.objectKeys(this.shape)) if (t && !t[r]) a[r] = this.shape[r];
			else {
				let s = this.shape[r];
				for (; s instanceof X;) s = s._def.innerType;
				a[r] = s;
			}
			return new F({
				...this._def,
				shape: () => a
			});
		}
		keyof() {
			return ha(C.objectKeys(this.shape));
		}
	};
	q.create = (e, t) => new q({
		shape: () => e,
		unknownKeys: "strip",
		catchall: Y.create(),
		typeName: $.ZodObject,
		...k(t)
	}), q.strictCreate = (e, t) => new q({
		shape: () => e,
		unknownKeys: "strict",
		catchall: Y.create(),
		typeName: $.ZodObject,
		...k(t)
	}), q.lazycreate = (e, t) => new q({
		shape: e,
		unknownKeys: "strip",
		catchall: Y.create(),
		typeName: $.ZodObject,
		...k(t)
	});
	var Ie = class extends R {
		_parse(e) {
			const { ctx: t } = this._processInputParams(e), a = this._def.options;
			function r(s) {
				for (const c of s) if (c.result.status === "valid") return c.result;
				for (const c of s) if (c.result.status === "dirty") return t.common.issues.push(...c.ctx.common.issues), c.result;
				const o = s.map((c) => new j(c.ctx.common.issues));
				return y(t, {
					code: p.invalid_union,
					unionErrors: o
				}), T;
			}
			if (t.common.async) return Promise.all(a.map(async (s) => {
				const o = {
					...t,
					common: {
						...t.common,
						issues: []
					},
					parent: null
				};
				return {
					result: await s._parseAsync({
						data: t.data,
						path: t.path,
						parent: o
					}),
					ctx: o
				};
			})).then(r);
			{
				let s;
				const o = [];
				for (const d of a) {
					const m = {
						...t,
						common: {
							...t.common,
							issues: []
						},
						parent: null
					}, f = d._parseSync({
						data: t.data,
						path: t.path,
						parent: m
					});
					if (f.status === "valid") return f;
					f.status === "dirty" && !s && (s = {
						result: f,
						ctx: m
					}), m.common.issues.length && o.push(m.common.issues);
				}
				if (s) return t.common.issues.push(...s.ctx.common.issues), s.result;
				const c = o.map((d) => new j(d));
				return y(t, {
					code: p.invalid_union,
					unionErrors: c
				}), T;
			}
		}
		get options() {
			return this._def.options;
		}
	};
	Ie.create = (e, t) => new Ie({
		options: e,
		typeName: $.ZodUnion,
		...k(t)
	});
	const G = (e) => e instanceof Ae ? G(e.schema) : e instanceof J ? G(e.innerType()) : e instanceof Ee ? [e.value] : e instanceof Oe ? e.options : e instanceof Me ? C.objectValues(e.enum) : e instanceof De ? G(e._def.innerType) : e instanceof Re ? [void 0] : e instanceof Ce ? [null] : e instanceof X ? [void 0, ...G(e.unwrap())] : e instanceof ae ? [null, ...G(e.unwrap())] : e instanceof ma || e instanceof Be ? G(e.unwrap()) : e instanceof Ne ? G(e._def.innerType) : [];
	var zl = class ml extends R {
		_parse(t) {
			const { ctx: a } = this._processInputParams(t);
			if (a.parsedType !== b.object) return y(a, {
				code: p.invalid_type,
				expected: b.object,
				received: a.parsedType
			}), T;
			const r = this.discriminator, s = a.data[r], o = this.optionsMap.get(s);
			return o ? a.common.async ? o._parseAsync({
				data: a.data,
				path: a.path,
				parent: a
			}) : o._parseSync({
				data: a.data,
				path: a.path,
				parent: a
			}) : (y(a, {
				code: p.invalid_union_discriminator,
				options: Array.from(this.optionsMap.keys()),
				path: [r]
			}), T);
		}
		get discriminator() {
			return this._def.discriminator;
		}
		get options() {
			return this._def.options;
		}
		get optionsMap() {
			return this._def.optionsMap;
		}
		static create(t, a, r) {
			const s = /* @__PURE__ */ new Map();
			for (const o of a) {
				const c = G(o.shape[t]);
				if (!c.length) throw new Error(\`A discriminator value for key \\\`\${t}\\\` could not be extracted from all schema options\`);
				for (const d of c) {
					if (s.has(d)) throw new Error(\`Discriminator property \${String(t)} has duplicate value \${String(d)}\`);
					s.set(d, o);
				}
			}
			return new ml({
				typeName: $.ZodDiscriminatedUnion,
				discriminator: t,
				options: a,
				optionsMap: s,
				...k(r)
			});
		}
	};
	function lt(e, t) {
		const a = K(e), r = K(t);
		if (e === t) return {
			valid: !0,
			data: e
		};
		if (a === b.object && r === b.object) {
			const s = C.objectKeys(t), o = C.objectKeys(e).filter((d) => s.indexOf(d) !== -1), c = {
				...e,
				...t
			};
			for (const d of o) {
				const m = lt(e[d], t[d]);
				if (!m.valid) return { valid: !1 };
				c[d] = m.data;
			}
			return {
				valid: !0,
				data: c
			};
		} else if (a === b.array && r === b.array) {
			if (e.length !== t.length) return { valid: !1 };
			const s = [];
			for (let o = 0; o < e.length; o++) {
				const c = e[o], d = t[o], m = lt(c, d);
				if (!m.valid) return { valid: !1 };
				s.push(m.data);
			}
			return {
				valid: !0,
				data: s
			};
		} else return a === b.date && r === b.date && +e == +t ? {
			valid: !0,
			data: e
		} : { valid: !1 };
	}
	var Pe = class extends R {
		_parse(e) {
			const { status: t, ctx: a } = this._processInputParams(e), r = (s, o) => {
				if (oa(s) || oa(o)) return T;
				const c = lt(s.value, o.value);
				return c.valid ? ((ca(s) || ca(o)) && t.dirty(), {
					status: t.value,
					value: c.data
				}) : (y(a, { code: p.invalid_intersection_types }), T);
			};
			return a.common.async ? Promise.all([this._def.left._parseAsync({
				data: a.data,
				path: a.path,
				parent: a
			}), this._def.right._parseAsync({
				data: a.data,
				path: a.path,
				parent: a
			})]).then(([s, o]) => r(s, o)) : r(this._def.left._parseSync({
				data: a.data,
				path: a.path,
				parent: a
			}), this._def.right._parseSync({
				data: a.data,
				path: a.path,
				parent: a
			}));
		}
	};
	Pe.create = (e, t, a) => new Pe({
		left: e,
		right: t,
		typeName: $.ZodIntersection,
		...k(a)
	});
	var te = class pl extends R {
		_parse(t) {
			const { status: a, ctx: r } = this._processInputParams(t);
			if (r.parsedType !== b.array) return y(r, {
				code: p.invalid_type,
				expected: b.array,
				received: r.parsedType
			}), T;
			if (r.data.length < this._def.items.length) return y(r, {
				code: p.too_small,
				minimum: this._def.items.length,
				inclusive: !0,
				exact: !1,
				type: "array"
			}), T;
			!this._def.rest && r.data.length > this._def.items.length && (y(r, {
				code: p.too_big,
				maximum: this._def.items.length,
				inclusive: !0,
				exact: !1,
				type: "array"
			}), a.dirty());
			const s = [...r.data].map((o, c) => {
				const d = this._def.items[c] || this._def.rest;
				return d ? d._parse(new V(r, o, r.path, c)) : null;
			}).filter((o) => !!o);
			return r.common.async ? Promise.all(s).then((o) => D.mergeArray(a, o)) : D.mergeArray(a, s);
		}
		get items() {
			return this._def.items;
		}
		rest(t) {
			return new pl({
				...this._def,
				rest: t
			});
		}
	};
	te.create = (e, t) => {
		if (!Array.isArray(e)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
		return new te({
			items: e,
			typeName: $.ZodTuple,
			rest: null,
			...k(t)
		});
	};
	var Wl = class ta extends R {
		get keySchema() {
			return this._def.keyType;
		}
		get valueSchema() {
			return this._def.valueType;
		}
		_parse(t) {
			const { status: a, ctx: r } = this._processInputParams(t);
			if (r.parsedType !== b.object) return y(r, {
				code: p.invalid_type,
				expected: b.object,
				received: r.parsedType
			}), T;
			const s = [], o = this._def.keyType, c = this._def.valueType;
			for (const d in r.data) s.push({
				key: o._parse(new V(r, d, r.path, d)),
				value: c._parse(new V(r, r.data[d], r.path, d)),
				alwaysSet: d in r.data
			});
			return r.common.async ? D.mergeObjectAsync(a, s) : D.mergeObjectSync(a, s);
		}
		get element() {
			return this._def.valueType;
		}
		static create(t, a, r) {
			return a instanceof R ? new ta({
				keyType: t,
				valueType: a,
				typeName: $.ZodRecord,
				...k(r)
			}) : new ta({
				keyType: ke.create(),
				valueType: t,
				typeName: $.ZodRecord,
				...k(a)
			});
		}
	}, ut = class extends R {
		get keySchema() {
			return this._def.keyType;
		}
		get valueSchema() {
			return this._def.valueType;
		}
		_parse(e) {
			const { status: t, ctx: a } = this._processInputParams(e);
			if (a.parsedType !== b.map) return y(a, {
				code: p.invalid_type,
				expected: b.map,
				received: a.parsedType
			}), T;
			const r = this._def.keyType, s = this._def.valueType, o = [...a.data.entries()].map(([c, d], m) => ({
				key: r._parse(new V(a, c, a.path, [m, "key"])),
				value: s._parse(new V(a, d, a.path, [m, "value"]))
			}));
			if (a.common.async) {
				const c = /* @__PURE__ */ new Map();
				return Promise.resolve().then(async () => {
					for (const d of o) {
						const m = await d.key, f = await d.value;
						if (m.status === "aborted" || f.status === "aborted") return T;
						(m.status === "dirty" || f.status === "dirty") && t.dirty(), c.set(m.value, f.value);
					}
					return {
						status: t.value,
						value: c
					};
				});
			} else {
				const c = /* @__PURE__ */ new Map();
				for (const d of o) {
					const m = d.key, f = d.value;
					if (m.status === "aborted" || f.status === "aborted") return T;
					(m.status === "dirty" || f.status === "dirty") && t.dirty(), c.set(m.value, f.value);
				}
				return {
					status: t.value,
					value: c
				};
			}
		}
	};
	ut.create = (e, t, a) => new ut({
		valueType: t,
		keyType: e,
		typeName: $.ZodMap,
		...k(a)
	});
	var ht = class aa extends R {
		_parse(t) {
			const { status: a, ctx: r } = this._processInputParams(t);
			if (r.parsedType !== b.set) return y(r, {
				code: p.invalid_type,
				expected: b.set,
				received: r.parsedType
			}), T;
			const s = this._def;
			s.minSize !== null && r.data.size < s.minSize.value && (y(r, {
				code: p.too_small,
				minimum: s.minSize.value,
				type: "set",
				inclusive: !0,
				exact: !1,
				message: s.minSize.message
			}), a.dirty()), s.maxSize !== null && r.data.size > s.maxSize.value && (y(r, {
				code: p.too_big,
				maximum: s.maxSize.value,
				type: "set",
				inclusive: !0,
				exact: !1,
				message: s.maxSize.message
			}), a.dirty());
			const o = this._def.valueType;
			function c(m) {
				const f = /* @__PURE__ */ new Set();
				for (const S of m) {
					if (S.status === "aborted") return T;
					S.status === "dirty" && a.dirty(), f.add(S.value);
				}
				return {
					status: a.value,
					value: f
				};
			}
			const d = [...r.data.values()].map((m, f) => o._parse(new V(r, m, r.path, f)));
			return r.common.async ? Promise.all(d).then((m) => c(m)) : c(d);
		}
		min(t, a) {
			return new aa({
				...this._def,
				minSize: {
					value: t,
					message: g.toString(a)
				}
			});
		}
		max(t, a) {
			return new aa({
				...this._def,
				maxSize: {
					value: t,
					message: g.toString(a)
				}
			});
		}
		size(t, a) {
			return this.min(t, a).max(t, a);
		}
		nonempty(t) {
			return this.min(1, t);
		}
	};
	ht.create = (e, t) => new ht({
		valueType: e,
		minSize: null,
		maxSize: null,
		typeName: $.ZodSet,
		...k(t)
	});
	var Hl = class Qe extends R {
		constructor() {
			super(...arguments), this.validate = this.implement;
		}
		_parse(t) {
			const { ctx: a } = this._processInputParams(t);
			if (a.parsedType !== b.function) return y(a, {
				code: p.invalid_type,
				expected: b.function,
				received: a.parsedType
			}), T;
			function r(d, m) {
				return tt({
					data: d,
					path: a.path,
					errorMaps: [
						a.common.contextualErrorMap,
						a.schemaErrorMap,
						et(),
						ue
					].filter((f) => !!f),
					issueData: {
						code: p.invalid_arguments,
						argumentsError: m
					}
				});
			}
			function s(d, m) {
				return tt({
					data: d,
					path: a.path,
					errorMaps: [
						a.common.contextualErrorMap,
						a.schemaErrorMap,
						et(),
						ue
					].filter((f) => !!f),
					issueData: {
						code: p.invalid_return_type,
						returnTypeError: m
					}
				});
			}
			const o = { errorMap: a.common.contextualErrorMap }, c = a.data;
			if (this._def.returns instanceof me) {
				const d = this;
				return M(async function(...m) {
					const f = new j([]), S = await d._def.args.parseAsync(m, o).catch((E) => {
						throw f.addIssue(r(m, E)), f;
					}), P = await Reflect.apply(c, this, S);
					return await d._def.returns._def.type.parseAsync(P, o).catch((E) => {
						throw f.addIssue(s(P, E)), f;
					});
				});
			} else {
				const d = this;
				return M(function(...m) {
					const f = d._def.args.safeParse(m, o);
					if (!f.success) throw new j([r(m, f.error)]);
					const S = Reflect.apply(c, this, f.data), P = d._def.returns.safeParse(S, o);
					if (!P.success) throw new j([s(S, P.error)]);
					return P.data;
				});
			}
		}
		parameters() {
			return this._def.args;
		}
		returnType() {
			return this._def.returns;
		}
		args(...t) {
			return new Qe({
				...this._def,
				args: te.create(t).rest(ie.create())
			});
		}
		returns(t) {
			return new Qe({
				...this._def,
				returns: t
			});
		}
		implement(t) {
			return this.parse(t);
		}
		strictImplement(t) {
			return this.parse(t);
		}
		static create(t, a, r) {
			return new Qe({
				args: t || te.create([]).rest(ie.create()),
				returns: a || ie.create(),
				typeName: $.ZodFunction,
				...k(r)
			});
		}
	}, Ae = class extends R {
		get schema() {
			return this._def.getter();
		}
		_parse(e) {
			const { ctx: t } = this._processInputParams(e);
			return this._def.getter()._parse({
				data: t.data,
				path: t.path,
				parent: t
			});
		}
	};
	Ae.create = (e, t) => new Ae({
		getter: e,
		typeName: $.ZodLazy,
		...k(t)
	});
	var Ee = class extends R {
		_parse(e) {
			if (e.data !== this._def.value) {
				const t = this._getOrReturnCtx(e);
				return y(t, {
					received: t.data,
					code: p.invalid_literal,
					expected: this._def.value
				}), T;
			}
			return {
				status: "valid",
				value: e.data
			};
		}
		get value() {
			return this._def.value;
		}
	};
	Ee.create = (e, t) => new Ee({
		value: e,
		typeName: $.ZodLiteral,
		...k(t)
	});
	function ha(e, t) {
		return new Oe({
			values: e,
			typeName: $.ZodEnum,
			...k(t)
		});
	}
	var Oe = class ra extends R {
		_parse(t) {
			if (typeof t.data != "string") {
				const a = this._getOrReturnCtx(t), r = this._def.values;
				return y(a, {
					expected: C.joinValues(r),
					received: a.parsedType,
					code: p.invalid_type
				}), T;
			}
			if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(t.data)) {
				const a = this._getOrReturnCtx(t), r = this._def.values;
				return y(a, {
					received: a.data,
					code: p.invalid_enum_value,
					options: r
				}), T;
			}
			return M(t.data);
		}
		get options() {
			return this._def.values;
		}
		get enum() {
			const t = {};
			for (const a of this._def.values) t[a] = a;
			return t;
		}
		get Values() {
			const t = {};
			for (const a of this._def.values) t[a] = a;
			return t;
		}
		get Enum() {
			const t = {};
			for (const a of this._def.values) t[a] = a;
			return t;
		}
		extract(t, a = this._def) {
			return ra.create(t, {
				...this._def,
				...a
			});
		}
		exclude(t, a = this._def) {
			return ra.create(this.options.filter((r) => !t.includes(r)), {
				...this._def,
				...a
			});
		}
	};
	Oe.create = ha;
	var Me = class extends R {
		_parse(e) {
			const t = C.getValidEnumValues(this._def.values), a = this._getOrReturnCtx(e);
			if (a.parsedType !== b.string && a.parsedType !== b.number) {
				const r = C.objectValues(t);
				return y(a, {
					expected: C.joinValues(r),
					received: a.parsedType,
					code: p.invalid_type
				}), T;
			}
			if (this._cache || (this._cache = new Set(C.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
				const r = C.objectValues(t);
				return y(a, {
					received: a.data,
					code: p.invalid_enum_value,
					options: r
				}), T;
			}
			return M(e.data);
		}
		get enum() {
			return this._def.values;
		}
	};
	Me.create = (e, t) => new Me({
		values: e,
		typeName: $.ZodNativeEnum,
		...k(t)
	});
	var me = class extends R {
		unwrap() {
			return this._def.type;
		}
		_parse(e) {
			const { ctx: t } = this._processInputParams(e);
			return t.parsedType !== b.promise && t.common.async === !1 ? (y(t, {
				code: p.invalid_type,
				expected: b.promise,
				received: t.parsedType
			}), T) : M((t.parsedType === b.promise ? t.data : Promise.resolve(t.data)).then((a) => this._def.type.parseAsync(a, {
				path: t.path,
				errorMap: t.common.contextualErrorMap
			})));
		}
	};
	me.create = (e, t) => new me({
		type: e,
		typeName: $.ZodPromise,
		...k(t)
	});
	var J = class extends R {
		innerType() {
			return this._def.schema;
		}
		sourceType() {
			return this._def.schema._def.typeName === $.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
		}
		_parse(e) {
			const { status: t, ctx: a } = this._processInputParams(e), r = this._def.effect || null, s = {
				addIssue: (o) => {
					y(a, o), o.fatal ? t.abort() : t.dirty();
				},
				get path() {
					return a.path;
				}
			};
			if (s.addIssue = s.addIssue.bind(s), r.type === "preprocess") {
				const o = r.transform(a.data, s);
				if (a.common.async) return Promise.resolve(o).then(async (c) => {
					if (t.value === "aborted") return T;
					const d = await this._def.schema._parseAsync({
						data: c,
						path: a.path,
						parent: a
					});
					return d.status === "aborted" ? T : d.status === "dirty" || t.value === "dirty" ? he(d.value) : d;
				});
				{
					if (t.value === "aborted") return T;
					const c = this._def.schema._parseSync({
						data: o,
						path: a.path,
						parent: a
					});
					return c.status === "aborted" ? T : c.status === "dirty" || t.value === "dirty" ? he(c.value) : c;
				}
			}
			if (r.type === "refinement") {
				const o = (c) => {
					const d = r.refinement(c, s);
					if (a.common.async) return Promise.resolve(d);
					if (d instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
					return c;
				};
				if (a.common.async === !1) {
					const c = this._def.schema._parseSync({
						data: a.data,
						path: a.path,
						parent: a
					});
					return c.status === "aborted" ? T : (c.status === "dirty" && t.dirty(), o(c.value), {
						status: t.value,
						value: c.value
					});
				} else return this._def.schema._parseAsync({
					data: a.data,
					path: a.path,
					parent: a
				}).then((c) => c.status === "aborted" ? T : (c.status === "dirty" && t.dirty(), o(c.value).then(() => ({
					status: t.value,
					value: c.value
				}))));
			}
			if (r.type === "transform") if (a.common.async === !1) {
				const o = this._def.schema._parseSync({
					data: a.data,
					path: a.path,
					parent: a
				});
				if (!se(o)) return T;
				const c = r.transform(o.value, s);
				if (c instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
				return {
					status: t.value,
					value: c
				};
			} else return this._def.schema._parseAsync({
				data: a.data,
				path: a.path,
				parent: a
			}).then((o) => se(o) ? Promise.resolve(r.transform(o.value, s)).then((c) => ({
				status: t.value,
				value: c
			})) : T);
			C.assertNever(r);
		}
	};
	J.create = (e, t, a) => new J({
		schema: e,
		typeName: $.ZodEffects,
		effect: t,
		...k(a)
	}), J.createWithPreprocess = (e, t, a) => new J({
		schema: t,
		effect: {
			type: "preprocess",
			transform: e
		},
		typeName: $.ZodEffects,
		...k(a)
	});
	var X = class extends R {
		_parse(e) {
			return this._getType(e) === b.undefined ? M(void 0) : this._def.innerType._parse(e);
		}
		unwrap() {
			return this._def.innerType;
		}
	};
	X.create = (e, t) => new X({
		innerType: e,
		typeName: $.ZodOptional,
		...k(t)
	});
	var ae = class extends R {
		_parse(e) {
			return this._getType(e) === b.null ? M(null) : this._def.innerType._parse(e);
		}
		unwrap() {
			return this._def.innerType;
		}
	};
	ae.create = (e, t) => new ae({
		innerType: e,
		typeName: $.ZodNullable,
		...k(t)
	});
	var De = class extends R {
		_parse(e) {
			const { ctx: t } = this._processInputParams(e);
			let a = t.data;
			return t.parsedType === b.undefined && (a = this._def.defaultValue()), this._def.innerType._parse({
				data: a,
				path: t.path,
				parent: t
			});
		}
		removeDefault() {
			return this._def.innerType;
		}
	};
	De.create = (e, t) => new De({
		innerType: e,
		typeName: $.ZodDefault,
		defaultValue: typeof t.default == "function" ? t.default : () => t.default,
		...k(t)
	});
	var Ne = class extends R {
		_parse(e) {
			const { ctx: t } = this._processInputParams(e), a = {
				...t,
				common: {
					...t.common,
					issues: []
				}
			}, r = this._def.innerType._parse({
				data: a.data,
				path: a.path,
				parent: { ...a }
			});
			return $e(r) ? r.then((s) => ({
				status: "valid",
				value: s.status === "valid" ? s.value : this._def.catchValue({
					get error() {
						return new j(a.common.issues);
					},
					input: a.data
				})
			})) : {
				status: "valid",
				value: r.status === "valid" ? r.value : this._def.catchValue({
					get error() {
						return new j(a.common.issues);
					},
					input: a.data
				})
			};
		}
		removeCatch() {
			return this._def.innerType;
		}
	};
	Ne.create = (e, t) => new Ne({
		innerType: e,
		typeName: $.ZodCatch,
		catchValue: typeof t.catch == "function" ? t.catch : () => t.catch,
		...k(t)
	});
	var mt = class extends R {
		_parse(e) {
			if (this._getType(e) !== b.nan) {
				const t = this._getOrReturnCtx(e);
				return y(t, {
					code: p.invalid_type,
					expected: b.nan,
					received: t.parsedType
				}), T;
			}
			return {
				status: "valid",
				value: e.data
			};
		}
	};
	mt.create = (e) => new mt({
		typeName: $.ZodNaN,
		...k(e)
	});
	var ma = class extends R {
		_parse(e) {
			const { ctx: t } = this._processInputParams(e), a = t.data;
			return this._def.type._parse({
				data: a,
				path: t.path,
				parent: t
			});
		}
		unwrap() {
			return this._def.type;
		}
	}, pa = class fl extends R {
		_parse(t) {
			const { status: a, ctx: r } = this._processInputParams(t);
			if (r.common.async) return (async () => {
				const o = await this._def.in._parseAsync({
					data: r.data,
					path: r.path,
					parent: r
				});
				return o.status === "aborted" ? T : o.status === "dirty" ? (a.dirty(), he(o.value)) : this._def.out._parseAsync({
					data: o.value,
					path: r.path,
					parent: r
				});
			})();
			{
				const s = this._def.in._parseSync({
					data: r.data,
					path: r.path,
					parent: r
				});
				return s.status === "aborted" ? T : s.status === "dirty" ? (a.dirty(), {
					status: "dirty",
					value: s.value
				}) : this._def.out._parseSync({
					data: s.value,
					path: r.path,
					parent: r
				});
			}
		}
		static create(t, a) {
			return new fl({
				in: t,
				out: a,
				typeName: $.ZodPipeline
			});
		}
	}, Be = class extends R {
		_parse(e) {
			const t = this._def.innerType._parse(e), a = (r) => (se(r) && (r.value = Object.freeze(r.value)), r);
			return $e(t) ? t.then((r) => a(r)) : a(t);
		}
		unwrap() {
			return this._def.innerType;
		}
	};
	Be.create = (e, t) => new Be({
		innerType: e,
		typeName: $.ZodReadonly,
		...k(t)
	});
	q.lazycreate;
	var $;
	(function(e) {
		e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly";
	})($ || ($ = {}));
	const i = ke.create, l = rt.create;
	mt.create;
	st.create;
	const x = it.create;
	nt.create;
	ot.create;
	const pt = Re.create;
	Ce.create;
	ct.create;
	const z = ie.create, fa = Y.create;
	dt.create;
	const v = ne.create, n = q.create;
	q.strictCreate;
	const W = Ie.create, L = zl.create;
	Pe.create;
	const ft = te.create, pe = Wl.create;
	ut.create;
	ht.create;
	Hl.create;
	Ae.create;
	const w = Ee.create, _ = Oe.create;
	Me.create;
	me.create;
	J.create;
	X.create;
	ae.create;
	J.createWithPreprocess;
	pa.create;
	const ya = n({
		id: i(),
		description: i()
	}), Gl = n({
		browser: v(ya).optional(),
		tab: v(ya).optional()
	}), Jl = _([
		"iab",
		"extension",
		"cdp",
		"mcpapps"
	]), _a = n({
		family: i().trim().min(1).optional(),
		id: i(),
		name: i(),
		type: Jl,
		profileName: i().optional(),
		metadata: n({
			extensionInstanceId: i().optional(),
			codexSessionId: i().optional()
		}).optional()
	}), yt = _a.extend({
		apiSupportOverrides: pe(x()).optional(),
		capabilities: Gl
	});
	var Kl = u({
		PayloadSchema: () => ba,
		ResultSchema: () => Yl,
		commandType: () => wa,
		create: () => ga
	});
	const ba = n({}), Yl = v(_a), wa = "list_browsers";
	function ga(e = {}) {
		return new h(wa, ba, e);
	}
	var Ql = u({
		PayloadSchema: () => va,
		ResultSchema: () => eu,
		commandType: () => Sa,
		create: () => xa
	});
	const va = n({ id: i() }), eu = yt, Sa = "get_browser";
	function xa(e) {
		return new h(Sa, va, e);
	}
	var tu = u({
		PayloadSchema: () => Ta,
		ResultSchema: () => au,
		commandType: () => $a,
		create: () => ka
	});
	const Ta = n({}), au = yt, $a = "get_default_browser";
	function ka(e = {}) {
		return new h($a, Ta, e);
	}
	var ru = u({
		PayloadSchema: () => Ra,
		ResultSchema: () => su,
		commandType: () => Ca,
		create: () => Ia
	});
	const Ra = n({ name: i() }), su = i(), Ca = "get_documentation";
	function Ia(e) {
		return new h(Ca, Ra, e);
	}
	var iu = u({
		PayloadSchema: () => Pa,
		ResultSchema: () => nu,
		commandType: () => Aa,
		create: () => Ea
	});
	const Pa = n({ browser_id: i() }), nu = i(), Aa = "get_browser_documentation";
	function Ea(e) {
		return new h(Aa, Pa, e);
	}
	var ou = u({
		PayloadSchema: () => Oa,
		ResultSchema: () => cu,
		commandType: () => Ma,
		create: () => Da
	});
	const Oa = n({ url: i().url() }), cu = yt, Ma = "get_browser_for_url";
	function Da(e) {
		return new h(Ma, Oa, e);
	}
	var du = u({
		PayloadSchema: () => La,
		ResultSchema: () => lu,
		WindowSelectionSchema: () => ja,
		commandType: () => Za,
		create: () => Ua
	});
	const Na = n({
		newWindow: w(!0),
		windowName: i().trim().min(1).max(80)
	}), Ba = n({ windowId: i().min(1) }), ja = W([Na.strict(), Ba.strict()]).optional(), qa = { browser_id: i() }, La = L("newWindow", [Na.extend({
		...qa,
		windowId: pt()
	}), Ba.partial().extend({
		...qa,
		newWindow: pt(),
		windowName: pt()
	})]), lu = n({
		id: i(),
		windowId: i().optional()
	}), Za = "create_tab";
	function Ua(e) {
		return new h(Za, La, e);
	}
	var uu = u({
		PayloadSchema: () => Fa,
		ResultSchema: () => hu,
		commandType: () => Va,
		create: () => _t
	});
	const Fa = n({
		browser_id: i(),
		tab_id: i()
	}), hu = n({
		id: i(),
		title: i().optional(),
		url: i().optional()
	}), Va = "get_tab";
	function _t(e) {
		return new h(Va, Fa, e);
	}
	var mu = u({
		PayloadSchema: () => za,
		ResultSchema: () => pu,
		commandType: () => Wa,
		create: () => Ha
	});
	const za = n({
		browser_id: i(),
		tab_id: i()
	}), pu = n({}), Wa = "close_tab";
	function Ha(e) {
		return new h(Wa, za, e);
	}
	var fu = u({
		MarkTabStatusSchema: () => Ga,
		PayloadSchema: () => Ja,
		ResultSchema: () => yu,
		commandType: () => Xa,
		create: () => Ka
	});
	const Ga = _(["handoff", "deliverable"]), Ja = n({
		browser_id: i(),
		tab_id: i(),
		status: Ga
	}), yu = n({}), Xa = "mark_tab";
	function Ka(e) {
		return new h(Xa, Ja, e);
	}
	var _u = u({
		PayloadSchema: () => er,
		ReasonSchema: () => Qa,
		ResultSchema: () => bu,
		commandType: () => Ya,
		create: () => tr
	});
	const Ya = "tab_manual_handoff_request", Qa = _([
		"authentication",
		"captcha",
		"user_requested",
		"other"
	]), er = n({
		browser_id: i(),
		tab_id: i(),
		reason: Qa.optional()
	}), bu = n({
		providerTabId: i().optional(),
		browserWindowId: i().min(1).optional(),
		openerWindowId: i().min(1).optional(),
		handoffAtMs: l().int().positive().optional()
	});
	function tr(e) {
		return new h(Ya, er, e);
	}
	const bt = L("kind", [n({
		kind: w("ax"),
		snapshotId: i().min(1),
		elementIndex: l().int().nonnegative()
	}), n({
		kind: w("dom"),
		snapshotId: i().min(1),
		ref: i().min(1)
	})]), fe = n({
		evidence: _(["siwc_marker_detected", "chatgpt_button_detected"]),
		label: i().optional(),
		visibility: _(["rendered", "hidden"]),
		target: bt
	}), je = L("status", [
		n({
			status: w("possible_matches"),
			candidates: v(fe).nonempty()
		}),
		n({
			status: w("no_deterministic_matches"),
			candidates: ft([])
		}),
		n({
			status: w("unavailable"),
			reason: _(["page_changed", "observation_unavailable"])
		})
	]), ar = n({ target: bt.optional() }), qe = i().min(1).max(128).refine((e) => !/[^A-Za-z0-9_-]/.test(e)).optional(), wu = n({
		code: qe,
		recovery: _([
			"retry",
			"restart_sign_in",
			"stop"
		]),
		message: i(),
		request_id: qe,
		retryAtMs: l().int().nonnegative().safe().optional()
	});
	var gu = u({
		PayloadSchema: () => sr,
		ResultSchema: () => ir,
		commandType: () => rr,
		create: () => nr
	});
	const rr = "tab_siwc_authenticate", sr = ar.extend({
		browser_id: i(),
		tab_id: i()
	}), ir = L("status", [
		n({
			status: w("initiated"),
			authOrigin: i().url()
		}),
		n({
			status: w("reauthentication_required"),
			message: i(),
			request_id: qe
		}),
		n({
			status: w("target_unavailable"),
			reason: _(["eligibility_timeout", "eligibility_http_error"]).optional()
		}),
		n({ status: _([
			"unsupported",
			"no_actionable_button",
			"page_changed",
			"account_unavailable",
			"account_changed",
			"approval_declined",
			"approval_cancelled",
			"approval_failed",
			"cookie_failed",
			"click_failed"
		]) }),
		n({
			status: w("grant_failed"),
			error: wu.optional()
		}),
		n({
			status: w("multiple_actionable_buttons"),
			candidates: ft([fe, fe]).rest(fe)
		})
	]);
	function nr(e) {
		return new h(rr, sr, e);
	}
	var vu = u({
		PayloadSchema: () => or,
		ResultSchema: () => cr,
		commandType: () => dr,
		create: () => lr
	});
	const or = n({
		browser_id: i(),
		tab_id: i()
	}), cr = je, dr = "tab_siwc_detect";
	function lr(e) {
		return new h(dr, or, e);
	}
	var Su = u({
		PayloadSchema: () => hr,
		ResultSchema: () => mr,
		commandType: () => ur,
		create: () => pr
	});
	const ur = "tab_siwc_inspect_outcome", hr = n({
		browser_id: i(),
		tab_id: i()
	}), mr = L("status", [
		n({ status: _(["pending", "unknown"]) }),
		n({
			status: w("auth_page_ready"),
			tabId: i()
		}),
		n({
			status: w("auth_error"),
			tabId: i(),
			httpStatus: l().int().min(400).max(599),
			action: _([
				"restart_sign_in",
				"reauthenticate",
				"stop",
				"handoff"
			]),
			message: i().optional(),
			request_id: qe,
			retryAtMs: l().int().nonnegative().safe().optional()
		})
	]);
	function pr(e) {
		return new h(ur, hr, e);
	}
	var xu = u({
		PayloadSchema: () => fr,
		ResultSchema: () => Tu,
		commandType: () => yr,
		create: () => $u
	});
	const fr = n({ browser_id: i() }), Tu = n({ display_truncate_max_chars: l().int().positive().optional() }), yr = "runtime_config";
	function $u(e) {
		return new h(yr, fr, e);
	}
	var ku = u({
		PayloadSchema: () => _r,
		ResultSchema: () => Ru,
		commandType: () => br,
		create: () => wr
	});
	const _r = n({
		browser_id: i(),
		name: i()
	}), Ru = n({}), br = "name_session";
	function wr(e) {
		return new h(br, _r, e);
	}
	var Cu = u({
		PayloadSchema: () => gr,
		ResultSchema: () => Iu,
		commandType: () => vr,
		create: () => Sr
	});
	const gr = n({ browser_id: i() }), Iu = n({ id: i().optional() }), vr = "selected_tab";
	function Sr(e) {
		return new h(vr, gr, e);
	}
	var Pu = u({
		PayloadSchema: () => xr,
		ResultSchema: () => Au,
		commandType: () => Tr,
		create: () => $r
	});
	const xr = n({ browser_id: i() }), Au = n({ tabs: v(n({
		id: i(),
		providerTabId: i().optional(),
		url: i().optional(),
		title: i().optional()
	})) }), Tr = "list_tabs";
	function $r(e) {
		return new h(Tr, xr, e);
	}
	var Eu = u({
		PayloadSchema: () => kr,
		ResultSchema: () => Ou,
		commandType: () => Rr,
		create: () => Cr
	});
	const kr = n({ browser_id: i() }), Ou = n({ windows: v(n({
		id: i(),
		name: i().optional(),
		tabs: v(n({
			id: i().optional(),
			title: i().optional(),
			url: i().optional(),
			active: x(),
			claimStatus: _([
				"unclaimed",
				"thisSession",
				"otherSession"
			]).optional()
		}))
	})) }), Rr = "list_browser_windows";
	function Cr(e) {
		return new h(Rr, kr, e);
	}
	var Mu = u({
		ContentTypeSchema: () => Ir,
		PayloadSchema: () => Pr,
		ResultSchema: () => Du,
		commandType: () => Ar,
		create: () => Er
	});
	const Ir = _([
		"html",
		"text",
		"domSnapshot"
	]), Pr = n({
		browser_id: i(),
		urls: v(i()),
		content_type: Ir,
		timeout_ms: l().int().positive().optional()
	}), Du = n({ results: v(n({
		url: i(),
		title: i().nullable(),
		content: i().nullable()
	})) }), Ar = "tabs_content";
	function Er(e) {
		return new h(Ar, Pr, e);
	}
	const Nu = n({
		readOnlyHint: x().optional(),
		untrustedContentHint: x().optional(),
		consequentialHint: x().optional()
	}), Bu = n({
		name: i(),
		call_name: i(),
		registration_id: i(),
		title: i().optional(),
		description: i().optional(),
		input_schema: z(),
		annotations: Nu.optional(),
		origin: i().optional(),
		pageUrl: i().optional()
	});
	var ju = u({
		PayloadSchema: () => Or,
		ResultSchema: () => Mr,
		commandType: () => Dr,
		create: () => Nr
	});
	const Or = n({
		browser_id: i(),
		tab_id: i()
	}), Mr = n({ tools: v(Bu) }), Dr = "webmcp_list_tools";
	function Nr(e) {
		return new h(Dr, Or, e);
	}
	var qu = u({
		PayloadSchema: () => Br,
		ResultSchema: () => Lu,
		commandType: () => jr,
		create: () => qr
	});
	const Br = n({
		browser_id: i(),
		tab_id: i(),
		tool_name: i(),
		tool_description: i().optional(),
		tool_origin: i().optional(),
		tool_title: i().optional(),
		registration_id: i(),
		input: z(),
		timeout_ms: l().int().positive().optional()
	}), Lu = n({ result: z() }), jr = "webmcp_invoke_tool";
	function qr(e) {
		return new h(jr, Br, e);
	}
	var Zu = u({
		PayloadSchema: () => Lr,
		ResultSchema: () => Uu,
		commandType: () => Zr,
		create: () => Ur
	});
	const Lr = n({
		browser_id: i(),
		tab_id: i(),
		url: i(),
		prepare_accessibility: w(!0).optional()
	}), Uu = n({}), Zr = "navigate_tab_url";
	function Ur(e) {
		return new h(Zr, Lr, e);
	}
	var Fu = u({
		PayloadSchema: () => Fr,
		ResultSchema: () => Vu,
		commandType: () => Vr,
		create: () => wt
	});
	const Fr = n({
		browser_id: i(),
		tab_id: i()
	}), Vu = n({}), Vr = "navigate_tab_back";
	function wt(e) {
		return new h(Vr, Fr, e);
	}
	var zu = u({
		PayloadSchema: () => zr,
		ResultSchema: () => Wu,
		commandType: () => Wr,
		create: () => gt
	});
	const zr = n({
		browser_id: i(),
		tab_id: i()
	}), Wu = n({}), Wr = "navigate_tab_forward";
	function gt(e) {
		return new h(Wr, zr, e);
	}
	var Hu = u({
		PayloadSchema: () => Hr,
		ResultSchema: () => Gu,
		commandType: () => Gr,
		create: () => Jr
	});
	const Hr = n({
		browser_id: i(),
		tab_id: i()
	}), Gu = n({}), Gr = "navigate_tab_reload";
	function Jr(e) {
		return new h(Gr, Hr, e);
	}
	var Ju = u({
		PayloadSchema: () => Xr,
		ResultSchema: () => Xu,
		commandType: () => Kr,
		create: () => Yr
	});
	const Xr = n({
		browser_id: i(),
		tab_id: i()
	}), Xu = n({
		id: i(),
		title: i().optional(),
		url: i().optional()
	}), Kr = "browser_user_claim_tab";
	function Yr(e) {
		return new h(Kr, Xr, e);
	}
	var Ku = u({
		PayloadSchema: () => Qr,
		ResultSchema: () => es,
		commandType: () => ts,
		create: () => as
	});
	const Qr = n({
		browser_id: i(),
		tab_id: i().optional()
	}), es = L("kind", [
		n({
			kind: w("library_file"),
			libraryFileId: i().min(1),
			fileId: i().min(1),
			fileName: i(),
			mimeType: i(),
			title: i(),
			url: i()
		}),
		n({
			kind: w("text"),
			text: i(),
			title: i(),
			truncated: x(),
			url: i()
		}),
		n({
			dataBase64: i(),
			fileName: i(),
			kind: w("document"),
			mimeType: i(),
			title: i(),
			url: i()
		})
	]), ts = "browser_user_get_tab_context";
	function as(e) {
		return new h(ts, Qr, e);
	}
	var Yu = u({
		PayloadSchema: () => rs,
		ResultSchema: () => Qu,
		commandType: () => ss,
		create: () => is
	});
	const rs = n({ browser_id: i() }), Qu = n({ tabs: v(n({
		id: i(),
		providerTabId: i().optional(),
		title: i().optional(),
		url: i().optional(),
		lastOpened: i().optional(),
		tabGroup: i().optional()
	})) }), ss = "browser_user_open_tabs";
	function is(e) {
		return new h(ss, rs, e);
	}
	var eh = u({
		PayloadSchema: () => ns,
		ResultSchema: () => th,
		commandType: () => os,
		create: () => cs
	});
	const ns = n({
		browser_id: i(),
		queries: v(i()).min(1).optional(),
		limit: l().int().positive().optional(),
		from: i().optional(),
		to: i().optional()
	}), th = n({ items: v(n({
		url: i(),
		title: i().optional(),
		dateVisited: i()
	})) }), os = "browser_user_history";
	function cs(e) {
		return new h(os, ns, e);
	}
	var ah = u({
		LogLevelSchema: () => Le,
		PayloadSchema: () => ds,
		ResultSchema: () => rh,
		commandType: () => ls,
		create: () => us
	});
	const Le = _([
		"debug",
		"info",
		"log",
		"warn",
		"error"
	]), ds = n({
		browser_id: i(),
		tab_id: i(),
		filter: i().optional(),
		levels: v(Le).optional(),
		limit: l().int().positive().optional()
	}), rh = n({ logs: v(n({
		level: Le,
		message: i(),
		timestamp: i(),
		url: i().optional()
	})) }), ls = "tab_dev_logs";
	function us(e) {
		return new h(ls, ds, e);
	}
	var sh = u({
		JsDialogTypeSchema: () => hs,
		PayloadSchema: () => ps,
		ResultDialogSchema: () => ms,
		ResultSchema: () => ih,
		commandType: () => fs,
		create: () => ys
	});
	const hs = _([
		"alert",
		"beforeunload",
		"confirm",
		"prompt"
	]), ms = n({
		id: i(),
		type: hs
	}), ps = n({
		browser_id: i(),
		tab_id: i()
	}), ih = n({ dialog: ms.nullable() }), fs = "tab_get_js_dialog";
	function ys(e) {
		return new h(fs, ps, e);
	}
	var nh = u({
		PayloadSchema: () => _s,
		ResultSchema: () => oh,
		commandType: () => bs,
		create: () => Ze
	});
	const _s = n({
		action: _(["accept", "dismiss"]),
		browser_id: i(),
		dialog_id: i(),
		prompt_text: i().optional(),
		tab_id: i()
	}), oh = n({}), bs = "tab_handle_js_dialog";
	function Ze(e) {
		return new h(bs, _s, e);
	}
	var ch = u({
		PayloadSchema: () => ws,
		ResultSchema: () => dh,
		commandType: () => gs,
		create: () => vs
	});
	const ws = n({
		browser_id: i(),
		tab_id: i()
	}), dh = n({ path: i() }), gs = "tab_content_export";
	function vs(e) {
		return new h(gs, ws, e);
	}
	var lh = u({
		GSuiteExportTypeSchema: () => Ss,
		PayloadSchema: () => xs,
		ResultSchema: () => uh,
		commandType: () => Ts,
		create: () => $s
	});
	const Ss = _([
		"pdf",
		"md",
		"xlsx",
		"csv",
		"docx",
		"pptx"
	]), xs = n({
		browser_id: i(),
		tab_id: i(),
		format: Ss
	}), uh = n({ path: i() }), Ts = "tab_content_export_gsuite";
	function $s(e) {
		return new h(Ts, xs, e);
	}
	var hh = u({
		PayloadSchema: () => ks,
		ResultSchema: () => mh,
		commandType: () => Rs,
		create: () => Cs
	});
	const ks = n({
		browser_id: i(),
		tab_id: i()
	}), mh = W([
		n({ path: i() }),
		n({ status: w("ad_playing") }),
		n({
			status: w("login_required"),
			message: i()
		})
	]), Rs = "tab_content_export_youtube_transcript";
	function Cs(e) {
		return new h(Rs, ks, e);
	}
	var ph = u({
		PayloadSchema: () => Is,
		ResultSchema: () => fh,
		commandType: () => Ps,
		create: () => As
	});
	const Is = n({
		browser_id: i(),
		tab_id: i()
	}), fh = n({ text: i() }), Ps = "tab_clipboard_read_text";
	function As(e) {
		return new h(Ps, Is, e);
	}
	var yh = u({
		PayloadSchema: () => Es,
		ResultSchema: () => _h,
		commandType: () => Os,
		create: () => Ms
	});
	const Es = n({
		browser_id: i(),
		tab_id: i(),
		text: i()
	}), _h = n({}), Os = "tab_clipboard_write_text";
	function Ms(e) {
		return new h(Os, Es, e);
	}
	var bh = u({
		PayloadSchema: () => Ds,
		ResultSchema: () => vh,
		commandType: () => Ns,
		create: () => Bs
	});
	const gh = n({
		entries: v(n({
			mime_type: i(),
			text: i().optional(),
			base64: i().optional()
		}).superRefine((e, t) => {
			e.text !== void 0 == (e.base64 !== void 0) && t.addIssue({
				code: p.custom,
				message: "Clipboard entries must set exactly one of text or base64"
			});
		})),
		presentation_style: _([
			"unspecified",
			"inline",
			"attachment"
		]).optional()
	}), Ds = n({
		browser_id: i(),
		tab_id: i()
	}), vh = n({ items: v(gh) }), Ns = "tab_clipboard_read";
	function Bs(e) {
		return new h(Ns, Ds, e);
	}
	var Sh = u({
		PayloadSchema: () => js,
		ResultSchema: () => $h,
		commandType: () => qs,
		create: () => Ls
	});
	const Th = n({
		entries: v(n({
			mime_type: i(),
			text: i().optional(),
			base64: i().optional()
		}).superRefine((e, t) => {
			e.text !== void 0 == (e.base64 !== void 0) && t.addIssue({
				code: p.custom,
				message: "Clipboard entries must set exactly one of text or base64"
			});
		})),
		presentation_style: _([
			"unspecified",
			"inline",
			"attachment"
		]).optional()
	}), js = n({
		browser_id: i(),
		tab_id: i(),
		items: v(Th)
	}), $h = n({}), qs = "tab_clipboard_write";
	function Ls(e) {
		return new h(qs, js, e);
	}
	var kh = u({
		PayloadSchema: () => Zs,
		ResultSchema: () => Rh,
		commandType: () => Us,
		create: () => Fs
	});
	const Zs = n({
		browser_id: i(),
		tab_id: i(),
		fullPage: x().optional(),
		cropX: l().optional(),
		cropY: l().optional(),
		cropWidth: l().optional(),
		cropHeight: l().optional()
	}), Rh = n({ data: i() }), Us = "tab_screenshot";
	function Fs(e) {
		return new h(Us, Zs, e);
	}
	var Ch = u({
		PayloadSchema: () => Vs,
		ResultSchema: () => Ih,
		commandType: () => zs,
		create: () => Ws
	});
	const Vs = n({
		browser_id: i(),
		tab_id: i(),
		content: _([
			"axState",
			"screenshot",
			"axStateAndScreenshot"
		]),
		disable_diffing: x().optional()
	}), Ih = n({
		state: i().optional(),
		data: i().optional(),
		screenshot_unavailable: i().optional(),
		snapshotId: i().optional(),
		siwc: je.optional()
	}), zs = "tab_ax_get_state";
	function Ws(e) {
		return new h(zs, Vs, e);
	}
	var Ph = u({
		ActionSchema: () => Hs,
		PayloadSchema: () => Gs,
		ResultSchema: () => Ah,
		commandType: () => Js,
		create: () => Xs
	});
	const vt = ft([l(), l()]), re = l().int().nonnegative(), St = W([re, vt]), Hs = L("kind", [
		n({
			kind: w("paste"),
			element_index: re.nullable(),
			text: i(),
			format: _([
				"text",
				"md",
				"html"
			]).optional()
		}),
		n({
			kind: w("click"),
			target: St,
			mouse_button: _([
				"left",
				"right",
				"middle",
				"l",
				"r",
				"m"
			]).optional(),
			click_count: l().int().positive().optional(),
			key: i().optional(),
			duration: l().finite().min(0).max(30).optional()
		}),
		n({
			kind: w("move"),
			target: St
		}),
		n({
			kind: w("drag"),
			from: vt,
			to: vt
		}),
		n({
			kind: w("perform_secondary_action"),
			element_index: re,
			action: i()
		}),
		n({
			kind: w("press_key"),
			element_index: re.nullable(),
			key: i(),
			duration: l().finite().min(0).max(30).optional()
		}),
		n({
			kind: w("scroll"),
			target: St,
			direction: _([
				"up",
				"down",
				"left",
				"right",
				"u",
				"d",
				"l",
				"r"
			]),
			pages: l().optional()
		}),
		n({
			kind: w("select_text"),
			element_index: re,
			text: i(),
			prefix: i().optional(),
			suffix: i().optional(),
			selection_type: _([
				"text",
				"cursor_before",
				"cursor_after"
			]).optional()
		}),
		n({
			kind: w("set_value"),
			element_index: re,
			value: i()
		}),
		n({
			kind: w("type_text"),
			element_index: re.nullable(),
			text: i()
		})
	]), Gs = n({
		browser_id: i(),
		tab_id: i(),
		action: Hs
	}), Ah = n({}), Js = "tab_ax_action";
	function Xs(e) {
		return new h(Js, Gs, e);
	}
	var Eh = u({
		PayloadSchema: () => Ks,
		ResultSchema: () => Oh,
		commandType: () => Ys,
		create: () => Ue
	});
	const Ks = n({
		browser_id: i(),
		selector: i().optional(),
		selector_mode: w("all").optional(),
		tab_id: i(),
		script: i(),
		timeout_ms: l().int().positive().optional()
	}), Oh = n({ value: z().optional() }), Ys = "playwright_evaluate";
	function Ue(e) {
		return new h(Ys, Ks, e);
	}
	var Mh = u({
		PayloadSchema: () => Qs,
		ResultSchema: () => Dh,
		commandType: () => ei,
		create: () => ti
	});
	const Qs = n({
		browser_id: i(),
		tab_id: i(),
		x: l(),
		y: l(),
		button: l().optional(),
		keys: v(i()).optional()
	}), Dh = n({}), ei = "cua_click";
	function ti(e) {
		return new h(ei, Qs, e);
	}
	var Nh = u({
		PayloadSchema: () => ai,
		ResultSchema: () => Bh,
		commandType: () => ri,
		create: () => si
	});
	const ai = n({
		browser_id: i(),
		tab_id: i(),
		x: l(),
		y: l(),
		timeout_ms: l().int().positive().optional()
	}), Bh = n({}), ri = "cua_download_media";
	function si(e) {
		return new h(ri, ai, e);
	}
	var jh = u({
		PayloadSchema: () => ii,
		ResultSchema: () => qh,
		commandType: () => ni,
		create: () => oi
	});
	const ii = n({
		browser_id: i(),
		tab_id: i(),
		x: l(),
		y: l(),
		keys: v(i()).optional()
	}), qh = n({}), ni = "cua_double_click";
	function oi(e) {
		return new h(ni, ii, e);
	}
	var Lh = u({
		PayloadSchema: () => xt,
		ResultSchema: () => Zh,
		commandType: () => ci,
		create: () => di
	});
	const xt = n({
		browser_id: i(),
		tab_id: i(),
		keys: v(i()),
		duration: l().finite().min(0).max(30).optional()
	}), Zh = n({}), ci = "cua_keypress";
	function di(e) {
		return new h(ci, xt, e);
	}
	var Uh = u({
		PayloadSchema: () => li,
		ResultSchema: () => Fh,
		commandType: () => ui,
		create: () => hi
	});
	const li = n({
		browser_id: i(),
		tab_id: i(),
		path: v(n({
			x: l(),
			y: l()
		})),
		keys: v(i()).optional()
	}), Fh = n({}), ui = "cua_drag";
	function hi(e) {
		return new h(ui, li, e);
	}
	var Vh = u({
		PayloadSchema: () => mi,
		ResultSchema: () => zh,
		commandType: () => pi,
		create: () => fi
	});
	const mi = n({
		browser_id: i(),
		tab_id: i(),
		x: l(),
		y: l(),
		keys: v(i()).optional()
	}), zh = n({}), pi = "cua_move";
	function fi(e) {
		return new h(pi, mi, e);
	}
	var Wh = u({
		PayloadSchema: () => yi,
		ResultSchema: () => Hh,
		commandType: () => _i,
		create: () => bi
	});
	const yi = n({
		browser_id: i(),
		tab_id: i(),
		x: l(),
		y: l(),
		scroll_x: l(),
		scroll_y: l(),
		keys: v(i()).optional()
	}), Hh = n({}), _i = "cua_scroll";
	function bi(e) {
		return new h(_i, yi, e);
	}
	var Gh = u({
		PayloadSchema: () => wi,
		ResultSchema: () => Jh,
		commandType: () => gi,
		create: () => vi
	});
	const wi = n({
		browser_id: i(),
		tab_id: i(),
		text: i()
	}), Jh = n({}), gi = "cua_type";
	function vi(e) {
		return new h(gi, wi, e);
	}
	const ce = i({
		required_error: "node_id is required",
		invalid_type_error: "node_id must be a string"
	}).min(1, "node_id must not be empty");
	var Xh = u({
		DomNodeIdSchema: () => ce,
		PayloadSchema: () => Si,
		ResultSchema: () => Kh,
		commandType: () => xi,
		create: () => Ti
	});
	const Si = n({
		browser_id: i(),
		tab_id: i(),
		node_id: ce
	}), Kh = n({}), xi = "dom_cua_click";
	function Ti(e) {
		return new h(xi, Si, e);
	}
	var Yh = u({
		PayloadSchema: () => $i,
		ResultSchema: () => Qh,
		commandType: () => ki,
		create: () => Ri
	});
	const $i = n({
		browser_id: i(),
		tab_id: i(),
		node_id: ce,
		timeout_ms: l().int().positive().optional()
	}), Qh = n({}), ki = "dom_cua_download_media";
	function Ri(e) {
		return new h(ki, $i, e);
	}
	var em = u({
		PayloadSchema: () => Ci,
		ResultSchema: () => tm,
		commandType: () => Ii,
		create: () => Pi
	});
	const Ci = n({
		browser_id: i(),
		tab_id: i(),
		node_id: ce
	}), tm = n({}), Ii = "dom_cua_double_click";
	function Pi(e) {
		return new h(Ii, Ci, e);
	}
	var am = u({
		PayloadSchema: () => Ai,
		ResultSchema: () => rm,
		commandType: () => Ei,
		create: () => Oi
	});
	const Ai = n({
		browser_id: i(),
		tab_id: i()
	}), rm = z(), Ei = "dom_cua_get_visible_dom";
	function Oi(e) {
		return new h(Ei, Ai, e);
	}
	var sm = u({
		PayloadSchema: () => Mi,
		ResultSchema: () => im,
		commandType: () => Di,
		create: () => Ni
	});
	const Mi = n({
		browser_id: i(),
		tab_id: i(),
		keys: v(i())
	}), im = n({}), Di = "dom_cua_keypress";
	function Ni(e) {
		return new h(Di, Mi, e);
	}
	var nm = u({
		PayloadSchema: () => Bi,
		ResultSchema: () => om,
		commandType: () => ji,
		create: () => qi
	});
	const Bi = n({
		browser_id: i(),
		tab_id: i(),
		scroll_x: l(),
		scroll_y: l(),
		node_id: ce.optional()
	}), om = n({}), ji = "dom_cua_scroll";
	function qi(e) {
		return new h(ji, Bi, e);
	}
	var cm = u({
		PayloadSchema: () => Li,
		ResultSchema: () => dm,
		commandType: () => Zi,
		create: () => Ui
	});
	const Li = n({
		browser_id: i(),
		tab_id: i(),
		text: i()
	}), dm = n({}), Zi = "dom_cua_type";
	function Ui(e) {
		return new h(Zi, Li, e);
	}
	var lm = u({
		PayloadSchema: () => Fi,
		ResultSchema: () => um,
		commandType: () => Vi,
		create: () => zi
	});
	const Fi = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		modifiers: v(_([
			"Alt",
			"Control",
			"ControlOrMeta",
			"Meta",
			"Shift"
		])).optional(),
		button: _([
			"left",
			"right",
			"middle"
		]).optional(),
		force: x().optional(),
		timeout_ms: l().int().positive().optional()
	}), um = n({}), Vi = "playwright_locator_click";
	function zi(e) {
		return new h(Vi, Fi, e);
	}
	var hm = u({
		PayloadSchema: () => Wi,
		ResultSchema: () => mm,
		commandType: () => Hi,
		create: () => Gi
	});
	const Wi = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		modifiers: v(_([
			"Alt",
			"Control",
			"ControlOrMeta",
			"Meta",
			"Shift"
		])).optional(),
		button: _([
			"left",
			"right",
			"middle"
		]).optional(),
		force: x().optional(),
		timeout_ms: l().int().positive().optional()
	}), mm = n({}), Hi = "playwright_locator_dblclick";
	function Gi(e) {
		return new h(Hi, Wi, e);
	}
	var pm = u({
		PayloadSchema: () => Ji,
		ResultSchema: () => fm,
		commandType: () => Xi,
		create: () => Ki
	});
	const Ji = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		timeout_ms: l().int().positive().optional()
	}), fm = n({ path: i() }), Xi = "playwright_locator_download_media";
	function Ki(e) {
		return new h(Xi, Ji, e);
	}
	var ym = u({
		PayloadSchema: () => Yi,
		ResultSchema: () => _m,
		commandType: () => Qi,
		create: () => Tt
	});
	const Yi = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		value: i(),
		replace: x(),
		timeout_ms: l().int().positive().optional()
	}), _m = n({}), Qi = "playwright_locator_fill";
	function Tt(e) {
		return new h(Qi, Yi, e);
	}
	var bm = u({
		PayloadSchema: () => en,
		ResultSchema: () => wm,
		commandType: () => tn,
		create: () => an
	});
	const en = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		value: i(),
		timeout_ms: l().int().positive().optional()
	}), wm = n({}), tn = "playwright_locator_press";
	function an(e) {
		return new h(tn, en, e);
	}
	var gm = u({
		PayloadSchema: () => rn,
		ResultSchema: () => vm,
		commandType: () => sn,
		create: () => nn
	});
	const rn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		value: i(),
		timeout_ms: l().int().positive().optional()
	}), vm = n({}), sn = "playwright_locator_press_sequentially";
	function nn(e) {
		return new h(sn, rn, e);
	}
	var Sm = u({
		PayloadSchema: () => on,
		ResultSchema: () => xm,
		commandType: () => cn,
		create: () => dn
	});
	const on = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		state: _([
			"attached",
			"detached",
			"visible",
			"hidden"
		]),
		timeout_ms: l().int().positive().optional()
	}), xm = n({}), cn = "playwright_locator_wait_for";
	function dn(e) {
		return new h(cn, on, e);
	}
	var Tm = u({
		PayloadSchema: () => ln,
		ResultSchema: () => $m,
		commandType: () => un,
		create: () => $t
	});
	const ln = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		include_diagnostics: x().optional(),
		timeout_ms: l().int().positive().optional()
	}), $m = n({
		count: l().int(),
		diagnostics: n({
			visibleCount: l().int(),
			matches: v(n({
				tag: i(),
				role: i().nullable(),
				type: i().nullable(),
				ariaLabel: i().nullable(),
				text: i(),
				visible: x(),
				disabled: x()
			}))
		}).optional()
	}), un = "playwright_locator_count";
	function $t(e) {
		return new h(un, ln, e);
	}
	var km = u({
		PayloadSchema: () => mn,
		ResultSchema: () => Rm,
		SelectOptionSchema: () => hn,
		commandType: () => pn,
		create: () => fn
	});
	const hn = n({
		value: i().optional(),
		label: i().optional(),
		index: l().int().nonnegative().optional()
	}).superRefine((e, t) => {
		e.value === void 0 && e.label === void 0 && e.index === void 0 && t.addIssue({
			code: p.custom,
			message: "Select option requires value, label, or index"
		});
	}), mn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		selections: v(hn).min(1),
		timeout_ms: l().int().positive().optional()
	}), Rm = n({}), pn = "playwright_locator_select_option";
	function fn(e) {
		return new h(pn, mn, e);
	}
	var Cm = u({
		PayloadSchema: () => yn,
		ResultSchema: () => Im,
		commandType: () => _n,
		create: () => bn
	});
	const yn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		checked: x(),
		force: x().optional(),
		timeout_ms: l().int().positive().optional()
	}), Im = n({}), _n = "playwright_locator_set_checked";
	function bn(e) {
		return new h(_n, yn, e);
	}
	var Pm = u({
		PayloadSchema: () => wn,
		ResultSchema: () => Am,
		commandType: () => gn,
		create: () => vn
	});
	const wn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i()
	}), Am = n({ value: x() }), gn = "playwright_locator_is_visible";
	function vn(e) {
		return new h(gn, wn, e);
	}
	var Em = u({
		PayloadSchema: () => Sn,
		ResultSchema: () => Om,
		commandType: () => xn,
		create: () => Tn
	});
	const Sn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i()
	}), Om = n({ value: x() }), xn = "playwright_locator_is_enabled";
	function Tn(e) {
		return new h(xn, Sn, e);
	}
	var Mm = u({
		PayloadSchema: () => $n,
		ResultSchema: () => Dm,
		commandType: () => kn,
		create: () => Rn
	});
	const $n = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		timeout_ms: l().int().positive().optional()
	}), Dm = n({ values: v(i()) }), kn = "playwright_locator_all_text_contents";
	function Rn(e) {
		return new h(kn, $n, e);
	}
	var Nm = u({
		PayloadSchema: () => Cn,
		ResultSchema: () => Bm,
		commandType: () => In,
		create: () => Pn
	});
	const Cn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		timeout_ms: l().int().positive().optional()
	}), Bm = n({ value: i().nullable() }), In = "playwright_locator_text_content";
	function Pn(e) {
		return new h(In, Cn, e);
	}
	var jm = u({
		PayloadSchema: () => An,
		ResultSchema: () => qm,
		commandType: () => En,
		create: () => On
	});
	const An = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		timeout_ms: l().int().positive().optional()
	}), qm = n({ value: i() }), En = "playwright_locator_inner_text";
	function On(e) {
		return new h(En, An, e);
	}
	var Lm = u({
		PayloadSchema: () => Mn,
		ResultSchema: () => Zm,
		commandType: () => Dn,
		create: () => Nn
	});
	const Mn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		name: i(),
		timeout_ms: l().int().positive().optional()
	}), Zm = n({ value: i().nullable() }), Dn = "playwright_locator_get_attribute";
	function Nn(e) {
		return new h(Dn, Mn, e);
	}
	var Um = u({
		PayloadSchema: () => Bn,
		ResultSchema: () => Vm,
		commandType: () => jn,
		create: () => qn
	});
	const Bn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		relative_selector: i().optional(),
		timeout_ms: l().int().positive().optional()
	}), Vm = n({ values: v(n({
		attributes: pe(i()),
		inner_text: i(),
		text_content: i().nullable()
	}).nullable()) }), jn = "playwright_locator_read_all";
	function qn(e) {
		return new h(jn, Bn, e);
	}
	var zm = u({
		PayloadSchema: () => Ln,
		ResultSchema: () => Hm,
		commandType: () => Zn,
		create: () => Un
	});
	const Wm = _([
		"load",
		"domcontentloaded",
		"networkidle",
		"commit"
	]), Ln = n({
		browser_id: i(),
		tab_id: i(),
		url: i(),
		wait_until: Wm.optional(),
		timeout_ms: l().int().positive().optional()
	}), Hm = n({ url: i().optional() }), Zn = "playwright_wait_for_url";
	function Un(e) {
		return new h(Zn, Ln, e);
	}
	var Gm = u({
		LoadStateSchema: () => Fn,
		PayloadSchema: () => Vn,
		ResultSchema: () => Jm,
		commandType: () => zn,
		create: () => Wn
	});
	const Fn = _([
		"load",
		"domcontentloaded",
		"networkidle"
	]), Vn = n({
		browser_id: i(),
		tab_id: i(),
		state: Fn.optional(),
		timeout_ms: l().int().positive().optional()
	}), Jm = n({}), zn = "playwright_wait_for_load_state";
	function Wn(e) {
		return new h(zn, Vn, e);
	}
	var Xm = u({
		PayloadSchema: () => Hn,
		ResultSchema: () => Km,
		commandType: () => Gn,
		create: () => Jn
	});
	const Hn = n({
		browser_id: i(),
		tab_id: i(),
		timeout_ms: l().int().nonnegative()
	}), Km = n({}), Gn = "playwright_wait_for_timeout";
	function Jn(e) {
		return new h(Gn, Hn, e);
	}
	var Ym = u({
		PayloadSchema: () => Xn,
		ResultSchema: () => Qm,
		commandType: () => Kn,
		create: () => Yn
	});
	const Xn = n({
		browser_id: i(),
		tab_id: i()
	}), Qm = n({
		dom_snapshot: i(),
		snapshotId: i().optional(),
		siwc: je.optional()
	}), Kn = "playwright_dom_snapshot";
	function Yn(e) {
		return new h(Kn, Xn, e);
	}
	var ep = u({
		PayloadSchema: () => Qn,
		ResultSchema: () => sp,
		commandType: () => eo,
		create: () => to
	});
	const tp = n({
		x: l(),
		y: l(),
		width: l(),
		height: l()
	}), ap = n({
		primary: i().nullable().optional(),
		candidates: v(i()),
		frameSelectors: v(i()).optional()
	}), rp = n({
		nodeId: l().int().positive().nullable().optional(),
		tagName: i(),
		role: i().nullable().optional(),
		visibleText: i().nullable().optional(),
		ariaName: i().nullable().optional(),
		testId: i().nullable().optional(),
		boundingBox: tp.nullable().optional(),
		preview: i(),
		selector: ap
	}), Qn = n({
		browser_id: i(),
		tab_id: i(),
		x: l(),
		y: l(),
		include_non_interactable: x().optional()
	}), sp = v(rp), eo = "playwright_element_info";
	function to(e) {
		return new h(eo, Qn, e);
	}
	var ip = u({
		PayloadSchema: () => ao,
		ResultSchema: () => np,
		commandType: () => ro,
		create: () => so
	});
	const ao = n({
		browser_id: i(),
		tab_id: i(),
		x: l(),
		y: l(),
		include_non_interactable: x().optional()
	}), np = n({ data: i() }), ro = "playwright_element_screenshot";
	function so(e) {
		return new h(ro, ao, e);
	}
	var op = u({
		PayloadSchema: () => io,
		ResultSchema: () => cp,
		commandType: () => no,
		create: () => oo
	});
	const io = n({
		browser_id: i(),
		tab_id: i(),
		timeout_ms: l().int().positive().optional()
	}), cp = n({ download_id: i() }), no = "playwright_wait_for_download";
	function oo(e) {
		return new h(no, io, e);
	}
	var dp = u({
		PayloadSchema: () => co,
		ResultSchema: () => lp,
		commandType: () => lo,
		create: () => uo
	});
	const co = n({
		browser_id: i(),
		tab_id: i(),
		download_id: i(),
		timeout_ms: l().int().positive().optional()
	}), lp = n({ path: i().nullable() }), lo = "playwright_download_path";
	function uo(e) {
		return new h(lo, co, e);
	}
	var up = u({
		PayloadSchema: () => ho,
		ResultSchema: () => hp,
		commandType: () => mo,
		create: () => po
	});
	const ho = n({
		browser_id: i(),
		tab_id: i(),
		timeout_ms: l().int().positive().optional()
	}), hp = n({
		file_chooser_id: i(),
		is_multiple: x()
	}), mo = "playwright_wait_for_file_chooser";
	function po(e) {
		return new h(mo, ho, e);
	}
	var mp = u({
		PayloadSchema: () => fo,
		ResultSchema: () => pp,
		commandType: () => yo,
		create: () => _o
	});
	const fo = n({
		browser_id: i(),
		tab_id: i(),
		file_chooser_id: i(),
		files: v(i()),
		timeout_ms: l().int().positive().optional()
	}), pp = n({}), yo = "playwright_file_chooser_set_files";
	function _o(e) {
		return new h(yo, fo, e);
	}
	var fp = u({
		AtlasCommand: () => h,
		BrowserUserClaimTab: () => Ju,
		BrowserUserGetTabContext: () => Ku,
		BrowserUserHistory: () => eh,
		BrowserUserOpenTabs: () => Yu,
		CloseTab: () => mu,
		CreateTab: () => du,
		CuaClick: () => Mh,
		CuaDoubleClick: () => jh,
		CuaDownloadMedia: () => Nh,
		CuaDrag: () => Uh,
		CuaKeypress: () => Lh,
		CuaMove: () => Vh,
		CuaScroll: () => Wh,
		CuaType: () => Gh,
		DomCuaClick: () => Xh,
		DomCuaDoubleClick: () => em,
		DomCuaDownloadMedia: () => Yh,
		DomCuaGetVisibleDom: () => am,
		DomCuaKeypress: () => sm,
		DomCuaScroll: () => nm,
		DomCuaType: () => cm,
		GetBrowser: () => Ql,
		GetBrowserDocumentation: () => iu,
		GetBrowserForUrl: () => ou,
		GetDefaultBrowser: () => tu,
		GetDocumentation: () => ru,
		GetTab: () => uu,
		ListBrowserWindows: () => Eu,
		ListBrowsers: () => Kl,
		ListTabs: () => Pu,
		ManualHandoff: () => _u,
		MarkTab: () => fu,
		NameSession: () => ku,
		NavigateTab: () => Zu,
		NavigateTabBack: () => Fu,
		NavigateTabForward: () => zu,
		NavigateTabReload: () => Hu,
		PlaywrightDomSnapshot: () => Ym,
		PlaywrightDownloadPath: () => dp,
		PlaywrightElementInfo: () => ep,
		PlaywrightElementScreenshot: () => ip,
		PlaywrightEvaluate: () => Eh,
		PlaywrightFileChooserSetFiles: () => mp,
		PlaywrightLocatorAllTextContents: () => Mm,
		PlaywrightLocatorClick: () => lm,
		PlaywrightLocatorCount: () => Tm,
		PlaywrightLocatorDblclick: () => hm,
		PlaywrightLocatorDownloadMedia: () => pm,
		PlaywrightLocatorFill: () => ym,
		PlaywrightLocatorGetAttribute: () => Lm,
		PlaywrightLocatorInnerText: () => jm,
		PlaywrightLocatorIsEnabled: () => Em,
		PlaywrightLocatorIsVisible: () => Pm,
		PlaywrightLocatorPress: () => bm,
		PlaywrightLocatorPressSequentially: () => gm,
		PlaywrightLocatorReadAll: () => Um,
		PlaywrightLocatorSelectOption: () => km,
		PlaywrightLocatorSetChecked: () => Cm,
		PlaywrightLocatorTextContent: () => Nm,
		PlaywrightLocatorWaitFor: () => Sm,
		PlaywrightWaitForDownload: () => op,
		PlaywrightWaitForFileChooser: () => up,
		PlaywrightWaitForLoadState: () => Gm,
		PlaywrightWaitForTimeout: () => Xm,
		PlaywrightWaitForURL: () => zm,
		RuntimeConfig: () => xu,
		SelectedTab: () => Cu,
		SiwcAuthenticate: () => gu,
		SiwcDetect: () => vu,
		SiwcInspectOutcome: () => Su,
		TabAxAction: () => Ph,
		TabAxGetState: () => Ch,
		TabClipboardRead: () => bh,
		TabClipboardReadText: () => ph,
		TabClipboardWrite: () => Sh,
		TabClipboardWriteText: () => yh,
		TabContentExport: () => ch,
		TabContentExportGSuite: () => lh,
		TabContentExportYouTubeTranscript: () => hh,
		TabDevLogs: () => ah,
		TabGetJsDialog: () => sh,
		TabHandleJsDialog: () => nh,
		TabScreenshot: () => kh,
		TabsContent: () => Mu,
		WebMcpInvokeTool: () => qu,
		WebMcpListTools: () => ju
	}), bo = class {
		#e;
		#t;
		#a;
		constructor({ createBrowser: e, onBrowserUsed: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async list() {
			return await this.#a.send({ command: ga() });
		}
		async get(e) {
			if (!e) throw new Error("browsers.get requires a browser id");
			const t = await this.#a.send({ command: xa({ id: e }) });
			return this.#r(t);
		}
		async getDefault() {
			const e = await this.#a.send({ command: ka() });
			return this.#r(e);
		}
		async getForUrl(e) {
			const t = await this.#a.send({ command: Da({ url: e }) });
			return this.#r(t);
		}
		#r(e) {
			return this.#t?.(e), this.#e({
				browserInfo: e,
				onBrowserUsed: () => this.#t?.(e),
				transport: this.#a
			});
		}
	}, kt = class {
		#e;
		constructor(e) {
			this.#e = e;
		}
		async get(e) {
			return await this.#e.send({ command: Ia({ name: e }) });
		}
	}, wo = class {
		constructor({ createBrowser: e, onBrowserUsed: t, transport: a }) {
			if (!a) throw new Error("Agent requires a transport instance");
			this.documentation = new kt(a), this.browsers = new bo({
				createBrowser: e,
				onBrowserUsed: t,
				transport: a
			});
		}
	}, go = class {
		#e;
		#t;
		#a;
		#r;
		constructor({ browserId: e, createTab: t, supportsWindowSelection: a = !1, transport: r }) {
			this.#e = e, this.#t = t, this.#a = a, this.#r = r;
		}
		async new(e) {
			if (e !== void 0 && !this.#a) throw new Error("This browser does not support window selection.");
			const t = ja.parse(e), a = await this.#r.send({ command: Ua({
				browser_id: this.#e,
				...t
			}) });
			return this.#t(a);
		}
		async selected() {
			const e = await this.#r.send({ command: Sr({ browser_id: this.#e }) });
			if (e.id) return this.#t(e);
		}
		async list() {
			return (await this.#r.send({ command: $r({ browser_id: this.#e }) })).tabs;
		}
		async content(e) {
			const t = Er({
				browser_id: this.#e,
				urls: e.urls,
				content_type: e.contentType,
				...e.timeoutMs === void 0 ? {} : { timeout_ms: e.timeoutMs }
			});
			return t.parse(), e.urls.length === 0 ? [] : (await this.#r.send({ command: t })).results;
		}
		async get(e) {
			if (!e) throw new Error("tabs.get requires a tab id");
			const t = await this.#r.send({ command: _t({
				browser_id: this.#e,
				tab_id: e
			}) });
			return this.#t(t);
		}
	};
	const yp = () => \`req-\${Date.now().toString(16)}-\${Math.random().toString(16).slice(2)}\`, Fe = (e) => {
		const t = atob(e), a = new Uint8Array(t.length);
		for (let r = 0; r < t.length; r += 1) a[r] = t.charCodeAt(r);
		return a;
	};
	var vo = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, createTab: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async openTabs() {
			return (await this.#a.send({ command: is({ browser_id: this.#e }) })).tabs;
		}
		async getTabContext(e) {
			const t = await this.#a.send({ command: as({
				browser_id: this.#e,
				tab_id: e === void 0 ? void 0 : So(e, "getTabContext")
			}) }), a = es.parse(t);
			return a.kind !== "document" ? a : {
				data: Fe(a.dataBase64),
				fileName: a.fileName,
				kind: a.kind,
				mimeType: a.mimeType,
				title: a.title,
				url: a.url
			};
		}
		async claimTab(e) {
			const t = So(e, "claimTab"), a = await this.#a.send({ command: Yr({
				browser_id: this.#e,
				tab_id: t
			}) });
			return this.#t(a);
		}
	};
	const So = (e, t) => {
		if (typeof e == "string") {
			if (e.length === 0) throw new Error(\`browser.user.\${t} received an empty tab id\`);
			return e;
		}
		if (e && typeof e == "object" && typeof e.id == "string") return e.id;
		throw new Error(\`browser.user.\${t} expects a tab returned by browser.user.openTabs() or a tab id\`);
	}, xo = Object.getOwnPropertyDescriptor(RegExp.prototype, "source")?.get;
	function ye(e) {
		if (e == null || typeof e != "object" || !xo) return !1;
		try {
			return Reflect.apply(xo, e, []), !0;
		} catch {
			return !1;
		}
	}
	function To(e) {
		if (e == null || typeof e != "object") return !1;
		const t = Object.getPrototypeOf(e);
		return t === null || Object.getPrototypeOf(t) === null;
	}
	function _p(e, t) {
		if (e == null || typeof e != "object") return !1;
		try {
			return "message" in e && e.message === t;
		} catch {
			return !1;
		}
	}
	function I(e) {
		for (const t of ["timeout", "timeoutMs"]) {
			const a = e?.[t];
			if (a != null) return {
				timeout_ms: a,
				playwright_timeout_option: t
			};
		}
		return {};
	}
	function _e(e, t) {
		const a = e instanceof Error ? e.message : String(e), r = /* @__PURE__ */ new Error(\`\${a}
\${t}\`);
		return e instanceof Error && e.stack && (r.stack = \`\${r.name}: \${r.message}
\${e.stack}\`), r;
	}
	function bp(e, t) {
		const a = e instanceof Error ? e.message : String(e);
		return /strict mode violation/i.test(a) ? "multiple_matches" : /intercept|receives pointer events/i.test(a) ? "intercepted" : t.matchCount === 0 ? "no_matches" : t.visibleCount === 0 ? "no_visible_match" : "action_failed";
	}
	function wp(e, t) {
		const a = ko(t);
		if (typeof e == "string") {
			if (e.length === 0) throw new Error("playwright.evaluate requires a pageFunction");
			return \`const arg = \${a};
return (\${e});\`;
		}
		if (typeof e == "function") return [
			\`const arg = \${a};\`,
			\`const __playwrightEvaluate = (\${e.toString()});\`,
			"return await __playwrightEvaluate(arg);"
		].join(\`
\`);
		throw new Error("playwright.evaluate requires a string or function");
	}
	function $o(e, t, a) {
		const r = ko(t), s = a === "all" ? "locator.evaluateAll" : "locator.evaluate";
		if (typeof e == "string") {
			if (e.length === 0) throw new Error(\`\${s} requires a pageFunction\`);
			return \`const arg = \${r};
return (\${e});\`;
		}
		if (typeof e == "function") return [
			\`const arg = \${r};\`,
			\`const __playwrightEvaluate = (\${e.toString()});\`,
			\`return await __playwrightEvaluate(\${a === "all" ? "elements" : "element"}, arg);\`
		].join(\`
\`);
		throw new Error(\`\${s} requires a string or function\`);
	}
	function ko(e) {
		if (e === void 0) return "undefined";
		try {
			const t = JSON.stringify(e);
			if (t !== void 0) return t;
		} catch (t) {
			throw _e(t, "playwright.evaluate arg must be JSON-serializable");
		}
		throw new Error("playwright.evaluate arg must be JSON-serializable");
	}
	function Ro(e, t) {
		const { x: a, y: r } = t;
		if (!Number.isFinite(a) || !Number.isFinite(r)) throw new Error(\`\${e} requires numeric x and y coordinates\`);
		return {
			x: a,
			y: r
		};
	}
	function gp(e) {
		const t = Array.isArray(e) ? e : [e];
		if (!t.length) throw new Error("locator.selectOption requires at least one value");
		return t.map((a) => {
			if (typeof a == "string") return { value: a };
			if (!a || typeof a != "object") throw new Error("locator.selectOption requires a string or { value?, label?, index? }");
			const r = {};
			if (a.value !== void 0) {
				if (typeof a.value != "string") throw new Error("locator.selectOption value must be a string");
				r.value = a.value;
			}
			if (a.label !== void 0) {
				if (typeof a.label != "string") throw new Error("locator.selectOption label must be a string");
				r.label = a.label;
			}
			if (a.index !== void 0) {
				if (!Number.isInteger(a.index) || a.index < 0) throw new Error("locator.selectOption index must be a non-negative integer");
				r.index = a.index;
			}
			if (r.value === void 0 && r.label === void 0 && r.index === void 0) throw new Error("locator.selectOption requires value, label, or index for each selection");
			return r;
		});
	}
	const Co = Symbol("browserAuthSelectorDetails");
	var be = class O {
		#e;
		#t;
		#a;
		#r;
		#s;
		#i;
		#n;
		constructor({ browserId: t, tabId: a, selector: r, transport: s, collectionReadCache: o, collectionReadIndex: c, collectionRelativeSelector: d }) {
			this.#e = t, this.#t = a, this.#a = r, this.#r = s, this.#s = o, this.#i = c, this.#n = d;
		}
		static browserAuthSelector(t) {
			return t[Co]();
		}
		[Co]() {
			return {
				browserId: this.#e,
				selector: this.#a,
				tabId: this.#t
			};
		}
		async click(t = {}) {
			const a = I(t);
			try {
				await this.#r.send({
					command: zi({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						modifiers: t.modifiers,
						button: t.button,
						force: t.force,
						...a
					}),
					timeoutMs: a.timeout_ms
				}), this.#s?.clear();
			} catch (r) {
				throw await this.actionError(r, "click", \`waiting on click for selector \${this.#a}\`);
			}
		}
		async dblclick(t = {}) {
			const a = I(t);
			try {
				await this.#r.send({
					command: Gi({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						modifiers: t.modifiers,
						button: t.button,
						force: t.force,
						...a
					}),
					timeoutMs: a.timeout_ms
				}), this.#s?.clear();
			} catch (r) {
				throw await this.actionError(r, "dblclick", \`waiting on dblclick for selector \${this.#a}\`);
			}
		}
		async selectOption(t, a) {
			const r = I(a), s = gp(t);
			try {
				await this.#r.send({
					command: fn({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						selections: s,
						...r
					}),
					timeoutMs: r.timeout_ms
				}), this.#s?.clear();
			} catch (o) {
				throw await this.actionError(o, "selectOption", \`locator.selectOption failed for selector \${this.#a}\`);
			}
		}
		async fill(t, a) {
			const r = I(a);
			if (t == null) throw new Error("locator.fill requires a value");
			try {
				await this.#r.send({
					command: Tt({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						value: t,
						replace: !0,
						...r
					}),
					timeoutMs: r.timeout_ms
				}), this.#s?.clear();
			} catch (s) {
				throw await this.actionError(s, "fill", \`locator.fill failed for selector \${this.#a}\`);
			}
		}
		async type(t, a) {
			const r = I(a);
			if (t == null) throw new Error("locator.type requires a value");
			try {
				await this.#r.send({
					command: Tt({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						value: t,
						replace: !1,
						...r
					}),
					timeoutMs: r.timeout_ms
				}), this.#s?.clear();
			} catch (s) {
				throw await this.actionError(s, "type", \`locator.type failed for selector \${this.#a}\`);
			}
		}
		async pressSequentially(t, a = {}) {
			const r = I(a);
			if (t == null) throw new Error("locator.pressSequentially requires a value");
			try {
				await this.#r.send({
					command: nn({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						value: t,
						...r
					}),
					timeoutMs: r.timeout_ms
				}), this.#s?.clear();
			} catch (s) {
				throw await this.actionError(s, "pressSequentially", \`locator.pressSequentially failed for selector \${this.#a}\`);
			}
		}
		async press(t, a) {
			const r = I(a);
			if (t == null) throw new Error("locator.press requires a value");
			try {
				await this.#r.send({
					command: an({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						value: t,
						...r
					}),
					timeoutMs: r.timeout_ms
				}), this.#s?.clear();
			} catch (s) {
				throw await this.actionError(s, "press", \`locator.press failed for selector \${this.#a}\`);
			}
		}
		async setChecked(t, a = {}) {
			const r = I(a);
			if (typeof t != "boolean") throw new Error("locator.setChecked requires a boolean");
			try {
				await this.#r.send({
					command: bn({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						checked: t,
						force: a.force,
						...r
					}),
					timeoutMs: r.timeout_ms
				}), this.#s?.clear();
			} catch (s) {
				throw await this.actionError(s, "setChecked", \`locator.setChecked(\${t}) failed for selector \${this.#a}\`);
			}
		}
		async check(t = {}) {
			await this.setChecked(!0, t);
		}
		async uncheck(t = {}) {
			await this.setChecked(!1, t);
		}
		async waitFor(t) {
			const { state: a = "visible" } = t ?? {}, r = I(t);
			try {
				await this.#r.send({
					command: dn({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						state: a,
						...r
					}),
					timeoutMs: r.timeout_ms
				});
			} catch (s) {
				const o = s !== null && typeof s == "object" && "message" in s && typeof s.message == "string" && s.message.startsWith("Invalid selector: ");
				throw await this.actionError(o && !(s instanceof Error) ? s.message : s, "waitFor", \`locator.waitFor(\${a}) \${o ? "failed" : "timed out"} for selector \${this.#a}\`);
			}
		}
		async count() {
			return (await this.#r.send({ command: $t({
				browser_id: this.#e,
				tab_id: this.#t,
				selector: this.#a
			}) })).count;
		}
		async all() {
			const t = await this.count(), a = new vp({
				browserId: this.#e,
				tabId: this.#t,
				selector: this.#a,
				transport: this.#r
			});
			return Array.from({ length: t }, (r, s) => new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> nth=\${s}\`,
				transport: this.#r,
				collectionReadCache: a,
				collectionReadIndex: s
			}));
		}
		async textContent(t) {
			const a = I(t), r = await this.cachedRead(a);
			return r ? r.text_content : (await this.#r.send({
				command: Pn({
					browser_id: this.#e,
					tab_id: this.#t,
					selector: this.#a,
					...a
				}),
				timeoutMs: a.timeout_ms
			})).value;
		}
		async innerText(t) {
			const a = I(t), r = await this.cachedRead(a);
			return r ? r.inner_text : (await this.#r.send({
				command: On({
					browser_id: this.#e,
					tab_id: this.#t,
					selector: this.#a,
					...a
				}),
				timeoutMs: a.timeout_ms
			})).value;
		}
		async getAttribute(t, a) {
			const r = I(a);
			if (!t) throw new Error("locator.getAttribute requires a name");
			const s = await this.cachedRead(r);
			return s ? Object.prototype.hasOwnProperty.call(s.attributes, t) ? s.attributes[t] ?? null : null : (await this.#r.send({
				command: Nn({
					browser_id: this.#e,
					tab_id: this.#t,
					selector: this.#a,
					name: t,
					...r
				}),
				timeoutMs: r.timeout_ms
			})).value;
		}
		async isVisible() {
			return (await this.#r.send({ command: vn({
				browser_id: this.#e,
				tab_id: this.#t,
				selector: this.#a
			}) })).value;
		}
		async isEnabled() {
			return (await this.#r.send({ command: Tn({
				browser_id: this.#e,
				tab_id: this.#t,
				selector: this.#a
			}) })).value;
		}
		async allTextContents(t) {
			const a = I(t);
			return (await this.#r.send({
				command: Rn({
					browser_id: this.#e,
					tab_id: this.#t,
					selector: this.#a,
					...a
				}),
				timeoutMs: a.timeout_ms
			})).values;
		}
		async evaluate(t, a, r) {
			const s = I(r);
			return (await this.#r.send({
				command: Ue({
					browser_id: this.#e,
					script: $o(t, a),
					selector: this.#a,
					tab_id: this.#t,
					...s
				}),
				timeoutMs: s.timeout_ms
			})).value;
		}
		async evaluateAll(t, a, r) {
			const s = I(r);
			return (await this.#r.send({
				command: Ue({
					browser_id: this.#e,
					script: $o(t, a, "all"),
					selector: this.#a,
					selector_mode: "all",
					tab_id: this.#t,
					...s
				}),
				timeoutMs: s.timeout_ms
			})).value;
		}
		async actionError(t, a, r) {
			try {
				const { count: o, diagnostics: c } = await this.#r.send({
					command: $t({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						include_diagnostics: !0,
						timeout_ms: 1e3
					}),
					timeoutMs: 1e3
				});
				if (!c) return _e(t, r);
				const d = {
					matchCount: o,
					...c
				};
				return _e(t, \`\${r}
Locator diagnostics: \${JSON.stringify({
					kind: bp(t, d),
					action: a,
					locator: this.#a,
					...d,
					truncated: d.matchCount > d.matches.length
				})}\`);
			} catch {
				return _e(t, r);
			}
		}
		async downloadMedia(t) {
			const a = {
				timeout_ms: 12e4,
				...I(t)
			};
			try {
				const r = await this.#r.send({
					command: Ki({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						...a
					}),
					timeoutMs: a.timeout_ms
				});
				return this.#s?.clear(), r.path;
			} catch (r) {
				throw await this.actionError(r, "downloadMedia", \`locator.downloadMedia failed for selector \${this.#a}\`);
			}
		}
		locator(t, a = {}) {
			if (!t) throw new Error("locator.locator requires a selector");
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${t}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? H(this.#n, t) : void 0
			}).filter(a);
		}
		first() {
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> nth=0\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? H(this.#n, "nth=0") : void 0
			});
		}
		last() {
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> nth=-1\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? H(this.#n, "nth=-1") : void 0
			});
		}
		nth(t) {
			if (typeof t != "number") throw new Error("locator.nth requires a numeric index");
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> nth=\${t}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? H(this.#n, \`nth=\${t}\`) : void 0
			});
		}
		and(t) {
			if (!(t instanceof O)) throw new Error("locator.and requires a PlaywrightLocator");
			if (t.#e !== this.#e || t.#t !== this.#t) throw new Error("Locators must belong to the same tab");
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> internal:and=\${JSON.stringify(t.#a)}\`,
				transport: this.#r
			});
		}
		or(t) {
			if (!(t instanceof O)) throw new Error("locator.or requires a PlaywrightLocator");
			if (t.#e !== this.#e || t.#t !== this.#t) throw new Error("Locators must belong to the same tab");
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> internal:or=\${JSON.stringify(t.#a)}\`,
				transport: this.#r
			});
		}
		filter(t = {}) {
			const a = [this.#a];
			if (t.hasText !== void 0 && a.push(\`internal:has-text=\${Ve(t.hasText, !1)}\`), t.hasNotText !== void 0 && a.push(\`internal:has-not-text=\${Ve(t.hasNotText, !1)}\`), t.has !== void 0 && (this.assertCompatibleLocator(t.has, "locator.filter has"), a.push(\`internal:has=\${JSON.stringify(t.has.#a)}\`)), t.hasNot !== void 0 && (this.assertCompatibleLocator(t.hasNot, "locator.filter hasNot"), a.push(\`internal:has-not=\${JSON.stringify(t.hasNot.#a)}\`)), t.visible !== void 0) {
				if (typeof t.visible != "boolean") throw new Error("locator.filter visible must be a boolean");
				a.push(\`visible=\${t.visible}\`);
			}
			const r = a.slice(1).join(" >> "), s = this.#s && this.#i !== void 0 && (!r || this.#n !== void 0);
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: a.join(" >> "),
				transport: this.#r,
				collectionReadCache: s ? this.#s : void 0,
				collectionReadIndex: s ? this.#i : void 0,
				collectionRelativeSelector: s ? H(this.#n, r) : void 0
			});
		}
		getByRole(t, a = {}) {
			const r = Ct(t, a);
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${r}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? H(this.#n, r) : void 0
			});
		}
		getByText(t, a = {}) {
			const r = It(t, a);
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${r}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? H(this.#n, r) : void 0
			});
		}
		getByLabel(t, a = {}) {
			const r = Pt(t, a);
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${r}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? H(this.#n, r) : void 0
			});
		}
		getByPlaceholder(t, a = {}) {
			const r = At(t, a);
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${r}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? H(this.#n, r) : void 0
			});
		}
		getByTestId(t) {
			const a = Et(t);
			return new O({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${a}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? H(this.#n, a) : void 0
			});
		}
		async cachedRead(t) {
			return !this.#s || this.#i === void 0 ? null : await this.#s.read({
				index: this.#i,
				relativeSelector: this.#n,
				timeout: t
			});
		}
		assertCompatibleLocator(t, a) {
			if (!(t instanceof O)) throw new Error(\`\${a} requires a PlaywrightLocator\`);
			if (t.#e !== this.#e || t.#t !== this.#t) throw new Error("Locators must belong to the same tab");
		}
	}, vp = class {
		#e;
		#t;
		#a;
		#r;
		#s = /* @__PURE__ */ new Map();
		constructor({ browserId: e, tabId: t, selector: a, transport: r }) {
			this.#e = e, this.#t = t, this.#a = a, this.#r = r;
		}
		clear() {
			this.#s.clear();
		}
		async read({ index: e, relativeSelector: t, timeout: a }) {
			const r = t ?? "";
			let s = this.#s.get(r);
			return s || (s = this.#i(t, a).catch((o) => {
				throw this.#s.delete(r), o;
			}), this.#s.set(r, s)), (await s)[e] ?? null;
		}
		async #i(e, t) {
			return (await this.#r.send({
				command: qn({
					browser_id: this.#e,
					tab_id: this.#t,
					selector: this.#a,
					relative_selector: e,
					...t
				}),
				timeoutMs: t.timeout_ms
			})).values;
		}
	};
	function H(e, t) {
		return e ? t ? \`\${e} >> \${t}\` : e : t || void 0;
	}
	function Io(e) {
		return String(e).replace(/\\\\\\\\|\\\\?(["'\`])/g, (t, a) => a ? \`\\\\x\${a.charCodeAt(0).toString(16)}\` : t).replace(/>>/g, ">\\\\x3e");
	}
	function Ve(e, t) {
		return typeof e != "string" ? Io(e) : \`\${JSON.stringify(e)}\${t ? "s" : "i"}\`;
	}
	function Rt(e, t) {
		return typeof e != "string" ? Io(e) : \`"\${e.replace(/\\\\/g, "\\\\\\\\").replace(/["]/g, "\\\\\\"")}"\${t ? "s" : "i"}\`;
	}
	function Ct(e, t) {
		if (!e) throw new Error("getByRole requires a role");
		const a = [];
		return t.name !== void 0 && a.push(\`[name=\${Rt(t.name, !!t.exact)}]\`), \`internal:role=\${e}\${a.join("")}\`;
	}
	function It(e, t) {
		if (typeof e != "string" && !ye(e)) throw new Error("getByText requires a string or RegExp");
		return \`internal:text=\${Ve(e, !!t.exact)}\`;
	}
	function Pt(e, t) {
		if (typeof e != "string" && !ye(e)) throw new Error("getByLabel requires a string or RegExp");
		return \`internal:label=\${Ve(e, !!t.exact)}\`;
	}
	function At(e, t) {
		if (typeof e != "string" && !ye(e)) throw new Error("getByPlaceholder requires a string or RegExp");
		return \`internal:attr=[placeholder=\${Rt(e, !!t.exact)}]\`;
	}
	function Et(e) {
		if (!e || typeof e != "string" && !ye(e)) throw new Error("getByTestId requires a non-empty string or RegExp");
		return \`internal:testid=[data-testid=\${Rt(e, !0)}]\`;
	}
	var Po = class yl {
		#e;
		#t;
		#a;
		#r;
		constructor({ browserId: t, tabId: a, frameSelector: r, transport: s }) {
			this.#e = t, this.#t = a, this.#a = r, this.#r = s;
		}
		locator(t) {
			if (!t) throw new Error("frameLocator.locator requires a selector");
			const a = \`\${this.#a} >> internal:control=enter-frame >> \${t}\`;
			return new be({
				browserId: this.#e,
				tabId: this.#t,
				selector: a,
				transport: this.#r
			});
		}
		frameLocator(t) {
			if (!t) throw new Error("frameLocator.frameLocator requires a selector");
			return new yl({
				browserId: this.#e,
				tabId: this.#t,
				frameSelector: \`\${this.#a} >> internal:control=enter-frame >> \${t}\`,
				transport: this.#r
			});
		}
		getByRole(t, a = {}) {
			return this.locator(Ct(t, a));
		}
		getByText(t, a = {}) {
			return this.locator(It(t, a));
		}
		getByLabel(t, a = {}) {
			return this.locator(Pt(t, a));
		}
		getByPlaceholder(t, a = {}) {
			return this.locator(At(t, a));
		}
		getByTestId(t) {
			return this.locator(Et(t));
		}
	}, Ao = class {
		#e;
		#t;
		#a;
		#r;
		constructor({ browserId: e, tabId: t, downloadId: a, transport: r }) {
			this.#e = e, this.#t = t, this.#a = a, this.#r = r;
		}
		async path(e) {
			const t = I(e);
			return (await this.#r.send({
				command: uo({
					browser_id: this.#e,
					tab_id: this.#t,
					download_id: this.#a,
					...t
				}),
				timeoutMs: t.timeout_ms
			})).path ?? null;
		}
	}, Eo = class {
		#e;
		#t;
		#a;
		#r;
		#s;
		constructor({ browserId: e, tabId: t, fileChooserId: a, isMultiple: r, transport: s }) {
			this.#e = e, this.#t = t, this.#a = a, this.#r = r, this.#s = s;
		}
		isMultiple() {
			return this.#r;
		}
		async setFiles(e, t) {
			const a = I(t);
			if (e == null) throw new Error("fileChooser.setFiles requires files");
			const r = Array.isArray(e) ? e : [e];
			if (!r.length) throw new Error("fileChooser.setFiles requires at least one file");
			try {
				await this.#s.send({
					command: _o({
						browser_id: this.#e,
						tab_id: this.#t,
						file_chooser_id: this.#a,
						files: r,
						...a
					}),
					timeoutMs: a.timeout_ms
				});
			} catch (s) {
				throw _e(s, "fileChooser.setFiles failed");
			}
		}
	}, Oo = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async goBack() {
			await this.#a.send({ command: wt({
				browser_id: this.#e,
				tab_id: this.#t
			}) });
		}
		async goForward() {
			await this.#a.send({ command: gt({
				browser_id: this.#e,
				tab_id: this.#t
			}) });
		}
		async evaluate(e, t, a) {
			const r = I(a);
			return (await this.#a.send({
				command: Ue({
					browser_id: this.#e,
					script: wp(e, t),
					tab_id: this.#t,
					...r
				}),
				timeoutMs: r.timeout_ms
			})).value;
		}
		locator(e) {
			if (!e) throw new Error("playwright.locator requires a selector");
			return new be({
				browserId: this.#e,
				tabId: this.#t,
				selector: e,
				transport: this.#a
			});
		}
		getByRole(e, t = {}) {
			return this.locator(Ct(e, t));
		}
		getByText(e, t = {}) {
			return this.locator(It(e, t));
		}
		getByLabel(e, t = {}) {
			return this.locator(Pt(e, t));
		}
		getByPlaceholder(e, t = {}) {
			return this.locator(At(e, t));
		}
		getByTestId(e) {
			return this.locator(Et(e));
		}
		frameLocator(e) {
			if (!e) throw new Error("playwright.frameLocator requires a selector");
			return new Po({
				browserId: this.#e,
				tabId: this.#t,
				frameSelector: e,
				transport: this.#a
			});
		}
		async waitForURL(e, t = {}) {
			const a = I(t);
			if (!e) throw new Error("playwright.waitForURL requires a url");
			await this.#a.send({
				command: Un({
					browser_id: this.#e,
					tab_id: this.#t,
					url: e,
					wait_until: t.waitUntil,
					...a
				}),
				timeoutMs: a.timeout_ms
			});
		}
		async waitForLoadState(e = {}) {
			const t = I(e);
			await this.#a.send({
				command: Wn({
					browser_id: this.#e,
					tab_id: this.#t,
					state: e.state,
					...t
				}),
				timeoutMs: t.timeout_ms
			});
		}
		async waitForTimeout(e) {
			if (!Number.isInteger(e) || e < 0) throw new Error("playwright.waitForTimeout requires a non-negative integer");
			await this.#a.send({
				command: Jn({
					browser_id: this.#e,
					tab_id: this.#t,
					timeout_ms: e
				}),
				timeoutMs: e + 2e3
			});
		}
		waitForEvent(e, t = {}) {
			const a = this.#r(e, t);
			return a.catch(() => {}), a;
		}
		async #r(e, t) {
			if (e === "download") {
				const a = {
					timeout_ms: 12e4,
					...I(t)
				}, r = await this.#a.send({
					command: oo({
						browser_id: this.#e,
						tab_id: this.#t,
						...a
					}),
					timeoutMs: a.timeout_ms
				});
				return new Ao({
					browserId: this.#e,
					tabId: this.#t,
					downloadId: r.download_id,
					transport: this.#a
				});
			}
			if (e === "filechooser") {
				const a = I(t), r = await this.#a.send({
					command: po({
						browser_id: this.#e,
						tab_id: this.#t,
						...a
					}),
					timeoutMs: a.timeout_ms
				});
				return new Eo({
					browserId: this.#e,
					tabId: this.#t,
					fileChooserId: r.file_chooser_id,
					isMultiple: r.is_multiple,
					transport: this.#a
				});
			}
			throw new Error("playwright.waitForEvent only supports 'download' and 'filechooser'");
		}
		async expectNavigation(e, t = {}) {
			let a;
			if (t.url) a = this.waitForURL(t.url, t);
			else {
				const { playwright_timeout_option: o, timeout_ms: c } = I(t);
				a = this.waitForLoadState({
					state: t.waitUntil,
					...o && { [o]: c }
				});
			}
			const r = Promise.resolve().then(e), [s] = await Promise.all([r, a]);
			return s;
		}
		async elementInfo(e) {
			const t = Ro("playwright.elementInfo", e);
			return await this.#a.send({ command: to({
				browser_id: this.#e,
				tab_id: this.#t,
				x: t.x,
				y: t.y,
				include_non_interactable: e.includeNonInteractable
			}) });
		}
		async elementScreenshot(e) {
			const t = Ro("playwright.elementScreenshot", e);
			return Fe((await this.#a.send({ command: so({
				browser_id: this.#e,
				tab_id: this.#t,
				x: t.x,
				y: t.y,
				include_non_interactable: e.includeNonInteractable
			}) })).data);
		}
		async domSnapshot() {
			return (await this.#a.send({ command: Yn({
				browser_id: this.#e,
				tab_id: this.#t
			}) })).dom_snapshot;
		}
	}, Mo = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async get_visible_dom() {
			return this.#a.send({ command: Oi({
				browser_id: this.#e,
				tab_id: this.#t
			}) });
		}
		async click(e) {
			const t = Ot(e?.node_id, "dom_cua.click");
			await this.#a.send({ command: Ti({
				browser_id: this.#e,
				tab_id: this.#t,
				node_id: t
			}) });
		}
		async double_click(e) {
			const t = Ot(e?.node_id, "dom_cua.double_click");
			await this.#a.send({ command: Pi({
				browser_id: this.#e,
				tab_id: this.#t,
				node_id: t
			}) });
		}
		async scroll({ node_id: e, x: t, y: a }) {
			if (typeof t != "number" || typeof a != "number") throw new Error("dom_cua.scroll requires x and y numbers");
			const r = e === void 0 ? void 0 : Do(e, "dom_cua.scroll");
			await this.#a.send({ command: qi({
				browser_id: this.#e,
				tab_id: this.#t,
				node_id: r,
				scroll_x: t,
				scroll_y: a
			}) });
		}
		async type({ text: e }) {
			if (typeof e != "string") throw new Error("dom_cua.type requires text");
			await this.#a.send({ command: Ui({
				browser_id: this.#e,
				tab_id: this.#t,
				text: e
			}) });
		}
		async keypress(e) {
			if (!Array.isArray(e?.keys) || e.keys.length === 0) throw new Error("dom_cua.keypress requires a non-empty keys array");
			await this.#a.send({ command: Ni({
				browser_id: this.#e,
				tab_id: this.#t,
				keys: e.keys
			}) });
		}
		async downloadMedia(e) {
			const t = Ot(e?.node_id, "dom_cua.downloadMedia");
			await this.#a.send({
				command: Ri({
					browser_id: this.#e,
					tab_id: this.#t,
					node_id: t,
					timeout_ms: e.timeoutMs
				}),
				timeoutMs: e.timeoutMs
			});
		}
	};
	function Ot(e, t) {
		if (e === void 0) throw new Error(\`\${t} requires a node_id\`);
		return Do(e, t);
	}
	function Do(e, t) {
		const a = ce.safeParse(e);
		if (!a.success) throw new Error(\`\${t} \${a.error.issues[0]?.message ?? "has an invalid node_id"}\`);
		return a.data;
	}
	var No = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async click(e) {
			if (typeof e?.x != "number" || typeof e?.y != "number") throw new Error("cua.click requires x and y");
			await this.#a.send({ command: ti({
				browser_id: this.#e,
				tab_id: this.#t,
				x: e.x,
				y: e.y,
				button: e.button,
				keys: e.keypress
			}) });
		}
		async scroll(e) {
			if (typeof e?.x != "number" || typeof e?.y != "number" || typeof e?.scrollX != "number" || typeof e?.scrollY != "number") throw new Error("cua.scroll requires x, y, scrollX, and scrollY");
			await this.#a.send({ command: bi({
				browser_id: this.#e,
				tab_id: this.#t,
				x: e.x,
				y: e.y,
				scroll_x: e.scrollX,
				scroll_y: e.scrollY,
				keys: e.keypress
			}) });
		}
		async double_click(e) {
			if (typeof e?.x != "number" || typeof e?.y != "number") throw new Error("cua.double_click requires x and y");
			await this.#a.send({ command: oi({
				browser_id: this.#e,
				tab_id: this.#t,
				x: e.x,
				y: e.y,
				keys: e.keypress
			}) });
		}
		async type(e) {
			if (typeof e?.text != "string") throw new Error("cua.type requires text");
			await this.#a.send({ command: vi({
				browser_id: this.#e,
				tab_id: this.#t,
				text: e.text
			}) });
		}
		async keypress(e) {
			if (!Array.isArray(e?.keys) || e.keys.length === 0) throw new Error("cua.keypress requires a non-empty keys array");
			const t = xt.shape.duration.parse(e.duration);
			await this.#a.send({
				command: di({
					browser_id: this.#e,
					tab_id: this.#t,
					keys: e.keys,
					duration: t
				}),
				timeoutMs: t ? Math.ceil(t * 1e3) + 2e3 : void 0
			});
		}
		async drag(e) {
			if (!Array.isArray(e?.path) || e.path.length === 0 || e.path.some((t) => typeof t?.x != "number" || typeof t?.y != "number")) throw new Error("cua.drag requires a non-empty path of {x, y} points");
			await this.#a.send({ command: hi({
				browser_id: this.#e,
				tab_id: this.#t,
				path: e.path,
				keys: e.keys
			}) });
		}
		async move(e) {
			if (typeof e?.x != "number" || typeof e?.y != "number") throw new Error("cua.move requires x and y");
			await this.#a.send({ command: fi({
				browser_id: this.#e,
				tab_id: this.#t,
				x: e.x,
				y: e.y,
				keys: e.keys
			}) });
		}
		async downloadMedia(e) {
			if (typeof e?.x != "number" || typeof e?.y != "number") throw new Error("cua.downloadMedia requires x and y");
			await this.#a.send({
				command: si({
					browser_id: this.#e,
					tab_id: this.#t,
					x: e.x,
					y: e.y,
					timeout_ms: e.timeoutMs
				}),
				timeoutMs: e.timeoutMs
			});
		}
	}, Bo = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async get(e = "state", t) {
			const a = await this.#r(e, t);
			switch (a.mode) {
				case "state": return a.state;
				case "screenshot": return a.screenshot;
				case "both": return a.screenshot === void 0 ? { state: a.state } : {
					state: a.state,
					screenshot: a.screenshot
				};
			}
		}
		async snapshot() {
			const e = await this.#r("state", { disableDiffing: !0 });
			if (e.mode !== "state" || e.snapshotId == null) throw new Error("ax capture returned no snapshot identifier");
			return {
				state: e.state,
				snapshotId: e.snapshotId
			};
		}
		async write(e = "state", t) {
			const a = await this.#r(e, t);
			a.mode !== "screenshot" && await this.#a.display(a.state), a.mode !== "state" && a.screenshot !== void 0 && await this.#a.display(a.screenshot);
		}
		async click(e, t) {
			await this.#s({
				kind: "click",
				target: e,
				...t?.mouseButton === void 0 ? {} : { mouse_button: t.mouseButton },
				...t?.clickCount === void 0 ? {} : { click_count: t.clickCount },
				...t?.key === void 0 ? {} : { key: t.key },
				...t?.duration === void 0 ? {} : { duration: t.duration }
			});
		}
		async move(e) {
			await this.#s({
				kind: "move",
				target: e
			});
		}
		async drag(e, t) {
			await this.#s({
				kind: "drag",
				from: e,
				to: t
			});
		}
		async paste(e, t, a) {
			await this.#s({
				kind: "paste",
				element_index: e,
				text: t,
				format: a?.format
			});
		}
		async performSecondaryAction(e, t) {
			await this.#s({
				kind: "perform_secondary_action",
				element_index: e,
				action: t
			});
		}
		async pressKey(e, t, a) {
			await this.#s({
				kind: "press_key",
				element_index: e,
				key: t,
				...a?.duration === void 0 ? {} : { duration: a.duration }
			});
		}
		async scroll(e, t, a) {
			await this.#s({
				kind: "scroll",
				target: e,
				direction: t,
				...a === void 0 ? {} : { pages: a }
			});
		}
		async selectText(e, t, a) {
			await this.#s({
				kind: "select_text",
				element_index: e,
				text: t,
				...a?.prefix === void 0 ? {} : { prefix: a.prefix },
				...a?.suffix === void 0 ? {} : { suffix: a.suffix },
				...a?.selectionType === void 0 ? {} : { selection_type: a.selectionType }
			});
		}
		async setValue(e, t) {
			await this.#s({
				kind: "set_value",
				element_index: e,
				value: t
			});
		}
		async typeText(e, t) {
			await this.#s({
				kind: "type_text",
				element_index: e,
				text: t
			});
		}
		async #r(e, t) {
			const a = await this.#a.send({ command: Ws({
				browser_id: this.#e,
				tab_id: this.#t,
				content: e === "state" ? "axState" : e === "screenshot" ? "screenshot" : "axStateAndScreenshot",
				...t?.disableDiffing === void 0 ? {} : { disable_diffing: t.disableDiffing }
			}) });
			if (e === "state") {
				if (typeof a.state != "string") throw new Error("ax capture returned no accessibility state");
				return {
					mode: e,
					state: a.state,
					snapshotId: a.snapshotId
				};
			}
			if (typeof a.data != "string") {
				if (e === "both" && typeof a.screenshot_unavailable == "string" && typeof a.state == "string") return {
					mode: e,
					state: a.state
				};
				throw new Error("ax capture returned no screenshot data");
			}
			const r = Fe(a.data);
			if (e === "screenshot") return {
				mode: e,
				screenshot: r
			};
			if (typeof a.state != "string") throw new Error("ax capture returned no accessibility state");
			return {
				mode: e,
				state: a.state,
				screenshot: r
			};
		}
		async #s(e) {
			await this.#a.send({ command: Xs({
				browser_id: this.#e,
				tab_id: this.#t,
				action: e
			}) });
		}
	}, jo = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async export() {
			return (await this.#a.send({ command: vs({
				browser_id: this.#e,
				tab_id: this.#t
			}) })).path;
		}
		async exportGsuite(e) {
			return (await this.#a.send({ command: $s({
				browser_id: this.#e,
				tab_id: this.#t,
				format: e
			}) })).path;
		}
		async exportYouTubeTranscript() {
			const e = await this.#a.send({ command: Cs({
				browser_id: this.#e,
				tab_id: this.#t
			}) });
			return "path" in e ? e.path : e;
		}
	}, qo = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async readText() {
			return (await this.#a.send({ command: As({
				browser_id: this.#e,
				tab_id: this.#t
			}) })).text;
		}
		async writeText(e) {
			if (e == null) throw new Error("tab.clipboard.writeText requires text");
			await this.#a.send({ command: Ms({
				browser_id: this.#e,
				tab_id: this.#t,
				text: e
			}) });
		}
		async read() {
			return (await this.#a.send({ command: Bs({
				browser_id: this.#e,
				tab_id: this.#t
			}) })).items.map((e) => ({
				entries: e.entries.map((t) => ({
					mimeType: t.mime_type,
					text: t.text,
					base64: t.base64
				})),
				presentationStyle: e.presentation_style
			}));
		}
		async write(e) {
			if (!Array.isArray(e) || e.length === 0) throw new Error("tab.clipboard.write requires at least one clipboard item");
			await this.#a.send({ command: Ls({
				browser_id: this.#e,
				tab_id: this.#t,
				items: e.map((t) => ({
					presentation_style: t.presentationStyle,
					entries: t.entries.map((a) => ({
						mime_type: a.mimeType,
						text: a.text,
						base64: a.base64
					}))
				}))
			}) });
		}
	}, Lo = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async logs(e = {}) {
			const t = Sp(e.filter), a = xp(e.levels), r = Tp(e.limit), s = {
				browser_id: this.#e,
				tab_id: this.#t,
				...t !== void 0 ? { filter: t } : {},
				...a !== void 0 ? { levels: a } : {},
				...r !== void 0 ? { limit: r } : {}
			};
			return (await this.#a.send({ command: us(s) })).logs;
		}
	};
	const Sp = (e) => {
		if (e != null) {
			if (typeof e != "string") throw new Error("tab.dev.logs received an invalid filter");
			return e;
		}
	}, xp = (e) => {
		if (e != null) {
			if (!Array.isArray(e) || e.length === 0) throw new Error("tab.dev.logs received invalid levels");
			return e.map((t) => {
				if (t === "warning") return "warn";
				if (Le.options.includes(t)) return t;
				throw new Error(\`tab.dev.logs received invalid level "\${String(t)}"\`);
			});
		}
	}, Tp = (e) => {
		if (e != null) {
			if (!Number.isInteger(e) || e <= 0) throw new Error("tab.dev.logs received an invalid limit");
			return e;
		}
	};
	var Mt = class {
		constructor(e, t, a, r) {
			this.transport = e, this.browserId = t, this.documentationApi = a, this.info = r;
		}
		get id() {
			return this.info.id;
		}
		async documentation() {
			return await this.documentationApi.get(\`capabilities/browser/\${this.id}\`);
		}
	}, Q = class {
		constructor(e, t, a, r, s) {
			this.transport = e, this.browserId = t, this.tabId = a, this.documentationApi = r, this.info = s;
		}
		get id() {
			return this.info.id;
		}
		async documentation() {
			return await this.documentationApi.get(\`capabilities/tab/\${this.id}\`);
		}
	};
	function Dt({ capability: e, info: t, internalOnly: a }) {
		return {
			capability: e,
			create: (r) => new e({
				...r,
				info: t
			}),
			id: t.id,
			info: t,
			...a == null ? {} : { internalOnly: a }
		};
	}
	function ee({ capability: e, info: t, internalOnly: a }) {
		return {
			capability: e,
			create: (r) => new e({
				...r,
				info: t
			}),
			id: t.id,
			info: t,
			...a == null ? {} : { internalOnly: a }
		};
	}
	var Zo = class {
		#e;
		constructor(e) {
			this.#e = e;
		}
		async get(e) {
			const t = this.#e[e];
			if (!t) throw new Error(\`Capability is not available: \${e}\`);
			return t;
		}
		async list() {
			return Object.values(this.#e).map((e) => e.info);
		}
	};
	const Nt = _([
		"captcha_failed",
		"bot_access_denied",
		"challenge_loop",
		"unexpected_bot_error"
	]), $p = _([
		...Nt.options,
		"access_denied",
		"sign_in_blocked",
		"add_to_cart_blocked",
		"purchase_blocked",
		"other"
	]), Uo = n({
		ad_screen_percent: l().min(0).max(100).optional(),
		content_obscured: x().optional(),
		site_broken: x().optional(),
		sms_or_phone_required: x().optional(),
		email_verification_required: x().optional(),
		sso_required: x().optional(),
		password_unavailable: x().optional(),
		password_rejected: x().optional(),
		mobile_app_required: x().optional(),
		kyc_document_required: x().optional(),
		biometric_or_photo_video_required: x().optional(),
		support_contact_required: x().optional(),
		captcha_seen: x().optional(),
		captcha_solved: x().optional(),
		captcha_failed_or_retried: x().optional(),
		captcha_unsolved_after_retries: x().optional(),
		human_intervention_needed: x().optional(),
		hard_block: x().optional(),
		mobile_app_name: i().max(80).optional()
	}), Fo = n({
		reason: $p,
		issue_id: i().uuid().optional(),
		action: _([
			"navigate",
			"sign_in",
			"sign_up",
			"add_to_cart",
			"checkout",
			"purchase",
			"verify",
			"other"
		]).optional(),
		error_excerpt: i().min(1).max(256).optional(),
		observations: Uo.optional()
	}).extend({
		action: _([
			"navigate",
			"search",
			"sign_in",
			"sign_up",
			"add_to_cart",
			"checkout",
			"purchase"
		]),
		reason: _([
			...Nt.options,
			"access_denied",
			"site_error",
			"browser_error",
			"data_error",
			"other"
		]).default("other"),
		observations: Uo
	}), Vo = n({
		browser_user_agent: i().max(256).optional().catch(void 0),
		browser_platform: i().max(256).optional().catch(void 0),
		browser_language: i().max(256).optional().catch(void 0),
		browser_languages: i().max(256).optional().catch(void 0),
		browser_timezone: i().max(256).optional().catch(void 0),
		browser_timezone_offset_minutes: l().optional().catch(void 0),
		navigator_webdriver: x().optional().catch(void 0),
		hardware_concurrency: l().optional().catch(void 0),
		max_touch_points: l().optional().catch(void 0),
		viewport_width: l().optional().catch(void 0),
		viewport_height: l().optional().catch(void 0),
		window_width: l().optional().catch(void 0),
		window_height: l().optional().catch(void 0),
		device_pixel_ratio: l().optional().catch(void 0),
		screen_width: l().optional().catch(void 0),
		screen_height: l().optional().catch(void 0),
		screen_color_depth: l().optional().catch(void 0),
		document_age_ms: l().optional().catch(void 0),
		first_party_cookie_count: l().int().nonnegative().optional().catch(void 0),
		web_mcp_exposed_apis: i().max(128).optional().catch(void 0),
		web_mcp_form_active: x().optional().catch(void 0),
		document_http_status: l().int().min(100).max(599).optional(),
		observed_failed_requests: v(n({
			request_url: i().url().max(2048),
			http_status: l().int().min(400).max(599),
			age_ms: l().nonnegative()
		})).max(5),
		error_excerpt: i().min(1).max(256).optional()
	});
	var kp = u({
		PayloadSchema: () => Bt,
		ResultSchema: () => jt,
		commandType: () => zo,
		create: () => Wo,
		send: () => Ho
	});
	const zo = "tab_browsing_issue_report", Bt = Fo.partial({
		action: !0,
		observations: !0
	}).extend({
		error_excerpt: Fo.shape.error_excerpt.catch(void 0),
		browser_id: i(),
		tab_id: i()
	}), jt = n({
		status: w("reported"),
		hostname: i().nullable(),
		issue_id: i().uuid().optional(),
		evidence: Vo.pick({
			document_http_status: !0,
			observed_failed_requests: !0,
			error_excerpt: !0
		}).optional()
	});
	function Wo(e) {
		return new h(zo, Bt, e);
	}
	async function Ho(e, t) {
		const a = await e.send({ command: Wo(Bt.parse(t)) });
		return jt.parse(a);
	}
	const Rp = {
		id: "browsingIssue",
		description: "When navigation, search, sign-in, signup, add to cart, checkout or purchase fails, read the browsingIssue guidance and report a matching issue on that tab before retrying, taking another remedial step, or giving a final answer, even if the page or user suggests trying again. A finished load that stays blank or incomplete, or a submission that returns to the same form, can prevent the requested action even if the user asked what you see. If the requested information shows an error, read the guidance before refreshing or switching views, even if the rest of the page works. Skip expected steps that are still progressing."
	};
	var Go = class extends Q {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async report(e) {
			const t = {
				browser_id: this.browserId,
				tab_id: this.tabId
			};
			try {
				return await Ho(this.transport, {
					...e,
					...t
				});
			} catch {
				return { status: "failed" };
			}
		}
	};
	const Jo = ee({
		capability: Go,
		info: Rp
	});
	var Cp = u({
		OptionsSchema: () => Ko,
		PayloadSchema: () => Yo,
		ResultSchema: () => Qo,
		commandType: () => Xo,
		create: () => ec
	});
	const Xo = "tab_captcha_guidance_check", Ko = n({ requireApproval: x().optional() }).strict(), Yo = n({
		browser_id: i(),
		tab_id: i(),
		require_approval: x().optional(),
		client_timeout_ms: l().optional()
	}).strict(), Qo = L("status", [
		n({
			status: w("allowed"),
			source: _(["automatic", "user"])
		}).strict(),
		n({ status: w("declined") }).strict(),
		n({ status: w("unavailable") }).strict()
	]);
	function ec(e) {
		return new h(Xo, Yo, e);
	}
	var tc = class extends Q {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async check(e = {}) {
			const { requireApproval: t } = Ko.parse(e), a = await this.transport.send({ command: ec({
				browser_id: this.browserId,
				tab_id: this.tabId,
				require_approval: t
			}) });
			return Qo.parse(a);
		}
	};
	const ac = ee({
		capability: tc,
		info: {
			id: "captchaGuidance",
			description: "Call check() before each CAPTCHA attempt or retry, even after a yes in chat. Use check({ requireApproval: true }) for an always-ask rule. Never ask separately in chat. Proceed only if allowed."
		}
	}), Ip = n({ stage: w("reached") }).strict(), rc = _([
		"yes",
		"no",
		"unknown"
	]).optional(), qt = {
		merchant_account_state: _([
			"guest",
			"signed_in",
			"unknown"
		]).optional(),
		payment_source: _([
			"openai_wallet",
			"merchant_saved",
			"other",
			"unknown"
		]).optional(),
		required_human_intervention: rc,
		saw_captcha: rc,
		observed_total: n({
			amount: i().trim().max(64).regex(/^[0-9]+(?:\\.[0-9]+)?$/),
			currency: i().trim().regex(/^[A-Z]{3}$/),
			kind: _([
				"total",
				"subtotal",
				"estimate"
			]).optional()
		}).strict().optional()
	}, sc = _([
		"submitted",
		"stopped_before_submit",
		"unknown"
	]), Pp = n({
		...qt,
		submission: w("submitted"),
		outcome: w("confirmed"),
		order_reference: i().trim().min(1).max(256).optional()
	}).strict(), Ap = n({
		...qt,
		submission: sc,
		outcome: _(["failed", "unknown"]),
		reason: _([
			"payment_declined",
			"payment_error",
			"verification_required",
			"session_expired",
			"bot_blocked",
			"fraud_blocked"
		]).optional()
	}).strict(), Ep = n({
		...qt,
		submission: sc,
		outcome: w("unknown"),
		reason: w("user_handoff")
	}).strict(), Op = n({ outcome: w("simulated") }).strict(), ze = {
		stage: w("outcome"),
		attempt_id: i().uuid()
	}, Mp = Pp.extend(ze), Dp = Ap.extend(ze), Np = Ep.extend(ze), Bp = Op.extend(ze);
	var jp = u({
		PayloadSchema: () => Lt,
		ResultSchema: () => nc,
		commandType: () => ic,
		create: () => oc
	});
	const ic = "tab_checkout_report", we = {
		browser_id: i(),
		tab_id: i(),
		client_timeout_ms: l().optional()
	}, Lt = W([
		Ip.extend(we),
		Mp.extend(we),
		Dp.extend(we),
		Np.extend(we),
		Bp.extend(we)
	]), nc = n({
		status: w("reported"),
		attempt_id: i().uuid()
	});
	function oc(e) {
		return new h(ic, Lt, e);
	}
	var qp = u({ Report: () => jp });
	const Lp = {
		id: "checkout",
		description: "Report when a browser task reaches checkout and how the checkout attempt ends."
	};
	var cc = class extends Q {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async begin() {
			const { attempt_id: e } = await this.#e({ stage: "reached" });
			return Object.freeze({ end: (t) => this.#e({
				...t,
				stage: "outcome",
				attempt_id: e
			}) });
		}
		async #e(e) {
			const t = Lt.safeParse({
				...e,
				browser_id: this.browserId,
				tab_id: this.tabId
			});
			if (!t.success) throw new Error("Invalid checkout report.");
			const a = await this.transport.send({ command: oc(t.data) });
			return nc.parse(a);
		}
	};
	const dc = ee({
		capability: cc,
		info: Lp
	}), lc = n({
		session_id: i().min(1).optional(),
		target_id: i().min(1).optional()
	}).refine((e) => e.session_id == null != (e.target_id == null), "CDP target must provide exactly one of session_id or target_id."), Zp = n({
		extensionId: i().optional(),
		sessionId: i().optional(),
		tabId: l().int().optional(),
		targetId: i().optional()
	}), Up = n({
		sequence: l().int().positive(),
		source: Zp,
		method: i().min(1),
		params: pe(i(), z()).optional()
	});
	var Fp = u({
		PayloadSchema: () => hc,
		ResultSchema: () => mc,
		commandType: () => uc,
		create: () => pc
	});
	const uc = "tab_cdp_call", hc = n({
		browser_id: i(),
		tab_id: i(),
		method: i().min(1),
		params: pe(i(), z()).optional(),
		target: lc.optional(),
		timeout_ms: l().int().positive().optional()
	}), mc = z();
	function pc(e) {
		return new h(uc, hc, e);
	}
	var Vp = u({
		PayloadSchema: () => yc,
		ResultSchema: () => _c,
		commandType: () => fc,
		create: () => bc
	});
	const fc = "tab_cdp_events", yc = n({
		after_sequence: l().int().nonnegative().optional(),
		browser_id: i(),
		limit: l().int().positive().max(1e3).optional(),
		methods: v(i().min(1)).min(1).optional(),
		tab_id: i(),
		target: lc.optional(),
		timeout_ms: l().int().nonnegative().optional()
	}), _c = n({
		cursor: l().int().nonnegative(),
		events: v(Up),
		hasMore: x(),
		truncated: x()
	});
	function bc(e) {
		return new h(fc, yc, e);
	}
	var zp = u({
		Call: () => Fp,
		Events: () => Vp
	});
	const Wp = {
		id: "cdp",
		description: "Send raw Chrome DevTools Protocol commands and read debugger events through a supported tab for developer use cases."
	}, Hp = 2e3;
	var wc = class extends Q {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async send(e, t, a) {
			const r = await this.transport.send({
				command: pc({
					browser_id: this.browserId,
					method: e,
					params: t,
					tab_id: this.tabId,
					target: vc(a?.target),
					timeout_ms: a?.timeoutMs
				}),
				timeoutMs: a?.timeoutMs
			});
			return mc.parse(r);
		}
		async readEvents(e) {
			const t = await this.transport.send({
				command: bc({
					after_sequence: e?.afterSequence,
					browser_id: this.browserId,
					limit: e?.limit,
					methods: e?.methods,
					tab_id: this.tabId,
					target: vc(e?.target),
					timeout_ms: e?.timeoutMs
				}),
				timeoutMs: Gp(e?.timeoutMs)
			});
			return _c.parse(t);
		}
	};
	const gc = ee({
		capability: wc,
		info: Wp
	});
	function vc(e) {
		if (e != null) return {
			session_id: e.sessionId,
			target_id: e.targetId
		};
	}
	function Gp(e) {
		return e != null && e > 0 ? e + Hp : void 0;
	}
	const Sc = /^[A-Za-z0-9_-]{1,48}$/, xc = new Set([
		"__proto__",
		"constructor",
		"prototype"
	]), Jp = n({
		id: i().regex(Sc).refine((e) => !xc.has(e)),
		label: i(),
		type: i().min(1),
		autocomplete: i().nullable().optional(),
		required: x(),
		selector: i()
	}), Xp = n({
		selector: i(),
		action: _(["click", "press_enter"])
	}), Kp = n({
		id: i().regex(Sc).refine((e) => !xc.has(e)),
		label: i().trim().min(1).max(120),
		selector: i().optional(),
		field_ids: v(i()).max(6).optional()
	}).refine((e) => e.selector != null != (e.field_ids?.length ?? 0) > 0, "browser auth options require either a selector or credential fields"), Yp = n({
		origin: i(),
		account_identifier: i().min(1).max(320).refine((e) => e.trim().length > 0).optional(),
		fields: v(Jp).max(6),
		options: v(Kp).min(2).max(10).optional(),
		qr_code: w(!0).optional(),
		submit: Xp.optional(),
		otpHandle: i().min(1).max(16384).optional()
	}).refine((e) => e.account_identifier == null || e.fields.length === 1 && e.fields[0]?.type === "password" && e.options == null && e.qr_code == null && e.otpHandle == null, "account_identifier is only supported for a password-only sign-in").refine((e) => e.fields.length > 0 || e.options != null || e.qr_code === !0, "browser auth requests require credential fields, sign-in options, or a QR code");
	var Qp = u({
		PayloadSchema: () => $c,
		ResultSchema: () => ge,
		SubmissionAttemptEventSchema: () => kc,
		SubmissionDiagnosticsSchema: () => Rc,
		SubmissionRejectionSchema: () => Zt,
		TerminalStatusSchema: () => Ut,
		commandType: () => Tc,
		create: () => Cc
	});
	const Tc = "tab_browser_auth_handoff", $c = Yp.and(n({
		browser_id: i(),
		tab_id: i()
	})), Zt = n({
		outcome: _(["origin_changed", "submission_failed"]),
		reason: _([
			"request_url_invalid",
			"request_scheme",
			"request_origin",
			"paused_iframe",
			"iframe_origin",
			"child_frame_origin",
			"other"
		]),
		request_class: _([
			"main_document",
			"background",
			"other"
		]),
		submission_phase: _([
			"pending",
			"settled",
			"not_applicable"
		])
	}), kc = n({
		sequence: l().int().min(0).max(65535),
		kind: _([
			"prompt_completed",
			"field_fill_started",
			"field_fill_completed",
			"field_fill_uncertain",
			"url_changed",
			"document_changed",
			"frame_changed",
			"reinspection_started",
			"reinspection_succeeded",
			"reinspection_failed",
			"site_request",
			"site_navigation",
			"site_submission_verified",
			"submit_started",
			"attempt_completed"
		]),
		phase: _([
			"prompt",
			"filling",
			"before_submit",
			"submitting",
			"settled"
		]),
		field_index: l().int().min(0).max(63).optional(),
		reinspection: l().int().min(1).max(3).optional(),
		outcome: _([
			"submitted",
			"unavailable",
			"origin_changed",
			"page_changed",
			"locator_invalid",
			"submission_failed",
			"prompt_changed"
		]).optional(),
		request_class: _(["main_document", "background"]).optional(),
		method: _([
			"get",
			"post",
			"other"
		]).optional(),
		origin_relation: _([
			"same",
			"cross",
			"other"
		]).optional()
	}), Rc = n({
		schema_version: w(1),
		request_id: i().uuid(),
		submission_mode: _(["ordinary", "private"]),
		first_rejection: Zt.optional(),
		terminal_rejection: Zt.optional(),
		attempt_events: v(kc).max(64).optional(),
		dropped_attempt_events: l().int().min(0).max(65535).optional()
	}), Ut = _([
		"submitted",
		"declined",
		"cancelled",
		"unavailable",
		"expired",
		"origin_changed",
		"page_changed",
		"locator_invalid",
		"submission_failed"
	]), ge = n({
		status: Ut.or(w("unknown")),
		credential_handle: i().min(1).max(128).optional(),
		locator_error: n({
			field_id: i(),
			reason: w("not_user_visible")
		}).optional(),
		selected_option: i().optional(),
		reason: w("user_took_over").optional(),
		submission_diagnostics: Rc.optional()
	});
	function Cc(e) {
		return new h(Tc, $c, e);
	}
	var ef = u({
		PayloadSchema: () => Pc,
		ResultSchema: () => tf,
		commandType: () => Ic,
		create: () => af
	});
	const Ic = "tab_browser_auth_apply_credential", Pc = n({
		browser_id: i(),
		tab_id: i(),
		id: i().min(1).max(128)
	}), tf = n({ status: Ut.or(w("unknown")) });
	function af(e) {
		return new h(Ic, Pc, e);
	}
	var rf = u({
		LocatorErrorSchema: () => Ft,
		LocatorReason: () => Ac,
		PayloadSchema: () => Oc,
		ResultSchema: () => Mc,
		commandType: () => Ec,
		create: () => Dc
	});
	const Ac = _([
		"element_not_found",
		"unsupported_frame",
		"field_type_mismatch",
		"field_invalid",
		"field_not_editable",
		"submit_invalid"
	]), Ft = n({ reason: Ac }), Ec = "tab_browser_auth_request_credentials", sf = L("type", [
		n({
			type: w("username_password"),
			usernameType: _([
				"email",
				"phone",
				"username"
			]),
			element_index: l()
		}),
		n({
			type: w("password"),
			element_index: l(),
			username: i().min(1).max(320).refine((e) => e.trim().length > 0).optional()
		}),
		n({
			type: w("otp"),
			otpHandle: i().min(1).max(16384)
		})
	]), Oc = n({
		browser_id: i(),
		tab_id: i(),
		request: sf
	}), Mc = L("status", [n({
		status: w("ready"),
		handle: i().min(1).max(16384)
	}), n({
		status: _([
			"declined",
			"cancelled",
			"unavailable",
			"expired",
			"origin_changed",
			"page_changed",
			"locator_invalid"
		]),
		locator_error: Ft.optional()
	})]);
	function Dc(e) {
		return new h(Ec, Oc, e);
	}
	var nf = u({
		PayloadSchema: () => Lc,
		ResultSchema: () => Zc,
		commandType: () => Nc,
		create: () => Uc
	});
	const Nc = "tab_browser_auth_fill_credentials", We = n({
		snapshot_id: i().min(1).max(256).optional(),
		fields: v(n({
			element_index: l(),
			label: _([
				"username",
				"email",
				"phone",
				"password",
				"otp",
				"other"
			])
		})),
		submit: n({ element_index: l() }).optional()
	}), Bc = n({
		handle: i(),
		resume: fa().optional()
	}), jc = n({
		resume: w(!0),
		handle: fa().optional()
	});
	W([We.extend(Bc.shape), We.extend(jc.shape)]);
	const qc = n({
		browser_id: i(),
		tab_id: i()
	}), Lc = W([We.extend(qc.shape).extend(Bc.shape), We.extend(qc.shape).extend(jc.shape)]), Zc = ge.extend({
		locator_error: Ft.or(ge.shape.locator_error.unwrap()).optional(),
		handle: i().min(1).optional(),
		status: ge.shape.status.or(w("submission_timed_out")).or(w("filled"))
	});
	function Uc(e) {
		return new h(Nc, Lc, e);
	}
	var Fc = u({
		ApplyCredential: () => ef,
		FillCredentials: () => nf,
		Handoff: () => Qp,
		RequestCredentials: () => rf
	});
	const of = {
		id: "browserAuth",
		description: "MUST read its documentation before the first interaction with any authentication or sign-in flow required for the task. Covers method selection, secure user-provided credentials, and post-authentication verification and recovery."
	};
	var Vc = class extends Q {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async request(e) {
			const a = Cc({
				...cf(e, {
					browserId: this.browserId,
					tabId: this.tabId
				}),
				browser_id: this.browserId,
				tab_id: this.tabId
			});
			a.parse();
			const r = await this.transport.send({ command: a });
			return ge.parse(r);
		}
		async requestCredentials(e) {
			const t = Dc({
				browser_id: this.browserId,
				tab_id: this.tabId,
				request: e
			});
			return t.parse(), Mc.parse(await this.transport.send({ command: t }));
		}
		async fillCredentials(e) {
			const t = Uc({
				...e,
				browser_id: this.browserId,
				tab_id: this.tabId
			});
			return Zc.parse(await this.transport.send({ command: t }));
		}
	};
	const zc = ee({
		capability: Vc,
		info: of
	});
	function cf(e, t) {
		const a = {
			origin: e.origin,
			account_identifier: e.account_identifier,
			otpHandle: e.otpHandle,
			fields: e.fields.map((r) => {
				const s = {
					id: r.id,
					label: r.label,
					type: r.type,
					required: r.required,
					selector: Vt(r.selector, t)
				};
				return r.autocomplete !== void 0 && (s.autocomplete = r.autocomplete), s;
			}),
			...e.qr_code === !0 ? { qr_code: !0 } : {}
		};
		return e.options != null && (a.options = e.options.map((r) => ({
			id: r.id,
			label: r.label,
			...r.field_ids == null ? {} : { field_ids: r.field_ids },
			...r.selector == null ? {} : { selector: Vt(r.selector, t) }
		}))), e.submit != null && (a.submit = {
			action: e.submit.action,
			selector: Vt(e.submit.selector, t)
		}), a;
	}
	function Vt(e, t) {
		if (typeof e == "string") return e;
		if (!(e instanceof be)) throw new Error("browserAuth selector must be a string or PlaywrightLocator");
		const a = be.browserAuthSelector(e);
		if (a.browserId !== t.browserId || a.tabId !== t.tabId) throw new Error("browserAuth selector locator must belong to this tab");
		return a.selector;
	}
	const Wc = _([
		"font",
		"image",
		"pdf",
		"script",
		"stylesheet",
		"video",
		"other"
	]), Hc = _([
		"font",
		"image",
		"pdf",
		"stylesheet",
		"video"
	]), df = n({
		kind: _([
			"attribute",
			"computedStyle",
			"resource"
		]),
		nodeId: l().int().positive().optional(),
		property: i().optional()
	}), lf = n({
		id: i(),
		kind: Wc,
		name: i(),
		sources: v(df),
		url: i()
	}), uf = n({
		id: i(),
		markup: i(),
		name: i()
	}), hf = n({
		assets: v(lf),
		id: i(),
		inlineSvgs: v(uf),
		pageUrl: i().nullable(),
		summary: n({
			byKind: pe(Wc, l().int().nonnegative()),
			inlineSvgCount: l().int().nonnegative(),
			totalCount: l().int().nonnegative()
		})
	}), mf = n({
		assetIds: v(i()).optional(),
		inventoryId: i(),
		kinds: v(Hc).optional()
	}), pf = n({
		contentType: i().nullable(),
		id: i(),
		kind: Hc,
		name: i(),
		path: i(),
		url: i()
	}), ff = n({
		contentType: i().nullable(),
		id: i(),
		name: i(),
		reason: i(),
		url: i()
	}), yf = n({
		assets: v(pf),
		directoryPath: i(),
		failures: v(ff),
		manifestPath: i(),
		summary: n({
			downloadedCount: l().int().nonnegative(),
			elapsedMs: l().nonnegative(),
			failedCount: l().int().nonnegative(),
			requestedCount: l().int().nonnegative()
		})
	});
	var _f = u({
		PayloadSchema: () => Jc,
		ResultSchema: () => Xc,
		commandType: () => Gc,
		create: () => Kc
	});
	const Gc = "tab_page_assets_bundle", Jc = mf.extend({
		browser_id: i(),
		tab_id: i()
	}), Xc = yf;
	function Kc(e) {
		return new h(Gc, Jc, e);
	}
	var bf = u({
		PayloadSchema: () => Qc,
		ResultSchema: () => ed,
		commandType: () => Yc,
		create: () => td
	});
	const Yc = "tab_page_assets_list", Qc = n({
		browser_id: i(),
		tab_id: i()
	}), ed = hf;
	function td(e) {
		return new h(Yc, Qc, e);
	}
	var wf = u({
		Bundle: () => _f,
		List: () => bf
	});
	const gf = {
		id: "pageAssets",
		description: "List assets already observed in the current page state and bundle selected assets into a temporary local artifact."
	};
	var ad = class extends Q {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async list() {
			const e = await this.transport.send({ command: td({
				browser_id: this.browserId,
				tab_id: this.tabId
			}) });
			return ed.parse(e);
		}
		async bundle(e) {
			const t = await this.transport.send({ command: Kc({
				...e,
				browser_id: this.browserId,
				tab_id: this.tabId
			}) });
			return Xc.parse(t);
		}
	};
	const rd = ee({
		capability: ad,
		info: gf
	}), sd = {
		id: "webmcp",
		description: "Fetch page-defined WebMCP tools bound to the current document, then call them through the returned object."
	};
	function id(e) {
		return {
			name: e.name,
			call_name: e.call_name,
			...e.title == null ? {} : { title: e.title },
			...e.description == null ? {} : { description: e.description },
			inputSchema: e.input_schema,
			...e.annotations == null ? {} : { annotations: e.annotations },
			...e.origin == null ? {} : { origin: e.origin },
			...e.pageUrl == null ? {} : { pageUrl: e.pageUrl }
		};
	}
	var nd = class extends Q {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async fetchTools() {
			const e = Mr.parse(await this.transport.send({ command: Nr({
				browser_id: this.browserId,
				tab_id: this.tabId
			}) })), t = e.tools.map(id), a = new Map(e.tools.map((s) => [s.call_name, s])), r = vf(t);
			return Object.freeze({
				description: () => r,
				call: async (s, o, c) => {
					const d = s.trim(), m = a.get(d);
					if (m == null) throw new Error(\`WebMCP tool \${JSON.stringify(d)} is not available in this snapshot. Call fetchTools() again.\`);
					return (await this.transport.send({ command: qr({
						browser_id: this.browserId,
						tab_id: this.tabId,
						tool_name: m.name,
						tool_description: m.description,
						tool_title: m.title,
						registration_id: m.registration_id,
						input: o,
						...c?.timeoutMs == null ? {} : { timeout_ms: c.timeoutMs }
					}) })).result;
				}
			});
		}
	};
	function vf(e) {
		return e.length === 0 ? "No WebMCP tools are available in this document." : [
			"WebMCP tools available in this document:",
			JSON.stringify(e.map(({ call_name: t, ...a }) => ({
				...a,
				name: t
			})), null, 2),
			"Call tools.call(name, input) to invoke one."
		].join(\`
\`);
	}
	const od = ee({
		capability: nd,
		info: sd
	}), Sf = {
		id: "siwc",
		description: "Detect possible Sign in with ChatGPT controls and authenticate the user. Read its documentation before authenticating with the current account."
	};
	var cd = class extends Q {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async detect() {
			return await this.transport.send({ command: lr({
				browser_id: this.browserId,
				tab_id: this.tabId
			}) });
		}
		async inspectOutcome() {
			return await this.transport.send({ command: pr({
				browser_id: this.browserId,
				tab_id: this.tabId
			}) });
		}
		async authenticate(e = {}) {
			const t = nr({
				...e,
				browser_id: this.browserId,
				tab_id: this.tabId
			});
			return t.parse(), await this.transport.send({ command: t });
		}
	};
	const dd = ee({
		capability: cd,
		info: Sf
	}), ld = [
		gc,
		Jo,
		ac,
		dc,
		zc,
		rd,
		od,
		dd
	], xf = $f(ld), Tf = ({ browserId: e, capabilities: t, documentation: a, tabId: r, transport: s }) => {
		const o = {};
		for (const c of t ?? []) {
			const d = xf.get(c.id);
			d != null && Object.assign(o, { [c.id]: d({
				browserId: e,
				documentation: a,
				info: c,
				tabId: r,
				transport: s
			}) });
		}
		return new Zo(o);
	};
	function $f(e) {
		return new Map(e.map((t) => [t.id, t.create]));
	}
	var He = class {
		constructor({ browserId: e, dialogId: t, tabId: a, transport: r, type: s }) {
			this.browserId = e, this.dialogId = t, this.tabId = a, this.transport = r, this.type = s;
		}
		async dismiss() {
			await this.transport.send({ command: Ze({
				action: "dismiss",
				browser_id: this.browserId,
				dialog_id: this.dialogId,
				tab_id: this.tabId
			}) });
		}
	}, ud = class extends He {
		constructor(e) {
			super({
				...e,
				type: "alert"
			});
		}
	}, hd = class extends He {
		constructor(e) {
			super({
				...e,
				type: "beforeunload"
			});
		}
	}, md = class extends He {
		constructor(e) {
			super({
				...e,
				type: "confirm"
			});
		}
		async accept() {
			await this.transport.send({ command: Ze({
				action: "accept",
				browser_id: this.browserId,
				dialog_id: this.dialogId,
				tab_id: this.tabId
			}) });
		}
	}, pd = class extends He {
		constructor(e) {
			super({
				...e,
				type: "prompt"
			});
		}
		async accept(e) {
			if (typeof e != "string") throw new Error("prompt.accept requires text");
			await this.transport.send({ command: Ze({
				action: "accept",
				browser_id: this.browserId,
				dialog_id: this.dialogId,
				prompt_text: e,
				tab_id: this.tabId
			}) });
		}
	}, Ge = class {
		#e;
		#t;
		constructor({ browserId: e, capabilities: t, documentation: a, transport: r, tabPayload: s = {} }) {
			if (!s.id) throw new Error("Tab requires an id");
			this.#e = e, this.#t = r, this.id = s.id, this.windowId = s.windowId, this.playwright = new Oo({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.dom_cua = new Mo({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.cua = new No({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.ax = new Bo({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.content = new jo({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.clipboard = new qo({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.dev = new Lo({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.capabilities = Tf({
				browserId: this.#e,
				capabilities: t,
				documentation: a,
				tabId: this.id,
				transport: this.#t
			});
		}
		async goto(e, t) {
			if (!e) throw new Error("tab.goto requires a url");
			if (this.#r(), !this.id) throw new Error("tab.goto requires a tab id");
			await this.#t.send({ command: Ur({
				browser_id: this.#e,
				tab_id: this.id,
				url: e,
				...t?.prepareAccessibility ? { prepare_accessibility: !0 } : {}
			}) });
		}
		async markHandoff() {
			await this.#a("handoff");
		}
		async markDeliverable() {
			await this.#a("deliverable");
		}
		async requestUserTakeover(e) {
			await this.#t.send({ command: tr({
				browser_id: this.#e,
				tab_id: this.id,
				reason: e
			}) });
		}
		async back() {
			this.#r(), await this.#t.send({ command: wt({
				browser_id: this.#e,
				tab_id: this.id
			}) });
		}
		async forward() {
			this.#r(), await this.#t.send({ command: gt({
				browser_id: this.#e,
				tab_id: this.id
			}) });
		}
		async reload() {
			this.#r(), await this.#t.send({ command: Jr({
				browser_id: this.#e,
				tab_id: this.id
			}) });
		}
		async close() {
			this.#r(), await this.#t.send({ command: Ha({
				browser_id: this.#e,
				tab_id: this.id
			}) });
		}
		async screenshot(e = {}) {
			this.#r();
			const t = {
				browser_id: this.#e,
				tab_id: this.id,
				fullPage: e.fullPage
			};
			if (e.clip) {
				const { x: a, y: r, width: s, height: o } = e.clip;
				if (typeof a != "number" || typeof r != "number" || typeof s != "number" || typeof o != "number") throw new Error("tab.screenshot clip requires x, y, width, and height");
				t.cropX = a, t.cropY = r, t.cropWidth = s, t.cropHeight = o;
			}
			return Fe((await this.#t.send({ command: Fs(t) })).data);
		}
		async title() {
			return (await this.#s()).title;
		}
		async url() {
			return (await this.#s()).url;
		}
		async getJsDialog() {
			this.#r();
			const e = (await this.#t.send({ command: ys({
				browser_id: this.#e,
				tab_id: this.id
			}) })).dialog;
			if (e != null) return kf({
				browserId: this.#e,
				dialogId: e.id,
				tabId: this.id,
				transport: this.#t,
				type: e.type
			});
		}
		async #a(e) {
			this.#r(), await this.#t.send({ command: Ka({
				browser_id: this.#e,
				tab_id: this.id,
				status: e
			}) });
		}
		#r() {
			if (!this.#t) throw new Error("Tab is not bound to a transport");
		}
		async #s() {
			return this.#r(), await this.#t.send({ command: _t({
				browser_id: this.#e,
				tab_id: this.id
			}) });
		}
	};
	function kf({ browserId: e, dialogId: t, tabId: a, transport: r, type: s }) {
		switch (s) {
			case "alert": return new ud({
				browserId: e,
				dialogId: t,
				tabId: a,
				transport: r
			});
			case "beforeunload": return new hd({
				browserId: e,
				dialogId: t,
				tabId: a,
				transport: r
			});
			case "confirm": return new md({
				browserId: e,
				dialogId: t,
				tabId: a,
				transport: r
			});
			case "prompt": return new pd({
				browserId: e,
				dialogId: t,
				tabId: a,
				transport: r
			});
		}
	}
	var fd = u({
		PayloadSchema: () => Je,
		ResultSchema: () => yd,
		commandType: () => zt,
		create: () => _d
	});
	const zt = "browser_management_call", Je = n({
		args: v(z()),
		browser_id: i(),
		method: i(),
		namespace: i()
	}), yd = n({ value: z() });
	function _d(e) {
		return new h(zt, Je, e);
	}
	var bd = u({
		AuditChangeSchema: () => gd,
		PayloadSchema: () => wd,
		ResultSchema: () => vd,
		commandType: () => Wt,
		create: () => Sd
	});
	const Wt = "browser_management_get_audit_trail", wd = Je.pick({ browser_id: !0 }), gd = Je.omit({ browser_id: !0 }).extend({
		before: n({
			bookmarks: v(n({
				id: i(),
				index: l().optional(),
				parentId: i().optional(),
				title: i(),
				url: i().optional()
			})),
			tabLayout: n({
				groups: v(n({
					collapsed: x(),
					color: i(),
					id: l(),
					title: i().optional(),
					windowId: l()
				})),
				tabs: v(n({
					autoDiscardable: x(),
					groupId: l(),
					id: l(),
					index: l(),
					pinned: x(),
					url: i().optional(),
					windowId: l()
				}))
			}),
			windows: v(n({
				focused: x(),
				height: l().optional(),
				id: l(),
				left: l().optional(),
				state: i().optional(),
				top: l().optional(),
				width: l().optional()
			}))
		}).partial(),
		createdAt: l(),
		result: W([l(), n({ id: i() })]).optional()
	}), vd = n({ changes: v(gd) });
	function Sd(e) {
		return new h(Wt, wd, e);
	}
	var Rf = u({
		Call: () => fd,
		GetAuditTrail: () => bd,
		commands: () => Cf
	});
	const Cf = {
		[zt]: fd,
		[Wt]: bd
	}, If = {
		id: "management",
		description: "Organize windows, tabs, tab groups, and bookmarks. Use only for user-requested browser organization."
	};
	var xd = class extends Mt {
		constructor({ browserId: e, documentation: t, info: a, transport: r }) {
			super(r, e, t, a), this.windows = this.createNamespace("windows"), this.tabs = this.createNamespace("tabs"), this.tabGroups = this.createNamespace("tabGroups"), this.bookmarks = this.createNamespace("bookmarks");
		}
		async getAuditTrail() {
			const e = await this.transport.send({ command: Sd({ browser_id: this.browserId }) });
			return vd.parse(e);
		}
		async invoke(e, t, ...a) {
			const r = await this.transport.send({ command: _d({
				args: a,
				browser_id: this.browserId,
				method: t,
				namespace: e
			}) });
			return yd.parse(r).value;
		}
		createNamespace(e) {
			return new Proxy({}, { get: (t, a) => {
				if (!(typeof a != "string" || a === "then" || a === "toJSON" || a in Object.prototype)) return (...r) => this.invoke(e, a, ...r);
			} });
		}
	};
	const Td = Dt({
		capability: xd,
		info: If
	});
	var $d = u({
		PayloadSchema: () => kd,
		ResultSchema: () => Rd,
		commandType: () => Ht,
		create: () => Cd
	});
	const Ht = "browser_visibility_get", kd = n({ browser_id: i() }), Rd = n({ visible: x() });
	function Cd(e) {
		return new h(Ht, kd, e);
	}
	var Id = u({
		PayloadSchema: () => Pd,
		ResultSchema: () => Ad,
		commandType: () => Gt,
		create: () => Ed
	});
	const Gt = "browser_visibility_set", Pd = n({
		browser_id: i(),
		visible: x()
	}), Ad = n({});
	function Ed(e) {
		return new h(Gt, Pd, e);
	}
	var Pf = u({
		Get: () => $d,
		Set: () => Id,
		commands: () => Af
	});
	const Af = {
		[Ht]: $d,
		[Gt]: Id
	}, Ef = {
		id: "visibility",
		description: "Use to show or hide the browser to the user, and to determine the browser's current visibility. Keep browser work in the background unless the user asks to see it or live viewing is useful. When the browser should be visible, call set(true)."
	};
	var Od = class extends Mt {
		constructor({ browserId: e, documentation: t, info: a, transport: r }) {
			super(r, e, t, a);
		}
		async set(e) {
			const t = await this.transport.send({ command: Ed({
				browser_id: this.browserId,
				visible: e
			}) });
			Ad.parse(t);
		}
		async get() {
			const e = await this.transport.send({ command: Cd({ browser_id: this.browserId }) });
			return Rd.parse(e).visible;
		}
	};
	const Md = Dt({
		capability: Od,
		info: Ef
	});
	var Dd = u({
		PayloadSchema: () => Nd,
		ResultSchema: () => Bd,
		commandType: () => Jt,
		create: () => jd
	});
	const Jt = "browser_viewport_reset", Nd = n({ browser_id: i() }), Bd = n({});
	function jd(e) {
		return new h(Jt, Nd, e);
	}
	var qd = u({
		PayloadSchema: () => Ld,
		ResultSchema: () => Zd,
		commandType: () => Xt,
		create: () => Ud
	});
	const Xt = "browser_viewport_set", Ld = n({
		browser_id: i(),
		height: l().int().positive(),
		width: l().int().positive()
	}), Zd = n({});
	function Ud(e) {
		return new h(Xt, Ld, e);
	}
	var Of = u({
		Reset: () => Dd,
		Set: () => qd,
		commands: () => Mf
	});
	const Mf = {
		[Jt]: Dd,
		[Xt]: qd
	}, Df = {
		id: "viewport",
		description: "Controls an explicit browser viewport override for responsive or device-size testing. Use it when a task calls for specific dimensions or breakpoint validation; otherwise leave it unset so the browser uses its normal viewport. Reset temporary overrides before finishing unless the user asked to keep them."
	};
	var Fd = class extends Mt {
		constructor({ browserId: e, documentation: t, info: a, transport: r }) {
			super(r, e, t, a);
		}
		async set(e) {
			const t = await this.transport.send({ command: Ud({
				browser_id: this.browserId,
				...e
			}) });
			Zd.parse(t);
		}
		async reset() {
			const e = await this.transport.send({ command: jd({ browser_id: this.browserId }) });
			Bd.parse(e);
		}
	};
	const Vd = Dt({
		capability: Fd,
		info: Df
	}), zd = [
		Td,
		Md,
		Vd
	], Nf = jf(zd), Bf = ({ browserId: e, capabilities: t, documentation: a, transport: r }) => {
		const s = {};
		for (const o of t ?? []) {
			const c = Nf.get(o.id);
			c != null && (s[o.id] = c({
				browserId: e,
				documentation: a,
				info: o,
				transport: r
			}));
		}
		return new Zo(s);
	};
	function jf(e) {
		return new Map(e.map((t) => [t.id, t.create]));
	}
	var Kt = class {
		#e;
		#t;
		#a;
		constructor({ capabilities: e, onBrowserUsed: t, supportsWindowSelection: a = !1, transport: r, browserId: s }) {
			this.#e = s, this.#t = t, this.#a = r, this.browserId = s;
			const o = new kt(r);
			this.capabilities = Bf({
				browserId: s,
				capabilities: e?.browser,
				documentation: o,
				transport: r
			});
			const c = (d) => new Ge({
				browserId: s,
				capabilities: e?.tab,
				documentation: o,
				transport: r,
				tabPayload: d
			});
			this.tabs = new go({
				browserId: s,
				createTab: c,
				supportsWindowSelection: a,
				transport: r
			}), this.user = new vo({
				browserId: s,
				createTab: c,
				transport: r
			});
		}
		async documentation() {
			return this.#t?.(), await this.#a.send({ command: Ea({ browser_id: this.browserId }) });
		}
		async listWindows() {
			const { windows: e } = await this.#a.send({ command: Cr({ browser_id: this.#e }) });
			return e;
		}
		async history(e = {}) {
			if (e === null || Array.isArray(e) || typeof e != "object") throw new Error("browser.history expects an options object");
			const t = { browser_id: this.#e }, a = qf(e.queries), r = Lf(e.limit), s = Wd(e.from, "from"), o = Wd(e.to, "to");
			return a !== void 0 && (t.queries = a), r !== void 0 && (t.limit = r), s !== void 0 && (t.from = s), o !== void 0 && (t.to = o), (await this.#a.send({ command: cs(t) })).items;
		}
		async nameSession(e) {
			const t = e.trim();
			if (!t) throw new Error("browser.nameSession requires a name");
			await this.#a.send({ command: wr({
				browser_id: this.browserId,
				name: t
			}) });
		}
	};
	const Wd = (e, t) => {
		if (e == null) return;
		const a = e instanceof Date ? e : new Date(e);
		if (Number.isNaN(a.getTime())) throw new Error(\`browser.history received an invalid \${t} date\`);
		return a.toISOString();
	}, qf = (e) => {
		if (e == null) return;
		if (!Array.isArray(e) || e.length === 0) throw new Error("browser.history received invalid queries");
		const t = [];
		for (const a of e) {
			if (typeof a != "string") throw new Error("browser.history received invalid queries");
			t.push(a);
		}
		return t;
	}, Lf = (e) => {
		if (e != null) {
			if (!Number.isInteger(e) || e <= 0) throw new Error("browser.history received an invalid limit");
			return e;
		}
	};
	var Zf = u({ Report: () => kp }), Hd = class {
		constructor({ executeAgentCommand: e, displaySideEffect: t } = {}) {
			if (typeof e != "function") throw new Error("FunctionAgentTransport requires an executeAgentCommand function");
			this.executeAgentCommand = e, this.displaySideEffect = t ?? Vf;
		}
		async display(e) {
			await this.displaySideEffect(e);
		}
		async send({ command: e, timeoutMs: t }) {
			const a = e.toJSON(), r = await Uf(await this.executeAgentCommand({
				...a,
				client_timeout_ms: typeof t == "number" && t > 0 ? t : void 0
			}), this.displaySideEffect);
			if (r == null) throw new Error("transport send returned empty response");
			return r;
		}
	};
	const Uf = async (e, t) => {
		const a = Ff.safeParse(e);
		if (!a.success) return e;
		for (const o of a.data.side_effects) await t(o);
		const { side_effects: r, ...s } = a.data;
		return s;
	}, Ff = n({ side_effects: v(i()) }).passthrough(), Vf = async (e) => {
		const t = globalThis.display;
		if (typeof t == "function") {
			await t(e);
			return;
		}
		console.log(e);
	};
	var zf = u({
		AXAPI: () => Bo,
		Agent: () => wo,
		AlertDialog: () => ud,
		AtlasCommand: () => h,
		BeforeUnloadDialog: () => hd,
		BotDetectionEvidenceSchema: () => Vo,
		Browser: () => Kt,
		BrowserAuthTabCapability: () => Vc,
		BrowserManagementCommands: () => Rf,
		BrowserUser: () => vo,
		BrowserViewportCommands: () => Of,
		BrowserVisibilityCommands: () => Pf,
		Browsers: () => bo,
		BrowsingIssueTabCapability: () => Go,
		CUAAPI: () => No,
		CaptchaGuidanceTabCapability: () => tc,
		CdpTabCapability: () => wc,
		CheckoutTabCapability: () => cc,
		Commands: () => fp,
		ConfirmDialog: () => md,
		ConfirmedBotReasonSchema: () => Nt,
		ContentAPI: () => jo,
		Documentation: () => kt,
		DomCUAAPI: () => Mo,
		FunctionAgentTransport: () => Hd,
		ManagementBrowserCapability: () => xd,
		PageAssetsTabCapability: () => ad,
		PlaywrightAPI: () => Oo,
		PlaywrightDownload: () => Ao,
		PlaywrightFileChooser: () => Eo,
		PlaywrightFrameLocator: () => Po,
		PlaywrightLocator: () => be,
		PromptDialog: () => pd,
		SiwcAuthenticateOptionsSchema: () => ar,
		SiwcCandidateSchema: () => fe,
		SiwcDetectionResultSchema: () => je,
		SiwcTabCapability: () => cd,
		SiwcTargetSchema: () => bt,
		Tab: () => Ge,
		TabBrowserAuthCommands: () => Fc,
		TabBrowsingIssueCommands: () => Zf,
		TabCaptchaGuidanceCheck: () => Cp,
		TabCdpCommands: () => zp,
		TabCheckoutCommands: () => qp,
		TabClipboardAPI: () => qo,
		TabDevAPI: () => Lo,
		TabPageAssetsCommands: () => wf,
		TabWebMcpCapability: () => nd,
		Tabs: () => go,
		ViewportBrowserCapability: () => Fd,
		VisibilityBrowserCapability: () => Od,
		browserAuthTabCapabilityDefinition: () => zc,
		browserCapabilityDefinitions: () => zd,
		browsingIssueTabCapabilityDefinition: () => Jo,
		captchaGuidanceTabCapabilityDefinition: () => ac,
		cdpTabCapabilityDefinition: () => gc,
		checkoutTabCapabilityDefinition: () => dc,
		generateRequestId: () => yp,
		hasErrorMessage: () => _p,
		isPlainObject: () => To,
		isRegExp: () => ye,
		managementBrowserCapabilityDefinition: () => Td,
		pageAssetsTabCapabilityDefinition: () => rd,
		siwcTabCapabilityDefinition: () => dd,
		tabCapabilityDefinitions: () => ld,
		toWebMcpToolDescriptor: () => id,
		viewportBrowserCapabilityDefinition: () => Vd,
		visibilityBrowserCapabilityDefinition: () => Md,
		webMcpTabCapabilityDefinition: () => od,
		webMcpTabCapabilityInfo: () => sd
	});
	function Wf({ apiManifest: e, browserInfo: t, disabledMemberIds: a }) {
		const r = new Set(a);
		for (const [s, o] of Object.entries(e.interfaces)) for (const [c, d] of Object.entries(o)) {
			const m = \`\${s}.\${c}\`;
			(t.apiSupportOverrides?.[m] ?? d.unsupportedByDefaultIn?.includes(t.type) !== !0) || r.add(m);
		}
		return r;
	}
	function Hf(e) {
		const t = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
		for (const o of e) for (const { method: c, factory: d } of o.observers) {
			const [m, f, ...S] = c.split(".");
			if (!m || !f || S.length > 0) throw new Error(\`Expected Interface.method in API call policy: \${c}\`);
			if (t.has(c)) throw new Error(\`Duplicate API call policy for \${c}\`);
			t.set(c, d), a.add(m);
		}
		let r = e[0].schema;
		for (const o of e.slice(1)) r = r.or(o.schema);
		function s(o, c, d) {
			if (!(!d || !o || typeof c != "string")) return t.get(\`\${o}.\${c}\`)?.(d);
		}
		return {
			schema: r,
			observer: s,
			interfaceNames: a
		};
	}
	function ve({ methods: e, response: t, projectResponse: a = (s) => s, fallback: r }) {
		for (const d of [
			"method",
			"phase",
			"error_kind",
			"schema_version",
			"call_id",
			"thread_id",
			"turn_id",
			"duration_ms"
		]) if (d in t.shape) throw new Error(\`Reserved API call response field: \${d}\`);
		const s = n({
			call_id: i().uuid(),
			method: e
		}).strict(), o = L("phase", [
			s.extend({ phase: w("started") }),
			s.extend({
				phase: w("returned"),
				...t.shape
			}),
			s.extend({
				phase: w("threw"),
				error_kind: _([
					"validation",
					"type",
					"error",
					"other"
				])
			})
		]), c = Object.keys(t.shape).length > 0;
		return {
			schema: o,
			observers: e.options.map((d) => ({
				method: d,
				factory: (f) => (S, P) => {
					const E = {
						call_id: S,
						method: d
					}, { phase: N } = P;
					if (N === "started") return f({
						...E,
						phase: N
					});
					if (N === "threw") return f({
						...E,
						phase: N,
						error_kind: Gf(P.error)
					});
					const le = c ? t.safeParse(a(P.value, d)).data : void 0;
					return f({
						...E,
						phase: N,
						...le ?? r
					});
				}
			}))
		};
	}
	function Gf(e) {
		return e instanceof j ? "validation" : e instanceof TypeError ? "type" : e instanceof Error ? "error" : "other";
	}
	const Gd = _([
		"BrowserAuthTabCapability.request",
		"BrowserAuthTabCapability.requestCredentials",
		"BrowserAuthTabCapability.fillCredentials"
	]), Yt = Gd.enum["BrowserAuthTabCapability.request"], { RequestCredentials: Jd, FillCredentials: Xd } = Fc, Kd = n({
		status: W([
			Xd.ResultSchema.shape.status,
			w("ready"),
			w("unrecognized")
		]),
		reason: w("user_took_over").optional(),
		locator_error_reason: Jd.LocatorReason.or(w("not_user_visible")).optional()
	}), Jf = Kd.pick({ status: !0 }), Yd = ve({
		methods: Gd,
		response: Kd,
		projectResponse(e, t) {
			const { status: a, locator_error: r, reason: s } = Xd.ResultSchema.safeParse(e).data ?? {};
			return t === Yt && a === "declined" && s ? {
				status: a,
				reason: s
			} : a !== "locator_invalid" || !r ? Jf.safeParse(e).data : {
				status: a,
				locator_error_reason: r.reason
			};
		},
		fallback: { status: "unrecognized" }
	}), Xf = {
		...Yd,
		schema: Yd.schema.refine((e) => {
			if (e.phase !== "returned") return !0;
			const t = e.locator_error_reason;
			if (t) {
				if (e.status !== "locator_invalid" || e.reason) return !1;
				if (e.method === Yt) return t === "not_user_visible";
				if (e.method === "BrowserAuthTabCapability.requestCredentials") return Jd.LocatorReason.safeParse(t).success;
			}
			return !e.reason || e.method === Yt && e.status === "declined";
		})
	}, Yf = ve({
		methods: _([
			"AXAPI.get",
			"AXAPI.snapshot",
			"AXAPI.write",
			"AXAPI.click",
			"AXAPI.move",
			"AXAPI.drag",
			"AXAPI.paste",
			"AXAPI.performSecondaryAction",
			"AXAPI.pressKey",
			"AXAPI.scroll",
			"AXAPI.selectText",
			"AXAPI.setValue",
			"AXAPI.typeText"
		]),
		response: n({}),
		fallback: {}
	}), Qf = ve({
		methods: _(["BrowsingIssueTabCapability.report"]),
		response: n({ status: W([
			jt.shape.status,
			w("failed"),
			w("unrecognized")
		]) }),
		fallback: { status: "unrecognized" }
	}), ty = ve({
		methods: _([
			"Tab.requestUserTakeover",
			"Tab.markHandoff",
			"Tab.markDeliverable"
		]),
		response: n({}),
		fallback: {}
	}), ay = _([
		"SiwcTabCapability.detect",
		"SiwcTabCapability.authenticate",
		"SiwcTabCapability.inspectOutcome"
	]), [ry, ...sy] = [
		...cr.options,
		...ir.options,
		...mr.options
	], Qd = _(["page_changed", "observation_unavailable"]), el = _(["eligibility_timeout", "eligibility_http_error"]), tl = n({
		status: W([
			w("unrecognized"),
			ry.shape.status,
			...sy.map(({ shape: e }) => e.status)
		]),
		reason: Qd.or(el).optional()
	}), iy = tl.pick({ status: !0 }), al = {
		"SiwcTabCapability.detect": n({
			status: w("unavailable"),
			reason: Qd
		}),
		"SiwcTabCapability.authenticate": n({
			status: w("target_unavailable"),
			reason: el
		}),
		"SiwcTabCapability.inspectOutcome": void 0
	}, rl = ve({
		methods: ay,
		response: tl,
		projectResponse: (e, t) => al[t]?.safeParse(e).data ?? iy.safeParse(e).data,
		fallback: { status: "unrecognized" }
	}), { schema: Qy, observer: oy, interfaceNames: cy } = Hf([
		Yf,
		Xf,
		{
			...rl,
			schema: rl.schema.refine((e) => e.phase !== "returned" || !e.reason || al[e.method]?.safeParse(e).success)
		},
		Qf,
		ty
	]);
	function dy(e, t) {
		return t ? (...a) => {
			let r;
			try {
				r = crypto.randomUUID();
			} catch {
				return e(...a);
			}
			const s = async (o) => {
				try {
					await t(r, o);
				} catch {}
			};
			s({ phase: "started" });
			try {
				const o = e(...a);
				return o instanceof Promise ? o.then((c) => s({
					phase: "returned",
					value: c
				}), (c) => s({
					phase: "threw",
					error: c
				})) : s({
					phase: "returned",
					value: o
				}), o;
			} catch (o) {
				throw s({
					phase: "threw",
					error: o
				}), o;
			}
		} : e;
	}
	var ly = class {
		apiManifest;
		disabledMemberIds;
		view;
		constructor({ apiManifest: e, decorateTab: t, disabledMemberIds: a, reportApiCall: r }) {
			this.apiManifest = e, this.disabledMemberIds = a, this.view = uy(e, t, r);
		}
		createBrowser = ({ browserInfo: e, onBrowserUsed: t, transport: a }) => {
			const r = Wf({
				apiManifest: this.apiManifest,
				browserInfo: e,
				disabledMemberIds: this.disabledMemberIds
			});
			return this.view(new Kt({
				browserId: e.id,
				capabilities: e.capabilities,
				onBrowserUsed: t,
				supportsWindowSelection: e.apiSupportOverrides?.["Browser.listWindows"] === !0 && !r.has("Browser.listWindows"),
				transport: a
			}), r);
		};
		wrapAgent(e) {
			return this.view(e, this.disabledMemberIds);
		}
		createAgent({ displaySideEffect: e, executeAgentCommand: t }) {
			return this.wrapAgent(new wo({
				createBrowser: this.createBrowser,
				transport: new Hd({
					displaySideEffect: e,
					executeAgentCommand: t
				})
			}));
		}
	};
	function uy(e, t, a) {
		const r = /* @__PURE__ */ new WeakMap(), s = [...new Set([...Object.keys(e.interfaces), ...a ? cy : []])].map((o) => {
			const c = Reflect.get(zf, o);
			if (!hy(c)) throw new Error(\`Browser API interface has no runtime type: \${o}\`);
			return [c, o];
		});
		return (o, c) => {
			const d = /* @__PURE__ */ new WeakMap(), m = (S) => {
				if (S == null || typeof S != "object") return S;
				return r.get(S) ?? (Array.isArray(S) ? S.map(m) : To(S) ? Object.fromEntries(Object.entries(S).map(([E, N]) => [E, m(N)])) : S);
			}, f = (S, P = !1) => {
				if (S == null || typeof S != "object" || r.has(S)) return S;
				if (S instanceof Promise) {
					const A = S.then(f);
					return A.catch(() => {}), A;
				}
				if (Array.isArray(S)) return S.map((A) => f(A));
				const E = s.find(([A]) => S instanceof A)?.[1];
				if (E == null && !P) return S;
				const N = d.get(S);
				if (N != null) return N;
				const le = (A) => typeof A != "string" || !c.has(\`\${E}.\${A}\`), ol = /* @__PURE__ */ new Map(), xe = new Proxy(S, {
					get(A, B) {
						if (!le(B)) return;
						const U = Reflect.get(A, B, A);
						if (B === "constructor") return U;
						if (B === "capabilities" && (A instanceof Ge || A instanceof Kt)) return f(U, !0);
						if (typeof U != "function") return f(U);
						const cl = ol.get(B);
						if (cl != null) return cl;
						const dl = dy((...Iy) => f(Reflect.apply(U, A, Iy.map((Py) => m(Py)))), oy(E, B, a));
						return ol.set(B, dl), dl;
					},
					getOwnPropertyDescriptor(A, B) {
						if (!le(B)) return;
						const U = Reflect.getOwnPropertyDescriptor(A, B);
						return U == null || !("value" in U) ? U : {
							...U,
							value: f(U.value)
						};
					},
					has(A, B) {
						return le(B) && Reflect.has(A, B);
					},
					ownKeys(A) {
						return Reflect.ownKeys(A).filter(le);
					}
				});
				return d.set(S, xe), r.set(xe, S), xe instanceof Ge && t?.(xe), xe;
			};
			return f(o);
		};
	}
	function hy(e) {
		return typeof e == "function" && e.prototype != null;
	}
	function my({ apiManifest: e, decorateTab: t, disabledMemberIds: a, displayBridge: r, executeAgentCommand: s, reportApiCall: o }) {
		return new ly({
			apiManifest: e,
			decorateTab: t,
			disabledMemberIds: a,
			reportApiCall: o
		}).createAgent({
			displaySideEffect: vl({
				displayBridge: r,
				displayTruncateMaxChars: 1e5
			}),
			executeAgentCommand: s
		});
	}
	Object.freeze(["http:", "https:"]);
	const py = 4, fy = 4096, yy = 8192;
	function Se(e, t = "Browser operation failed") {
		const a = Z(e, "message");
		if (typeof a == "string") return a;
		try {
			return String(e);
		} catch {
			return t;
		}
	}
	function _y(e) {
		return typeof e == "string" && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,255}$/.test(e) ? e : void 0;
	}
	function by(e) {
		const t = Z(e, "reason"), a = Z(e, "stage");
		if (t !== "browser_connect_failed" && t !== "browser_connection_lost" && t !== "cdp_connect_failed" && t !== "cdp_connection_lost" && t !== "cdp_operation_timeout" && t !== "cdp_renderer_crashed" && t !== "cdp_command_timeout" && t !== "chrome_debugger_attach_failed" && t !== "chrome_debugger_detached" && t !== "chrome_cdp_command_timeout" || a !== "connect" && a !== "prepare" && a !== "command") return;
		const r = {
			reason: t,
			stage: a
		};
		for (const s of [
			"browser_command_id",
			"cdp_connection_id",
			"browser_instance_id",
			"navigation_document_id"
		]) {
			const o = _y(Z(e, s));
			o != null && (r[s] = o);
		}
		return r;
	}
	function wy(e) {
		const t = /* @__PURE__ */ new Set(), a = (r, s) => {
			t.add(r);
			const o = gy(r, "truncated_fields"), c = (P, E, N) => {
				if (typeof E == "string") return E.length > N && o.add(P), E.slice(0, N);
			}, d = Z(r, "cause"), m = Z(r, "code"), f = {
				name: c("name", Z(r, "name"), 128),
				message: c("message", Se(r), fy) ?? "Browser operation failed",
				stack: c("stack", Z(r, "stack"), yy),
				code: typeof m == "string" ? c("code", m, 128) : Sy(m)
			}, S = Z(r, "cause_omitted");
			return (S === "depth_limit" || S === "cycle") && (f.cause_omitted = S), d !== void 0 && (t.has(d) ? f.cause_omitted = "cycle" : s + 1 >= py ? f.cause_omitted = "depth_limit" : f.cause = a(d, s + 1)), o.size > 0 && (f.truncated_fields = [...o]), f;
		};
		return a(e, 0);
	}
	function gy(e, t) {
		const a = /* @__PURE__ */ new Set(), r = Z(e, t);
		for (let s = 0; s < 4; s += 1) {
			const o = Z(r, String(s));
			(o === "name" || o === "message" || o === "stack" || o === "code") && a.add(o);
		}
		return a;
	}
	function Z(e, t) {
		if (!(e == null || typeof e != "object")) try {
			return Reflect.get(e, t);
		} catch {
			return;
		}
	}
	function vy(e, t) {
		return typeof e == "string" ? e.slice(0, t) : void 0;
	}
	function Sy(e) {
		return typeof e == "number" && Number.isFinite(e) ? e : vy(e, 128);
	}
	(function(e) {
		return e.Default = "", e.DisabledForLocalTesting = "disabled-for-local-testing", e.GaasBrowserEnvironment = "gaas-browser-environment", e;
	})({}).Default;
	new TextEncoder();
	const Xe = {
		distribution: "chrome-web-store",
		extensionIds: ["lfkehkpjohcoelkpembgemeipeppanef"],
		outputModes: [],
		releaseChannel: "beta",
		signingIdentity: null,
		storeUrl: "https://chromewebstore.google.com/detail/codex/lfkehkpjohcoelkpembgemeipeppanef"
	}, sl = {
		distribution: "chrome-web-store",
		extensionIds: ["hehggadaopoacecdllhhajmbjkdcmajg"],
		outputModes: [],
		releaseChannel: "stable",
		signingIdentity: null,
		storeUrl: "https://chromewebstore.google.com/detail/chatgpt/hehggadaopoacecdllhhajmbjkdcmajg"
	}, il = {
		distribution: "microsoft-edge-add-ons",
		extensionIds: ["odlomjlbamekndcpllcnffbgeohgkmjh"],
		outputModes: [],
		releaseChannel: "stable",
		signingIdentity: null,
		storeUrl: "https://microsoftedge.microsoft.com/addons/detail/odlomjlbamekndcpllcnffbgeohgkmjh"
	}, de = {
		chrome: {
			dev: [
				{
					distribution: "local-development",
					extensionIds: [],
					outputModes: ["file"],
					releaseChannel: "dev",
					signingIdentity: "development"
				},
				{
					distribution: "managed-self-hosted",
					extensionIds: [],
					outputModes: ["file"],
					releaseChannel: "dev",
					signingIdentity: "development"
				},
				Xe
			],
			internal: [{
				distribution: "managed-self-hosted",
				extensionIds: [],
				outputModes: ["file", "blobstore"],
				releaseChannel: "beta",
				signingIdentity: "beta"
			}, Xe],
			prod: [{
				distribution: "managed-self-hosted",
				extensionIds: [],
				outputModes: ["file"],
				releaseChannel: "stable",
				signingIdentity: "stable"
			}, sl]
		},
		edge: {
			dev: [
				{
					distribution: "local-development",
					extensionIds: [],
					outputModes: ["file"],
					releaseChannel: "dev",
					signingIdentity: "development"
				},
				{
					distribution: "managed-self-hosted",
					extensionIds: [],
					outputModes: ["file"],
					releaseChannel: "dev",
					signingIdentity: "development"
				},
				Xe
			],
			internal: [
				{
					distribution: "managed-self-hosted",
					extensionIds: [],
					outputModes: ["file", "blobstore"],
					releaseChannel: "beta",
					signingIdentity: "beta"
				},
				il,
				Xe
			],
			prod: [
				{
					distribution: "managed-self-hosted",
					extensionIds: [],
					outputModes: ["file"],
					releaseChannel: "stable",
					signingIdentity: "stable"
				},
				il,
				sl
			]
		}
	};
	de.chrome.dev, de.chrome.internal, de.chrome.prod;
	de.edge.dev, de.edge.internal, de.edge.prod;
	const nl = -1;
	var xy = class {
		closed = !1;
		nextId = 1;
		pendingRequests = /* @__PURE__ */ new Map();
		timedRequests = 0;
		requestHandlers = /* @__PURE__ */ new Map();
		eventHandlers = /* @__PURE__ */ new Map();
		constructor(e) {
			this.transport = e, this.transport.setMessageCallback((t, a) => {
				this.handleIncomingMessage(t, a).catch(() => {});
			}, () => this.timedRequests > 0), this.transport.addCloseListener?.((t) => {
				this.closed = !0;
				let a = t ?? "transport closed before response";
				try {
					a = this.deserializeTransportError(t);
				} catch {}
				this.rejectPendingRequests(a);
			});
		}
		registerRequestHandlerObject(e, t) {
			[...Object.getOwnPropertyNames(e), ...Object.getOwnPropertyNames(Object.getPrototypeOf(e))].filter((a) => a !== "constructor" && typeof e[a] == "function").forEach((a) => {
				const r = e[a];
				if (!r) return;
				const s = r.bind(e);
				this.registerRequestHandler(a, t?.(a, s) ?? s);
			});
		}
		registerRequestHandler(e, t) {
			this.requestHandlers.set(e, t);
		}
		addEventListener(e, t) {
			const a = e.toString(), r = this.eventHandlers.get(a) ?? [];
			r.push(t), this.eventHandlers.set(a, r);
		}
		removeEventListener(e, t) {
			const a = e.toString(), r = this.eventHandlers.get(a) ?? [];
			this.eventHandlers.set(a, r.filter((s) => s !== t));
		}
		sendNotification(e, t) {
			this.transport.sendMessage({
				jsonrpc: "2.0",
				method: e,
				params: t
			});
		}
		sendRequest(e, t, a) {
			const r = this.nextId++, s = a?.timing;
			s && this.timedRequests++;
			const o = new Promise((c, d) => {
				this.pendingRequests.set(r, {
					options: a,
					method: e.toString(),
					resolve: c,
					reject: d
				});
				try {
					const m = {
						jsonrpc: "2.0",
						method: e.toString(),
						params: t,
						id: r
					};
					this.transport.sendMessage(m, s);
				} catch (m) {
					this.pendingRequests.delete(r);
					let f = m;
					if (this.closed) try {
						f = this.deserializeClosedTransportError(m);
					} catch {}
					d(f);
				}
			});
			return s ? o.finally(() => {
				this.timedRequests--;
			}) : o;
		}
		deserializeError(e, t) {
			return Se(t, "Something went wrong") || "Something went wrong";
		}
		deserializeTransportError(e) {
			return e == null ? "transport closed before response" : Se(e, "transport closed before response");
		}
		deserializeClosedTransportError(e) {
			return e;
		}
		async handleIncomingMessage(e, t) {
			if ("method" in e) return this.handleIncomingRequest(e);
			if (e.id === void 0) return;
			const a = this.pendingRequests.get(e.id);
			if (a) {
				if (this.pendingRequests.delete(e.id), a.options?.timing && (a.options.timing.decode = t), "error" in e) {
					if (e.error?.code === nl && a.options && "ifMethodMissing" in a.options) {
						a.resolve(a.options.ifMethodMissing);
						return;
					}
					let r = Se(e.error, "Something went wrong");
					try {
						r = this.deserializeError(a.method, e.error);
					} catch {}
					a.reject(r);
					return;
				}
				a.resolve(e.result);
			}
		}
		rejectPendingRequests(e) {
			for (const t of this.pendingRequests.values()) t.reject(e);
			this.pendingRequests.clear();
		}
		async handleIncomingRequest(e) {
			if (e.id === void 0) {
				(this.eventHandlers.get(e.method ?? "") ?? []).forEach((a) => a(e.params));
				return;
			}
			const t = this.requestHandlers.get(e.method ?? "");
			if (!t) {
				this.transport.sendMessage({
					jsonrpc: "2.0",
					id: e.id,
					error: {
						code: nl,
						message: \`No handler registered for method: \${e.method}\`
					}
				});
				return;
			}
			try {
				const a = await t(e.params);
				if (this.closed) return;
				this.transport.sendMessage({
					jsonrpc: "2.0",
					id: e.id,
					result: a
				});
			} catch (a) {
				if (this.closed) return;
				const r = {
					code: 1,
					message: Se(a)
				};
				try {
					if (a != null && typeof a == "object") {
						const o = Reflect.get(a, "metadata");
						o !== void 0 && (r.data = o);
						const c = o != null && typeof o == "object" ? by(Reflect.get(o, "browser_failure")) : void 0;
						if (c != null && o != null && typeof o == "object") {
							const d = {
								browser_failure: c,
								browser_error: wy(a)
							};
							r.data = d;
							try {
								r.data = {
									...o,
									...d
								};
							} catch {}
						}
					}
				} catch {}
				const s = {
					jsonrpc: "2.0",
					id: e.id,
					error: r
				};
				try {
					this.transport.sendMessage(s);
				} catch (o) {
					if (r.data === void 0 || this.closed) throw o;
					this.transport.sendMessage({
						jsonrpc: "2.0",
						id: e.id,
						error: {
							code: r.code,
							message: r.message
						}
					});
				}
			}
		}
	};
	new Set([
		...new Set([
			"Page.getFrameTree",
			"DOMSnapshot.captureSnapshot",
			"Accessibility.getFullAXTree"
		]),
		"Page.captureScreenshot",
		"Page.getLayoutMetrics",
		"Page.startScreencast",
		"Page.stopScreencast",
		"Page.screencastFrameAck",
		"Page.createIsolatedWorld",
		"DOM.getNodeForLocation",
		"DOM.resolveNode",
		"DOM.describeNode",
		"Runtime.evaluate",
		"Runtime.callFunctionOn",
		"Input.dispatchMouseEvent",
		"Input.dispatchKeyEvent",
		"Input.insertText",
		"Input.synthesizeScrollGesture"
	]);
	new TextEncoder();
	var $y = class extends xy {
		constructor(e) {
			super(e), this.setup = this.setup.bind(this), this.execute = this.execute.bind(this), this.display = this.display.bind(this), this.reportApiCall = this.reportApiCall.bind(this);
		}
		setup() {
			return this.sendRequest("setup");
		}
		execute(e) {
			return this.sendRequest("execute", e);
		}
		reportApiCall(e) {
			return this.sendRequest("reportApiCall", e);
		}
		display(e) {
			return this.sendRequest("display", e);
		}
	}, ky = class {
		closeListeners = /* @__PURE__ */ new Set();
		closed = !1;
		messageCallback;
		constructor(e) {
			this.port = e, this.port.onmessage = (t) => {
				this.messageCallback?.(t.data);
			}, this.port.onmessageerror = () => {
				this.finish(/* @__PURE__ */ new Error("JavaScript kernel agent port received invalid data"));
			}, this.port.start();
		}
		sendMessage(e) {
			if (this.closed) throw new Error("JavaScript kernel agent transport is closed");
			this.port.postMessage(e);
		}
		setMessageCallback(e) {
			this.messageCallback = e;
		}
		addCloseListener(e) {
			return this.closeListeners.add(e), () => {
				this.closeListeners.delete(e);
			};
		}
		async close() {
			this.finish();
		}
		finish(e) {
			if (!this.closed) {
				this.closed = !0, this.port.close();
				for (const t of this.closeListeners) Promise.resolve(t(e)).catch(() => {});
				this.closeListeners.clear();
			}
		}
	};
	function Ry(e) {
		return e instanceof Error ? {
			message: e.message,
			name: e.name,
			stack: e.stack
		} : {
			message: typeof e == "string" ? e : "JavaScript execution failed",
			name: "Error"
		};
	}
	function Cy() {
		const e = globalThis;
		let t = { evaluate: globalThis.eval }, a = Promise.resolve();
		e.addEventListener("message", (r) => {
			if (r.data.type === "js-kernel:agent-port") {
				const c = r.ports[0];
				if (c == null) return;
				const d = new $y(new ky(c)), m = async (S) => {
					await d.display(S);
				}, f = async (S) => {
					await d.display(S);
				};
				e.nodeRepl = { write: m }, Object.assign(e, { display: m }), e.setupBrowserRuntime = async () => {
					const { apiManifest: S, disabledMemberIds: P } = await d.setup();
					return my({
						apiManifest: S,
						disabledMemberIds: new Set(P),
						displayBridge: {
							displayImage: f,
							displayValue: m
						},
						reportApiCall: d.reportApiCall,
						executeAgentCommand: (E) => d.execute(E)
					});
				};
				return;
			}
			const { id: s, script: o } = r.data;
			a = a.then(async () => {
				try {
					let c = t;
					await t.evaluate(\`(async function () {
arguments[0]({ evaluate(source) { return eval(source); } });
\${o}
})\`)((d) => {
						c = d;
					}), t = c, e.postMessage({
						id: s,
						ok: !0
					});
				} catch (c) {
					e.postMessage({
						error: Ry(c),
						id: s,
						ok: !1
					});
				}
			});
		});
	}
	Cy();
})();
`,o=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",c],{type:"text/javascript;charset=utf-8"});function h(n){let e;try{if(e=o&&(self.URL||self.webkitURL).createObjectURL(o),!e)throw"";const t=new Worker(e,{name:n?.name});return t.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),t}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(c),{name:n?.name})}}var p=class{pending=new Map;nextRequestId=0;resetError;worker=null;constructor(n){this.onAgentPort=n}executeJs(n){if(this.resetError!=null)return Promise.reject(this.resetError);const e=this.getWorker(),t=String(this.nextRequestId++);return new Promise((s,a)=>{this.pending.set(t,{reject:a,resolve:s});try{e.postMessage({id:t,script:n,type:"js-kernel:execute"})}catch(r){this.fail(r)}})}getWorker(){if(this.worker!=null)return this.worker;const n=new h;n.addEventListener("message",t=>{l(t.data)&&this.handleResponse(t.data)}),n.addEventListener("error",t=>{this.fail(new Error(t.message||"JavaScript worker failed"))}),n.addEventListener("messageerror",()=>{this.fail(new Error("JavaScript worker returned an invalid result"))});const e=new MessageChannel;return n.postMessage({type:"js-kernel:agent-port"},[e.port1]),this.onAgentPort(e.port2),this.worker=n,n}handleResponse(n){const e=this.pending.get(n.id);if(e==null)return;if(this.pending.delete(n.id),n.ok){e.resolve();return}const t=new Error(n.error?.message??"JavaScript execution failed");t.name=n.error?.name??"Error",n.error?.stack!=null&&(t.stack=n.error.stack),e.reject(t)}fail(n){this.worker?.terminate(),this.worker=null;const e=new Error(`${n instanceof Error?n.message:"JavaScript worker stopped"}; this task's JavaScript kernel will be reset.`);e.name="JsKernelWorkerResetError",this.resetError=e;for(const t of this.pending.values())t.reject(e);this.pending.clear()}},m=new p(n=>{window.parent.postMessage({type:"js-kernel:agent-port"},"*",[n])});function f(){window.addEventListener("message",n=>{if(n.source!==window.parent||!d(n.data)||n.data.type!=="js-kernel:execute")return;const e=n.ports[0];e!=null&&_(n.data,e)}),window.parent.postMessage({type:"js-kernel:ready"},"*")}async function _(n,e){try{await m.executeJs(n.script),e.postMessage({id:n.id,ok:!0})}catch(t){e.postMessage({error:u(t),id:n.id,ok:!1})}finally{e.close()}}f();
