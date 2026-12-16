(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();function d(n){return typeof n!="object"||n==null||!("id"in n)||typeof n.id!="string"||!("type"in n)?!1:n.type==="js-kernel:cancel"||n.type==="js-kernel:reset"?!0:n.type==="js-kernel:execute"&&"script"in n&&typeof n.script=="string"}function l(n){return typeof n=="object"&&n!=null&&"id"in n&&typeof n.id=="string"&&"ok"in n&&typeof n.ok=="boolean"}function u(n){return n instanceof Error?{message:n.message,name:n.name,stack:n.stack}:{message:typeof n=="string"?n:"JavaScript execution failed",name:"Error"}}var c=`(function() {
	var Qt = Object.defineProperty, u = (e, t) => {
		let a = {};
		for (var r in e) Qt(a, r, {
			get: e[r],
			enumerable: !0
		});
		return t || Qt(a, Symbol.toStringTag, { value: "Module" }), a;
	};
	const Wd = (e) => {
		if (e === null) return null;
		if (typeof e == "string" || typeof e == "boolean") return e;
		if (typeof e == "number") return Number.isFinite(e) ? e : void 0;
		if (e instanceof String || e instanceof Boolean) return e.valueOf();
		if (e instanceof Number) {
			const t = e.valueOf();
			return Number.isFinite(t) ? t : void 0;
		}
	}, zd = (e) => typeof e == "number" && Number.isInteger(e) && e > 0, ea = (e, t) => {
		if (!zd(t)) return e;
		const a = t;
		if (e.length <= a) return e;
		const r = e.length - a;
		return \`\${e.slice(0, a)}[truncated \${r} chars]\`;
	}, Hd = (e, t) => {
		switch (e.type) {
			case "function": return e;
			case "error":
			case "object": return {
				...e,
				value: ea(e.value, t)
			};
			case "value": return typeof e.value != "string" ? e : {
				...e,
				value: ea(e.value, t)
			};
		}
	}, Gd = async (e, t, a) => {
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
				const c = Wd(t);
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
		o && await s(Hd(o, a));
	};
	function Jd({ displayBridge: e, displayTruncateMaxChars: t }) {
		return (a) => Gd(e, a, t);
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
	}, R;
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
			const o = e.objectKeys(s).filter((l) => typeof s[s[l]] != "number"), c = {};
			for (const l of o) c[l] = s[l];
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
	})(R || (R = {}));
	var ta;
	(function(e) {
		e.mergeShapes = (t, a) => ({
			...t,
			...a
		});
	})(ta || (ta = {}));
	const y = R.arrayToEnum([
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
	]), J = (e) => {
		switch (typeof e) {
			case "undefined": return y.undefined;
			case "string": return y.string;
			case "number": return Number.isNaN(e) ? y.nan : y.number;
			case "boolean": return y.boolean;
			case "function": return y.function;
			case "bigint": return y.bigint;
			case "symbol": return y.symbol;
			case "object": return Array.isArray(e) ? y.array : e === null ? y.null : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function" ? y.promise : typeof Map < "u" && e instanceof Map ? y.map : typeof Set < "u" && e instanceof Set ? y.set : typeof Date < "u" && e instanceof Date ? y.date : y.object;
			default: return y.unknown;
		}
	}, m = R.arrayToEnum([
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
	var Z = class jd extends Error {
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
					let l = r, p = 0;
					for (; p < c.path.length;) {
						const f = c.path[p];
						p !== c.path.length - 1 ? l[f] = l[f] || { _errors: [] } : (l[f] = l[f] || { _errors: [] }, l[f]._errors.push(a(c))), l = l[f], p++;
					}
				}
			};
			return s(this), r;
		}
		static assert(t) {
			if (!(t instanceof jd)) throw new Error(\`Not a ZodError: \${t}\`);
		}
		toString() {
			return this.message;
		}
		get message() {
			return JSON.stringify(this.issues, R.jsonStringifyReplacer, 2);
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
	Z.create = (e) => new Z(e);
	const le = (e, t) => {
		let a;
		switch (e.code) {
			case m.invalid_type:
				e.received === y.undefined ? a = "Required" : a = \`Expected \${e.expected}, received \${e.received}\`;
				break;
			case m.invalid_literal:
				a = \`Invalid literal value, expected \${JSON.stringify(e.expected, R.jsonStringifyReplacer)}\`;
				break;
			case m.unrecognized_keys:
				a = \`Unrecognized key(s) in object: \${R.joinValues(e.keys, ", ")}\`;
				break;
			case m.invalid_union:
				a = "Invalid input";
				break;
			case m.invalid_union_discriminator:
				a = \`Invalid discriminator value. Expected \${R.joinValues(e.options)}\`;
				break;
			case m.invalid_enum_value:
				a = \`Invalid enum value. Expected \${R.joinValues(e.options)}, received '\${e.received}'\`;
				break;
			case m.invalid_arguments:
				a = "Invalid function arguments";
				break;
			case m.invalid_return_type:
				a = "Invalid function return type";
				break;
			case m.invalid_date:
				a = "Invalid date";
				break;
			case m.invalid_string:
				typeof e.validation == "object" ? "includes" in e.validation ? (a = \`Invalid input: must include "\${e.validation.includes}"\`, typeof e.validation.position == "number" && (a = \`\${a} at one or more positions greater than or equal to \${e.validation.position}\`)) : "startsWith" in e.validation ? a = \`Invalid input: must start with "\${e.validation.startsWith}"\` : "endsWith" in e.validation ? a = \`Invalid input: must end with "\${e.validation.endsWith}"\` : R.assertNever(e.validation) : e.validation !== "regex" ? a = \`Invalid \${e.validation}\` : a = "Invalid";
				break;
			case m.too_small:
				e.type === "array" ? a = \`Array must contain \${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} \${e.minimum} element(s)\` : e.type === "string" ? a = \`String must contain \${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} \${e.minimum} character(s)\` : e.type === "number" ? a = \`Number must be \${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}\${e.minimum}\` : e.type === "bigint" ? a = \`Number must be \${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}\${e.minimum}\` : e.type === "date" ? a = \`Date must be \${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}\${new Date(Number(e.minimum))}\` : a = "Invalid input";
				break;
			case m.too_big:
				e.type === "array" ? a = \`Array must contain \${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} \${e.maximum} element(s)\` : e.type === "string" ? a = \`String must contain \${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} \${e.maximum} character(s)\` : e.type === "number" ? a = \`Number must be \${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} \${e.maximum}\` : e.type === "bigint" ? a = \`BigInt must be \${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} \${e.maximum}\` : e.type === "date" ? a = \`Date must be \${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} \${new Date(Number(e.maximum))}\` : a = "Invalid input";
				break;
			case m.custom:
				a = "Invalid input";
				break;
			case m.invalid_intersection_types:
				a = "Intersection results could not be merged";
				break;
			case m.not_multiple_of:
				a = \`Number must be a multiple of \${e.multipleOf}\`;
				break;
			case m.not_finite:
				a = "Number must be finite";
				break;
			default: a = t.defaultError, R.assertNever(e);
		}
		return { message: a };
	};
	let Kd = le;
	function Xe() {
		return Kd;
	}
	const Qe = (e) => {
		const { data: t, path: a, errorMaps: r, issueData: s } = e, o = [...a, ...s.path || []], c = {
			...s,
			path: o
		};
		if (s.message !== void 0) return {
			...s,
			path: o,
			message: s.message
		};
		let l = "";
		const p = r.filter((f) => !!f).slice().reverse();
		for (const f of p) l = f(c, {
			data: t,
			defaultError: l
		}).message;
		return {
			...s,
			path: o,
			message: l
		};
	};
	function _(e, t) {
		const a = Xe(), r = Qe({
			issueData: t,
			data: e.data,
			path: e.path,
			errorMaps: [
				e.common.contextualErrorMap,
				e.schemaErrorMap,
				a,
				a === le ? void 0 : le
			].filter((s) => !!s)
		});
		e.common.issues.push(r);
	}
	var N = class Ld {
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
				if (s.status === "aborted") return x;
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
			return Ld.mergeObjectSync(t, r);
		}
		static mergeObjectSync(t, a) {
			const r = {};
			for (const s of a) {
				const { key: o, value: c } = s;
				if (o.status === "aborted" || c.status === "aborted") return x;
				o.status === "dirty" && t.dirty(), c.status === "dirty" && t.dirty(), o.value !== "__proto__" && (typeof c.value < "u" || s.alwaysSet) && (r[o.value] = c.value);
			}
			return {
				status: t.value,
				value: r
			};
		}
	};
	const x = Object.freeze({ status: "aborted" }), ue = (e) => ({
		status: "dirty",
		value: e
	}), O = (e) => ({
		status: "valid",
		value: e
	}), aa = (e) => e.status === "aborted", ra = (e) => e.status === "dirty", se = (e) => e.status === "valid", Se = (e) => typeof Promise < "u" && e instanceof Promise;
	var w;
	(function(e) {
		e.errToObj = (t) => typeof t == "string" ? { message: t } : t || {}, e.toString = (t) => typeof t == "string" ? t : t?.message;
	})(w || (w = {}));
	var U = class {
		constructor(e, t, a, r) {
			this._cachedPath = [], this.parent = e, this.data = t, this._path = a, this._key = r;
		}
		get path() {
			return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
		}
	};
	const sa = (e, t) => {
		if (se(t)) return {
			success: !0,
			data: t.value
		};
		if (!e.common.issues.length) throw new Error("Validation failed but no issues detected.");
		return {
			success: !1,
			get error() {
				if (this._error) return this._error;
				const a = new Z(e.common.issues);
				return this._error = a, this._error;
			}
		};
	};
	function $(e) {
		if (!e) return {};
		const { errorMap: t, invalid_type_error: a, required_error: r, description: s } = e;
		if (t && (a || r)) throw new Error(\`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.\`);
		return t ? {
			errorMap: t,
			description: s
		} : {
			errorMap: (c, l) => {
				const { message: p } = e;
				return c.code === "invalid_enum_value" ? { message: p ?? l.defaultError } : typeof l.data > "u" ? { message: p ?? r ?? l.defaultError } : c.code !== "invalid_type" ? { message: l.defaultError } : { message: p ?? a ?? l.defaultError };
			},
			description: s
		};
	}
	var k = class {
		get description() {
			return this._def.description;
		}
		_getType(e) {
			return J(e.data);
		}
		_getOrReturnCtx(e, t) {
			return t || {
				common: e.parent.common,
				data: e.data,
				parsedType: J(e.data),
				schemaErrorMap: this._def.errorMap,
				path: e.path,
				parent: e.parent
			};
		}
		_processInputParams(e) {
			return {
				status: new N(),
				ctx: {
					common: e.parent.common,
					data: e.data,
					parsedType: J(e.data),
					schemaErrorMap: this._def.errorMap,
					path: e.path,
					parent: e.parent
				}
			};
		}
		_parseSync(e) {
			const t = this._parse(e);
			if (Se(t)) throw new Error("Synchronous parse encountered promise.");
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
				parsedType: J(e)
			};
			return sa(a, this._parseSync({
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
				parsedType: J(e)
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
				parsedType: J(e)
			}, r = this._parse({
				data: e,
				path: a.path,
				parent: a
			});
			return sa(a, await (Se(r) ? r : Promise.resolve(r)));
		}
		refine(e, t) {
			const a = (r) => typeof t == "string" || typeof t > "u" ? { message: t } : typeof t == "function" ? t(r) : t;
			return this._refinement((r, s) => {
				const o = e(r), c = () => s.addIssue({
					code: m.custom,
					...a(r)
				});
				return typeof Promise < "u" && o instanceof Promise ? o.then((l) => l ? !0 : (c(), !1)) : o ? !0 : (c(), !1);
			});
		}
		refinement(e, t) {
			return this._refinement((a, r) => e(a) ? !0 : (r.addIssue(typeof t == "function" ? t(a, r) : t), !1));
		}
		_refinement(e) {
			return new z({
				schema: this,
				typeName: T.ZodEffects,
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
			return H.create(this, this._def);
		}
		nullable() {
			return X.create(this, this._def);
		}
		nullish() {
			return this.nullable().optional();
		}
		array() {
			return ne.create(this);
		}
		promise() {
			return he.create(this, this._def);
		}
		or(e) {
			return ke.create([this, e], this._def);
		}
		and(e) {
			return Re.create(this, e, this._def);
		}
		transform(e) {
			return new z({
				...$(this._def),
				schema: this,
				typeName: T.ZodEffects,
				effect: {
					type: "transform",
					transform: e
				}
			});
		}
		default(e) {
			const t = typeof e == "function" ? e : () => e;
			return new Ae({
				...$(this._def),
				innerType: this,
				defaultValue: t,
				typeName: T.ZodDefault
			});
		}
		brand() {
			return new ca({
				typeName: T.ZodBranded,
				type: this,
				...$(this._def)
			});
		}
		catch(e) {
			const t = typeof e == "function" ? e : () => e;
			return new Oe({
				...$(this._def),
				innerType: this,
				catchValue: t,
				typeName: T.ZodCatch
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
			return da.create(this, e);
		}
		readonly() {
			return Me.create(this);
		}
		isOptional() {
			return this.safeParse(void 0).success;
		}
		isNullable() {
			return this.safeParse(null).success;
		}
	};
	const Yd = /^c[^\\s-]{8,}$/i, Xd = /^[0-9a-z]+$/, Qd = /^[0-9A-HJKMNP-TV-Z]{26}$/i, el = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, tl = /^[a-z0-9_-]{21}$/i, al = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, rl = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, sl = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, il = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
	let et;
	const nl = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, ol = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, cl = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, dl = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, ll = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, ul = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, ia = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", hl = new RegExp(\`^\${ia}$\`);
	function na(e) {
		let t = "[0-5]\\\\d";
		e.precision ? t = \`\${t}\\\\.\\\\d{\${e.precision}}\` : e.precision == null && (t = \`\${t}(\\\\.\\\\d+)?\`);
		const a = e.precision ? "+" : "?";
		return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${t})\${a}\`;
	}
	function ml(e) {
		return new RegExp(\`^\${na(e)}$\`);
	}
	function pl(e) {
		let t = \`\${ia}T\${na(e)}\`;
		const a = [];
		return a.push(e.local ? "Z?" : "Z"), e.offset && a.push("([+-]\\\\d{2}:?\\\\d{2})"), t = \`\${t}(\${a.join("|")})\`, new RegExp(\`^\${t}$\`);
	}
	function fl(e, t) {
		return !!((t === "v4" || !t) && nl.test(e) || (t === "v6" || !t) && cl.test(e));
	}
	function _l(e, t) {
		if (!al.test(e)) return !1;
		try {
			const [a] = e.split(".");
			if (!a) return !1;
			const r = a.replace(/-/g, "+").replace(/_/g, "/").padEnd(a.length + (4 - a.length % 4) % 4, "="), s = JSON.parse(atob(r));
			return !(typeof s != "object" || s === null || "typ" in s && s?.typ !== "JWT" || !s.alg || t && s.alg !== t);
		} catch {
			return !1;
		}
	}
	function yl(e, t) {
		return !!((t === "v4" || !t) && ol.test(e) || (t === "v6" || !t) && dl.test(e));
	}
	var xe = class ve extends k {
		_parse(t) {
			if (this._def.coerce && (t.data = String(t.data)), this._getType(t) !== y.string) {
				const s = this._getOrReturnCtx(t);
				return _(s, {
					code: m.invalid_type,
					expected: y.string,
					received: s.parsedType
				}), x;
			}
			const a = new N();
			let r;
			for (const s of this._def.checks) if (s.kind === "min") t.data.length < s.value && (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.too_small,
				minimum: s.value,
				type: "string",
				inclusive: !0,
				exact: !1,
				message: s.message
			}), a.dirty());
			else if (s.kind === "max") t.data.length > s.value && (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.too_big,
				maximum: s.value,
				type: "string",
				inclusive: !0,
				exact: !1,
				message: s.message
			}), a.dirty());
			else if (s.kind === "length") {
				const o = t.data.length > s.value, c = t.data.length < s.value;
				(o || c) && (r = this._getOrReturnCtx(t, r), o ? _(r, {
					code: m.too_big,
					maximum: s.value,
					type: "string",
					inclusive: !0,
					exact: !0,
					message: s.message
				}) : c && _(r, {
					code: m.too_small,
					minimum: s.value,
					type: "string",
					inclusive: !0,
					exact: !0,
					message: s.message
				}), a.dirty());
			} else if (s.kind === "email") sl.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "email",
				code: m.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "emoji") et || (et = new RegExp(il, "u")), et.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "emoji",
				code: m.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "uuid") el.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "uuid",
				code: m.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "nanoid") tl.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "nanoid",
				code: m.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "cuid") Yd.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "cuid",
				code: m.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "cuid2") Xd.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "cuid2",
				code: m.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "ulid") Qd.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "ulid",
				code: m.invalid_string,
				message: s.message
			}), a.dirty());
			else if (s.kind === "url") try {
				new URL(t.data);
			} catch {
				r = this._getOrReturnCtx(t, r), _(r, {
					validation: "url",
					code: m.invalid_string,
					message: s.message
				}), a.dirty();
			}
			else s.kind === "regex" ? (s.regex.lastIndex = 0, s.regex.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "regex",
				code: m.invalid_string,
				message: s.message
			}), a.dirty())) : s.kind === "trim" ? t.data = t.data.trim() : s.kind === "includes" ? t.data.includes(s.value, s.position) || (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.invalid_string,
				validation: {
					includes: s.value,
					position: s.position
				},
				message: s.message
			}), a.dirty()) : s.kind === "toLowerCase" ? t.data = t.data.toLowerCase() : s.kind === "toUpperCase" ? t.data = t.data.toUpperCase() : s.kind === "startsWith" ? t.data.startsWith(s.value) || (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.invalid_string,
				validation: { startsWith: s.value },
				message: s.message
			}), a.dirty()) : s.kind === "endsWith" ? t.data.endsWith(s.value) || (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.invalid_string,
				validation: { endsWith: s.value },
				message: s.message
			}), a.dirty()) : s.kind === "datetime" ? pl(s).test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.invalid_string,
				validation: "datetime",
				message: s.message
			}), a.dirty()) : s.kind === "date" ? hl.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.invalid_string,
				validation: "date",
				message: s.message
			}), a.dirty()) : s.kind === "time" ? ml(s).test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.invalid_string,
				validation: "time",
				message: s.message
			}), a.dirty()) : s.kind === "duration" ? rl.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "duration",
				code: m.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "ip" ? fl(t.data, s.version) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "ip",
				code: m.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "jwt" ? _l(t.data, s.alg) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "jwt",
				code: m.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "cidr" ? yl(t.data, s.version) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "cidr",
				code: m.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "base64" ? ll.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "base64",
				code: m.invalid_string,
				message: s.message
			}), a.dirty()) : s.kind === "base64url" ? ul.test(t.data) || (r = this._getOrReturnCtx(t, r), _(r, {
				validation: "base64url",
				code: m.invalid_string,
				message: s.message
			}), a.dirty()) : R.assertNever(s);
			return {
				status: a.value,
				value: t.data
			};
		}
		_regex(t, a, r) {
			return this.refinement((s) => t.test(s), {
				validation: a,
				code: m.invalid_string,
				...w.errToObj(r)
			});
		}
		_addCheck(t) {
			return new ve({
				...this._def,
				checks: [...this._def.checks, t]
			});
		}
		email(t) {
			return this._addCheck({
				kind: "email",
				...w.errToObj(t)
			});
		}
		url(t) {
			return this._addCheck({
				kind: "url",
				...w.errToObj(t)
			});
		}
		emoji(t) {
			return this._addCheck({
				kind: "emoji",
				...w.errToObj(t)
			});
		}
		uuid(t) {
			return this._addCheck({
				kind: "uuid",
				...w.errToObj(t)
			});
		}
		nanoid(t) {
			return this._addCheck({
				kind: "nanoid",
				...w.errToObj(t)
			});
		}
		cuid(t) {
			return this._addCheck({
				kind: "cuid",
				...w.errToObj(t)
			});
		}
		cuid2(t) {
			return this._addCheck({
				kind: "cuid2",
				...w.errToObj(t)
			});
		}
		ulid(t) {
			return this._addCheck({
				kind: "ulid",
				...w.errToObj(t)
			});
		}
		base64(t) {
			return this._addCheck({
				kind: "base64",
				...w.errToObj(t)
			});
		}
		base64url(t) {
			return this._addCheck({
				kind: "base64url",
				...w.errToObj(t)
			});
		}
		jwt(t) {
			return this._addCheck({
				kind: "jwt",
				...w.errToObj(t)
			});
		}
		ip(t) {
			return this._addCheck({
				kind: "ip",
				...w.errToObj(t)
			});
		}
		cidr(t) {
			return this._addCheck({
				kind: "cidr",
				...w.errToObj(t)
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
				...w.errToObj(t?.message)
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
				...w.errToObj(t?.message)
			});
		}
		duration(t) {
			return this._addCheck({
				kind: "duration",
				...w.errToObj(t)
			});
		}
		regex(t, a) {
			return this._addCheck({
				kind: "regex",
				regex: t,
				...w.errToObj(a)
			});
		}
		includes(t, a) {
			return this._addCheck({
				kind: "includes",
				value: t,
				position: a?.position,
				...w.errToObj(a?.message)
			});
		}
		startsWith(t, a) {
			return this._addCheck({
				kind: "startsWith",
				value: t,
				...w.errToObj(a)
			});
		}
		endsWith(t, a) {
			return this._addCheck({
				kind: "endsWith",
				value: t,
				...w.errToObj(a)
			});
		}
		min(t, a) {
			return this._addCheck({
				kind: "min",
				value: t,
				...w.errToObj(a)
			});
		}
		max(t, a) {
			return this._addCheck({
				kind: "max",
				value: t,
				...w.errToObj(a)
			});
		}
		length(t, a) {
			return this._addCheck({
				kind: "length",
				value: t,
				...w.errToObj(a)
			});
		}
		nonempty(t) {
			return this.min(1, w.errToObj(t));
		}
		trim() {
			return new ve({
				...this._def,
				checks: [...this._def.checks, { kind: "trim" }]
			});
		}
		toLowerCase() {
			return new ve({
				...this._def,
				checks: [...this._def.checks, { kind: "toLowerCase" }]
			});
		}
		toUpperCase() {
			return new ve({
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
	xe.create = (e) => new xe({
		checks: [],
		typeName: T.ZodString,
		coerce: e?.coerce ?? !1,
		...$(e)
	});
	function bl(e, t) {
		const a = (e.toString().split(".")[1] || "").length, r = (t.toString().split(".")[1] || "").length, s = a > r ? a : r;
		return Number.parseInt(e.toFixed(s).replace(".", "")) % Number.parseInt(t.toFixed(s).replace(".", "")) / 10 ** s;
	}
	var tt = class Gt extends k {
		constructor() {
			super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
		}
		_parse(t) {
			if (this._def.coerce && (t.data = Number(t.data)), this._getType(t) !== y.number) {
				const s = this._getOrReturnCtx(t);
				return _(s, {
					code: m.invalid_type,
					expected: y.number,
					received: s.parsedType
				}), x;
			}
			let a;
			const r = new N();
			for (const s of this._def.checks) s.kind === "int" ? R.isInteger(t.data) || (a = this._getOrReturnCtx(t, a), _(a, {
				code: m.invalid_type,
				expected: "integer",
				received: "float",
				message: s.message
			}), r.dirty()) : s.kind === "min" ? (s.inclusive ? t.data < s.value : t.data <= s.value) && (a = this._getOrReturnCtx(t, a), _(a, {
				code: m.too_small,
				minimum: s.value,
				type: "number",
				inclusive: s.inclusive,
				exact: !1,
				message: s.message
			}), r.dirty()) : s.kind === "max" ? (s.inclusive ? t.data > s.value : t.data >= s.value) && (a = this._getOrReturnCtx(t, a), _(a, {
				code: m.too_big,
				maximum: s.value,
				type: "number",
				inclusive: s.inclusive,
				exact: !1,
				message: s.message
			}), r.dirty()) : s.kind === "multipleOf" ? bl(t.data, s.value) !== 0 && (a = this._getOrReturnCtx(t, a), _(a, {
				code: m.not_multiple_of,
				multipleOf: s.value,
				message: s.message
			}), r.dirty()) : s.kind === "finite" ? Number.isFinite(t.data) || (a = this._getOrReturnCtx(t, a), _(a, {
				code: m.not_finite,
				message: s.message
			}), r.dirty()) : R.assertNever(s);
			return {
				status: r.value,
				value: t.data
			};
		}
		gte(t, a) {
			return this.setLimit("min", t, !0, w.toString(a));
		}
		gt(t, a) {
			return this.setLimit("min", t, !1, w.toString(a));
		}
		lte(t, a) {
			return this.setLimit("max", t, !0, w.toString(a));
		}
		lt(t, a) {
			return this.setLimit("max", t, !1, w.toString(a));
		}
		setLimit(t, a, r, s) {
			return new Gt({
				...this._def,
				checks: [...this._def.checks, {
					kind: t,
					value: a,
					inclusive: r,
					message: w.toString(s)
				}]
			});
		}
		_addCheck(t) {
			return new Gt({
				...this._def,
				checks: [...this._def.checks, t]
			});
		}
		int(t) {
			return this._addCheck({
				kind: "int",
				message: w.toString(t)
			});
		}
		positive(t) {
			return this._addCheck({
				kind: "min",
				value: 0,
				inclusive: !1,
				message: w.toString(t)
			});
		}
		negative(t) {
			return this._addCheck({
				kind: "max",
				value: 0,
				inclusive: !1,
				message: w.toString(t)
			});
		}
		nonpositive(t) {
			return this._addCheck({
				kind: "max",
				value: 0,
				inclusive: !0,
				message: w.toString(t)
			});
		}
		nonnegative(t) {
			return this._addCheck({
				kind: "min",
				value: 0,
				inclusive: !0,
				message: w.toString(t)
			});
		}
		multipleOf(t, a) {
			return this._addCheck({
				kind: "multipleOf",
				value: t,
				message: w.toString(a)
			});
		}
		finite(t) {
			return this._addCheck({
				kind: "finite",
				message: w.toString(t)
			});
		}
		safe(t) {
			return this._addCheck({
				kind: "min",
				inclusive: !0,
				value: Number.MIN_SAFE_INTEGER,
				message: w.toString(t)
			})._addCheck({
				kind: "max",
				inclusive: !0,
				value: Number.MAX_SAFE_INTEGER,
				message: w.toString(t)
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
			return !!this._def.checks.find((t) => t.kind === "int" || t.kind === "multipleOf" && R.isInteger(t.value));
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
	tt.create = (e) => new tt({
		checks: [],
		typeName: T.ZodNumber,
		coerce: e?.coerce || !1,
		...$(e)
	});
	var at = class Jt extends k {
		constructor() {
			super(...arguments), this.min = this.gte, this.max = this.lte;
		}
		_parse(t) {
			if (this._def.coerce) try {
				t.data = BigInt(t.data);
			} catch {
				return this._getInvalidInput(t);
			}
			if (this._getType(t) !== y.bigint) return this._getInvalidInput(t);
			let a;
			const r = new N();
			for (const s of this._def.checks) s.kind === "min" ? (s.inclusive ? t.data < s.value : t.data <= s.value) && (a = this._getOrReturnCtx(t, a), _(a, {
				code: m.too_small,
				type: "bigint",
				minimum: s.value,
				inclusive: s.inclusive,
				message: s.message
			}), r.dirty()) : s.kind === "max" ? (s.inclusive ? t.data > s.value : t.data >= s.value) && (a = this._getOrReturnCtx(t, a), _(a, {
				code: m.too_big,
				type: "bigint",
				maximum: s.value,
				inclusive: s.inclusive,
				message: s.message
			}), r.dirty()) : s.kind === "multipleOf" ? t.data % s.value !== BigInt(0) && (a = this._getOrReturnCtx(t, a), _(a, {
				code: m.not_multiple_of,
				multipleOf: s.value,
				message: s.message
			}), r.dirty()) : R.assertNever(s);
			return {
				status: r.value,
				value: t.data
			};
		}
		_getInvalidInput(t) {
			const a = this._getOrReturnCtx(t);
			return _(a, {
				code: m.invalid_type,
				expected: y.bigint,
				received: a.parsedType
			}), x;
		}
		gte(t, a) {
			return this.setLimit("min", t, !0, w.toString(a));
		}
		gt(t, a) {
			return this.setLimit("min", t, !1, w.toString(a));
		}
		lte(t, a) {
			return this.setLimit("max", t, !0, w.toString(a));
		}
		lt(t, a) {
			return this.setLimit("max", t, !1, w.toString(a));
		}
		setLimit(t, a, r, s) {
			return new Jt({
				...this._def,
				checks: [...this._def.checks, {
					kind: t,
					value: a,
					inclusive: r,
					message: w.toString(s)
				}]
			});
		}
		_addCheck(t) {
			return new Jt({
				...this._def,
				checks: [...this._def.checks, t]
			});
		}
		positive(t) {
			return this._addCheck({
				kind: "min",
				value: BigInt(0),
				inclusive: !1,
				message: w.toString(t)
			});
		}
		negative(t) {
			return this._addCheck({
				kind: "max",
				value: BigInt(0),
				inclusive: !1,
				message: w.toString(t)
			});
		}
		nonpositive(t) {
			return this._addCheck({
				kind: "max",
				value: BigInt(0),
				inclusive: !0,
				message: w.toString(t)
			});
		}
		nonnegative(t) {
			return this._addCheck({
				kind: "min",
				value: BigInt(0),
				inclusive: !0,
				message: w.toString(t)
			});
		}
		multipleOf(t, a) {
			return this._addCheck({
				kind: "multipleOf",
				value: t,
				message: w.toString(a)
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
	at.create = (e) => new at({
		checks: [],
		typeName: T.ZodBigInt,
		coerce: e?.coerce ?? !1,
		...$(e)
	});
	var rt = class extends k {
		_parse(e) {
			if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== y.boolean) {
				const t = this._getOrReturnCtx(e);
				return _(t, {
					code: m.invalid_type,
					expected: y.boolean,
					received: t.parsedType
				}), x;
			}
			return O(e.data);
		}
	};
	rt.create = (e) => new rt({
		typeName: T.ZodBoolean,
		coerce: e?.coerce || !1,
		...$(e)
	});
	var st = class qd extends k {
		_parse(t) {
			if (this._def.coerce && (t.data = new Date(t.data)), this._getType(t) !== y.date) {
				const s = this._getOrReturnCtx(t);
				return _(s, {
					code: m.invalid_type,
					expected: y.date,
					received: s.parsedType
				}), x;
			}
			if (Number.isNaN(t.data.getTime())) return _(this._getOrReturnCtx(t), { code: m.invalid_date }), x;
			const a = new N();
			let r;
			for (const s of this._def.checks) s.kind === "min" ? t.data.getTime() < s.value && (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.too_small,
				message: s.message,
				inclusive: !0,
				exact: !1,
				minimum: s.value,
				type: "date"
			}), a.dirty()) : s.kind === "max" ? t.data.getTime() > s.value && (r = this._getOrReturnCtx(t, r), _(r, {
				code: m.too_big,
				message: s.message,
				inclusive: !0,
				exact: !1,
				maximum: s.value,
				type: "date"
			}), a.dirty()) : R.assertNever(s);
			return {
				status: a.value,
				value: new Date(t.data.getTime())
			};
		}
		_addCheck(t) {
			return new qd({
				...this._def,
				checks: [...this._def.checks, t]
			});
		}
		min(t, a) {
			return this._addCheck({
				kind: "min",
				value: t.getTime(),
				message: w.toString(a)
			});
		}
		max(t, a) {
			return this._addCheck({
				kind: "max",
				value: t.getTime(),
				message: w.toString(a)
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
	st.create = (e) => new st({
		checks: [],
		coerce: e?.coerce || !1,
		typeName: T.ZodDate,
		...$(e)
	});
	var it = class extends k {
		_parse(e) {
			if (this._getType(e) !== y.symbol) {
				const t = this._getOrReturnCtx(e);
				return _(t, {
					code: m.invalid_type,
					expected: y.symbol,
					received: t.parsedType
				}), x;
			}
			return O(e.data);
		}
	};
	it.create = (e) => new it({
		typeName: T.ZodSymbol,
		...$(e)
	});
	var Te = class extends k {
		_parse(e) {
			if (this._getType(e) !== y.undefined) {
				const t = this._getOrReturnCtx(e);
				return _(t, {
					code: m.invalid_type,
					expected: y.undefined,
					received: t.parsedType
				}), x;
			}
			return O(e.data);
		}
	};
	Te.create = (e) => new Te({
		typeName: T.ZodUndefined,
		...$(e)
	});
	var $e = class extends k {
		_parse(e) {
			if (this._getType(e) !== y.null) {
				const t = this._getOrReturnCtx(e);
				return _(t, {
					code: m.invalid_type,
					expected: y.null,
					received: t.parsedType
				}), x;
			}
			return O(e.data);
		}
	};
	$e.create = (e) => new $e({
		typeName: T.ZodNull,
		...$(e)
	});
	var nt = class extends k {
		constructor() {
			super(...arguments), this._any = !0;
		}
		_parse(e) {
			return O(e.data);
		}
	};
	nt.create = (e) => new nt({
		typeName: T.ZodAny,
		...$(e)
	});
	var ie = class extends k {
		constructor() {
			super(...arguments), this._unknown = !0;
		}
		_parse(e) {
			return O(e.data);
		}
	};
	ie.create = (e) => new ie({
		typeName: T.ZodUnknown,
		...$(e)
	});
	var K = class extends k {
		_parse(e) {
			const t = this._getOrReturnCtx(e);
			return _(t, {
				code: m.invalid_type,
				expected: y.never,
				received: t.parsedType
			}), x;
		}
	};
	K.create = (e) => new K({
		typeName: T.ZodNever,
		...$(e)
	});
	var ot = class extends k {
		_parse(e) {
			if (this._getType(e) !== y.undefined) {
				const t = this._getOrReturnCtx(e);
				return _(t, {
					code: m.invalid_type,
					expected: y.void,
					received: t.parsedType
				}), x;
			}
			return O(e.data);
		}
	};
	ot.create = (e) => new ot({
		typeName: T.ZodVoid,
		...$(e)
	});
	var ne = class Ke extends k {
		_parse(t) {
			const { ctx: a, status: r } = this._processInputParams(t), s = this._def;
			if (a.parsedType !== y.array) return _(a, {
				code: m.invalid_type,
				expected: y.array,
				received: a.parsedType
			}), x;
			if (s.exactLength !== null) {
				const c = a.data.length > s.exactLength.value, l = a.data.length < s.exactLength.value;
				(c || l) && (_(a, {
					code: c ? m.too_big : m.too_small,
					minimum: l ? s.exactLength.value : void 0,
					maximum: c ? s.exactLength.value : void 0,
					type: "array",
					inclusive: !0,
					exact: !0,
					message: s.exactLength.message
				}), r.dirty());
			}
			if (s.minLength !== null && a.data.length < s.minLength.value && (_(a, {
				code: m.too_small,
				minimum: s.minLength.value,
				type: "array",
				inclusive: !0,
				exact: !1,
				message: s.minLength.message
			}), r.dirty()), s.maxLength !== null && a.data.length > s.maxLength.value && (_(a, {
				code: m.too_big,
				maximum: s.maxLength.value,
				type: "array",
				inclusive: !0,
				exact: !1,
				message: s.maxLength.message
			}), r.dirty()), a.common.async) return Promise.all([...a.data].map((c, l) => s.type._parseAsync(new U(a, c, a.path, l)))).then((c) => N.mergeArray(r, c));
			const o = [...a.data].map((c, l) => s.type._parseSync(new U(a, c, a.path, l)));
			return N.mergeArray(r, o);
		}
		get element() {
			return this._def.type;
		}
		min(t, a) {
			return new Ke({
				...this._def,
				minLength: {
					value: t,
					message: w.toString(a)
				}
			});
		}
		max(t, a) {
			return new Ke({
				...this._def,
				maxLength: {
					value: t,
					message: w.toString(a)
				}
			});
		}
		length(t, a) {
			return new Ke({
				...this._def,
				exactLength: {
					value: t,
					message: w.toString(a)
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
		typeName: T.ZodArray,
		...$(t)
	});
	function oe(e) {
		if (e instanceof B) {
			const t = {};
			for (const a in e.shape) {
				const r = e.shape[a];
				t[a] = H.create(oe(r));
			}
			return new B({
				...e._def,
				shape: () => t
			});
		} else return e instanceof ne ? new ne({
			...e._def,
			type: oe(e.element)
		}) : e instanceof H ? H.create(oe(e.unwrap())) : e instanceof X ? X.create(oe(e.unwrap())) : e instanceof Y ? Y.create(e.items.map((t) => oe(t))) : e;
	}
	var B = class q extends k {
		constructor() {
			super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
		}
		_getCached() {
			if (this._cached !== null) return this._cached;
			const t = this._def.shape(), a = R.objectKeys(t);
			return this._cached = {
				shape: t,
				keys: a
			}, this._cached;
		}
		_parse(t) {
			if (this._getType(t) !== y.object) {
				const p = this._getOrReturnCtx(t);
				return _(p, {
					code: m.invalid_type,
					expected: y.object,
					received: p.parsedType
				}), x;
			}
			const { status: a, ctx: r } = this._processInputParams(t), { shape: s, keys: o } = this._getCached(), c = [];
			if (!(this._def.catchall instanceof K && this._def.unknownKeys === "strip")) for (const p in r.data) o.includes(p) || c.push(p);
			const l = [];
			for (const p of o) {
				const f = s[p], C = r.data[p];
				l.push({
					key: {
						status: "valid",
						value: p
					},
					value: f._parse(new U(r, C, r.path, p)),
					alwaysSet: p in r.data
				});
			}
			if (this._def.catchall instanceof K) {
				const p = this._def.unknownKeys;
				if (p === "passthrough") for (const f of c) l.push({
					key: {
						status: "valid",
						value: f
					},
					value: {
						status: "valid",
						value: r.data[f]
					}
				});
				else if (p === "strict") c.length > 0 && (_(r, {
					code: m.unrecognized_keys,
					keys: c
				}), a.dirty());
				else if (p !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
			} else {
				const p = this._def.catchall;
				for (const f of c) {
					const C = r.data[f];
					l.push({
						key: {
							status: "valid",
							value: f
						},
						value: p._parse(new U(r, C, r.path, f)),
						alwaysSet: f in r.data
					});
				}
			}
			return r.common.async ? Promise.resolve().then(async () => {
				const p = [];
				for (const f of l) {
					const C = await f.key, E = await f.value;
					p.push({
						key: C,
						value: E,
						alwaysSet: f.alwaysSet
					});
				}
				return p;
			}).then((p) => N.mergeObjectSync(a, p)) : N.mergeObjectSync(a, l);
		}
		get shape() {
			return this._def.shape();
		}
		strict(t) {
			return w.errToObj, new q({
				...this._def,
				unknownKeys: "strict",
				...t !== void 0 ? { errorMap: (a, r) => {
					const s = this._def.errorMap?.(a, r).message ?? r.defaultError;
					return a.code === "unrecognized_keys" ? { message: w.errToObj(t).message ?? s } : { message: s };
				} } : {}
			});
		}
		strip() {
			return new q({
				...this._def,
				unknownKeys: "strip"
			});
		}
		passthrough() {
			return new q({
				...this._def,
				unknownKeys: "passthrough"
			});
		}
		extend(t) {
			return new q({
				...this._def,
				shape: () => ({
					...this._def.shape(),
					...t
				})
			});
		}
		merge(t) {
			return new q({
				unknownKeys: t._def.unknownKeys,
				catchall: t._def.catchall,
				shape: () => ({
					...this._def.shape(),
					...t._def.shape()
				}),
				typeName: T.ZodObject
			});
		}
		setKey(t, a) {
			return this.augment({ [t]: a });
		}
		catchall(t) {
			return new q({
				...this._def,
				catchall: t
			});
		}
		pick(t) {
			const a = {};
			for (const r of R.objectKeys(t)) t[r] && this.shape[r] && (a[r] = this.shape[r]);
			return new q({
				...this._def,
				shape: () => a
			});
		}
		omit(t) {
			const a = {};
			for (const r of R.objectKeys(this.shape)) t[r] || (a[r] = this.shape[r]);
			return new q({
				...this._def,
				shape: () => a
			});
		}
		deepPartial() {
			return oe(this);
		}
		partial(t) {
			const a = {};
			for (const r of R.objectKeys(this.shape)) {
				const s = this.shape[r];
				t && !t[r] ? a[r] = s : a[r] = s.optional();
			}
			return new q({
				...this._def,
				shape: () => a
			});
		}
		required(t) {
			const a = {};
			for (const r of R.objectKeys(this.shape)) if (t && !t[r]) a[r] = this.shape[r];
			else {
				let s = this.shape[r];
				for (; s instanceof H;) s = s._def.innerType;
				a[r] = s;
			}
			return new q({
				...this._def,
				shape: () => a
			});
		}
		keyof() {
			return oa(R.objectKeys(this.shape));
		}
	};
	B.create = (e, t) => new B({
		shape: () => e,
		unknownKeys: "strip",
		catchall: K.create(),
		typeName: T.ZodObject,
		...$(t)
	}), B.strictCreate = (e, t) => new B({
		shape: () => e,
		unknownKeys: "strict",
		catchall: K.create(),
		typeName: T.ZodObject,
		...$(t)
	}), B.lazycreate = (e, t) => new B({
		shape: e,
		unknownKeys: "strip",
		catchall: K.create(),
		typeName: T.ZodObject,
		...$(t)
	});
	var ke = class extends k {
		_parse(e) {
			const { ctx: t } = this._processInputParams(e), a = this._def.options;
			function r(s) {
				for (const c of s) if (c.result.status === "valid") return c.result;
				for (const c of s) if (c.result.status === "dirty") return t.common.issues.push(...c.ctx.common.issues), c.result;
				const o = s.map((c) => new Z(c.ctx.common.issues));
				return _(t, {
					code: m.invalid_union,
					unionErrors: o
				}), x;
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
				for (const l of a) {
					const p = {
						...t,
						common: {
							...t.common,
							issues: []
						},
						parent: null
					}, f = l._parseSync({
						data: t.data,
						path: t.path,
						parent: p
					});
					if (f.status === "valid") return f;
					f.status === "dirty" && !s && (s = {
						result: f,
						ctx: p
					}), p.common.issues.length && o.push(p.common.issues);
				}
				if (s) return t.common.issues.push(...s.ctx.common.issues), s.result;
				const c = o.map((l) => new Z(l));
				return _(t, {
					code: m.invalid_union,
					unionErrors: c
				}), x;
			}
		}
		get options() {
			return this._def.options;
		}
	};
	ke.create = (e, t) => new ke({
		options: e,
		typeName: T.ZodUnion,
		...$(t)
	});
	const W = (e) => e instanceof Ce ? W(e.schema) : e instanceof z ? W(e.innerType()) : e instanceof Ie ? [e.value] : e instanceof Pe ? e.options : e instanceof Ee ? R.objectValues(e.enum) : e instanceof Ae ? W(e._def.innerType) : e instanceof Te ? [void 0] : e instanceof $e ? [null] : e instanceof H ? [void 0, ...W(e.unwrap())] : e instanceof X ? [null, ...W(e.unwrap())] : e instanceof ca || e instanceof Me ? W(e.unwrap()) : e instanceof Oe ? W(e._def.innerType) : [];
	var wl = class Zd extends k {
		_parse(t) {
			const { ctx: a } = this._processInputParams(t);
			if (a.parsedType !== y.object) return _(a, {
				code: m.invalid_type,
				expected: y.object,
				received: a.parsedType
			}), x;
			const r = this.discriminator, s = a.data[r], o = this.optionsMap.get(s);
			return o ? a.common.async ? o._parseAsync({
				data: a.data,
				path: a.path,
				parent: a
			}) : o._parseSync({
				data: a.data,
				path: a.path,
				parent: a
			}) : (_(a, {
				code: m.invalid_union_discriminator,
				options: Array.from(this.optionsMap.keys()),
				path: [r]
			}), x);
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
				const c = W(o.shape[t]);
				if (!c.length) throw new Error(\`A discriminator value for key \\\`\${t}\\\` could not be extracted from all schema options\`);
				for (const l of c) {
					if (s.has(l)) throw new Error(\`Discriminator property \${String(t)} has duplicate value \${String(l)}\`);
					s.set(l, o);
				}
			}
			return new Zd({
				typeName: T.ZodDiscriminatedUnion,
				discriminator: t,
				options: a,
				optionsMap: s,
				...$(r)
			});
		}
	};
	function ct(e, t) {
		const a = J(e), r = J(t);
		if (e === t) return {
			valid: !0,
			data: e
		};
		if (a === y.object && r === y.object) {
			const s = R.objectKeys(t), o = R.objectKeys(e).filter((l) => s.indexOf(l) !== -1), c = {
				...e,
				...t
			};
			for (const l of o) {
				const p = ct(e[l], t[l]);
				if (!p.valid) return { valid: !1 };
				c[l] = p.data;
			}
			return {
				valid: !0,
				data: c
			};
		} else if (a === y.array && r === y.array) {
			if (e.length !== t.length) return { valid: !1 };
			const s = [];
			for (let o = 0; o < e.length; o++) {
				const c = e[o], l = t[o], p = ct(c, l);
				if (!p.valid) return { valid: !1 };
				s.push(p.data);
			}
			return {
				valid: !0,
				data: s
			};
		} else return a === y.date && r === y.date && +e == +t ? {
			valid: !0,
			data: e
		} : { valid: !1 };
	}
	var Re = class extends k {
		_parse(e) {
			const { status: t, ctx: a } = this._processInputParams(e), r = (s, o) => {
				if (aa(s) || aa(o)) return x;
				const c = ct(s.value, o.value);
				return c.valid ? ((ra(s) || ra(o)) && t.dirty(), {
					status: t.value,
					value: c.data
				}) : (_(a, { code: m.invalid_intersection_types }), x);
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
	Re.create = (e, t, a) => new Re({
		left: e,
		right: t,
		typeName: T.ZodIntersection,
		...$(a)
	});
	var Y = class Ud extends k {
		_parse(t) {
			const { status: a, ctx: r } = this._processInputParams(t);
			if (r.parsedType !== y.array) return _(r, {
				code: m.invalid_type,
				expected: y.array,
				received: r.parsedType
			}), x;
			if (r.data.length < this._def.items.length) return _(r, {
				code: m.too_small,
				minimum: this._def.items.length,
				inclusive: !0,
				exact: !1,
				type: "array"
			}), x;
			!this._def.rest && r.data.length > this._def.items.length && (_(r, {
				code: m.too_big,
				maximum: this._def.items.length,
				inclusive: !0,
				exact: !1,
				type: "array"
			}), a.dirty());
			const s = [...r.data].map((o, c) => {
				const l = this._def.items[c] || this._def.rest;
				return l ? l._parse(new U(r, o, r.path, c)) : null;
			}).filter((o) => !!o);
			return r.common.async ? Promise.all(s).then((o) => N.mergeArray(a, o)) : N.mergeArray(a, s);
		}
		get items() {
			return this._def.items;
		}
		rest(t) {
			return new Ud({
				...this._def,
				rest: t
			});
		}
	};
	Y.create = (e, t) => {
		if (!Array.isArray(e)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
		return new Y({
			items: e,
			typeName: T.ZodTuple,
			rest: null,
			...$(t)
		});
	};
	var gl = class Kt extends k {
		get keySchema() {
			return this._def.keyType;
		}
		get valueSchema() {
			return this._def.valueType;
		}
		_parse(t) {
			const { status: a, ctx: r } = this._processInputParams(t);
			if (r.parsedType !== y.object) return _(r, {
				code: m.invalid_type,
				expected: y.object,
				received: r.parsedType
			}), x;
			const s = [], o = this._def.keyType, c = this._def.valueType;
			for (const l in r.data) s.push({
				key: o._parse(new U(r, l, r.path, l)),
				value: c._parse(new U(r, r.data[l], r.path, l)),
				alwaysSet: l in r.data
			});
			return r.common.async ? N.mergeObjectAsync(a, s) : N.mergeObjectSync(a, s);
		}
		get element() {
			return this._def.valueType;
		}
		static create(t, a, r) {
			return a instanceof k ? new Kt({
				keyType: t,
				valueType: a,
				typeName: T.ZodRecord,
				...$(r)
			}) : new Kt({
				keyType: xe.create(),
				valueType: t,
				typeName: T.ZodRecord,
				...$(a)
			});
		}
	}, dt = class extends k {
		get keySchema() {
			return this._def.keyType;
		}
		get valueSchema() {
			return this._def.valueType;
		}
		_parse(e) {
			const { status: t, ctx: a } = this._processInputParams(e);
			if (a.parsedType !== y.map) return _(a, {
				code: m.invalid_type,
				expected: y.map,
				received: a.parsedType
			}), x;
			const r = this._def.keyType, s = this._def.valueType, o = [...a.data.entries()].map(([c, l], p) => ({
				key: r._parse(new U(a, c, a.path, [p, "key"])),
				value: s._parse(new U(a, l, a.path, [p, "value"]))
			}));
			if (a.common.async) {
				const c = /* @__PURE__ */ new Map();
				return Promise.resolve().then(async () => {
					for (const l of o) {
						const p = await l.key, f = await l.value;
						if (p.status === "aborted" || f.status === "aborted") return x;
						(p.status === "dirty" || f.status === "dirty") && t.dirty(), c.set(p.value, f.value);
					}
					return {
						status: t.value,
						value: c
					};
				});
			} else {
				const c = /* @__PURE__ */ new Map();
				for (const l of o) {
					const p = l.key, f = l.value;
					if (p.status === "aborted" || f.status === "aborted") return x;
					(p.status === "dirty" || f.status === "dirty") && t.dirty(), c.set(p.value, f.value);
				}
				return {
					status: t.value,
					value: c
				};
			}
		}
	};
	dt.create = (e, t, a) => new dt({
		valueType: t,
		keyType: e,
		typeName: T.ZodMap,
		...$(a)
	});
	var lt = class Yt extends k {
		_parse(t) {
			const { status: a, ctx: r } = this._processInputParams(t);
			if (r.parsedType !== y.set) return _(r, {
				code: m.invalid_type,
				expected: y.set,
				received: r.parsedType
			}), x;
			const s = this._def;
			s.minSize !== null && r.data.size < s.minSize.value && (_(r, {
				code: m.too_small,
				minimum: s.minSize.value,
				type: "set",
				inclusive: !0,
				exact: !1,
				message: s.minSize.message
			}), a.dirty()), s.maxSize !== null && r.data.size > s.maxSize.value && (_(r, {
				code: m.too_big,
				maximum: s.maxSize.value,
				type: "set",
				inclusive: !0,
				exact: !1,
				message: s.maxSize.message
			}), a.dirty());
			const o = this._def.valueType;
			function c(p) {
				const f = /* @__PURE__ */ new Set();
				for (const C of p) {
					if (C.status === "aborted") return x;
					C.status === "dirty" && a.dirty(), f.add(C.value);
				}
				return {
					status: a.value,
					value: f
				};
			}
			const l = [...r.data.values()].map((p, f) => o._parse(new U(r, p, r.path, f)));
			return r.common.async ? Promise.all(l).then((p) => c(p)) : c(l);
		}
		min(t, a) {
			return new Yt({
				...this._def,
				minSize: {
					value: t,
					message: w.toString(a)
				}
			});
		}
		max(t, a) {
			return new Yt({
				...this._def,
				maxSize: {
					value: t,
					message: w.toString(a)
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
	lt.create = (e, t) => new lt({
		valueType: e,
		minSize: null,
		maxSize: null,
		typeName: T.ZodSet,
		...$(t)
	});
	var vl = class Ye extends k {
		constructor() {
			super(...arguments), this.validate = this.implement;
		}
		_parse(t) {
			const { ctx: a } = this._processInputParams(t);
			if (a.parsedType !== y.function) return _(a, {
				code: m.invalid_type,
				expected: y.function,
				received: a.parsedType
			}), x;
			function r(l, p) {
				return Qe({
					data: l,
					path: a.path,
					errorMaps: [
						a.common.contextualErrorMap,
						a.schemaErrorMap,
						Xe(),
						le
					].filter((f) => !!f),
					issueData: {
						code: m.invalid_arguments,
						argumentsError: p
					}
				});
			}
			function s(l, p) {
				return Qe({
					data: l,
					path: a.path,
					errorMaps: [
						a.common.contextualErrorMap,
						a.schemaErrorMap,
						Xe(),
						le
					].filter((f) => !!f),
					issueData: {
						code: m.invalid_return_type,
						returnTypeError: p
					}
				});
			}
			const o = { errorMap: a.common.contextualErrorMap }, c = a.data;
			if (this._def.returns instanceof he) {
				const l = this;
				return O(async function(...p) {
					const f = new Z([]), C = await l._def.args.parseAsync(p, o).catch((M) => {
						throw f.addIssue(r(p, M)), f;
					}), E = await Reflect.apply(c, this, C);
					return await l._def.returns._def.type.parseAsync(E, o).catch((M) => {
						throw f.addIssue(s(E, M)), f;
					});
				});
			} else {
				const l = this;
				return O(function(...p) {
					const f = l._def.args.safeParse(p, o);
					if (!f.success) throw new Z([r(p, f.error)]);
					const C = Reflect.apply(c, this, f.data), E = l._def.returns.safeParse(C, o);
					if (!E.success) throw new Z([s(C, E.error)]);
					return E.data;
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
			return new Ye({
				...this._def,
				args: Y.create(t).rest(ie.create())
			});
		}
		returns(t) {
			return new Ye({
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
			return new Ye({
				args: t || Y.create([]).rest(ie.create()),
				returns: a || ie.create(),
				typeName: T.ZodFunction,
				...$(r)
			});
		}
	}, Ce = class extends k {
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
	Ce.create = (e, t) => new Ce({
		getter: e,
		typeName: T.ZodLazy,
		...$(t)
	});
	var Ie = class extends k {
		_parse(e) {
			if (e.data !== this._def.value) {
				const t = this._getOrReturnCtx(e);
				return _(t, {
					received: t.data,
					code: m.invalid_literal,
					expected: this._def.value
				}), x;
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
	Ie.create = (e, t) => new Ie({
		value: e,
		typeName: T.ZodLiteral,
		...$(t)
	});
	function oa(e, t) {
		return new Pe({
			values: e,
			typeName: T.ZodEnum,
			...$(t)
		});
	}
	var Pe = class Xt extends k {
		_parse(t) {
			if (typeof t.data != "string") {
				const a = this._getOrReturnCtx(t), r = this._def.values;
				return _(a, {
					expected: R.joinValues(r),
					received: a.parsedType,
					code: m.invalid_type
				}), x;
			}
			if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(t.data)) {
				const a = this._getOrReturnCtx(t), r = this._def.values;
				return _(a, {
					received: a.data,
					code: m.invalid_enum_value,
					options: r
				}), x;
			}
			return O(t.data);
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
			return Xt.create(t, {
				...this._def,
				...a
			});
		}
		exclude(t, a = this._def) {
			return Xt.create(this.options.filter((r) => !t.includes(r)), {
				...this._def,
				...a
			});
		}
	};
	Pe.create = oa;
	var Ee = class extends k {
		_parse(e) {
			const t = R.getValidEnumValues(this._def.values), a = this._getOrReturnCtx(e);
			if (a.parsedType !== y.string && a.parsedType !== y.number) {
				const r = R.objectValues(t);
				return _(a, {
					expected: R.joinValues(r),
					received: a.parsedType,
					code: m.invalid_type
				}), x;
			}
			if (this._cache || (this._cache = new Set(R.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
				const r = R.objectValues(t);
				return _(a, {
					received: a.data,
					code: m.invalid_enum_value,
					options: r
				}), x;
			}
			return O(e.data);
		}
		get enum() {
			return this._def.values;
		}
	};
	Ee.create = (e, t) => new Ee({
		values: e,
		typeName: T.ZodNativeEnum,
		...$(t)
	});
	var he = class extends k {
		unwrap() {
			return this._def.type;
		}
		_parse(e) {
			const { ctx: t } = this._processInputParams(e);
			return t.parsedType !== y.promise && t.common.async === !1 ? (_(t, {
				code: m.invalid_type,
				expected: y.promise,
				received: t.parsedType
			}), x) : O((t.parsedType === y.promise ? t.data : Promise.resolve(t.data)).then((a) => this._def.type.parseAsync(a, {
				path: t.path,
				errorMap: t.common.contextualErrorMap
			})));
		}
	};
	he.create = (e, t) => new he({
		type: e,
		typeName: T.ZodPromise,
		...$(t)
	});
	var z = class extends k {
		innerType() {
			return this._def.schema;
		}
		sourceType() {
			return this._def.schema._def.typeName === T.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
		}
		_parse(e) {
			const { status: t, ctx: a } = this._processInputParams(e), r = this._def.effect || null, s = {
				addIssue: (o) => {
					_(a, o), o.fatal ? t.abort() : t.dirty();
				},
				get path() {
					return a.path;
				}
			};
			if (s.addIssue = s.addIssue.bind(s), r.type === "preprocess") {
				const o = r.transform(a.data, s);
				if (a.common.async) return Promise.resolve(o).then(async (c) => {
					if (t.value === "aborted") return x;
					const l = await this._def.schema._parseAsync({
						data: c,
						path: a.path,
						parent: a
					});
					return l.status === "aborted" ? x : l.status === "dirty" || t.value === "dirty" ? ue(l.value) : l;
				});
				{
					if (t.value === "aborted") return x;
					const c = this._def.schema._parseSync({
						data: o,
						path: a.path,
						parent: a
					});
					return c.status === "aborted" ? x : c.status === "dirty" || t.value === "dirty" ? ue(c.value) : c;
				}
			}
			if (r.type === "refinement") {
				const o = (c) => {
					const l = r.refinement(c, s);
					if (a.common.async) return Promise.resolve(l);
					if (l instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
					return c;
				};
				if (a.common.async === !1) {
					const c = this._def.schema._parseSync({
						data: a.data,
						path: a.path,
						parent: a
					});
					return c.status === "aborted" ? x : (c.status === "dirty" && t.dirty(), o(c.value), {
						status: t.value,
						value: c.value
					});
				} else return this._def.schema._parseAsync({
					data: a.data,
					path: a.path,
					parent: a
				}).then((c) => c.status === "aborted" ? x : (c.status === "dirty" && t.dirty(), o(c.value).then(() => ({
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
				if (!se(o)) return x;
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
			})) : x);
			R.assertNever(r);
		}
	};
	z.create = (e, t, a) => new z({
		schema: e,
		typeName: T.ZodEffects,
		effect: t,
		...$(a)
	}), z.createWithPreprocess = (e, t, a) => new z({
		schema: t,
		effect: {
			type: "preprocess",
			transform: e
		},
		typeName: T.ZodEffects,
		...$(a)
	});
	var H = class extends k {
		_parse(e) {
			return this._getType(e) === y.undefined ? O(void 0) : this._def.innerType._parse(e);
		}
		unwrap() {
			return this._def.innerType;
		}
	};
	H.create = (e, t) => new H({
		innerType: e,
		typeName: T.ZodOptional,
		...$(t)
	});
	var X = class extends k {
		_parse(e) {
			return this._getType(e) === y.null ? O(null) : this._def.innerType._parse(e);
		}
		unwrap() {
			return this._def.innerType;
		}
	};
	X.create = (e, t) => new X({
		innerType: e,
		typeName: T.ZodNullable,
		...$(t)
	});
	var Ae = class extends k {
		_parse(e) {
			const { ctx: t } = this._processInputParams(e);
			let a = t.data;
			return t.parsedType === y.undefined && (a = this._def.defaultValue()), this._def.innerType._parse({
				data: a,
				path: t.path,
				parent: t
			});
		}
		removeDefault() {
			return this._def.innerType;
		}
	};
	Ae.create = (e, t) => new Ae({
		innerType: e,
		typeName: T.ZodDefault,
		defaultValue: typeof t.default == "function" ? t.default : () => t.default,
		...$(t)
	});
	var Oe = class extends k {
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
			return Se(r) ? r.then((s) => ({
				status: "valid",
				value: s.status === "valid" ? s.value : this._def.catchValue({
					get error() {
						return new Z(a.common.issues);
					},
					input: a.data
				})
			})) : {
				status: "valid",
				value: r.status === "valid" ? r.value : this._def.catchValue({
					get error() {
						return new Z(a.common.issues);
					},
					input: a.data
				})
			};
		}
		removeCatch() {
			return this._def.innerType;
		}
	};
	Oe.create = (e, t) => new Oe({
		innerType: e,
		typeName: T.ZodCatch,
		catchValue: typeof t.catch == "function" ? t.catch : () => t.catch,
		...$(t)
	});
	var ut = class extends k {
		_parse(e) {
			if (this._getType(e) !== y.nan) {
				const t = this._getOrReturnCtx(e);
				return _(t, {
					code: m.invalid_type,
					expected: y.nan,
					received: t.parsedType
				}), x;
			}
			return {
				status: "valid",
				value: e.data
			};
		}
	};
	ut.create = (e) => new ut({
		typeName: T.ZodNaN,
		...$(e)
	});
	var ca = class extends k {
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
	}, da = class Fd extends k {
		_parse(t) {
			const { status: a, ctx: r } = this._processInputParams(t);
			if (r.common.async) return (async () => {
				const o = await this._def.in._parseAsync({
					data: r.data,
					path: r.path,
					parent: r
				});
				return o.status === "aborted" ? x : o.status === "dirty" ? (a.dirty(), ue(o.value)) : this._def.out._parseAsync({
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
				return s.status === "aborted" ? x : s.status === "dirty" ? (a.dirty(), {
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
			return new Fd({
				in: t,
				out: a,
				typeName: T.ZodPipeline
			});
		}
	}, Me = class extends k {
		_parse(e) {
			const t = this._def.innerType._parse(e), a = (r) => (se(r) && (r.value = Object.freeze(r.value)), r);
			return Se(t) ? t.then((r) => a(r)) : a(t);
		}
		unwrap() {
			return this._def.innerType;
		}
	};
	Me.create = (e, t) => new Me({
		innerType: e,
		typeName: T.ZodReadonly,
		...$(t)
	});
	B.lazycreate;
	var T;
	(function(e) {
		e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly";
	})(T || (T = {}));
	const i = xe.create, d = tt.create;
	ut.create;
	at.create;
	const S = rt.create;
	st.create;
	it.create;
	const ht = Te.create;
	$e.create;
	nt.create;
	const F = ie.create, la = K.create;
	ot.create;
	const g = ne.create, n = B.create;
	B.strictCreate;
	const Q = ke.create, G = wl.create;
	Re.create;
	const mt = Y.create, me = gl.create;
	dt.create;
	lt.create;
	vl.create;
	Ce.create;
	const v = Ie.create, b = Pe.create;
	Ee.create;
	he.create;
	z.create;
	H.create;
	X.create;
	z.createWithPreprocess;
	da.create;
	const ua = n({
		id: i(),
		description: i()
	}), Sl = n({
		browser: g(ua).optional(),
		tab: g(ua).optional()
	}), xl = b([
		"iab",
		"extension",
		"cdp",
		"mcpapps"
	]), ha = n({
		family: i().trim().min(1).optional(),
		id: i(),
		name: i(),
		type: xl,
		profileName: i().optional(),
		metadata: n({
			extensionInstanceId: i().optional(),
			codexSessionId: i().optional()
		}).optional()
	}), pt = ha.extend({
		apiSupportOverrides: me(S()).optional(),
		capabilities: Sl
	});
	var $l = u({
		PayloadSchema: () => ma,
		ResultSchema: () => kl,
		commandType: () => pa,
		create: () => fa
	});
	const ma = n({}), kl = g(ha), pa = "list_browsers";
	function fa(e = {}) {
		return new h(pa, ma, e);
	}
	var Rl = u({
		PayloadSchema: () => _a,
		ResultSchema: () => Cl,
		commandType: () => ya,
		create: () => ba
	});
	const _a = n({ id: i() }), Cl = pt, ya = "get_browser";
	function ba(e) {
		return new h(ya, _a, e);
	}
	var Il = u({
		PayloadSchema: () => wa,
		ResultSchema: () => Pl,
		commandType: () => ga,
		create: () => va
	});
	const wa = n({}), Pl = pt, ga = "get_default_browser";
	function va(e = {}) {
		return new h(ga, wa, e);
	}
	var El = u({
		PayloadSchema: () => Sa,
		ResultSchema: () => Al,
		commandType: () => xa,
		create: () => Ta
	});
	const Sa = n({ name: i() }), Al = i(), xa = "get_documentation";
	function Ta(e) {
		return new h(xa, Sa, e);
	}
	var Ol = u({
		PayloadSchema: () => $a,
		ResultSchema: () => Ml,
		commandType: () => ka,
		create: () => Ra
	});
	const $a = n({ browser_id: i() }), Ml = i(), ka = "get_browser_documentation";
	function Ra(e) {
		return new h(ka, $a, e);
	}
	var Nl = u({
		PayloadSchema: () => Ca,
		ResultSchema: () => Dl,
		commandType: () => Ia,
		create: () => Pa
	});
	const Ca = n({ url: i().url() }), Dl = pt, Ia = "get_browser_for_url";
	function Pa(e) {
		return new h(Ia, Ca, e);
	}
	var Bl = u({
		PayloadSchema: () => Na,
		ResultSchema: () => jl,
		WindowSelectionSchema: () => Oa,
		commandType: () => Da,
		create: () => Ba
	});
	const Ea = n({
		newWindow: v(!0),
		windowName: i().trim().min(1).max(80)
	}), Aa = n({ windowId: i().min(1) }), Oa = Q([Ea.strict(), Aa.strict()]).optional(), Ma = { browser_id: i() }, Na = G("newWindow", [Ea.extend({
		...Ma,
		windowId: ht()
	}), Aa.partial().extend({
		...Ma,
		newWindow: ht(),
		windowName: ht()
	})]), jl = n({
		id: i(),
		windowId: i().optional()
	}), Da = "create_tab";
	function Ba(e) {
		return new h(Da, Na, e);
	}
	var Ll = u({
		PayloadSchema: () => ja,
		ResultSchema: () => ql,
		commandType: () => La,
		create: () => ft
	});
	const ja = n({
		browser_id: i(),
		tab_id: i()
	}), ql = n({
		id: i(),
		title: i().optional(),
		url: i().optional()
	}), La = "get_tab";
	function ft(e) {
		return new h(La, ja, e);
	}
	var Zl = u({
		PayloadSchema: () => qa,
		ResultSchema: () => Ul,
		commandType: () => Za,
		create: () => Ua
	});
	const qa = n({
		browser_id: i(),
		tab_id: i()
	}), Ul = n({}), Za = "close_tab";
	function Ua(e) {
		return new h(Za, qa, e);
	}
	var Fl = u({
		MarkTabStatusSchema: () => Fa,
		PayloadSchema: () => Va,
		ResultSchema: () => Vl,
		commandType: () => Wa,
		create: () => za
	});
	const Fa = b(["handoff", "deliverable"]), Va = n({
		browser_id: i(),
		tab_id: i(),
		status: Fa
	}), Vl = n({}), Wa = "mark_tab";
	function za(e) {
		return new h(Wa, Va, e);
	}
	var Wl = u({
		PayloadSchema: () => Ja,
		ReasonSchema: () => Ga,
		ResultSchema: () => zl,
		commandType: () => Ha,
		create: () => Ka
	});
	const Ha = "tab_manual_handoff_request", Ga = b([
		"authentication",
		"captcha",
		"user_requested",
		"other"
	]), Ja = n({
		browser_id: i(),
		tab_id: i(),
		reason: Ga.optional()
	}), zl = n({
		providerTabId: i().optional(),
		browserWindowId: i().min(1).optional(),
		openerWindowId: i().min(1).optional(),
		handoffAtMs: d().int().positive().optional()
	});
	function Ka(e) {
		return new h(Ha, Ja, e);
	}
	const _t = G("kind", [n({
		kind: v("ax"),
		snapshotId: i().min(1),
		elementIndex: d().int().nonnegative()
	}), n({
		kind: v("dom"),
		snapshotId: i().min(1),
		ref: i().min(1)
	})]), pe = n({
		evidence: b(["siwc_marker_detected", "chatgpt_button_detected"]),
		label: i().optional(),
		visibility: b(["rendered", "hidden"]),
		target: _t
	}), Ne = G("status", [
		n({
			status: v("possible_matches"),
			candidates: g(pe).nonempty()
		}),
		n({
			status: v("no_deterministic_matches"),
			candidates: mt([])
		}),
		n({
			status: v("unavailable"),
			reason: b(["page_changed", "observation_unavailable"])
		})
	]), Ya = n({ target: _t.optional() }), De = i().min(1).max(128).refine((e) => !/[^A-Za-z0-9_-]/.test(e)).optional(), Hl = n({
		code: De,
		recovery: b([
			"retry",
			"restart_sign_in",
			"stop"
		]),
		message: i(),
		request_id: De,
		retryAtMs: d().int().nonnegative().safe().optional()
	});
	var Gl = u({
		PayloadSchema: () => Qa,
		ResultSchema: () => Jl,
		commandType: () => Xa,
		create: () => er
	});
	const Xa = "tab_siwc_authenticate", Qa = Ya.extend({
		browser_id: i(),
		tab_id: i()
	}), Jl = G("status", [
		n({
			status: v("initiated"),
			authOrigin: i().url()
		}),
		n({
			status: v("reauthentication_required"),
			message: i(),
			request_id: De
		}),
		n({
			status: v("target_unavailable"),
			reason: b(["eligibility_timeout", "eligibility_http_error"]).optional()
		}),
		n({ status: b([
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
			status: v("grant_failed"),
			error: Hl.optional()
		}),
		n({
			status: v("multiple_actionable_buttons"),
			candidates: mt([pe, pe]).rest(pe)
		})
	]);
	function er(e) {
		return new h(Xa, Qa, e);
	}
	var Kl = u({
		PayloadSchema: () => tr,
		ResultSchema: () => Yl,
		commandType: () => ar,
		create: () => rr
	});
	const tr = n({
		browser_id: i(),
		tab_id: i()
	}), Yl = Ne, ar = "tab_siwc_detect";
	function rr(e) {
		return new h(ar, tr, e);
	}
	var Xl = u({
		PayloadSchema: () => ir,
		ResultSchema: () => Ql,
		commandType: () => sr,
		create: () => nr
	});
	const sr = "tab_siwc_inspect_outcome", ir = n({
		browser_id: i(),
		tab_id: i()
	}), Ql = G("status", [
		n({ status: b(["pending", "unknown"]) }),
		n({
			status: v("auth_page_ready"),
			tabId: i()
		}),
		n({
			status: v("auth_error"),
			tabId: i(),
			httpStatus: d().int().min(400).max(599),
			action: b([
				"restart_sign_in",
				"reauthenticate",
				"stop",
				"handoff"
			]),
			message: i().optional(),
			request_id: De,
			retryAtMs: d().int().nonnegative().safe().optional()
		})
	]);
	function nr(e) {
		return new h(sr, ir, e);
	}
	var eu = u({
		PayloadSchema: () => or,
		ResultSchema: () => tu,
		commandType: () => cr,
		create: () => au
	});
	const or = n({ browser_id: i() }), tu = n({ display_truncate_max_chars: d().int().positive().optional() }), cr = "runtime_config";
	function au(e) {
		return new h(cr, or, e);
	}
	var ru = u({
		PayloadSchema: () => dr,
		ResultSchema: () => su,
		commandType: () => lr,
		create: () => ur
	});
	const dr = n({
		browser_id: i(),
		name: i()
	}), su = n({}), lr = "name_session";
	function ur(e) {
		return new h(lr, dr, e);
	}
	var iu = u({
		PayloadSchema: () => hr,
		ResultSchema: () => nu,
		commandType: () => mr,
		create: () => pr
	});
	const hr = n({ browser_id: i() }), nu = n({ id: i().optional() }), mr = "selected_tab";
	function pr(e) {
		return new h(mr, hr, e);
	}
	var ou = u({
		PayloadSchema: () => fr,
		ResultSchema: () => cu,
		commandType: () => _r,
		create: () => yr
	});
	const fr = n({ browser_id: i() }), cu = n({ tabs: g(n({
		id: i(),
		providerTabId: i().optional(),
		url: i().optional(),
		title: i().optional()
	})) }), _r = "list_tabs";
	function yr(e) {
		return new h(_r, fr, e);
	}
	var du = u({
		PayloadSchema: () => br,
		ResultSchema: () => lu,
		commandType: () => wr,
		create: () => gr
	});
	const br = n({ browser_id: i() }), lu = n({ windows: g(n({
		id: i(),
		name: i().optional(),
		tabs: g(n({
			id: i().optional(),
			title: i().optional(),
			url: i().optional(),
			active: S(),
			claimStatus: b([
				"unclaimed",
				"thisSession",
				"otherSession"
			]).optional()
		}))
	})) }), wr = "list_browser_windows";
	function gr(e) {
		return new h(wr, br, e);
	}
	var uu = u({
		ContentTypeSchema: () => vr,
		PayloadSchema: () => Sr,
		ResultSchema: () => hu,
		commandType: () => xr,
		create: () => Tr
	});
	const vr = b([
		"html",
		"text",
		"domSnapshot"
	]), Sr = n({
		browser_id: i(),
		urls: g(i()),
		content_type: vr,
		timeout_ms: d().int().positive().optional()
	}), hu = n({ results: g(n({
		url: i(),
		title: i().nullable(),
		content: i().nullable()
	})) }), xr = "tabs_content";
	function Tr(e) {
		return new h(xr, Sr, e);
	}
	const mu = n({
		readOnlyHint: S().optional(),
		untrustedContentHint: S().optional(),
		consequentialHint: S().optional()
	}), pu = n({
		name: i(),
		call_name: i(),
		registration_id: i(),
		title: i().optional(),
		description: i().optional(),
		input_schema: F(),
		annotations: mu.optional(),
		origin: i().optional(),
		pageUrl: i().optional()
	});
	var fu = u({
		PayloadSchema: () => $r,
		ResultSchema: () => kr,
		commandType: () => Rr,
		create: () => Cr
	});
	const $r = n({
		browser_id: i(),
		tab_id: i()
	}), kr = n({ tools: g(pu) }), Rr = "webmcp_list_tools";
	function Cr(e) {
		return new h(Rr, $r, e);
	}
	var _u = u({
		PayloadSchema: () => Ir,
		ResultSchema: () => yu,
		commandType: () => Pr,
		create: () => Er
	});
	const Ir = n({
		browser_id: i(),
		tab_id: i(),
		tool_name: i(),
		tool_description: i().optional(),
		tool_origin: i().optional(),
		tool_title: i().optional(),
		registration_id: i(),
		input: F(),
		timeout_ms: d().int().positive().optional()
	}), yu = n({ result: F() }), Pr = "webmcp_invoke_tool";
	function Er(e) {
		return new h(Pr, Ir, e);
	}
	var bu = u({
		PayloadSchema: () => Ar,
		ResultSchema: () => wu,
		commandType: () => Or,
		create: () => Mr
	});
	const Ar = n({
		browser_id: i(),
		tab_id: i(),
		url: i(),
		prepare_accessibility: v(!0).optional()
	}), wu = n({}), Or = "navigate_tab_url";
	function Mr(e) {
		return new h(Or, Ar, e);
	}
	var gu = u({
		PayloadSchema: () => Nr,
		ResultSchema: () => vu,
		commandType: () => Dr,
		create: () => yt
	});
	const Nr = n({
		browser_id: i(),
		tab_id: i()
	}), vu = n({}), Dr = "navigate_tab_back";
	function yt(e) {
		return new h(Dr, Nr, e);
	}
	var Su = u({
		PayloadSchema: () => Br,
		ResultSchema: () => xu,
		commandType: () => jr,
		create: () => bt
	});
	const Br = n({
		browser_id: i(),
		tab_id: i()
	}), xu = n({}), jr = "navigate_tab_forward";
	function bt(e) {
		return new h(jr, Br, e);
	}
	var Tu = u({
		PayloadSchema: () => Lr,
		ResultSchema: () => $u,
		commandType: () => qr,
		create: () => Zr
	});
	const Lr = n({
		browser_id: i(),
		tab_id: i()
	}), $u = n({}), qr = "navigate_tab_reload";
	function Zr(e) {
		return new h(qr, Lr, e);
	}
	var ku = u({
		PayloadSchema: () => Ur,
		ResultSchema: () => Ru,
		commandType: () => Fr,
		create: () => Vr
	});
	const Ur = n({
		browser_id: i(),
		tab_id: i()
	}), Ru = n({
		id: i(),
		title: i().optional(),
		url: i().optional()
	}), Fr = "browser_user_claim_tab";
	function Vr(e) {
		return new h(Fr, Ur, e);
	}
	var Cu = u({
		PayloadSchema: () => Wr,
		ResultSchema: () => zr,
		commandType: () => Hr,
		create: () => Gr
	});
	const Wr = n({
		browser_id: i(),
		tab_id: i().optional()
	}), zr = G("kind", [
		n({
			kind: v("library_file"),
			libraryFileId: i().min(1),
			fileId: i().min(1),
			fileName: i(),
			mimeType: i(),
			title: i(),
			url: i()
		}),
		n({
			kind: v("text"),
			text: i(),
			title: i(),
			truncated: S(),
			url: i()
		}),
		n({
			dataBase64: i(),
			fileName: i(),
			kind: v("document"),
			mimeType: i(),
			title: i(),
			url: i()
		})
	]), Hr = "browser_user_get_tab_context";
	function Gr(e) {
		return new h(Hr, Wr, e);
	}
	var Iu = u({
		PayloadSchema: () => Jr,
		ResultSchema: () => Pu,
		commandType: () => Kr,
		create: () => Yr
	});
	const Jr = n({ browser_id: i() }), Pu = n({ tabs: g(n({
		id: i(),
		providerTabId: i().optional(),
		title: i().optional(),
		url: i().optional(),
		lastOpened: i().optional(),
		tabGroup: i().optional()
	})) }), Kr = "browser_user_open_tabs";
	function Yr(e) {
		return new h(Kr, Jr, e);
	}
	var Eu = u({
		PayloadSchema: () => Xr,
		ResultSchema: () => Au,
		commandType: () => Qr,
		create: () => es
	});
	const Xr = n({
		browser_id: i(),
		queries: g(i()).min(1).optional(),
		limit: d().int().positive().optional(),
		from: i().optional(),
		to: i().optional()
	}), Au = n({ items: g(n({
		url: i(),
		title: i().optional(),
		dateVisited: i()
	})) }), Qr = "browser_user_history";
	function es(e) {
		return new h(Qr, Xr, e);
	}
	var Ou = u({
		LogLevelSchema: () => Be,
		PayloadSchema: () => ts,
		ResultSchema: () => Mu,
		commandType: () => as,
		create: () => rs
	});
	const Be = b([
		"debug",
		"info",
		"log",
		"warn",
		"error"
	]), ts = n({
		browser_id: i(),
		tab_id: i(),
		filter: i().optional(),
		levels: g(Be).optional(),
		limit: d().int().positive().optional()
	}), Mu = n({ logs: g(n({
		level: Be,
		message: i(),
		timestamp: i(),
		url: i().optional()
	})) }), as = "tab_dev_logs";
	function rs(e) {
		return new h(as, ts, e);
	}
	var Nu = u({
		JsDialogTypeSchema: () => ss,
		PayloadSchema: () => ns,
		ResultDialogSchema: () => is,
		ResultSchema: () => Du,
		commandType: () => os,
		create: () => cs
	});
	const ss = b([
		"alert",
		"beforeunload",
		"confirm",
		"prompt"
	]), is = n({
		id: i(),
		type: ss
	}), ns = n({
		browser_id: i(),
		tab_id: i()
	}), Du = n({ dialog: is.nullable() }), os = "tab_get_js_dialog";
	function cs(e) {
		return new h(os, ns, e);
	}
	var Bu = u({
		PayloadSchema: () => ds,
		ResultSchema: () => ju,
		commandType: () => ls,
		create: () => je
	});
	const ds = n({
		action: b(["accept", "dismiss"]),
		browser_id: i(),
		dialog_id: i(),
		prompt_text: i().optional(),
		tab_id: i()
	}), ju = n({}), ls = "tab_handle_js_dialog";
	function je(e) {
		return new h(ls, ds, e);
	}
	var Lu = u({
		PayloadSchema: () => us,
		ResultSchema: () => qu,
		commandType: () => hs,
		create: () => ms
	});
	const us = n({
		browser_id: i(),
		tab_id: i()
	}), qu = n({ path: i() }), hs = "tab_content_export";
	function ms(e) {
		return new h(hs, us, e);
	}
	var Zu = u({
		GSuiteExportTypeSchema: () => ps,
		PayloadSchema: () => fs,
		ResultSchema: () => Uu,
		commandType: () => _s,
		create: () => ys
	});
	const ps = b([
		"pdf",
		"md",
		"xlsx",
		"csv",
		"docx",
		"pptx"
	]), fs = n({
		browser_id: i(),
		tab_id: i(),
		format: ps
	}), Uu = n({ path: i() }), _s = "tab_content_export_gsuite";
	function ys(e) {
		return new h(_s, fs, e);
	}
	var Fu = u({
		PayloadSchema: () => bs,
		ResultSchema: () => Vu,
		commandType: () => ws,
		create: () => gs
	});
	const bs = n({
		browser_id: i(),
		tab_id: i()
	}), Vu = Q([
		n({ path: i() }),
		n({ status: v("ad_playing") }),
		n({
			status: v("login_required"),
			message: i()
		})
	]), ws = "tab_content_export_youtube_transcript";
	function gs(e) {
		return new h(ws, bs, e);
	}
	var Wu = u({
		PayloadSchema: () => vs,
		ResultSchema: () => zu,
		commandType: () => Ss,
		create: () => xs
	});
	const vs = n({
		browser_id: i(),
		tab_id: i()
	}), zu = n({ text: i() }), Ss = "tab_clipboard_read_text";
	function xs(e) {
		return new h(Ss, vs, e);
	}
	var Hu = u({
		PayloadSchema: () => Ts,
		ResultSchema: () => Gu,
		commandType: () => $s,
		create: () => ks
	});
	const Ts = n({
		browser_id: i(),
		tab_id: i(),
		text: i()
	}), Gu = n({}), $s = "tab_clipboard_write_text";
	function ks(e) {
		return new h($s, Ts, e);
	}
	var Ju = u({
		PayloadSchema: () => Rs,
		ResultSchema: () => Xu,
		commandType: () => Cs,
		create: () => Is
	});
	const Yu = n({
		entries: g(n({
			mime_type: i(),
			text: i().optional(),
			base64: i().optional()
		}).superRefine((e, t) => {
			e.text !== void 0 == (e.base64 !== void 0) && t.addIssue({
				code: m.custom,
				message: "Clipboard entries must set exactly one of text or base64"
			});
		})),
		presentation_style: b([
			"unspecified",
			"inline",
			"attachment"
		]).optional()
	}), Rs = n({
		browser_id: i(),
		tab_id: i()
	}), Xu = n({ items: g(Yu) }), Cs = "tab_clipboard_read";
	function Is(e) {
		return new h(Cs, Rs, e);
	}
	var Qu = u({
		PayloadSchema: () => Ps,
		ResultSchema: () => ah,
		commandType: () => Es,
		create: () => As
	});
	const th = n({
		entries: g(n({
			mime_type: i(),
			text: i().optional(),
			base64: i().optional()
		}).superRefine((e, t) => {
			e.text !== void 0 == (e.base64 !== void 0) && t.addIssue({
				code: m.custom,
				message: "Clipboard entries must set exactly one of text or base64"
			});
		})),
		presentation_style: b([
			"unspecified",
			"inline",
			"attachment"
		]).optional()
	}), Ps = n({
		browser_id: i(),
		tab_id: i(),
		items: g(th)
	}), ah = n({}), Es = "tab_clipboard_write";
	function As(e) {
		return new h(Es, Ps, e);
	}
	var rh = u({
		PayloadSchema: () => Os,
		ResultSchema: () => sh,
		commandType: () => Ms,
		create: () => Ns
	});
	const Os = n({
		browser_id: i(),
		tab_id: i(),
		fullPage: S().optional(),
		cropX: d().optional(),
		cropY: d().optional(),
		cropWidth: d().optional(),
		cropHeight: d().optional()
	}), sh = n({ data: i() }), Ms = "tab_screenshot";
	function Ns(e) {
		return new h(Ms, Os, e);
	}
	var ih = u({
		PayloadSchema: () => Ds,
		ResultSchema: () => nh,
		commandType: () => Bs,
		create: () => js
	});
	const Ds = n({
		browser_id: i(),
		tab_id: i(),
		content: b([
			"axState",
			"screenshot",
			"axStateAndScreenshot"
		]),
		disable_diffing: S().optional()
	}), nh = n({
		state: i().optional(),
		data: i().optional(),
		screenshot_unavailable: i().optional(),
		snapshotId: i().optional(),
		siwc: Ne.optional()
	}), Bs = "tab_ax_get_state";
	function js(e) {
		return new h(Bs, Ds, e);
	}
	var oh = u({
		ActionSchema: () => Ls,
		PayloadSchema: () => qs,
		ResultSchema: () => ch,
		commandType: () => Zs,
		create: () => Us
	});
	const wt = mt([d(), d()]), ee = d().int().nonnegative(), gt = Q([ee, wt]), Ls = G("kind", [
		n({
			kind: v("paste"),
			element_index: ee.nullable(),
			text: i(),
			format: b([
				"text",
				"md",
				"html"
			]).optional()
		}),
		n({
			kind: v("click"),
			target: gt,
			mouse_button: b([
				"left",
				"right",
				"middle",
				"l",
				"r",
				"m"
			]).optional(),
			click_count: d().int().positive().optional(),
			key: i().optional(),
			duration: d().finite().min(0).max(30).optional()
		}),
		n({
			kind: v("move"),
			target: gt
		}),
		n({
			kind: v("drag"),
			from: wt,
			to: wt
		}),
		n({
			kind: v("perform_secondary_action"),
			element_index: ee,
			action: i()
		}),
		n({
			kind: v("press_key"),
			element_index: ee.nullable(),
			key: i(),
			duration: d().finite().min(0).max(30).optional()
		}),
		n({
			kind: v("scroll"),
			target: gt,
			direction: b([
				"up",
				"down",
				"left",
				"right",
				"u",
				"d",
				"l",
				"r"
			]),
			pages: d().optional()
		}),
		n({
			kind: v("select_text"),
			element_index: ee,
			text: i(),
			prefix: i().optional(),
			suffix: i().optional(),
			selection_type: b([
				"text",
				"cursor_before",
				"cursor_after"
			]).optional()
		}),
		n({
			kind: v("set_value"),
			element_index: ee,
			value: i()
		}),
		n({
			kind: v("type_text"),
			element_index: ee.nullable(),
			text: i()
		})
	]), qs = n({
		browser_id: i(),
		tab_id: i(),
		action: Ls
	}), ch = n({}), Zs = "tab_ax_action";
	function Us(e) {
		return new h(Zs, qs, e);
	}
	var dh = u({
		PayloadSchema: () => Fs,
		ResultSchema: () => lh,
		commandType: () => Vs,
		create: () => Le
	});
	const Fs = n({
		browser_id: i(),
		selector: i().optional(),
		selector_mode: v("all").optional(),
		tab_id: i(),
		script: i(),
		timeout_ms: d().int().positive().optional()
	}), lh = n({ value: F().optional() }), Vs = "playwright_evaluate";
	function Le(e) {
		return new h(Vs, Fs, e);
	}
	var uh = u({
		PayloadSchema: () => Ws,
		ResultSchema: () => hh,
		commandType: () => zs,
		create: () => Hs
	});
	const Ws = n({
		browser_id: i(),
		tab_id: i(),
		x: d(),
		y: d(),
		button: d().optional(),
		keys: g(i()).optional()
	}), hh = n({}), zs = "cua_click";
	function Hs(e) {
		return new h(zs, Ws, e);
	}
	var mh = u({
		PayloadSchema: () => Gs,
		ResultSchema: () => ph,
		commandType: () => Js,
		create: () => Ks
	});
	const Gs = n({
		browser_id: i(),
		tab_id: i(),
		x: d(),
		y: d(),
		timeout_ms: d().int().positive().optional()
	}), ph = n({}), Js = "cua_download_media";
	function Ks(e) {
		return new h(Js, Gs, e);
	}
	var fh = u({
		PayloadSchema: () => Ys,
		ResultSchema: () => _h,
		commandType: () => Xs,
		create: () => Qs
	});
	const Ys = n({
		browser_id: i(),
		tab_id: i(),
		x: d(),
		y: d(),
		keys: g(i()).optional()
	}), _h = n({}), Xs = "cua_double_click";
	function Qs(e) {
		return new h(Xs, Ys, e);
	}
	var yh = u({
		PayloadSchema: () => vt,
		ResultSchema: () => bh,
		commandType: () => ei,
		create: () => ti
	});
	const vt = n({
		browser_id: i(),
		tab_id: i(),
		keys: g(i()),
		duration: d().finite().min(0).max(30).optional()
	}), bh = n({}), ei = "cua_keypress";
	function ti(e) {
		return new h(ei, vt, e);
	}
	var wh = u({
		PayloadSchema: () => ai,
		ResultSchema: () => gh,
		commandType: () => ri,
		create: () => si
	});
	const ai = n({
		browser_id: i(),
		tab_id: i(),
		path: g(n({
			x: d(),
			y: d()
		})),
		keys: g(i()).optional()
	}), gh = n({}), ri = "cua_drag";
	function si(e) {
		return new h(ri, ai, e);
	}
	var vh = u({
		PayloadSchema: () => ii,
		ResultSchema: () => Sh,
		commandType: () => ni,
		create: () => oi
	});
	const ii = n({
		browser_id: i(),
		tab_id: i(),
		x: d(),
		y: d(),
		keys: g(i()).optional()
	}), Sh = n({}), ni = "cua_move";
	function oi(e) {
		return new h(ni, ii, e);
	}
	var xh = u({
		PayloadSchema: () => ci,
		ResultSchema: () => Th,
		commandType: () => di,
		create: () => li
	});
	const ci = n({
		browser_id: i(),
		tab_id: i(),
		x: d(),
		y: d(),
		scroll_x: d(),
		scroll_y: d(),
		keys: g(i()).optional()
	}), Th = n({}), di = "cua_scroll";
	function li(e) {
		return new h(di, ci, e);
	}
	var $h = u({
		PayloadSchema: () => ui,
		ResultSchema: () => kh,
		commandType: () => hi,
		create: () => mi
	});
	const ui = n({
		browser_id: i(),
		tab_id: i(),
		text: i()
	}), kh = n({}), hi = "cua_type";
	function mi(e) {
		return new h(hi, ui, e);
	}
	const ce = i({
		required_error: "node_id is required",
		invalid_type_error: "node_id must be a string"
	}).min(1, "node_id must not be empty");
	var Rh = u({
		DomNodeIdSchema: () => ce,
		PayloadSchema: () => pi,
		ResultSchema: () => Ch,
		commandType: () => fi,
		create: () => _i
	});
	const pi = n({
		browser_id: i(),
		tab_id: i(),
		node_id: ce
	}), Ch = n({}), fi = "dom_cua_click";
	function _i(e) {
		return new h(fi, pi, e);
	}
	var Ih = u({
		PayloadSchema: () => yi,
		ResultSchema: () => Ph,
		commandType: () => bi,
		create: () => wi
	});
	const yi = n({
		browser_id: i(),
		tab_id: i(),
		node_id: ce,
		timeout_ms: d().int().positive().optional()
	}), Ph = n({}), bi = "dom_cua_download_media";
	function wi(e) {
		return new h(bi, yi, e);
	}
	var Eh = u({
		PayloadSchema: () => gi,
		ResultSchema: () => Ah,
		commandType: () => vi,
		create: () => Si
	});
	const gi = n({
		browser_id: i(),
		tab_id: i(),
		node_id: ce
	}), Ah = n({}), vi = "dom_cua_double_click";
	function Si(e) {
		return new h(vi, gi, e);
	}
	var Oh = u({
		PayloadSchema: () => xi,
		ResultSchema: () => Mh,
		commandType: () => Ti,
		create: () => $i
	});
	const xi = n({
		browser_id: i(),
		tab_id: i()
	}), Mh = F(), Ti = "dom_cua_get_visible_dom";
	function $i(e) {
		return new h(Ti, xi, e);
	}
	var Nh = u({
		PayloadSchema: () => ki,
		ResultSchema: () => Dh,
		commandType: () => Ri,
		create: () => Ci
	});
	const ki = n({
		browser_id: i(),
		tab_id: i(),
		keys: g(i())
	}), Dh = n({}), Ri = "dom_cua_keypress";
	function Ci(e) {
		return new h(Ri, ki, e);
	}
	var Bh = u({
		PayloadSchema: () => Ii,
		ResultSchema: () => jh,
		commandType: () => Pi,
		create: () => Ei
	});
	const Ii = n({
		browser_id: i(),
		tab_id: i(),
		scroll_x: d(),
		scroll_y: d(),
		node_id: ce.optional()
	}), jh = n({}), Pi = "dom_cua_scroll";
	function Ei(e) {
		return new h(Pi, Ii, e);
	}
	var Lh = u({
		PayloadSchema: () => Ai,
		ResultSchema: () => qh,
		commandType: () => Oi,
		create: () => Mi
	});
	const Ai = n({
		browser_id: i(),
		tab_id: i(),
		text: i()
	}), qh = n({}), Oi = "dom_cua_type";
	function Mi(e) {
		return new h(Oi, Ai, e);
	}
	var Zh = u({
		PayloadSchema: () => Ni,
		ResultSchema: () => Uh,
		commandType: () => Di,
		create: () => Bi
	});
	const Ni = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		modifiers: g(b([
			"Alt",
			"Control",
			"ControlOrMeta",
			"Meta",
			"Shift"
		])).optional(),
		button: b([
			"left",
			"right",
			"middle"
		]).optional(),
		force: S().optional(),
		timeout_ms: d().int().positive().optional()
	}), Uh = n({}), Di = "playwright_locator_click";
	function Bi(e) {
		return new h(Di, Ni, e);
	}
	var Fh = u({
		PayloadSchema: () => ji,
		ResultSchema: () => Vh,
		commandType: () => Li,
		create: () => qi
	});
	const ji = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		modifiers: g(b([
			"Alt",
			"Control",
			"ControlOrMeta",
			"Meta",
			"Shift"
		])).optional(),
		button: b([
			"left",
			"right",
			"middle"
		]).optional(),
		force: S().optional(),
		timeout_ms: d().int().positive().optional()
	}), Vh = n({}), Li = "playwright_locator_dblclick";
	function qi(e) {
		return new h(Li, ji, e);
	}
	var Wh = u({
		PayloadSchema: () => Zi,
		ResultSchema: () => zh,
		commandType: () => Ui,
		create: () => Fi
	});
	const Zi = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		timeout_ms: d().int().positive().optional()
	}), zh = n({ path: i() }), Ui = "playwright_locator_download_media";
	function Fi(e) {
		return new h(Ui, Zi, e);
	}
	var Hh = u({
		PayloadSchema: () => Vi,
		ResultSchema: () => Gh,
		commandType: () => Wi,
		create: () => St
	});
	const Vi = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		value: i(),
		replace: S(),
		timeout_ms: d().int().positive().optional()
	}), Gh = n({}), Wi = "playwright_locator_fill";
	function St(e) {
		return new h(Wi, Vi, e);
	}
	var Jh = u({
		PayloadSchema: () => zi,
		ResultSchema: () => Kh,
		commandType: () => Hi,
		create: () => Gi
	});
	const zi = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		value: i(),
		timeout_ms: d().int().positive().optional()
	}), Kh = n({}), Hi = "playwright_locator_press";
	function Gi(e) {
		return new h(Hi, zi, e);
	}
	var Yh = u({
		PayloadSchema: () => Ji,
		ResultSchema: () => Xh,
		commandType: () => Ki,
		create: () => Yi
	});
	const Ji = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		value: i(),
		timeout_ms: d().int().positive().optional()
	}), Xh = n({}), Ki = "playwright_locator_press_sequentially";
	function Yi(e) {
		return new h(Ki, Ji, e);
	}
	var Qh = u({
		PayloadSchema: () => Xi,
		ResultSchema: () => em,
		commandType: () => Qi,
		create: () => en
	});
	const Xi = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		state: b([
			"attached",
			"detached",
			"visible",
			"hidden"
		]),
		timeout_ms: d().int().positive().optional()
	}), em = n({}), Qi = "playwright_locator_wait_for";
	function en(e) {
		return new h(Qi, Xi, e);
	}
	var tm = u({
		PayloadSchema: () => tn,
		ResultSchema: () => am,
		commandType: () => an,
		create: () => xt
	});
	const tn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		include_diagnostics: S().optional(),
		timeout_ms: d().int().positive().optional()
	}), am = n({
		count: d().int(),
		diagnostics: n({
			visibleCount: d().int(),
			matches: g(n({
				tag: i(),
				role: i().nullable(),
				type: i().nullable(),
				ariaLabel: i().nullable(),
				text: i(),
				visible: S(),
				disabled: S()
			}))
		}).optional()
	}), an = "playwright_locator_count";
	function xt(e) {
		return new h(an, tn, e);
	}
	var rm = u({
		PayloadSchema: () => sn,
		ResultSchema: () => sm,
		SelectOptionSchema: () => rn,
		commandType: () => nn,
		create: () => on
	});
	const rn = n({
		value: i().optional(),
		label: i().optional(),
		index: d().int().nonnegative().optional()
	}).superRefine((e, t) => {
		e.value === void 0 && e.label === void 0 && e.index === void 0 && t.addIssue({
			code: m.custom,
			message: "Select option requires value, label, or index"
		});
	}), sn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		selections: g(rn).min(1),
		timeout_ms: d().int().positive().optional()
	}), sm = n({}), nn = "playwright_locator_select_option";
	function on(e) {
		return new h(nn, sn, e);
	}
	var im = u({
		PayloadSchema: () => cn,
		ResultSchema: () => nm,
		commandType: () => dn,
		create: () => ln
	});
	const cn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		checked: S(),
		force: S().optional(),
		timeout_ms: d().int().positive().optional()
	}), nm = n({}), dn = "playwright_locator_set_checked";
	function ln(e) {
		return new h(dn, cn, e);
	}
	var om = u({
		PayloadSchema: () => un,
		ResultSchema: () => cm,
		commandType: () => hn,
		create: () => mn
	});
	const un = n({
		browser_id: i(),
		tab_id: i(),
		selector: i()
	}), cm = n({ value: S() }), hn = "playwright_locator_is_visible";
	function mn(e) {
		return new h(hn, un, e);
	}
	var dm = u({
		PayloadSchema: () => pn,
		ResultSchema: () => lm,
		commandType: () => fn,
		create: () => _n
	});
	const pn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i()
	}), lm = n({ value: S() }), fn = "playwright_locator_is_enabled";
	function _n(e) {
		return new h(fn, pn, e);
	}
	var um = u({
		PayloadSchema: () => yn,
		ResultSchema: () => hm,
		commandType: () => bn,
		create: () => wn
	});
	const yn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		timeout_ms: d().int().positive().optional()
	}), hm = n({ values: g(i()) }), bn = "playwright_locator_all_text_contents";
	function wn(e) {
		return new h(bn, yn, e);
	}
	var mm = u({
		PayloadSchema: () => gn,
		ResultSchema: () => pm,
		commandType: () => vn,
		create: () => Sn
	});
	const gn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		timeout_ms: d().int().positive().optional()
	}), pm = n({ value: i().nullable() }), vn = "playwright_locator_text_content";
	function Sn(e) {
		return new h(vn, gn, e);
	}
	var fm = u({
		PayloadSchema: () => xn,
		ResultSchema: () => _m,
		commandType: () => Tn,
		create: () => $n
	});
	const xn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		timeout_ms: d().int().positive().optional()
	}), _m = n({ value: i() }), Tn = "playwright_locator_inner_text";
	function $n(e) {
		return new h(Tn, xn, e);
	}
	var ym = u({
		PayloadSchema: () => kn,
		ResultSchema: () => bm,
		commandType: () => Rn,
		create: () => Cn
	});
	const kn = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		name: i(),
		timeout_ms: d().int().positive().optional()
	}), bm = n({ value: i().nullable() }), Rn = "playwright_locator_get_attribute";
	function Cn(e) {
		return new h(Rn, kn, e);
	}
	var wm = u({
		PayloadSchema: () => In,
		ResultSchema: () => vm,
		commandType: () => Pn,
		create: () => En
	});
	const In = n({
		browser_id: i(),
		tab_id: i(),
		selector: i(),
		relative_selector: i().optional(),
		timeout_ms: d().int().positive().optional()
	}), vm = n({ values: g(n({
		attributes: me(i()),
		inner_text: i(),
		text_content: i().nullable()
	}).nullable()) }), Pn = "playwright_locator_read_all";
	function En(e) {
		return new h(Pn, In, e);
	}
	var Sm = u({
		PayloadSchema: () => An,
		ResultSchema: () => Tm,
		commandType: () => On,
		create: () => Mn
	});
	const xm = b([
		"load",
		"domcontentloaded",
		"networkidle",
		"commit"
	]), An = n({
		browser_id: i(),
		tab_id: i(),
		url: i(),
		wait_until: xm.optional(),
		timeout_ms: d().int().positive().optional()
	}), Tm = n({ url: i().optional() }), On = "playwright_wait_for_url";
	function Mn(e) {
		return new h(On, An, e);
	}
	var $m = u({
		LoadStateSchema: () => Nn,
		PayloadSchema: () => Dn,
		ResultSchema: () => km,
		commandType: () => Bn,
		create: () => jn
	});
	const Nn = b([
		"load",
		"domcontentloaded",
		"networkidle"
	]), Dn = n({
		browser_id: i(),
		tab_id: i(),
		state: Nn.optional(),
		timeout_ms: d().int().positive().optional()
	}), km = n({}), Bn = "playwright_wait_for_load_state";
	function jn(e) {
		return new h(Bn, Dn, e);
	}
	var Rm = u({
		PayloadSchema: () => Ln,
		ResultSchema: () => Cm,
		commandType: () => qn,
		create: () => Zn
	});
	const Ln = n({
		browser_id: i(),
		tab_id: i(),
		timeout_ms: d().int().nonnegative()
	}), Cm = n({}), qn = "playwright_wait_for_timeout";
	function Zn(e) {
		return new h(qn, Ln, e);
	}
	var Im = u({
		PayloadSchema: () => Un,
		ResultSchema: () => Pm,
		commandType: () => Fn,
		create: () => Vn
	});
	const Un = n({
		browser_id: i(),
		tab_id: i()
	}), Pm = n({
		dom_snapshot: i(),
		snapshotId: i().optional(),
		siwc: Ne.optional()
	}), Fn = "playwright_dom_snapshot";
	function Vn(e) {
		return new h(Fn, Un, e);
	}
	var Em = u({
		PayloadSchema: () => Wn,
		ResultSchema: () => Nm,
		commandType: () => zn,
		create: () => Hn
	});
	const Am = n({
		x: d(),
		y: d(),
		width: d(),
		height: d()
	}), Om = n({
		primary: i().nullable().optional(),
		candidates: g(i()),
		frameSelectors: g(i()).optional()
	}), Mm = n({
		nodeId: d().int().positive().nullable().optional(),
		tagName: i(),
		role: i().nullable().optional(),
		visibleText: i().nullable().optional(),
		ariaName: i().nullable().optional(),
		testId: i().nullable().optional(),
		boundingBox: Am.nullable().optional(),
		preview: i(),
		selector: Om
	}), Wn = n({
		browser_id: i(),
		tab_id: i(),
		x: d(),
		y: d(),
		include_non_interactable: S().optional()
	}), Nm = g(Mm), zn = "playwright_element_info";
	function Hn(e) {
		return new h(zn, Wn, e);
	}
	var Dm = u({
		PayloadSchema: () => Gn,
		ResultSchema: () => Bm,
		commandType: () => Jn,
		create: () => Kn
	});
	const Gn = n({
		browser_id: i(),
		tab_id: i(),
		x: d(),
		y: d(),
		include_non_interactable: S().optional()
	}), Bm = n({ data: i() }), Jn = "playwright_element_screenshot";
	function Kn(e) {
		return new h(Jn, Gn, e);
	}
	var jm = u({
		PayloadSchema: () => Yn,
		ResultSchema: () => Lm,
		commandType: () => Xn,
		create: () => Qn
	});
	const Yn = n({
		browser_id: i(),
		tab_id: i(),
		timeout_ms: d().int().positive().optional()
	}), Lm = n({ download_id: i() }), Xn = "playwright_wait_for_download";
	function Qn(e) {
		return new h(Xn, Yn, e);
	}
	var qm = u({
		PayloadSchema: () => eo,
		ResultSchema: () => Zm,
		commandType: () => to,
		create: () => ao
	});
	const eo = n({
		browser_id: i(),
		tab_id: i(),
		download_id: i(),
		timeout_ms: d().int().positive().optional()
	}), Zm = n({ path: i().nullable() }), to = "playwright_download_path";
	function ao(e) {
		return new h(to, eo, e);
	}
	var Um = u({
		PayloadSchema: () => ro,
		ResultSchema: () => Fm,
		commandType: () => so,
		create: () => io
	});
	const ro = n({
		browser_id: i(),
		tab_id: i(),
		timeout_ms: d().int().positive().optional()
	}), Fm = n({
		file_chooser_id: i(),
		is_multiple: S()
	}), so = "playwright_wait_for_file_chooser";
	function io(e) {
		return new h(so, ro, e);
	}
	var Vm = u({
		PayloadSchema: () => no,
		ResultSchema: () => Wm,
		commandType: () => oo,
		create: () => co
	});
	const no = n({
		browser_id: i(),
		tab_id: i(),
		file_chooser_id: i(),
		files: g(i()),
		timeout_ms: d().int().positive().optional()
	}), Wm = n({}), oo = "playwright_file_chooser_set_files";
	function co(e) {
		return new h(oo, no, e);
	}
	var zm = u({
		AtlasCommand: () => h,
		BrowserUserClaimTab: () => ku,
		BrowserUserGetTabContext: () => Cu,
		BrowserUserHistory: () => Eu,
		BrowserUserOpenTabs: () => Iu,
		CloseTab: () => Zl,
		CreateTab: () => Bl,
		CuaClick: () => uh,
		CuaDoubleClick: () => fh,
		CuaDownloadMedia: () => mh,
		CuaDrag: () => wh,
		CuaKeypress: () => yh,
		CuaMove: () => vh,
		CuaScroll: () => xh,
		CuaType: () => $h,
		DomCuaClick: () => Rh,
		DomCuaDoubleClick: () => Eh,
		DomCuaDownloadMedia: () => Ih,
		DomCuaGetVisibleDom: () => Oh,
		DomCuaKeypress: () => Nh,
		DomCuaScroll: () => Bh,
		DomCuaType: () => Lh,
		GetBrowser: () => Rl,
		GetBrowserDocumentation: () => Ol,
		GetBrowserForUrl: () => Nl,
		GetDefaultBrowser: () => Il,
		GetDocumentation: () => El,
		GetTab: () => Ll,
		ListBrowserWindows: () => du,
		ListBrowsers: () => $l,
		ListTabs: () => ou,
		ManualHandoff: () => Wl,
		MarkTab: () => Fl,
		NameSession: () => ru,
		NavigateTab: () => bu,
		NavigateTabBack: () => gu,
		NavigateTabForward: () => Su,
		NavigateTabReload: () => Tu,
		PlaywrightDomSnapshot: () => Im,
		PlaywrightDownloadPath: () => qm,
		PlaywrightElementInfo: () => Em,
		PlaywrightElementScreenshot: () => Dm,
		PlaywrightEvaluate: () => dh,
		PlaywrightFileChooserSetFiles: () => Vm,
		PlaywrightLocatorAllTextContents: () => um,
		PlaywrightLocatorClick: () => Zh,
		PlaywrightLocatorCount: () => tm,
		PlaywrightLocatorDblclick: () => Fh,
		PlaywrightLocatorDownloadMedia: () => Wh,
		PlaywrightLocatorFill: () => Hh,
		PlaywrightLocatorGetAttribute: () => ym,
		PlaywrightLocatorInnerText: () => fm,
		PlaywrightLocatorIsEnabled: () => dm,
		PlaywrightLocatorIsVisible: () => om,
		PlaywrightLocatorPress: () => Jh,
		PlaywrightLocatorPressSequentially: () => Yh,
		PlaywrightLocatorReadAll: () => wm,
		PlaywrightLocatorSelectOption: () => rm,
		PlaywrightLocatorSetChecked: () => im,
		PlaywrightLocatorTextContent: () => mm,
		PlaywrightLocatorWaitFor: () => Qh,
		PlaywrightWaitForDownload: () => jm,
		PlaywrightWaitForFileChooser: () => Um,
		PlaywrightWaitForLoadState: () => $m,
		PlaywrightWaitForTimeout: () => Rm,
		PlaywrightWaitForURL: () => Sm,
		RuntimeConfig: () => eu,
		SelectedTab: () => iu,
		SiwcAuthenticate: () => Gl,
		SiwcDetect: () => Kl,
		SiwcInspectOutcome: () => Xl,
		TabAxAction: () => oh,
		TabAxGetState: () => ih,
		TabClipboardRead: () => Ju,
		TabClipboardReadText: () => Wu,
		TabClipboardWrite: () => Qu,
		TabClipboardWriteText: () => Hu,
		TabContentExport: () => Lu,
		TabContentExportGSuite: () => Zu,
		TabContentExportYouTubeTranscript: () => Fu,
		TabDevLogs: () => Ou,
		TabGetJsDialog: () => Nu,
		TabHandleJsDialog: () => Bu,
		TabScreenshot: () => rh,
		TabsContent: () => uu,
		WebMcpInvokeTool: () => _u,
		WebMcpListTools: () => fu
	}), lo = class {
		#e;
		#t;
		#a;
		constructor({ createBrowser: e, onBrowserUsed: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async list() {
			return await this.#a.send({ command: fa() });
		}
		async get(e) {
			if (!e) throw new Error("browsers.get requires a browser id");
			const t = await this.#a.send({ command: ba({ id: e }) });
			return this.#r(t);
		}
		async getDefault() {
			const e = await this.#a.send({ command: va() });
			return this.#r(e);
		}
		async getForUrl(e) {
			const t = await this.#a.send({ command: Pa({ url: e }) });
			return this.#r(t);
		}
		#r(e) {
			return this.#t?.(e), this.#e({
				browserInfo: e,
				onBrowserUsed: () => this.#t?.(e),
				transport: this.#a
			});
		}
	}, Tt = class {
		#e;
		constructor(e) {
			this.#e = e;
		}
		async get(e) {
			return await this.#e.send({ command: Ta({ name: e }) });
		}
	}, uo = class {
		constructor({ createBrowser: e, onBrowserUsed: t, transport: a }) {
			if (!a) throw new Error("Agent requires a transport instance");
			this.documentation = new Tt(a), this.browsers = new lo({
				createBrowser: e,
				onBrowserUsed: t,
				transport: a
			});
		}
	}, ho = class {
		#e;
		#t;
		#a;
		#r;
		constructor({ browserId: e, createTab: t, supportsWindowSelection: a = !1, transport: r }) {
			this.#e = e, this.#t = t, this.#a = a, this.#r = r;
		}
		async new(e) {
			if (e !== void 0 && !this.#a) throw new Error("This browser does not support window selection.");
			const t = Oa.parse(e), a = await this.#r.send({ command: Ba({
				browser_id: this.#e,
				...t
			}) });
			return this.#t(a);
		}
		async selected() {
			const e = await this.#r.send({ command: pr({ browser_id: this.#e }) });
			if (e.id) return this.#t(e);
		}
		async list() {
			return (await this.#r.send({ command: yr({ browser_id: this.#e }) })).tabs;
		}
		async content(e) {
			const t = Tr({
				browser_id: this.#e,
				urls: e.urls,
				content_type: e.contentType,
				...e.timeoutMs === void 0 ? {} : { timeout_ms: e.timeoutMs }
			});
			return t.parse(), e.urls.length === 0 ? [] : (await this.#r.send({ command: t })).results;
		}
		async get(e) {
			if (!e) throw new Error("tabs.get requires a tab id");
			const t = await this.#r.send({ command: ft({
				browser_id: this.#e,
				tab_id: e
			}) });
			return this.#t(t);
		}
	};
	const Hm = () => \`req-\${Date.now().toString(16)}-\${Math.random().toString(16).slice(2)}\`, qe = (e) => {
		const t = atob(e), a = new Uint8Array(t.length);
		for (let r = 0; r < t.length; r += 1) a[r] = t.charCodeAt(r);
		return a;
	};
	var mo = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, createTab: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async openTabs() {
			return (await this.#a.send({ command: Yr({ browser_id: this.#e }) })).tabs;
		}
		async getTabContext(e) {
			const t = await this.#a.send({ command: Gr({
				browser_id: this.#e,
				tab_id: e === void 0 ? void 0 : po(e, "getTabContext")
			}) }), a = zr.parse(t);
			return a.kind !== "document" ? a : {
				data: qe(a.dataBase64),
				fileName: a.fileName,
				kind: a.kind,
				mimeType: a.mimeType,
				title: a.title,
				url: a.url
			};
		}
		async claimTab(e) {
			const t = po(e, "claimTab"), a = await this.#a.send({ command: Vr({
				browser_id: this.#e,
				tab_id: t
			}) });
			return this.#t(a);
		}
	};
	const po = (e, t) => {
		if (typeof e == "string") {
			if (e.length === 0) throw new Error(\`browser.user.\${t} received an empty tab id\`);
			return e;
		}
		if (e && typeof e == "object" && typeof e.id == "string") return e.id;
		throw new Error(\`browser.user.\${t} expects a tab returned by browser.user.openTabs() or a tab id\`);
	}, fo = Object.getOwnPropertyDescriptor(RegExp.prototype, "source")?.get;
	function fe(e) {
		if (e == null || typeof e != "object" || !fo) return !1;
		try {
			return Reflect.apply(fo, e, []), !0;
		} catch {
			return !1;
		}
	}
	function _o(e) {
		if (e == null || typeof e != "object") return !1;
		const t = Object.getPrototypeOf(e);
		return t === null || Object.getPrototypeOf(t) === null;
	}
	function Gm(e, t) {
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
	function Jm(e, t) {
		const a = e instanceof Error ? e.message : String(e);
		return /strict mode violation/i.test(a) ? "multiple_matches" : /intercept|receives pointer events/i.test(a) ? "intercepted" : t.matchCount === 0 ? "no_matches" : t.visibleCount === 0 ? "no_visible_match" : "action_failed";
	}
	function Km(e, t) {
		const a = bo(t);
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
	function yo(e, t, a) {
		const r = bo(t), s = a === "all" ? "locator.evaluateAll" : "locator.evaluate";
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
	function bo(e) {
		if (e === void 0) return "undefined";
		try {
			const t = JSON.stringify(e);
			if (t !== void 0) return t;
		} catch (t) {
			throw _e(t, "playwright.evaluate arg must be JSON-serializable");
		}
		throw new Error("playwright.evaluate arg must be JSON-serializable");
	}
	function wo(e, t) {
		const { x: a, y: r } = t;
		if (!Number.isFinite(a) || !Number.isFinite(r)) throw new Error(\`\${e} requires numeric x and y coordinates\`);
		return {
			x: a,
			y: r
		};
	}
	function Ym(e) {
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
	const go = Symbol("browserAuthSelectorDetails");
	var ye = class A {
		#e;
		#t;
		#a;
		#r;
		#s;
		#i;
		#n;
		constructor({ browserId: t, tabId: a, selector: r, transport: s, collectionReadCache: o, collectionReadIndex: c, collectionRelativeSelector: l }) {
			this.#e = t, this.#t = a, this.#a = r, this.#r = s, this.#s = o, this.#i = c, this.#n = l;
		}
		static browserAuthSelector(t) {
			return t[go]();
		}
		[go]() {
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
					command: Bi({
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
					command: qi({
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
			const r = I(a), s = Ym(t);
			try {
				await this.#r.send({
					command: on({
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
					command: St({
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
					command: St({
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
					command: Yi({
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
					command: Gi({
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
					command: ln({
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
					command: en({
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
			return (await this.#r.send({ command: xt({
				browser_id: this.#e,
				tab_id: this.#t,
				selector: this.#a
			}) })).count;
		}
		async all() {
			const t = await this.count(), a = new Xm({
				browserId: this.#e,
				tabId: this.#t,
				selector: this.#a,
				transport: this.#r
			});
			return Array.from({ length: t }, (r, s) => new A({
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
				command: Sn({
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
				command: $n({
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
				command: Cn({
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
			return (await this.#r.send({ command: mn({
				browser_id: this.#e,
				tab_id: this.#t,
				selector: this.#a
			}) })).value;
		}
		async isEnabled() {
			return (await this.#r.send({ command: _n({
				browser_id: this.#e,
				tab_id: this.#t,
				selector: this.#a
			}) })).value;
		}
		async allTextContents(t) {
			const a = I(t);
			return (await this.#r.send({
				command: wn({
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
				command: Le({
					browser_id: this.#e,
					script: yo(t, a),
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
				command: Le({
					browser_id: this.#e,
					script: yo(t, a, "all"),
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
					command: xt({
						browser_id: this.#e,
						tab_id: this.#t,
						selector: this.#a,
						include_diagnostics: !0,
						timeout_ms: 1e3
					}),
					timeoutMs: 1e3
				});
				if (!c) return _e(t, r);
				const l = {
					matchCount: o,
					...c
				};
				return _e(t, \`\${r}
Locator diagnostics: \${JSON.stringify({
					kind: Jm(t, l),
					action: a,
					locator: this.#a,
					...l,
					truncated: l.matchCount > l.matches.length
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
					command: Fi({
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
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${t}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? V(this.#n, t) : void 0
			}).filter(a);
		}
		first() {
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> nth=0\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? V(this.#n, "nth=0") : void 0
			});
		}
		last() {
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> nth=-1\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? V(this.#n, "nth=-1") : void 0
			});
		}
		nth(t) {
			if (typeof t != "number") throw new Error("locator.nth requires a numeric index");
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> nth=\${t}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? V(this.#n, \`nth=\${t}\`) : void 0
			});
		}
		and(t) {
			if (!(t instanceof A)) throw new Error("locator.and requires a PlaywrightLocator");
			if (t.#e !== this.#e || t.#t !== this.#t) throw new Error("Locators must belong to the same tab");
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> internal:and=\${JSON.stringify(t.#a)}\`,
				transport: this.#r
			});
		}
		or(t) {
			if (!(t instanceof A)) throw new Error("locator.or requires a PlaywrightLocator");
			if (t.#e !== this.#e || t.#t !== this.#t) throw new Error("Locators must belong to the same tab");
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> internal:or=\${JSON.stringify(t.#a)}\`,
				transport: this.#r
			});
		}
		filter(t = {}) {
			const a = [this.#a];
			if (t.hasText !== void 0 && a.push(\`internal:has-text=\${Ze(t.hasText, !1)}\`), t.hasNotText !== void 0 && a.push(\`internal:has-not-text=\${Ze(t.hasNotText, !1)}\`), t.has !== void 0 && (this.assertCompatibleLocator(t.has, "locator.filter has"), a.push(\`internal:has=\${JSON.stringify(t.has.#a)}\`)), t.hasNot !== void 0 && (this.assertCompatibleLocator(t.hasNot, "locator.filter hasNot"), a.push(\`internal:has-not=\${JSON.stringify(t.hasNot.#a)}\`)), t.visible !== void 0) {
				if (typeof t.visible != "boolean") throw new Error("locator.filter visible must be a boolean");
				a.push(\`visible=\${t.visible}\`);
			}
			const r = a.slice(1).join(" >> "), s = this.#s && this.#i !== void 0 && (!r || this.#n !== void 0);
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: a.join(" >> "),
				transport: this.#r,
				collectionReadCache: s ? this.#s : void 0,
				collectionReadIndex: s ? this.#i : void 0,
				collectionRelativeSelector: s ? V(this.#n, r) : void 0
			});
		}
		getByRole(t, a = {}) {
			const r = kt(t, a);
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${r}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? V(this.#n, r) : void 0
			});
		}
		getByText(t, a = {}) {
			const r = Rt(t, a);
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${r}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? V(this.#n, r) : void 0
			});
		}
		getByLabel(t, a = {}) {
			const r = Ct(t, a);
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${r}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? V(this.#n, r) : void 0
			});
		}
		getByPlaceholder(t, a = {}) {
			const r = It(t, a);
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${r}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? V(this.#n, r) : void 0
			});
		}
		getByTestId(t) {
			const a = Pt(t);
			return new A({
				browserId: this.#e,
				tabId: this.#t,
				selector: \`\${this.#a} >> \${a}\`,
				transport: this.#r,
				collectionReadCache: this.#s,
				collectionReadIndex: this.#i,
				collectionRelativeSelector: this.#s && this.#i !== void 0 ? V(this.#n, a) : void 0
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
			if (!(t instanceof A)) throw new Error(\`\${a} requires a PlaywrightLocator\`);
			if (t.#e !== this.#e || t.#t !== this.#t) throw new Error("Locators must belong to the same tab");
		}
	}, Xm = class {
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
				command: En({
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
	function V(e, t) {
		return e ? t ? \`\${e} >> \${t}\` : e : t || void 0;
	}
	function vo(e) {
		return String(e).replace(/\\\\\\\\|\\\\?(["'\`])/g, (t, a) => a ? \`\\\\x\${a.charCodeAt(0).toString(16)}\` : t).replace(/>>/g, ">\\\\x3e");
	}
	function Ze(e, t) {
		return typeof e != "string" ? vo(e) : \`\${JSON.stringify(e)}\${t ? "s" : "i"}\`;
	}
	function $t(e, t) {
		return typeof e != "string" ? vo(e) : \`"\${e.replace(/\\\\/g, "\\\\\\\\").replace(/["]/g, "\\\\\\"")}"\${t ? "s" : "i"}\`;
	}
	function kt(e, t) {
		if (!e) throw new Error("getByRole requires a role");
		const a = [];
		return t.name !== void 0 && a.push(\`[name=\${$t(t.name, !!t.exact)}]\`), \`internal:role=\${e}\${a.join("")}\`;
	}
	function Rt(e, t) {
		if (typeof e != "string" && !fe(e)) throw new Error("getByText requires a string or RegExp");
		return \`internal:text=\${Ze(e, !!t.exact)}\`;
	}
	function Ct(e, t) {
		if (typeof e != "string" && !fe(e)) throw new Error("getByLabel requires a string or RegExp");
		return \`internal:label=\${Ze(e, !!t.exact)}\`;
	}
	function It(e, t) {
		if (typeof e != "string" && !fe(e)) throw new Error("getByPlaceholder requires a string or RegExp");
		return \`internal:attr=[placeholder=\${$t(e, !!t.exact)}]\`;
	}
	function Pt(e) {
		if (!e || typeof e != "string" && !fe(e)) throw new Error("getByTestId requires a non-empty string or RegExp");
		return \`internal:testid=[data-testid=\${$t(e, !0)}]\`;
	}
	var So = class Vd {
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
			return new ye({
				browserId: this.#e,
				tabId: this.#t,
				selector: a,
				transport: this.#r
			});
		}
		frameLocator(t) {
			if (!t) throw new Error("frameLocator.frameLocator requires a selector");
			return new Vd({
				browserId: this.#e,
				tabId: this.#t,
				frameSelector: \`\${this.#a} >> internal:control=enter-frame >> \${t}\`,
				transport: this.#r
			});
		}
		getByRole(t, a = {}) {
			return this.locator(kt(t, a));
		}
		getByText(t, a = {}) {
			return this.locator(Rt(t, a));
		}
		getByLabel(t, a = {}) {
			return this.locator(Ct(t, a));
		}
		getByPlaceholder(t, a = {}) {
			return this.locator(It(t, a));
		}
		getByTestId(t) {
			return this.locator(Pt(t));
		}
	}, xo = class {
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
				command: ao({
					browser_id: this.#e,
					tab_id: this.#t,
					download_id: this.#a,
					...t
				}),
				timeoutMs: t.timeout_ms
			})).path ?? null;
		}
	}, To = class {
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
					command: co({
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
	}, $o = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async goBack() {
			await this.#a.send({ command: yt({
				browser_id: this.#e,
				tab_id: this.#t
			}) });
		}
		async goForward() {
			await this.#a.send({ command: bt({
				browser_id: this.#e,
				tab_id: this.#t
			}) });
		}
		async evaluate(e, t, a) {
			const r = I(a);
			return (await this.#a.send({
				command: Le({
					browser_id: this.#e,
					script: Km(e, t),
					tab_id: this.#t,
					...r
				}),
				timeoutMs: r.timeout_ms
			})).value;
		}
		locator(e) {
			if (!e) throw new Error("playwright.locator requires a selector");
			return new ye({
				browserId: this.#e,
				tabId: this.#t,
				selector: e,
				transport: this.#a
			});
		}
		getByRole(e, t = {}) {
			return this.locator(kt(e, t));
		}
		getByText(e, t = {}) {
			return this.locator(Rt(e, t));
		}
		getByLabel(e, t = {}) {
			return this.locator(Ct(e, t));
		}
		getByPlaceholder(e, t = {}) {
			return this.locator(It(e, t));
		}
		getByTestId(e) {
			return this.locator(Pt(e));
		}
		frameLocator(e) {
			if (!e) throw new Error("playwright.frameLocator requires a selector");
			return new So({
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
				command: Mn({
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
				command: jn({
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
				command: Zn({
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
					command: Qn({
						browser_id: this.#e,
						tab_id: this.#t,
						...a
					}),
					timeoutMs: a.timeout_ms
				});
				return new xo({
					browserId: this.#e,
					tabId: this.#t,
					downloadId: r.download_id,
					transport: this.#a
				});
			}
			if (e === "filechooser") {
				const a = I(t), r = await this.#a.send({
					command: io({
						browser_id: this.#e,
						tab_id: this.#t,
						...a
					}),
					timeoutMs: a.timeout_ms
				});
				return new To({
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
			const t = wo("playwright.elementInfo", e);
			return await this.#a.send({ command: Hn({
				browser_id: this.#e,
				tab_id: this.#t,
				x: t.x,
				y: t.y,
				include_non_interactable: e.includeNonInteractable
			}) });
		}
		async elementScreenshot(e) {
			const t = wo("playwright.elementScreenshot", e);
			return qe((await this.#a.send({ command: Kn({
				browser_id: this.#e,
				tab_id: this.#t,
				x: t.x,
				y: t.y,
				include_non_interactable: e.includeNonInteractable
			}) })).data);
		}
		async domSnapshot() {
			return (await this.#a.send({ command: Vn({
				browser_id: this.#e,
				tab_id: this.#t
			}) })).dom_snapshot;
		}
	}, ko = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async get_visible_dom() {
			return this.#a.send({ command: $i({
				browser_id: this.#e,
				tab_id: this.#t
			}) });
		}
		async click(e) {
			const t = Et(e?.node_id, "dom_cua.click");
			await this.#a.send({ command: _i({
				browser_id: this.#e,
				tab_id: this.#t,
				node_id: t
			}) });
		}
		async double_click(e) {
			const t = Et(e?.node_id, "dom_cua.double_click");
			await this.#a.send({ command: Si({
				browser_id: this.#e,
				tab_id: this.#t,
				node_id: t
			}) });
		}
		async scroll({ node_id: e, x: t, y: a }) {
			if (typeof t != "number" || typeof a != "number") throw new Error("dom_cua.scroll requires x and y numbers");
			const r = e === void 0 ? void 0 : Ro(e, "dom_cua.scroll");
			await this.#a.send({ command: Ei({
				browser_id: this.#e,
				tab_id: this.#t,
				node_id: r,
				scroll_x: t,
				scroll_y: a
			}) });
		}
		async type({ text: e }) {
			if (typeof e != "string") throw new Error("dom_cua.type requires text");
			await this.#a.send({ command: Mi({
				browser_id: this.#e,
				tab_id: this.#t,
				text: e
			}) });
		}
		async keypress(e) {
			if (!Array.isArray(e?.keys) || e.keys.length === 0) throw new Error("dom_cua.keypress requires a non-empty keys array");
			await this.#a.send({ command: Ci({
				browser_id: this.#e,
				tab_id: this.#t,
				keys: e.keys
			}) });
		}
		async downloadMedia(e) {
			const t = Et(e?.node_id, "dom_cua.downloadMedia");
			await this.#a.send({
				command: wi({
					browser_id: this.#e,
					tab_id: this.#t,
					node_id: t,
					timeout_ms: e.timeoutMs
				}),
				timeoutMs: e.timeoutMs
			});
		}
	};
	function Et(e, t) {
		if (e === void 0) throw new Error(\`\${t} requires a node_id\`);
		return Ro(e, t);
	}
	function Ro(e, t) {
		const a = ce.safeParse(e);
		if (!a.success) throw new Error(\`\${t} \${a.error.issues[0]?.message ?? "has an invalid node_id"}\`);
		return a.data;
	}
	var Co = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async click(e) {
			if (typeof e?.x != "number" || typeof e?.y != "number") throw new Error("cua.click requires x and y");
			await this.#a.send({ command: Hs({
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
			await this.#a.send({ command: li({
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
			await this.#a.send({ command: Qs({
				browser_id: this.#e,
				tab_id: this.#t,
				x: e.x,
				y: e.y,
				keys: e.keypress
			}) });
		}
		async type(e) {
			if (typeof e?.text != "string") throw new Error("cua.type requires text");
			await this.#a.send({ command: mi({
				browser_id: this.#e,
				tab_id: this.#t,
				text: e.text
			}) });
		}
		async keypress(e) {
			if (!Array.isArray(e?.keys) || e.keys.length === 0) throw new Error("cua.keypress requires a non-empty keys array");
			const t = vt.shape.duration.parse(e.duration);
			await this.#a.send({
				command: ti({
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
			await this.#a.send({ command: si({
				browser_id: this.#e,
				tab_id: this.#t,
				path: e.path,
				keys: e.keys
			}) });
		}
		async move(e) {
			if (typeof e?.x != "number" || typeof e?.y != "number") throw new Error("cua.move requires x and y");
			await this.#a.send({ command: oi({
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
				command: Ks({
					browser_id: this.#e,
					tab_id: this.#t,
					x: e.x,
					y: e.y,
					timeout_ms: e.timeoutMs
				}),
				timeoutMs: e.timeoutMs
			});
		}
	}, Io = class {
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
			const a = await this.#a.send({ command: js({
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
			const r = qe(a.data);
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
			await this.#a.send({ command: Us({
				browser_id: this.#e,
				tab_id: this.#t,
				action: e
			}) });
		}
	}, Po = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async export() {
			return (await this.#a.send({ command: ms({
				browser_id: this.#e,
				tab_id: this.#t
			}) })).path;
		}
		async exportGsuite(e) {
			return (await this.#a.send({ command: ys({
				browser_id: this.#e,
				tab_id: this.#t,
				format: e
			}) })).path;
		}
		async exportYouTubeTranscript() {
			const e = await this.#a.send({ command: gs({
				browser_id: this.#e,
				tab_id: this.#t
			}) });
			return "path" in e ? e.path : e;
		}
	}, Eo = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async readText() {
			return (await this.#a.send({ command: xs({
				browser_id: this.#e,
				tab_id: this.#t
			}) })).text;
		}
		async writeText(e) {
			if (e == null) throw new Error("tab.clipboard.writeText requires text");
			await this.#a.send({ command: ks({
				browser_id: this.#e,
				tab_id: this.#t,
				text: e
			}) });
		}
		async read() {
			return (await this.#a.send({ command: Is({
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
			await this.#a.send({ command: As({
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
	}, Ao = class {
		#e;
		#t;
		#a;
		constructor({ browserId: e, tabId: t, transport: a }) {
			this.#e = e, this.#t = t, this.#a = a;
		}
		async logs(e = {}) {
			const t = Qm(e.filter), a = ep(e.levels), r = tp(e.limit), s = {
				browser_id: this.#e,
				tab_id: this.#t,
				...t !== void 0 ? { filter: t } : {},
				...a !== void 0 ? { levels: a } : {},
				...r !== void 0 ? { limit: r } : {}
			};
			return (await this.#a.send({ command: rs(s) })).logs;
		}
	};
	const Qm = (e) => {
		if (e != null) {
			if (typeof e != "string") throw new Error("tab.dev.logs received an invalid filter");
			return e;
		}
	}, ep = (e) => {
		if (e != null) {
			if (!Array.isArray(e) || e.length === 0) throw new Error("tab.dev.logs received invalid levels");
			return e.map((t) => {
				if (t === "warning") return "warn";
				if (Be.options.includes(t)) return t;
				throw new Error(\`tab.dev.logs received invalid level "\${String(t)}"\`);
			});
		}
	}, tp = (e) => {
		if (e != null) {
			if (!Number.isInteger(e) || e <= 0) throw new Error("tab.dev.logs received an invalid limit");
			return e;
		}
	};
	var At = class {
		constructor(e, t, a, r) {
			this.transport = e, this.browserId = t, this.documentationApi = a, this.info = r;
		}
		get id() {
			return this.info.id;
		}
		async documentation() {
			return await this.documentationApi.get(\`capabilities/browser/\${this.id}\`);
		}
	}, te = class {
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
	function Ot({ capability: e, info: t, internalOnly: a }) {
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
	function ae({ capability: e, info: t, internalOnly: a }) {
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
	var Oo = class {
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
	const Mt = b([
		"captcha_failed",
		"bot_access_denied",
		"challenge_loop",
		"unexpected_bot_error"
	]), ap = b([
		...Mt.options,
		"access_denied",
		"sign_in_blocked",
		"add_to_cart_blocked",
		"purchase_blocked",
		"other"
	]), Mo = n({
		ad_screen_percent: d().min(0).max(100).optional(),
		content_obscured: S().optional(),
		site_broken: S().optional(),
		sms_or_phone_required: S().optional(),
		email_verification_required: S().optional(),
		sso_required: S().optional(),
		password_unavailable: S().optional(),
		password_rejected: S().optional(),
		mobile_app_required: S().optional(),
		kyc_document_required: S().optional(),
		biometric_or_photo_video_required: S().optional(),
		support_contact_required: S().optional(),
		captcha_seen: S().optional(),
		captcha_solved: S().optional(),
		captcha_failed_or_retried: S().optional(),
		captcha_unsolved_after_retries: S().optional(),
		human_intervention_needed: S().optional(),
		hard_block: S().optional(),
		mobile_app_name: i().max(80).optional()
	}), No = n({
		reason: ap,
		issue_id: i().uuid().optional(),
		action: b([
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
		observations: Mo.optional()
	}).extend({
		action: b([
			"navigate",
			"search",
			"sign_in",
			"sign_up",
			"add_to_cart",
			"checkout",
			"purchase"
		]),
		reason: b([
			...Mt.options,
			"access_denied",
			"site_error",
			"browser_error",
			"data_error",
			"other"
		]).default("other"),
		observations: Mo
	}), Do = n({
		browser_user_agent: i().max(256).optional().catch(void 0),
		browser_platform: i().max(256).optional().catch(void 0),
		browser_language: i().max(256).optional().catch(void 0),
		browser_languages: i().max(256).optional().catch(void 0),
		browser_timezone: i().max(256).optional().catch(void 0),
		browser_timezone_offset_minutes: d().optional().catch(void 0),
		navigator_webdriver: S().optional().catch(void 0),
		hardware_concurrency: d().optional().catch(void 0),
		max_touch_points: d().optional().catch(void 0),
		viewport_width: d().optional().catch(void 0),
		viewport_height: d().optional().catch(void 0),
		window_width: d().optional().catch(void 0),
		window_height: d().optional().catch(void 0),
		device_pixel_ratio: d().optional().catch(void 0),
		screen_width: d().optional().catch(void 0),
		screen_height: d().optional().catch(void 0),
		screen_color_depth: d().optional().catch(void 0),
		document_age_ms: d().optional().catch(void 0),
		first_party_cookie_count: d().int().nonnegative().optional().catch(void 0),
		web_mcp_exposed_apis: i().max(128).optional().catch(void 0),
		web_mcp_form_active: S().optional().catch(void 0),
		document_http_status: d().int().min(100).max(599).optional(),
		observed_failed_requests: g(n({
			request_url: i().url().max(2048),
			http_status: d().int().min(400).max(599),
			age_ms: d().nonnegative()
		})).max(5),
		error_excerpt: i().min(1).max(256).optional()
	});
	var rp = u({
		PayloadSchema: () => Nt,
		ResultSchema: () => jo,
		commandType: () => Bo,
		create: () => Lo,
		send: () => qo
	});
	const Bo = "tab_browsing_issue_report", Nt = No.partial({
		action: !0,
		observations: !0
	}).extend({
		error_excerpt: No.shape.error_excerpt.catch(void 0),
		browser_id: i(),
		tab_id: i()
	}), jo = n({
		status: v("reported"),
		hostname: i().nullable(),
		issue_id: i().uuid().optional(),
		evidence: Do.pick({
			document_http_status: !0,
			observed_failed_requests: !0,
			error_excerpt: !0
		}).optional()
	});
	function Lo(e) {
		return new h(Bo, Nt, e);
	}
	async function qo(e, t) {
		const a = await e.send({ command: Lo(Nt.parse(t)) });
		return jo.parse(a);
	}
	const sp = {
		id: "browsingIssue",
		description: "When navigation, search, sign-in, signup, add to cart, checkout or purchase fails, read the browsingIssue guidance and report a matching issue on that tab before retrying, taking another remedial step, or giving a final answer, even if the page or user suggests trying again. A finished load that stays blank or incomplete, or a submission that returns to the same form, can prevent the requested action even if the user asked what you see. If the requested information shows an error, read the guidance before refreshing or switching views, even if the rest of the page works. Skip expected steps that are still progressing."
	};
	var Zo = class extends te {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async report(e) {
			const t = {
				browser_id: this.browserId,
				tab_id: this.tabId
			};
			try {
				return await qo(this.transport, {
					...e,
					...t
				});
			} catch {
				return { status: "failed" };
			}
		}
	};
	const Uo = ae({
		capability: Zo,
		info: sp
	}), ip = n({ stage: v("reached") }).strict(), Fo = b([
		"yes",
		"no",
		"unknown"
	]).optional(), Dt = {
		merchant_account_state: b([
			"guest",
			"signed_in",
			"unknown"
		]).optional(),
		payment_source: b([
			"openai_wallet",
			"merchant_saved",
			"other",
			"unknown"
		]).optional(),
		required_human_intervention: Fo,
		saw_captcha: Fo,
		observed_total: n({
			amount: i().trim().max(64).regex(/^[0-9]+(?:\\.[0-9]+)?$/),
			currency: i().trim().regex(/^[A-Z]{3}$/),
			kind: b([
				"total",
				"subtotal",
				"estimate"
			]).optional()
		}).strict().optional()
	}, Vo = b([
		"submitted",
		"stopped_before_submit",
		"unknown"
	]), np = n({
		...Dt,
		submission: v("submitted"),
		outcome: v("confirmed"),
		order_reference: i().trim().min(1).max(256).optional()
	}).strict(), op = n({
		...Dt,
		submission: Vo,
		outcome: b(["failed", "unknown"]),
		reason: b([
			"payment_declined",
			"payment_error",
			"verification_required",
			"session_expired",
			"bot_blocked",
			"fraud_blocked"
		]).optional()
	}).strict(), cp = n({
		...Dt,
		submission: Vo,
		outcome: v("unknown"),
		reason: v("user_handoff")
	}).strict(), dp = n({ outcome: v("simulated") }).strict(), Ue = {
		stage: v("outcome"),
		attempt_id: i().uuid()
	}, lp = np.extend(Ue), up = op.extend(Ue), hp = cp.extend(Ue), mp = dp.extend(Ue);
	var pp = u({
		PayloadSchema: () => Bt,
		ResultSchema: () => zo,
		commandType: () => Wo,
		create: () => Ho
	});
	const Wo = "tab_checkout_report", be = {
		browser_id: i(),
		tab_id: i(),
		client_timeout_ms: d().optional()
	}, Bt = Q([
		ip.extend(be),
		lp.extend(be),
		up.extend(be),
		hp.extend(be),
		mp.extend(be)
	]), zo = n({
		status: v("reported"),
		attempt_id: i().uuid()
	});
	function Ho(e) {
		return new h(Wo, Bt, e);
	}
	var fp = u({ Report: () => pp });
	const _p = {
		id: "checkout",
		description: "Report when a browser task reaches checkout and how the checkout attempt ends."
	};
	var Go = class extends te {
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
			const t = Bt.safeParse({
				...e,
				browser_id: this.browserId,
				tab_id: this.tabId
			});
			if (!t.success) throw new Error("Invalid checkout report.");
			const a = await this.transport.send({ command: Ho(t.data) });
			return zo.parse(a);
		}
	};
	const Jo = ae({
		capability: Go,
		info: _p
	}), Ko = n({
		session_id: i().min(1).optional(),
		target_id: i().min(1).optional()
	}).refine((e) => e.session_id == null != (e.target_id == null), "CDP target must provide exactly one of session_id or target_id."), yp = n({
		extensionId: i().optional(),
		sessionId: i().optional(),
		tabId: d().int().optional(),
		targetId: i().optional()
	}), bp = n({
		sequence: d().int().positive(),
		source: yp,
		method: i().min(1),
		params: me(i(), F()).optional()
	});
	var wp = u({
		PayloadSchema: () => Xo,
		ResultSchema: () => Qo,
		commandType: () => Yo,
		create: () => ec
	});
	const Yo = "tab_cdp_call", Xo = n({
		browser_id: i(),
		tab_id: i(),
		method: i().min(1),
		params: me(i(), F()).optional(),
		target: Ko.optional(),
		timeout_ms: d().int().positive().optional()
	}), Qo = F();
	function ec(e) {
		return new h(Yo, Xo, e);
	}
	var gp = u({
		PayloadSchema: () => ac,
		ResultSchema: () => rc,
		commandType: () => tc,
		create: () => sc
	});
	const tc = "tab_cdp_events", ac = n({
		after_sequence: d().int().nonnegative().optional(),
		browser_id: i(),
		limit: d().int().positive().max(1e3).optional(),
		methods: g(i().min(1)).min(1).optional(),
		tab_id: i(),
		target: Ko.optional(),
		timeout_ms: d().int().nonnegative().optional()
	}), rc = n({
		cursor: d().int().nonnegative(),
		events: g(bp),
		hasMore: S(),
		truncated: S()
	});
	function sc(e) {
		return new h(tc, ac, e);
	}
	var vp = u({
		Call: () => wp,
		Events: () => gp
	});
	const Sp = {
		id: "cdp",
		description: "Send raw Chrome DevTools Protocol commands and read debugger events through a supported tab for developer use cases."
	}, xp = 2e3;
	var ic = class extends te {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async send(e, t, a) {
			const r = await this.transport.send({
				command: ec({
					browser_id: this.browserId,
					method: e,
					params: t,
					tab_id: this.tabId,
					target: oc(a?.target),
					timeout_ms: a?.timeoutMs
				}),
				timeoutMs: a?.timeoutMs
			});
			return Qo.parse(r);
		}
		async readEvents(e) {
			const t = await this.transport.send({
				command: sc({
					after_sequence: e?.afterSequence,
					browser_id: this.browserId,
					limit: e?.limit,
					methods: e?.methods,
					tab_id: this.tabId,
					target: oc(e?.target),
					timeout_ms: e?.timeoutMs
				}),
				timeoutMs: Tp(e?.timeoutMs)
			});
			return rc.parse(t);
		}
	};
	const nc = ae({
		capability: ic,
		info: Sp
	});
	function oc(e) {
		if (e != null) return {
			session_id: e.sessionId,
			target_id: e.targetId
		};
	}
	function Tp(e) {
		return e != null && e > 0 ? e + xp : void 0;
	}
	const cc = /^[A-Za-z0-9_-]{1,48}$/, dc = new Set([
		"__proto__",
		"constructor",
		"prototype"
	]), $p = n({
		id: i().regex(cc).refine((e) => !dc.has(e)),
		label: i(),
		type: i().min(1),
		autocomplete: i().nullable().optional(),
		required: S(),
		selector: i()
	}), kp = n({
		selector: i(),
		action: b(["click", "press_enter"])
	}), Rp = n({
		id: i().regex(cc).refine((e) => !dc.has(e)),
		label: i().trim().min(1).max(120),
		selector: i().optional(),
		field_ids: g(i()).max(6).optional()
	}).refine((e) => e.selector != null != (e.field_ids?.length ?? 0) > 0, "browser auth options require either a selector or credential fields"), Cp = n({
		origin: i(),
		account_identifier: i().min(1).max(320).refine((e) => e.trim().length > 0).optional(),
		fields: g($p).max(6),
		options: g(Rp).min(2).max(10).optional(),
		qr_code: v(!0).optional(),
		submit: kp.optional(),
		otpHandle: i().min(1).max(16384).optional()
	}).refine((e) => e.account_identifier == null || e.fields.length === 1 && e.fields[0]?.type === "password" && e.options == null && e.qr_code == null && e.otpHandle == null, "account_identifier is only supported for a password-only sign-in").refine((e) => e.fields.length > 0 || e.options != null || e.qr_code === !0, "browser auth requests require credential fields, sign-in options, or a QR code");
	var Ip = u({
		PayloadSchema: () => uc,
		ResultSchema: () => Fe,
		SubmissionAttemptEventSchema: () => hc,
		SubmissionDiagnosticsSchema: () => mc,
		SubmissionRejectionSchema: () => jt,
		TerminalStatusSchema: () => Lt,
		commandType: () => lc,
		create: () => pc
	});
	const lc = "tab_browser_auth_handoff", uc = Cp.and(n({
		browser_id: i(),
		tab_id: i()
	})), jt = n({
		outcome: b(["origin_changed", "submission_failed"]),
		reason: b([
			"request_url_invalid",
			"request_scheme",
			"request_origin",
			"paused_iframe",
			"iframe_origin",
			"child_frame_origin",
			"other"
		]),
		request_class: b([
			"main_document",
			"background",
			"other"
		]),
		submission_phase: b([
			"pending",
			"settled",
			"not_applicable"
		])
	}), hc = n({
		sequence: d().int().min(0).max(65535),
		kind: b([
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
		phase: b([
			"prompt",
			"filling",
			"before_submit",
			"submitting",
			"settled"
		]),
		field_index: d().int().min(0).max(63).optional(),
		reinspection: d().int().min(1).max(3).optional(),
		outcome: b([
			"submitted",
			"unavailable",
			"origin_changed",
			"page_changed",
			"locator_invalid",
			"submission_failed",
			"prompt_changed"
		]).optional(),
		request_class: b(["main_document", "background"]).optional(),
		method: b([
			"get",
			"post",
			"other"
		]).optional(),
		origin_relation: b([
			"same",
			"cross",
			"other"
		]).optional()
	}), mc = n({
		schema_version: v(1),
		request_id: i().uuid(),
		submission_mode: b(["ordinary", "private"]),
		first_rejection: jt.optional(),
		terminal_rejection: jt.optional(),
		attempt_events: g(hc).max(64).optional(),
		dropped_attempt_events: d().int().min(0).max(65535).optional()
	}), Lt = b([
		"submitted",
		"declined",
		"cancelled",
		"unavailable",
		"expired",
		"origin_changed",
		"page_changed",
		"locator_invalid",
		"submission_failed"
	]), Fe = n({
		status: Lt.or(v("unknown")),
		credential_handle: i().min(1).max(128).optional(),
		locator_error: n({
			field_id: i(),
			reason: v("not_user_visible")
		}).optional(),
		selected_option: i().optional(),
		reason: v("user_took_over").optional(),
		submission_diagnostics: mc.optional()
	});
	function pc(e) {
		return new h(lc, uc, e);
	}
	var Pp = u({
		PayloadSchema: () => _c,
		ResultSchema: () => Ep,
		commandType: () => fc,
		create: () => Ap
	});
	const fc = "tab_browser_auth_apply_credential", _c = n({
		browser_id: i(),
		tab_id: i(),
		id: i().min(1).max(128)
	}), Ep = n({ status: Lt.or(v("unknown")) });
	function Ap(e) {
		return new h(fc, _c, e);
	}
	var Op = u({
		PayloadSchema: () => bc,
		ResultSchema: () => wc,
		commandType: () => yc,
		create: () => gc
	});
	const yc = "tab_browser_auth_request_credentials", Mp = G("type", [
		n({
			type: v("username_password"),
			usernameType: b([
				"email",
				"phone",
				"username"
			]),
			element_index: d()
		}),
		n({
			type: v("password"),
			element_index: d(),
			username: i().min(1).max(320).refine((e) => e.trim().length > 0).optional()
		}),
		n({
			type: v("otp"),
			otpHandle: i().min(1).max(16384)
		})
	]), bc = n({
		browser_id: i(),
		tab_id: i(),
		request: Mp
	}), wc = G("status", [n({
		status: v("ready"),
		handle: i().min(1).max(16384)
	}), n({ status: b([
		"declined",
		"cancelled",
		"unavailable",
		"expired",
		"origin_changed",
		"page_changed",
		"locator_invalid"
	]) })]);
	function gc(e) {
		return new h(yc, bc, e);
	}
	var Np = u({
		PayloadSchema: () => $c,
		ResultSchema: () => kc,
		commandType: () => vc,
		create: () => Rc
	});
	const vc = "tab_browser_auth_fill_credentials", Ve = n({
		snapshot_id: i().min(1).max(256).optional(),
		fields: g(n({
			element_index: d(),
			label: b([
				"username",
				"email",
				"phone",
				"password",
				"otp",
				"other"
			])
		})),
		submit: n({ element_index: d() }).optional()
	}), Sc = n({
		handle: i(),
		resume: la().optional()
	}), xc = n({
		resume: v(!0),
		handle: la().optional()
	});
	Q([Ve.extend(Sc.shape), Ve.extend(xc.shape)]);
	const Tc = n({
		browser_id: i(),
		tab_id: i()
	}), $c = Q([Ve.extend(Tc.shape).extend(Sc.shape), Ve.extend(Tc.shape).extend(xc.shape)]), kc = Fe.extend({
		handle: i().min(1).optional(),
		status: Fe.shape.status.or(v("submission_timed_out")).or(v("filled"))
	});
	function Rc(e) {
		return new h(vc, $c, e);
	}
	var Dp = u({
		ApplyCredential: () => Pp,
		FillCredentials: () => Np,
		Handoff: () => Ip,
		RequestCredentials: () => Op
	});
	const Bp = {
		id: "browserAuth",
		description: "MUST read its documentation before the first interaction with any authentication or sign-in flow required for the task. Covers method selection, secure user-provided credentials, and post-authentication verification and recovery."
	};
	var Cc = class extends te {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async request(e) {
			const a = pc({
				...jp(e, {
					browserId: this.browserId,
					tabId: this.tabId
				}),
				browser_id: this.browserId,
				tab_id: this.tabId
			});
			a.parse();
			const r = await this.transport.send({ command: a });
			return Fe.parse(r);
		}
		async requestCredentials(e) {
			const t = gc({
				browser_id: this.browserId,
				tab_id: this.tabId,
				request: e
			});
			return t.parse(), wc.parse(await this.transport.send({ command: t }));
		}
		async fillCredentials(e) {
			const t = Rc({
				...e,
				browser_id: this.browserId,
				tab_id: this.tabId
			});
			return kc.parse(await this.transport.send({ command: t }));
		}
	};
	const Ic = ae({
		capability: Cc,
		info: Bp
	});
	function jp(e, t) {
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
					selector: qt(r.selector, t)
				};
				return r.autocomplete !== void 0 && (s.autocomplete = r.autocomplete), s;
			}),
			...e.qr_code === !0 ? { qr_code: !0 } : {}
		};
		return e.options != null && (a.options = e.options.map((r) => ({
			id: r.id,
			label: r.label,
			...r.field_ids == null ? {} : { field_ids: r.field_ids },
			...r.selector == null ? {} : { selector: qt(r.selector, t) }
		}))), e.submit != null && (a.submit = {
			action: e.submit.action,
			selector: qt(e.submit.selector, t)
		}), a;
	}
	function qt(e, t) {
		if (typeof e == "string") return e;
		if (!(e instanceof ye)) throw new Error("browserAuth selector must be a string or PlaywrightLocator");
		const a = ye.browserAuthSelector(e);
		if (a.browserId !== t.browserId || a.tabId !== t.tabId) throw new Error("browserAuth selector locator must belong to this tab");
		return a.selector;
	}
	const Pc = b([
		"font",
		"image",
		"pdf",
		"script",
		"stylesheet",
		"video",
		"other"
	]), Ec = b([
		"font",
		"image",
		"pdf",
		"stylesheet",
		"video"
	]), Lp = n({
		kind: b([
			"attribute",
			"computedStyle",
			"resource"
		]),
		nodeId: d().int().positive().optional(),
		property: i().optional()
	}), qp = n({
		id: i(),
		kind: Pc,
		name: i(),
		sources: g(Lp),
		url: i()
	}), Zp = n({
		id: i(),
		markup: i(),
		name: i()
	}), Up = n({
		assets: g(qp),
		id: i(),
		inlineSvgs: g(Zp),
		pageUrl: i().nullable(),
		summary: n({
			byKind: me(Pc, d().int().nonnegative()),
			inlineSvgCount: d().int().nonnegative(),
			totalCount: d().int().nonnegative()
		})
	}), Fp = n({
		assetIds: g(i()).optional(),
		inventoryId: i(),
		kinds: g(Ec).optional()
	}), Vp = n({
		contentType: i().nullable(),
		id: i(),
		kind: Ec,
		name: i(),
		path: i(),
		url: i()
	}), Wp = n({
		contentType: i().nullable(),
		id: i(),
		name: i(),
		reason: i(),
		url: i()
	}), zp = n({
		assets: g(Vp),
		directoryPath: i(),
		failures: g(Wp),
		manifestPath: i(),
		summary: n({
			downloadedCount: d().int().nonnegative(),
			elapsedMs: d().nonnegative(),
			failedCount: d().int().nonnegative(),
			requestedCount: d().int().nonnegative()
		})
	});
	var Hp = u({
		PayloadSchema: () => Oc,
		ResultSchema: () => Mc,
		commandType: () => Ac,
		create: () => Nc
	});
	const Ac = "tab_page_assets_bundle", Oc = Fp.extend({
		browser_id: i(),
		tab_id: i()
	}), Mc = zp;
	function Nc(e) {
		return new h(Ac, Oc, e);
	}
	var Gp = u({
		PayloadSchema: () => Bc,
		ResultSchema: () => jc,
		commandType: () => Dc,
		create: () => Lc
	});
	const Dc = "tab_page_assets_list", Bc = n({
		browser_id: i(),
		tab_id: i()
	}), jc = Up;
	function Lc(e) {
		return new h(Dc, Bc, e);
	}
	var Jp = u({
		Bundle: () => Hp,
		List: () => Gp
	});
	const Kp = {
		id: "pageAssets",
		description: "List assets already observed in the current page state and bundle selected assets into a temporary local artifact."
	};
	var qc = class extends te {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async list() {
			const e = await this.transport.send({ command: Lc({
				browser_id: this.browserId,
				tab_id: this.tabId
			}) });
			return jc.parse(e);
		}
		async bundle(e) {
			const t = await this.transport.send({ command: Nc({
				...e,
				browser_id: this.browserId,
				tab_id: this.tabId
			}) });
			return Mc.parse(t);
		}
	};
	const Zc = ae({
		capability: qc,
		info: Kp
	}), Uc = {
		id: "webmcp",
		description: "Fetch page-defined WebMCP tools bound to the current document, then call them through the returned object."
	};
	function Fc(e) {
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
	var Vc = class extends te {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async fetchTools() {
			const e = kr.parse(await this.transport.send({ command: Cr({
				browser_id: this.browserId,
				tab_id: this.tabId
			}) })), t = e.tools.map(Fc), a = new Map(e.tools.map((s) => [s.call_name, s])), r = Yp(t);
			return Object.freeze({
				description: () => r,
				call: async (s, o, c) => {
					const l = s.trim(), p = a.get(l);
					if (p == null) throw new Error(\`WebMCP tool \${JSON.stringify(l)} is not available in this snapshot. Call fetchTools() again.\`);
					return (await this.transport.send({ command: Er({
						browser_id: this.browserId,
						tab_id: this.tabId,
						tool_name: p.name,
						tool_description: p.description,
						tool_title: p.title,
						registration_id: p.registration_id,
						input: o,
						...c?.timeoutMs == null ? {} : { timeout_ms: c.timeoutMs }
					}) })).result;
				}
			});
		}
	};
	function Yp(e) {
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
	const Wc = ae({
		capability: Vc,
		info: Uc
	}), Xp = {
		id: "siwc",
		description: "Detect possible Sign in with ChatGPT controls and authenticate the user. Read its documentation before authenticating with the current account."
	};
	var zc = class extends te {
		constructor({ browserId: e, documentation: t, info: a, tabId: r, transport: s }) {
			super(s, e, r, t, a);
		}
		async detect() {
			return await this.transport.send({ command: rr({
				browser_id: this.browserId,
				tab_id: this.tabId
			}) });
		}
		async inspectOutcome() {
			return await this.transport.send({ command: nr({
				browser_id: this.browserId,
				tab_id: this.tabId
			}) });
		}
		async authenticate(e = {}) {
			const t = er({
				...e,
				browser_id: this.browserId,
				tab_id: this.tabId
			});
			return t.parse(), await this.transport.send({ command: t });
		}
	};
	const Hc = ae({
		capability: zc,
		info: Xp
	}), Gc = [
		nc,
		Uo,
		Jo,
		Ic,
		Zc,
		Wc,
		Hc
	], Qp = tf(Gc), ef = ({ browserId: e, capabilities: t, documentation: a, tabId: r, transport: s }) => {
		const o = {};
		for (const c of t ?? []) {
			const l = Qp.get(c.id);
			l != null && Object.assign(o, { [c.id]: l({
				browserId: e,
				documentation: a,
				info: c,
				tabId: r,
				transport: s
			}) });
		}
		return new Oo(o);
	};
	function tf(e) {
		return new Map(e.map((t) => [t.id, t.create]));
	}
	var We = class {
		constructor({ browserId: e, dialogId: t, tabId: a, transport: r, type: s }) {
			this.browserId = e, this.dialogId = t, this.tabId = a, this.transport = r, this.type = s;
		}
		async dismiss() {
			await this.transport.send({ command: je({
				action: "dismiss",
				browser_id: this.browserId,
				dialog_id: this.dialogId,
				tab_id: this.tabId
			}) });
		}
	}, Jc = class extends We {
		constructor(e) {
			super({
				...e,
				type: "alert"
			});
		}
	}, Kc = class extends We {
		constructor(e) {
			super({
				...e,
				type: "beforeunload"
			});
		}
	}, Yc = class extends We {
		constructor(e) {
			super({
				...e,
				type: "confirm"
			});
		}
		async accept() {
			await this.transport.send({ command: je({
				action: "accept",
				browser_id: this.browserId,
				dialog_id: this.dialogId,
				tab_id: this.tabId
			}) });
		}
	}, Xc = class extends We {
		constructor(e) {
			super({
				...e,
				type: "prompt"
			});
		}
		async accept(e) {
			if (typeof e != "string") throw new Error("prompt.accept requires text");
			await this.transport.send({ command: je({
				action: "accept",
				browser_id: this.browserId,
				dialog_id: this.dialogId,
				prompt_text: e,
				tab_id: this.tabId
			}) });
		}
	}, ze = class {
		#e;
		#t;
		constructor({ browserId: e, capabilities: t, documentation: a, transport: r, tabPayload: s = {} }) {
			if (!s.id) throw new Error("Tab requires an id");
			this.#e = e, this.#t = r, this.id = s.id, this.windowId = s.windowId, this.playwright = new $o({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.dom_cua = new ko({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.cua = new Co({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.ax = new Io({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.content = new Po({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.clipboard = new Eo({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.dev = new Ao({
				browserId: e,
				tabId: this.id,
				transport: this.#t
			}), this.capabilities = ef({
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
			await this.#t.send({ command: Mr({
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
			await this.#t.send({ command: Ka({
				browser_id: this.#e,
				tab_id: this.id,
				reason: e
			}) });
		}
		async back() {
			this.#r(), await this.#t.send({ command: yt({
				browser_id: this.#e,
				tab_id: this.id
			}) });
		}
		async forward() {
			this.#r(), await this.#t.send({ command: bt({
				browser_id: this.#e,
				tab_id: this.id
			}) });
		}
		async reload() {
			this.#r(), await this.#t.send({ command: Zr({
				browser_id: this.#e,
				tab_id: this.id
			}) });
		}
		async close() {
			this.#r(), await this.#t.send({ command: Ua({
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
			return qe((await this.#t.send({ command: Ns(t) })).data);
		}
		async title() {
			return (await this.#s()).title;
		}
		async url() {
			return (await this.#s()).url;
		}
		async getJsDialog() {
			this.#r();
			const e = (await this.#t.send({ command: cs({
				browser_id: this.#e,
				tab_id: this.id
			}) })).dialog;
			if (e != null) return af({
				browserId: this.#e,
				dialogId: e.id,
				tabId: this.id,
				transport: this.#t,
				type: e.type
			});
		}
		async #a(e) {
			this.#r(), await this.#t.send({ command: za({
				browser_id: this.#e,
				tab_id: this.id,
				status: e
			}) });
		}
		#r() {
			if (!this.#t) throw new Error("Tab is not bound to a transport");
		}
		async #s() {
			return this.#r(), await this.#t.send({ command: ft({
				browser_id: this.#e,
				tab_id: this.id
			}) });
		}
	};
	function af({ browserId: e, dialogId: t, tabId: a, transport: r, type: s }) {
		switch (s) {
			case "alert": return new Jc({
				browserId: e,
				dialogId: t,
				tabId: a,
				transport: r
			});
			case "beforeunload": return new Kc({
				browserId: e,
				dialogId: t,
				tabId: a,
				transport: r
			});
			case "confirm": return new Yc({
				browserId: e,
				dialogId: t,
				tabId: a,
				transport: r
			});
			case "prompt": return new Xc({
				browserId: e,
				dialogId: t,
				tabId: a,
				transport: r
			});
		}
	}
	var Qc = u({
		PayloadSchema: () => He,
		ResultSchema: () => ed,
		commandType: () => Zt,
		create: () => td
	});
	const Zt = "browser_management_call", He = n({
		args: g(F()),
		browser_id: i(),
		method: i(),
		namespace: i()
	}), ed = n({ value: F() });
	function td(e) {
		return new h(Zt, He, e);
	}
	var ad = u({
		AuditChangeSchema: () => sd,
		PayloadSchema: () => rd,
		ResultSchema: () => id,
		commandType: () => Ut,
		create: () => nd
	});
	const Ut = "browser_management_get_audit_trail", rd = He.pick({ browser_id: !0 }), sd = He.omit({ browser_id: !0 }).extend({
		before: n({
			bookmarks: g(n({
				id: i(),
				index: d().optional(),
				parentId: i().optional(),
				title: i(),
				url: i().optional()
			})),
			tabLayout: n({
				groups: g(n({
					collapsed: S(),
					color: i(),
					id: d(),
					title: i().optional(),
					windowId: d()
				})),
				tabs: g(n({
					autoDiscardable: S(),
					groupId: d(),
					id: d(),
					index: d(),
					pinned: S(),
					url: i().optional(),
					windowId: d()
				}))
			}),
			windows: g(n({
				focused: S(),
				height: d().optional(),
				id: d(),
				left: d().optional(),
				state: i().optional(),
				top: d().optional(),
				width: d().optional()
			}))
		}).partial(),
		createdAt: d(),
		result: Q([d(), n({ id: i() })]).optional()
	}), id = n({ changes: g(sd) });
	function nd(e) {
		return new h(Ut, rd, e);
	}
	var rf = u({
		Call: () => Qc,
		GetAuditTrail: () => ad,
		commands: () => sf
	});
	const sf = {
		[Zt]: Qc,
		[Ut]: ad
	}, nf = {
		id: "management",
		description: "Organize windows, tabs, tab groups, and bookmarks. Use only for user-requested browser organization."
	};
	var od = class extends At {
		constructor({ browserId: e, documentation: t, info: a, transport: r }) {
			super(r, e, t, a), this.windows = this.createNamespace("windows"), this.tabs = this.createNamespace("tabs"), this.tabGroups = this.createNamespace("tabGroups"), this.bookmarks = this.createNamespace("bookmarks");
		}
		async getAuditTrail() {
			const e = await this.transport.send({ command: nd({ browser_id: this.browserId }) });
			return id.parse(e);
		}
		async invoke(e, t, ...a) {
			const r = await this.transport.send({ command: td({
				args: a,
				browser_id: this.browserId,
				method: t,
				namespace: e
			}) });
			return ed.parse(r).value;
		}
		createNamespace(e) {
			return new Proxy({}, { get: (t, a) => {
				if (!(typeof a != "string" || a === "then" || a === "toJSON" || a in Object.prototype)) return (...r) => this.invoke(e, a, ...r);
			} });
		}
	};
	const cd = Ot({
		capability: od,
		info: nf
	});
	var dd = u({
		PayloadSchema: () => ld,
		ResultSchema: () => ud,
		commandType: () => Ft,
		create: () => hd
	});
	const Ft = "browser_visibility_get", ld = n({ browser_id: i() }), ud = n({ visible: S() });
	function hd(e) {
		return new h(Ft, ld, e);
	}
	var md = u({
		PayloadSchema: () => pd,
		ResultSchema: () => fd,
		commandType: () => Vt,
		create: () => _d
	});
	const Vt = "browser_visibility_set", pd = n({
		browser_id: i(),
		visible: S()
	}), fd = n({});
	function _d(e) {
		return new h(Vt, pd, e);
	}
	var of = u({
		Get: () => dd,
		Set: () => md,
		commands: () => cf
	});
	const cf = {
		[Ft]: dd,
		[Vt]: md
	}, df = {
		id: "visibility",
		description: "Use to show or hide the browser to the user, and to determine the browser's current visibility. Keep browser work in the background unless the user asks to see it or live viewing is useful. When the browser should be visible, call set(true)."
	};
	var yd = class extends At {
		constructor({ browserId: e, documentation: t, info: a, transport: r }) {
			super(r, e, t, a);
		}
		async set(e) {
			const t = await this.transport.send({ command: _d({
				browser_id: this.browserId,
				visible: e
			}) });
			fd.parse(t);
		}
		async get() {
			const e = await this.transport.send({ command: hd({ browser_id: this.browserId }) });
			return ud.parse(e).visible;
		}
	};
	const bd = Ot({
		capability: yd,
		info: df
	});
	var wd = u({
		PayloadSchema: () => gd,
		ResultSchema: () => vd,
		commandType: () => Wt,
		create: () => Sd
	});
	const Wt = "browser_viewport_reset", gd = n({ browser_id: i() }), vd = n({});
	function Sd(e) {
		return new h(Wt, gd, e);
	}
	var xd = u({
		PayloadSchema: () => Td,
		ResultSchema: () => $d,
		commandType: () => zt,
		create: () => kd
	});
	const zt = "browser_viewport_set", Td = n({
		browser_id: i(),
		height: d().int().positive(),
		width: d().int().positive()
	}), $d = n({});
	function kd(e) {
		return new h(zt, Td, e);
	}
	var lf = u({
		Reset: () => wd,
		Set: () => xd,
		commands: () => uf
	});
	const uf = {
		[Wt]: wd,
		[zt]: xd
	}, hf = {
		id: "viewport",
		description: "Controls an explicit browser viewport override for responsive or device-size testing. Use it when a task calls for specific dimensions or breakpoint validation; otherwise leave it unset so the browser uses its normal viewport. Reset temporary overrides before finishing unless the user asked to keep them."
	};
	var Rd = class extends At {
		constructor({ browserId: e, documentation: t, info: a, transport: r }) {
			super(r, e, t, a);
		}
		async set(e) {
			const t = await this.transport.send({ command: kd({
				browser_id: this.browserId,
				...e
			}) });
			$d.parse(t);
		}
		async reset() {
			const e = await this.transport.send({ command: Sd({ browser_id: this.browserId }) });
			vd.parse(e);
		}
	};
	const Cd = Ot({
		capability: Rd,
		info: hf
	}), Id = [
		cd,
		bd,
		Cd
	], mf = ff(Id), pf = ({ browserId: e, capabilities: t, documentation: a, transport: r }) => {
		const s = {};
		for (const o of t ?? []) {
			const c = mf.get(o.id);
			c != null && (s[o.id] = c({
				browserId: e,
				documentation: a,
				info: o,
				transport: r
			}));
		}
		return new Oo(s);
	};
	function ff(e) {
		return new Map(e.map((t) => [t.id, t.create]));
	}
	var Ht = class {
		#e;
		#t;
		#a;
		constructor({ capabilities: e, onBrowserUsed: t, supportsWindowSelection: a = !1, transport: r, browserId: s }) {
			this.#e = s, this.#t = t, this.#a = r, this.browserId = s;
			const o = new Tt(r);
			this.capabilities = pf({
				browserId: s,
				capabilities: e?.browser,
				documentation: o,
				transport: r
			});
			const c = (l) => new ze({
				browserId: s,
				capabilities: e?.tab,
				documentation: o,
				transport: r,
				tabPayload: l
			});
			this.tabs = new ho({
				browserId: s,
				createTab: c,
				supportsWindowSelection: a,
				transport: r
			}), this.user = new mo({
				browserId: s,
				createTab: c,
				transport: r
			});
		}
		async documentation() {
			return this.#t?.(), await this.#a.send({ command: Ra({ browser_id: this.browserId }) });
		}
		async listWindows() {
			const { windows: e } = await this.#a.send({ command: gr({ browser_id: this.#e }) });
			return e;
		}
		async history(e = {}) {
			if (e === null || Array.isArray(e) || typeof e != "object") throw new Error("browser.history expects an options object");
			const t = { browser_id: this.#e }, a = _f(e.queries), r = yf(e.limit), s = Pd(e.from, "from"), o = Pd(e.to, "to");
			return a !== void 0 && (t.queries = a), r !== void 0 && (t.limit = r), s !== void 0 && (t.from = s), o !== void 0 && (t.to = o), (await this.#a.send({ command: es(t) })).items;
		}
		async nameSession(e) {
			const t = e.trim();
			if (!t) throw new Error("browser.nameSession requires a name");
			await this.#a.send({ command: ur({
				browser_id: this.browserId,
				name: t
			}) });
		}
	};
	const Pd = (e, t) => {
		if (e == null) return;
		const a = e instanceof Date ? e : new Date(e);
		if (Number.isNaN(a.getTime())) throw new Error(\`browser.history received an invalid \${t} date\`);
		return a.toISOString();
	}, _f = (e) => {
		if (e == null) return;
		if (!Array.isArray(e) || e.length === 0) throw new Error("browser.history received invalid queries");
		const t = [];
		for (const a of e) {
			if (typeof a != "string") throw new Error("browser.history received invalid queries");
			t.push(a);
		}
		return t;
	}, yf = (e) => {
		if (e != null) {
			if (!Number.isInteger(e) || e <= 0) throw new Error("browser.history received an invalid limit");
			return e;
		}
	};
	var bf = u({ Report: () => rp }), Ed = class {
		constructor({ executeAgentCommand: e, displaySideEffect: t } = {}) {
			if (typeof e != "function") throw new Error("FunctionAgentTransport requires an executeAgentCommand function");
			this.executeAgentCommand = e, this.displaySideEffect = t ?? vf;
		}
		async display(e) {
			await this.displaySideEffect(e);
		}
		async send({ command: e, timeoutMs: t }) {
			const a = e.toJSON(), r = await wf(await this.executeAgentCommand({
				...a,
				client_timeout_ms: typeof t == "number" && t > 0 ? t : void 0
			}), this.displaySideEffect);
			if (r == null) throw new Error("transport send returned empty response");
			return r;
		}
	};
	const wf = async (e, t) => {
		const a = gf.safeParse(e);
		if (!a.success) return e;
		for (const o of a.data.side_effects) await t(o);
		const { side_effects: r, ...s } = a.data;
		return s;
	}, gf = n({ side_effects: g(i()) }).passthrough(), vf = async (e) => {
		const t = globalThis.display;
		if (typeof t == "function") {
			await t(e);
			return;
		}
		console.log(e);
	};
	var Sf = u({
		AXAPI: () => Io,
		Agent: () => uo,
		AlertDialog: () => Jc,
		AtlasCommand: () => h,
		BeforeUnloadDialog: () => Kc,
		BotDetectionEvidenceSchema: () => Do,
		Browser: () => Ht,
		BrowserAuthTabCapability: () => Cc,
		BrowserManagementCommands: () => rf,
		BrowserUser: () => mo,
		BrowserViewportCommands: () => lf,
		BrowserVisibilityCommands: () => of,
		Browsers: () => lo,
		BrowsingIssueTabCapability: () => Zo,
		CUAAPI: () => Co,
		CdpTabCapability: () => ic,
		CheckoutTabCapability: () => Go,
		Commands: () => zm,
		ConfirmDialog: () => Yc,
		ConfirmedBotReasonSchema: () => Mt,
		ContentAPI: () => Po,
		Documentation: () => Tt,
		DomCUAAPI: () => ko,
		FunctionAgentTransport: () => Ed,
		ManagementBrowserCapability: () => od,
		PageAssetsTabCapability: () => qc,
		PlaywrightAPI: () => $o,
		PlaywrightDownload: () => xo,
		PlaywrightFileChooser: () => To,
		PlaywrightFrameLocator: () => So,
		PlaywrightLocator: () => ye,
		PromptDialog: () => Xc,
		SiwcAuthenticateOptionsSchema: () => Ya,
		SiwcCandidateSchema: () => pe,
		SiwcDetectionResultSchema: () => Ne,
		SiwcTabCapability: () => zc,
		SiwcTargetSchema: () => _t,
		Tab: () => ze,
		TabBrowserAuthCommands: () => Dp,
		TabBrowsingIssueCommands: () => bf,
		TabCdpCommands: () => vp,
		TabCheckoutCommands: () => fp,
		TabClipboardAPI: () => Eo,
		TabDevAPI: () => Ao,
		TabPageAssetsCommands: () => Jp,
		TabWebMcpCapability: () => Vc,
		Tabs: () => ho,
		ViewportBrowserCapability: () => Rd,
		VisibilityBrowserCapability: () => yd,
		browserAuthTabCapabilityDefinition: () => Ic,
		browserCapabilityDefinitions: () => Id,
		browsingIssueTabCapabilityDefinition: () => Uo,
		cdpTabCapabilityDefinition: () => nc,
		checkoutTabCapabilityDefinition: () => Jo,
		generateRequestId: () => Hm,
		hasErrorMessage: () => Gm,
		isPlainObject: () => _o,
		isRegExp: () => fe,
		managementBrowserCapabilityDefinition: () => cd,
		pageAssetsTabCapabilityDefinition: () => Zc,
		siwcTabCapabilityDefinition: () => Hc,
		tabCapabilityDefinitions: () => Gc,
		toWebMcpToolDescriptor: () => Fc,
		viewportBrowserCapabilityDefinition: () => Cd,
		visibilityBrowserCapabilityDefinition: () => bd,
		webMcpTabCapabilityDefinition: () => Wc,
		webMcpTabCapabilityInfo: () => Uc
	});
	function xf({ apiManifest: e, browserInfo: t, disabledMemberIds: a }) {
		const r = new Set(a);
		for (const [s, o] of Object.entries(e.interfaces)) for (const [c, l] of Object.entries(o)) {
			const p = \`\${s}.\${c}\`;
			(t.apiSupportOverrides?.[p] ?? l.unsupportedByDefaultIn?.includes(t.type) !== !0) || r.add(p);
		}
		return r;
	}
	var Tf = class {
		apiManifest;
		disabledMemberIds;
		view;
		constructor({ apiManifest: e, decorateTab: t, disabledMemberIds: a }) {
			this.apiManifest = e, this.disabledMemberIds = a, this.view = $f(e, t);
		}
		createBrowser = ({ browserInfo: e, onBrowserUsed: t, transport: a }) => {
			const r = xf({
				apiManifest: this.apiManifest,
				browserInfo: e,
				disabledMemberIds: this.disabledMemberIds
			});
			return this.view(new Ht({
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
			return this.wrapAgent(new uo({
				createBrowser: this.createBrowser,
				transport: new Ed({
					displaySideEffect: e,
					executeAgentCommand: t
				})
			}));
		}
	};
	function $f(e, t) {
		const a = /* @__PURE__ */ new WeakMap(), r = Object.keys(e.interfaces).map((s) => {
			const o = Reflect.get(Sf, s);
			if (!kf(o)) throw new Error(\`Browser API interface has no runtime type: \${s}\`);
			return [o, s];
		});
		return (s, o) => {
			const c = /* @__PURE__ */ new WeakMap(), l = (f) => {
				if (f == null || typeof f != "object") return f;
				return a.get(f) ?? (Array.isArray(f) ? f.map(l) : _o(f) ? Object.fromEntries(Object.entries(f).map(([E, M]) => [E, l(M)])) : f);
			}, p = (f, C = !1) => {
				if (f == null || typeof f != "object" || a.has(f)) return f;
				if (f instanceof Promise) {
					const P = f.then(p);
					return P.catch(() => {}), P;
				}
				if (Array.isArray(f)) return f.map((P) => p(P));
				const E = r.find(([P]) => f instanceof P)?.[1];
				if (E == null && !C) return f;
				const M = c.get(f);
				if (M != null) return M;
				const re = (P) => typeof P != "string" || !o.has(\`\${E}.\${P}\`), Nd = /* @__PURE__ */ new Map(), ge = new Proxy(f, {
					get(P, D) {
						if (!re(D)) return;
						const L = Reflect.get(P, D, P);
						if (D === "constructor") return L;
						if (D === "capabilities" && (P instanceof ze || P instanceof Ht)) return p(L, !0);
						if (typeof L != "function") return p(L);
						const Dd = Nd.get(D);
						if (Dd != null) return Dd;
						const Bd = (...Uf) => p(Reflect.apply(L, P, Uf.map((Ff) => l(Ff))));
						return Nd.set(D, Bd), Bd;
					},
					getOwnPropertyDescriptor(P, D) {
						if (!re(D)) return;
						const L = Reflect.getOwnPropertyDescriptor(P, D);
						return L == null || !("value" in L) ? L : {
							...L,
							value: p(L.value)
						};
					},
					has(P, D) {
						return re(D) && Reflect.has(P, D);
					},
					ownKeys(P) {
						return Reflect.ownKeys(P).filter(re);
					}
				});
				return c.set(f, ge), a.set(ge, f), ge instanceof ze && t?.(ge), ge;
			};
			return p(s);
		};
	}
	function kf(e) {
		return typeof e == "function" && e.prototype != null;
	}
	function Rf({ apiManifest: e, decorateTab: t, disabledMemberIds: a, displayBridge: r, executeAgentCommand: s }) {
		return new Tf({
			apiManifest: e,
			decorateTab: t,
			disabledMemberIds: a
		}).createAgent({
			displaySideEffect: Jd({
				displayBridge: r,
				displayTruncateMaxChars: 1e5
			}),
			executeAgentCommand: s
		});
	}
	Object.freeze(["http:", "https:"]);
	const Cf = 4, If = 4096, Pf = 8192;
	function we(e, t = "Browser operation failed") {
		const a = j(e, "message");
		if (typeof a == "string") return a;
		try {
			return String(e);
		} catch {
			return t;
		}
	}
	function Ef(e) {
		return typeof e == "string" && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,255}$/.test(e) ? e : void 0;
	}
	function Af(e) {
		const t = j(e, "reason"), a = j(e, "stage");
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
			const o = Ef(j(e, s));
			o != null && (r[s] = o);
		}
		return r;
	}
	function Of(e) {
		const t = /* @__PURE__ */ new Set(), a = (r, s) => {
			t.add(r);
			const o = Mf(r, "truncated_fields"), c = (E, M, re) => {
				if (typeof M == "string") return M.length > re && o.add(E), M.slice(0, re);
			}, l = j(r, "cause"), p = j(r, "code"), f = {
				name: c("name", j(r, "name"), 128),
				message: c("message", we(r), If) ?? "Browser operation failed",
				stack: c("stack", j(r, "stack"), Pf),
				code: typeof p == "string" ? c("code", p, 128) : Df(p)
			}, C = j(r, "cause_omitted");
			return (C === "depth_limit" || C === "cycle") && (f.cause_omitted = C), l !== void 0 && (t.has(l) ? f.cause_omitted = "cycle" : s + 1 >= Cf ? f.cause_omitted = "depth_limit" : f.cause = a(l, s + 1)), o.size > 0 && (f.truncated_fields = [...o]), f;
		};
		return a(e, 0);
	}
	function Mf(e, t) {
		const a = /* @__PURE__ */ new Set(), r = j(e, t);
		for (let s = 0; s < 4; s += 1) {
			const o = j(r, String(s));
			(o === "name" || o === "message" || o === "stack" || o === "code") && a.add(o);
		}
		return a;
	}
	function j(e, t) {
		if (!(e == null || typeof e != "object")) try {
			return Reflect.get(e, t);
		} catch {
			return;
		}
	}
	function Nf(e, t) {
		return typeof e == "string" ? e.slice(0, t) : void 0;
	}
	function Df(e) {
		return typeof e == "number" && Number.isFinite(e) ? e : Nf(e, 128);
	}
	(function(e) {
		return e.Default = "", e.DisabledForLocalTesting = "disabled-for-local-testing", e.GaasBrowserEnvironment = "gaas-browser-environment", e;
	})({}).Default;
	new TextEncoder();
	const Ge = {
		distribution: "chrome-web-store",
		extensionIds: ["lfkehkpjohcoelkpembgemeipeppanef"],
		outputModes: [],
		releaseChannel: "beta",
		signingIdentity: null,
		storeUrl: "https://chromewebstore.google.com/detail/codex/lfkehkpjohcoelkpembgemeipeppanef"
	}, Ad = {
		distribution: "chrome-web-store",
		extensionIds: ["hehggadaopoacecdllhhajmbjkdcmajg"],
		outputModes: [],
		releaseChannel: "stable",
		signingIdentity: null,
		storeUrl: "https://chromewebstore.google.com/detail/chatgpt/hehggadaopoacecdllhhajmbjkdcmajg"
	}, Od = {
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
				Ge
			],
			internal: [{
				distribution: "managed-self-hosted",
				extensionIds: [],
				outputModes: ["file", "blobstore"],
				releaseChannel: "beta",
				signingIdentity: "beta"
			}, Ge],
			prod: [{
				distribution: "managed-self-hosted",
				extensionIds: [],
				outputModes: ["file"],
				releaseChannel: "stable",
				signingIdentity: "stable"
			}, Ad]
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
				Ge
			],
			internal: [
				{
					distribution: "managed-self-hosted",
					extensionIds: [],
					outputModes: ["file", "blobstore"],
					releaseChannel: "beta",
					signingIdentity: "beta"
				},
				Od,
				Ge
			],
			prod: [
				{
					distribution: "managed-self-hosted",
					extensionIds: [],
					outputModes: ["file"],
					releaseChannel: "stable",
					signingIdentity: "stable"
				},
				Od,
				Ad
			]
		}
	};
	de.chrome.dev, de.chrome.internal, de.chrome.prod;
	de.edge.dev, de.edge.internal, de.edge.prod;
	const Md = -1;
	var Bf = class {
		closed = !1;
		nextId = 1;
		pendingRequests = /* @__PURE__ */ new Map();
		requestHandlers = /* @__PURE__ */ new Map();
		eventHandlers = /* @__PURE__ */ new Map();
		constructor(e) {
			this.transport = e, this.transport.setMessageCallback((t) => {
				this.handleIncomingMessage(t).catch(() => {});
			}), this.transport.addCloseListener?.((t) => {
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
			const r = this.nextId++;
			return new Promise((s, o) => {
				this.pendingRequests.set(r, {
					options: a,
					method: e.toString(),
					resolve: s,
					reject: o
				});
				try {
					this.transport.sendMessage({
						jsonrpc: "2.0",
						method: e.toString(),
						params: t,
						id: r
					});
				} catch (c) {
					this.pendingRequests.delete(r);
					let l = c;
					if (this.closed) try {
						l = this.deserializeClosedTransportError(c);
					} catch {}
					o(l);
				}
			});
		}
		deserializeError(e, t) {
			return we(t, "Something went wrong") || "Something went wrong";
		}
		deserializeTransportError(e) {
			return e == null ? "transport closed before response" : we(e, "transport closed before response");
		}
		deserializeClosedTransportError(e) {
			return e;
		}
		async handleIncomingMessage(e) {
			if ("method" in e) return this.handleIncomingRequest(e);
			if (e.id === void 0) return;
			const t = this.pendingRequests.get(e.id);
			if (t) {
				if (this.pendingRequests.delete(e.id), "error" in e) {
					if (e.error?.code === Md && t.options) {
						t.resolve(t.options.ifMethodMissing);
						return;
					}
					let a = we(e.error, "Something went wrong");
					try {
						a = this.deserializeError(t.method, e.error);
					} catch {}
					t.reject(a);
					return;
				}
				t.resolve(e.result);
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
						code: Md,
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
					message: we(a)
				};
				try {
					if (a != null && typeof a == "object") {
						const o = Reflect.get(a, "metadata");
						o !== void 0 && (r.data = o);
						const c = o != null && typeof o == "object" ? Af(Reflect.get(o, "browser_failure")) : void 0;
						if (c != null && o != null && typeof o == "object") {
							const l = {
								browser_failure: c,
								browser_error: Of(a)
							};
							r.data = l;
							try {
								r.data = {
									...o,
									...l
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
	new TextEncoder();
	var jf = class extends Bf {
		constructor(e) {
			super(e), this.setup = this.setup.bind(this), this.execute = this.execute.bind(this), this.display = this.display.bind(this);
		}
		setup() {
			return this.sendRequest("setup");
		}
		execute(e) {
			return this.sendRequest("execute", e);
		}
		display(e) {
			return this.sendRequest("display", e);
		}
	}, Lf = class {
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
	function qf(e) {
		return e instanceof Error ? {
			message: e.message,
			name: e.name,
			stack: e.stack
		} : {
			message: typeof e == "string" ? e : "JavaScript execution failed",
			name: "Error"
		};
	}
	function Zf() {
		const e = globalThis;
		let t = { evaluate: globalThis.eval }, a = Promise.resolve();
		e.addEventListener("message", (r) => {
			if (r.data.type === "js-kernel:agent-port") {
				const c = r.ports[0];
				if (c == null) return;
				const l = new jf(new Lf(c)), p = async (C) => {
					await l.display(C);
				}, f = async (C) => {
					await l.display(C);
				};
				e.nodeRepl = { write: p }, Object.assign(e, { display: p }), e.setupBrowserRuntime = async () => {
					const { apiManifest: C, disabledMemberIds: E } = await l.setup();
					return Rf({
						apiManifest: C,
						disabledMemberIds: new Set(E),
						displayBridge: {
							displayImage: f,
							displayValue: p
						},
						executeAgentCommand: (M) => l.execute(M)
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
})\`)((l) => {
						c = l;
					}), t = c, e.postMessage({
						id: s,
						ok: !0
					});
				} catch (c) {
					e.postMessage({
						error: qf(c),
						id: s,
						ok: !1
					});
				}
			});
		});
	}
	Zf();
})();
`,o=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",c],{type:"text/javascript;charset=utf-8"});function h(n){let e;try{if(e=o&&(self.URL||self.webkitURL).createObjectURL(o),!e)throw"";const t=new Worker(e,{name:n?.name});return t.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),t}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(c),{name:n?.name})}}var p=class{pending=new Map;nextRequestId=0;resetError;worker=null;constructor(n){this.onAgentPort=n}executeJs(n){if(this.resetError!=null)return Promise.reject(this.resetError);const e=this.getWorker(),t=String(this.nextRequestId++);return new Promise((i,a)=>{this.pending.set(t,{reject:a,resolve:i});try{e.postMessage({id:t,script:n,type:"js-kernel:execute"})}catch(r){this.fail(r)}})}getWorker(){if(this.worker!=null)return this.worker;const n=new h;n.addEventListener("message",t=>{l(t.data)&&this.handleResponse(t.data)}),n.addEventListener("error",t=>{this.fail(new Error(t.message||"JavaScript worker failed"))}),n.addEventListener("messageerror",()=>{this.fail(new Error("JavaScript worker returned an invalid result"))});const e=new MessageChannel;return n.postMessage({type:"js-kernel:agent-port"},[e.port1]),this.onAgentPort(e.port2),this.worker=n,n}handleResponse(n){const e=this.pending.get(n.id);if(e==null)return;if(this.pending.delete(n.id),n.ok){e.resolve();return}const t=new Error(n.error?.message??"JavaScript execution failed");t.name=n.error?.name??"Error",n.error?.stack!=null&&(t.stack=n.error.stack),e.reject(t)}fail(n){this.worker?.terminate(),this.worker=null;const e=new Error(`${n instanceof Error?n.message:"JavaScript worker stopped"}; this task's JavaScript kernel will be reset.`);e.name="JsKernelWorkerResetError",this.resetError=e;for(const t of this.pending.values())t.reject(e);this.pending.clear()}},m=new p(n=>{window.parent.postMessage({type:"js-kernel:agent-port"},"*",[n])});function f(){window.addEventListener("message",n=>{if(n.source!==window.parent||!d(n.data)||n.data.type!=="js-kernel:execute")return;const e=n.ports[0];e!=null&&_(n.data,e)}),window.parent.postMessage({type:"js-kernel:ready"},"*")}async function _(n,e){try{await m.executeJs(n.script),e.postMessage({id:n.id,ok:!0})}catch(t){e.postMessage({error:u(t),id:n.id,ok:!1})}finally{e.close()}}f();
