/*!
* @reactedge-signature
* widget: usp
* version: 2.1.9
* repository: git@github.com:reactedge/widget-usp.git
* tag: unknown
* commit: e848bc8293430b0cbd1e3399b101201fd41202b6
* dirty: true
*/
import { createContext as e, useCallback as t, useContext as n, useEffect as r, useMemo as i, useState as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { createRoot as l, hydrateRoot as u } from "react-dom/client";
// ../../node_modules/zod/v4/core/util.js
function d(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function f(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var p = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function ee(e) {
	return new p(e);
}
function m(e) {
	return e == null;
}
function te(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function ne(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
var h = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function g(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function re(e) {
	if (g(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return g(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function ie(e) {
	return re(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var ae = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function oe(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function se(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function _(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function ce(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var le = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function v(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function ue(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function y(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function b(e) {
	return typeof e == "string" ? e : e?.message;
}
function de(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = n._zod.def;
		if (!/_(length|size)$|_equals$/.test(e.check)) break;
		let r = e.maximum ?? e.length ?? e.size;
		r >= 0 && t.push([r, n]);
	}
	return t;
}
function x(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function S(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : b(e.inst?._zod.def?.error?.(e)) ?? b(a?.(e)) ?? b(t?.error?.(e)) ?? b(n.customError?.(e)) ?? b(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var fe = /[\uD800-\uDBFF]/;
function C(e) {
	let t = e.length;
	if (!fe.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function w(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function pe(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : he(e, n, r.value);
	}
}
function T(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function me(e, t, n) {
	return T(e, t, n, !1);
}
function he(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : T(this, t, n.bind(this));
		},
		set(e) {
			T(this, t, e);
		}
	});
}
function ge(e, t) {
	let n = Object.getPrototypeOf(e);
	return t in n ? void 0 : n;
}
var E, D = !1, _e = {
	configurable: !0,
	get() {
		D = !0;
	}
};
function O(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && E !== e._zod ? E = void 0 : (E = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, _e);
			let e = D;
			D = !1;
			try {
				let r = n(this);
				return D ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), D ||= e, r;
			} catch (n) {
				throw delete this[t], D ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
function ve(e, t, n, r) {
	let i = ge(e, t);
	i && Object.defineProperty(i, t, {
		configurable: !0,
		get() {
			let e = {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: void 0
			};
			return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: e
			});
		}
	});
}
// ../../node_modules/zod/v4/core/core.js
var ye, k = {
	value: void 0,
	enumerable: !1
}, be = "captureStackTrace" in Error ? Error : null;
function xe(e) {
	let t = be;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == "number") {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return be = null, new e();
			}
			try {
				return new e();
			} finally {
				t.stackTraceLimit = n;
			}
		}
	}
	return new e();
}
/* @__NO_SIDE_EFFECTS__ */
function A(e, t, n, r) {
	let i = {};
	function a(e) {
		this.def = e, this.constr = d, this.traits = /* @__PURE__ */ new Set();
	}
	a.prototype = i;
	let o = n, s = o && /* @__PURE__ */ new WeakSet();
	function c(n, r) {
		if (!n._zod) {
			k.value = new a(r);
			try {
				Object.defineProperty(n, "_zod", k);
			} finally {
				k.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), s) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			s.has(i) || (s.add(i), pe(i, o));
		}
		let i = d.prototype;
		for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)));
	}
	let l = r?.Parent ?? Object;
	class u extends l {}
	Object.defineProperty(u, "name", { value: e });
	function d(e) {
		let t = r?.Parent ? xe(u) : this;
		c(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(d, "init", { value: c }), Object.defineProperty(d, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(d, "name", { value: e }), d;
}
var j = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
};
(ye = globalThis).__zod_globalConfig ?? (ye.__zod_globalConfig = {});
var M = globalThis.__zod_globalConfig;
function N(e) {
	return e && Object.assign(M, e), M;
}
// ../../node_modules/zod/v4/core/errors.js
function Se() {
	let e = this._zod;
	return e.message ??= JSON.stringify(e.def, f, 2), e.message;
}
function Ce(e) {
	this._zod.message = e;
}
var we = {
	get: Se,
	set: Ce,
	enumerable: !0,
	configurable: !0
}, P = {
	value: void 0,
	enumerable: !1
}, Te = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), F = /* @__PURE__ */ A("$ZodError", (e, t) => {
	e.name = "$ZodError", P.value = t, Object.defineProperty(e, "issues", P), P.value = void 0, Object.defineProperty(e, "message", we);
	let n = Object.getPrototypeOf(e);
	Te.has(n) || (Te.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
}, void 0, { Parent: Error }), Ee = /* @__PURE__*/ ((e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new j();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => S(e, o, N())));
			throw h(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
})(F), De = /* @__PURE__*/ ((e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => S(e, o, N())));
			throw h(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
})(F), Oe = /* @__PURE__*/ ((e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new j();
	return a.issues.length ? ke(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
})(F);
function ke(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => S(e, n, N()))), t = void 0, n = void 0), r;
		},
		set error(e) {
			r = e, t = void 0, n = void 0;
		}
	};
}
var Ae = /* @__PURE__*/ ((e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? ke(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
})(F), je = /^[\s\S]{0,}$/, Me = /^-?\d+(?:\.\d+)?$/, I = /*@__PURE__*/ A("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), Ne = (e) => {
	let t = e.value;
	return !m(t) && t.length !== void 0;
}, L = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, Pe = /*@__PURE__*/ A("$ZodCheckLessThan", (e, t) => {
	I.init(e, t);
	let n = L[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: L[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), Fe = /*@__PURE__*/ A("$ZodCheckGreaterThan", (e, t) => {
	I.init(e, t);
	let n = L[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: L[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), Ie = /*@__PURE__*/ A("$ZodCheckNumberFormat", (e, t) => {
	I.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = le[t.format];
	e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		});
	};
}), Le = /*@__PURE__*/ A("$ZodCheckMaxLength", (e, t) => {
	var n;
	I.init(e, t), (n = e._zod.def).when ?? (n.when = Ne), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? C(r) : i) <= t.maximum) return;
		let a = w(r);
		n.issues.push({
			origin: a,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), Re = /*@__PURE__*/ A("$ZodCheckMinLength", (e, t) => {
	var n;
	I.init(e, t), (n = e._zod.def).when ?? (n.when = Ne), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? C(r) : i) >= t.minimum) return;
		let a = w(r);
		n.issues.push({
			origin: a,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), ze = {
	major: 4,
	minor: 6,
	patch: 7
}, R = /*@__PURE__*/ A("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = ze;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = v(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (ue(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new j();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (x(t.issues, n, e), i ||= v(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					x(t.issues, n, e), i ||= v(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (v(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new j();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new j();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return me(this, "~standard", Ve(this));
	},
	set "~standard"(e) {
		T(this, "~standard", e);
	}
}), z = (e, t) => e.issues.length ? { issues: e.issues.map((e) => S(e, t, N())) } : { value: e.value };
async function Be(e, t) {
	let n = { async: !0 };
	return z(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function Ve(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return z(r, n);
			} catch {}
			return Be(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var He = /*@__PURE__*/ A("$ZodString", (e, t) => {
	R.init(e, t), e._zod.pattern = t.pattern ?? je, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), B = /*@__PURE__*/ A("$ZodNumber", (e, t) => {
	R.init(e, t), e._zod.pattern = Me, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), Ue = /*@__PURE__*/ A("$ZodNumberFormat", (e, t) => {
	Ie.init(e, t), B.init(e, t);
}), We = /*@__PURE__*/ A("$ZodNever", (e, t) => {
	R.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function Ge(e, t) {
	let n = de(e._zod.def.checks);
	if (!n.length) return;
	let r = Math.min(...n.map((e) => e[0])), i = e._zod.parse;
	e._zod.parse = (n, a) => {
		let o = t(n.value);
		if (o > r && !a?.skipChecks && a?.direction !== "backward") {
			for (let [t, r] of de(e._zod.def.checks)) if (o > t && r._zod.def.when(n)) {
				let t = n.issues.length;
				return r._zod.check(n), n.issues[t].continue = !1, x(n.issues, t, e), n;
			}
		}
		return i(n, a);
	};
}
var Ke = (e) => Array.isArray(e) ? e.length : -1;
function V(e, t, n) {
	e.issues.length && t.issues.push(...y(n, e.issues)), t.value[n] = e.value;
}
var qe = /*@__PURE__*/ A("$ZodArray", (e, t) => {
	R.init(e, t);
	let n = M.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Array.isArray(a)) return r.issues.push({
			expected: "array",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
		let o = [], s = i?.abortEarly;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], c = t.element._zod.run({
				value: n,
				issues: []
			}, i);
			if (c instanceof Promise) o.push(c.then((t) => V(t, r, e)));
			else if (V(c, r, e), s && c.issues.length !== 0 && v(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	}, Ge(e, Ke);
});
function H(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...y(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var Je = [];
function Ye(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : Je, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = ce(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function Xe(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (v(n, p)) break;
			p = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === "__proto__") {
			u === "never" && s.push(i);
			continue;
		}
		if (u === "never") {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => H(e, n, i, t, d, f))) : H(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var Ze = /*@__PURE__*/ A("$ZodObject", (e, t) => {
	R.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = ee(() => Ye(t));
	O(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || ne(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = g, o = t.catchall, s, c = M.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (v(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => H(n, t, e, r, a, o))) : H(s, t, e, r, a, o);
		}
		return o ? Xe(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), Qe = /*@__PURE__*/ A("$ZodRecord", (e, t) => {
	R.init(e, t);
	let n = M.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!re(a)) return r.issues.push({
			expected: "record",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		let o = [], s = t.keyType._zod.values;
		if (s && !t.partial) {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c = /* @__PURE__ */ new Set();
			for (let n of s) if (typeof n == "string" || typeof n == "number" || typeof n == "symbol") {
				if (c.add(typeof n == "number" ? n.toString() : n), n === "__proto__") continue;
				let s = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (s.issues.length) {
					r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: s.issues.map((e) => S(e, i, N())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let l = s.value;
				if (l === "__proto__") continue;
				let u = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				u instanceof Promise ? o.push(u.then((e) => {
					e.issues.length && r.issues.push(...y(n, e.issues)), r.value[l] = e.value;
				})) : (u.issues.length && r.issues.push(...y(n, u.issues)), r.value[l] = u.value);
			}
			let l;
			for (let e in a) if (!c.has(e)) {
				if (t.mode === "loose") {
					if (e === "__proto__") continue;
					r.value[e] = a[e];
				} else l ??= [], l.push(e);
			}
			l && l.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: l,
				continue: !0
			});
		} else {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c;
			for (let n of Reflect.ownKeys(a)) {
				if (n === "__proto__" || !Object.prototype.propertyIsEnumerable.call(a, n)) continue;
				let l = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (l instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (typeof n == "string" && Me.test(n) && l.issues.length) {
					let e = t.keyType._zod.run({
						value: Number(n),
						issues: []
					}, i);
					if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
					e.issues.length === 0 && (l = e);
				}
				if (l.issues.length) {
					t.mode === "loose" ? r.value[n] = a[n] : s ? (c ??= [], c.push(n)) : r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: l.issues.map((e) => S(e, i, N())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let u = l.value;
				if (u === "__proto__") continue;
				let d = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				d instanceof Promise ? o.push(d.then((e) => {
					e.issues.length && r.issues.push(...y(n, e.issues)), r.value[u] = e.value;
				})) : (d.issues.length && r.issues.push(...y(n, d.issues)), r.value[u] = d.value);
			}
			c && c.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: c,
				continue: !0
			});
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	};
}), $e = /*@__PURE__*/ A("$ZodEnum", (e, t) => {
	R.init(e, t);
	let n = d(t.entries), r = new Set(n);
	e._zod.values = r, O(e, "pattern", (e) => {
		let t = d(e.def.entries).filter((e) => ae.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => oe(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
});
function U(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var et = /*@__PURE__*/ A("$ZodOptional", (e, t) => {
	R.init(e, t), O(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", O(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), O(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${te(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => U(e, t)) : U(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), tt = /*@__PURE__*/ A("$ZodDefault", (e, t) => {
	R.init(e, t), e._zod.optin = "defaulted", O(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => W(e, t)) : W(r, t);
	};
});
function W(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
// ../../node_modules/zod/v4/core/api.js
function nt(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function rt(e, t) {
	return new e(nt({
		type: "string",
		..._(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function it(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		..._(t)
	});
}
// @__NO_SIDE_EFFECTS__
function at(e, t) {
	return new e({
		type: "never",
		..._(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ot(e, t) {
	return new Pe({
		check: "less_than",
		..._(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function st(e, t) {
	return new Fe({
		check: "greater_than",
		..._(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function G(e, t) {
	return new Le({
		check: "max_length",
		..._(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function K(e, t) {
	return new Re({
		check: "min_length",
		..._(t),
		minimum: e
	});
}
// ../../node_modules/zod/v4/mini/schemas.js
var q = /*@__PURE__*/ A("ZodMiniType", (e, t) => {
	if (!e._zod) throw Error("Uninitialized schema in ZodMiniType.");
	R.init(e, t), e.def = t, e.type = t.type;
}, {
	get with() {
		return this.check;
	},
	set with(e) {
		T(this, "with", e);
	},
	parse(e, t) {
		return Ee(this, e, t, { callee: this.parse });
	},
	parseAsync(e, t) {
		return De(this, e, t, { callee: this.parseAsync });
	},
	safeParse(e, t) {
		return Oe(this, e, t);
	},
	safeParseAsync(e, t) {
		return Ae(this, e, t);
	},
	check(...e) {
		let t = this.def;
		return this.clone({
			...t,
			checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
				check: e,
				def: { check: "custom" },
				onattach: []
			} } : e)]
		}, { parent: !0 });
	},
	clone(e, t) {
		return se(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	apply(e, ...t) {
		return t.length === 0 ? e(this) : e(this, ...t);
	}
}), ct = /*@__PURE__*/ A("ZodMiniString", (e, t) => {
	He.init(e, t), q.init(e, t);
});
// @__NO_SIDE_EFFECTS__
function J(e) {
	return /* @__PURE__ */ rt(ct, e);
}
var lt = /*@__PURE__*/ A("ZodMiniNumber", (e, t) => {
	B.init(e, t), q.init(e, t);
}), ut = /*@__PURE__*/ A("ZodMiniNumberFormat", (e, t) => {
	Ue.init(e, t), lt.init(e, t);
});
function dt(e) {
	return /* @__PURE__ */ it(ut, e);
}
var ft = /*@__PURE__*/ A("ZodMiniNever", (e, t) => {
	We.init(e, t), q.init(e, t);
});
// @__NO_SIDE_EFFECTS__
function pt(e) {
	return /* @__PURE__ */ at(ft, e);
}
var mt = /*@__PURE__*/ A("ZodMiniArray", (e, t) => {
	qe.init(e, t), q.init(e, t);
});
// @__NO_SIDE_EFFECTS__
function ht(e, t) {
	return new mt({
		type: "array",
		element: e,
		..._(t)
	});
}
var gt = /*@__PURE__*/ A("ZodMiniObject", (e, t) => {
	Ze.init(e, t), q.init(e, t), ve(e, "shape", (e) => e._zod.def.shape, !1);
});
// @__NO_SIDE_EFFECTS__
function Y(e, t) {
	return new gt({
		type: "object",
		shape: e,
		catchall: /* @__PURE__ */ pt(),
		..._(t)
	});
}
var _t = /*@__PURE__*/ A("ZodMiniRecord", (e, t) => {
	Qe.init(e, t), q.init(e, t);
});
// @__NO_SIDE_EFFECTS__
function vt(e, t, n) {
	return !t || !t._zod ? new _t({
		type: "record",
		keyType: /* @__PURE__ */ J(),
		valueType: e,
		..._(t)
	}) : new _t({
		type: "record",
		keyType: e,
		valueType: t,
		..._(n)
	});
}
var yt = /*@__PURE__*/ A("ZodMiniEnum", (e, t) => {
	$e.init(e, t), q.init(e, t), e.options = [...e._zod.values];
});
// @__NO_SIDE_EFFECTS__
function bt(e, t) {
	return new yt({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		..._(t)
	});
}
var xt = /*@__PURE__*/ A("ZodMiniOptional", (e, t) => {
	et.init(e, t), q.init(e, t);
});
// @__NO_SIDE_EFFECTS__
function X(e) {
	return new xt({
		type: "optional",
		innerType: e
	});
}
var St = /*@__PURE__*/ A("ZodMiniDefault", (e, t) => {
	tt.init(e, t), q.init(e, t);
});
// @__NO_SIDE_EFFECTS__
function Ct(e, t) {
	return new St({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : ie(t);
		}
	});
}
// src/bootstrap/config/ConfigSchema.ts
N({ jitless: !0 });
var wt = /* @__PURE__ */ Y({ slides: (/* @__PURE__ */ ht(/* @__PURE__ */ Y({
	heading: /* @__PURE__ */ X((/* @__PURE__ */ J()).check(/* @__PURE__ */ K(1), /* @__PURE__ */ G(30))),
	text: (/* @__PURE__ */ J()).check(/* @__PURE__ */ K(1), /* @__PURE__ */ G(80))
}))).check(/* @__PURE__ */ K(1), /* @__PURE__ */ G(6)) }), Tt = dt().check(/* @__PURE__ */ st(1e3), /* @__PURE__ */ ot(6e4)), Z = /* @__PURE__ */ bt(["static", "slider"]), Et = /* @__PURE__ */ Y({
	data: wt,
	settings: /* @__PURE__ */ Y({
		mode: /* @__PURE__ */ X(/* @__PURE__ */ Y({
			desktop: Z,
			tablet: Z,
			mobile: Z
		})),
		timer: /* @__PURE__ */ Ct(Tt, 5e3),
		theme: /* @__PURE__ */ Ct(/* @__PURE__ */ bt([
			"light",
			"dark",
			"promo"
		]), "light")
	}),
	translations: /* @__PURE__ */ X(/* @__PURE__ */ vt(/* @__PURE__ */ J(), /* @__PURE__ */ J()))
});
function Dt(e) {
	return Et.parse(e);
}
// src/bootstrap/config/Config.ts
function Ot(e, t) {
	try {
		let n = Dt(e);
		return t?.log("bootstrap", "Config resolved", n), Object.freeze(n);
	} catch (e) {
		throw t?.log("bootstrap", "Invalid widget contract", e instanceof Error ? e.message : e, "error"), e;
	}
}
// src/activity/Context/ActivityContext.tsx
var kt = e(void 0);
// ../../packages/widget-build/shared-resources/framework/activity/activity.guard.ts
function At() {
	if (typeof window > "u") return [];
	let e = new URLSearchParams(window.location.search).get("reactedge_debug");
	return e ? e === "1" || e === "all" ? ["all"] : e.split(",").map((e) => e.trim().toLowerCase()) : null;
}
// ../../packages/widget-build/shared-resources/framework/activity/index.ts
var jt = class {
	widgetId;
	instance;
	correlationId;
	constructor(e, t) {
		this.widgetId = e, t !== void 0 && (this.instance = t);
	}
	log(e, t, n, r = "info") {
		let i = {
			widget: this.widgetId,
			instance: this.instance ?? this.widgetId,
			phase: e,
			message: t,
			level: r,
			data: n,
			ts: Date.now()
		};
		if (this.isEnabled()) {
			let t = `[${this.widgetId}] ${e}`;
			r === "error" ? console.error(t, i) : r === "warn" ? console.warn(t, i) : console.log(t, i);
		}
		this.dispatchActivityEvent(i);
	}
	group(e, t) {
		if (this.isEnabled()) {
			if (console.group(`[ReactEdge] ${e}`), t) for (let [e, n] of Object.entries(t)) console.log(`${e}:`, n);
			console.groupEnd();
		}
	}
	debug(e, t) {
		if (this.isEnabled() && (console.group(`[ReactEdge] ${e}`), t)) for (let [e, n] of Object.entries(t)) console.debug(`${e}:`, n);
	}
	ready() {
		let e = "widget-ready", t = {
			widget: this.widgetId,
			instance: this.instance ?? this.widgetId,
			phase: e,
			message: "The widget is now ready to take over the SSR",
			level: "info",
			data: null,
			ts: Date.now()
		};
		if (this.isEnabled()) {
			let n = `[${this.widgetId}] ${e}`;
			console.log(n, t);
		}
		this.dispatchActivityEvent(t);
	}
	dispatchActivityEvent(e) {
		typeof window < "u" && window.dispatchEvent(new CustomEvent("reactedge:activity", { detail: e }));
	}
	isEnabled() {
		let e = At();
		return e !== null && (e.includes("all") || e.includes(this.widgetId.toLowerCase()));
	}
	setCorrelationId(e) {
		this.correlationId = e;
	}
	getCorrelationId() {
		return this.correlationId;
	}
}, Mt = kt.Provider, Nt = ({ children: e, hostElement: t }) => {
	let n = new jt("usp", (t ?? document.documentElement).dataset.instance);
	return /* @__PURE__ */ s(Mt, {
		value: n,
		children: e
	});
}, Pt = e(void 0);
// src/state/Translation/useTranslationState.ts
function Q() {
	let e = n(Pt);
	if (!e) throw Error("useTranslationState must be used within TranslationStateProvider");
	return e;
}
// src/components/UspItem.tsx
var Ft = ({ slide: e, position: t, total: n, isActive: r }) => {
	let { t: i } = Q();
	return /* @__PURE__ */ c("li", {
		className: "usp-item",
		"aria-roledescription": "slide",
		"aria-label": i("%1 of %2", t, n),
		"aria-hidden": !r,
		"data-usp-slide": !0,
		"data-usp-active": r,
		children: [e.heading !== void 0 && /* @__PURE__ */ s("h3", {
			className: "usp-item__heading",
			"data-usp-heading": !0,
			children: e.heading
		}), /* @__PURE__ */ s("p", {
			className: "usp-item__text",
			"data-usp-text": !0,
			children: e.text
		})]
	});
}, It = ({ slides: e, slider: t }) => /* @__PURE__ */ s("ul", {
	className: "usp-list",
	"aria-live": t.rotating ? "off" : "polite",
	style: { transform: `translateX(-${t.activeIndex * 100}%)` },
	"data-usp-list": !0,
	children: e.map((n, r) => /* @__PURE__ */ s(Ft, {
		slide: n,
		position: r + 1,
		total: e.length,
		isActive: r === t.activeIndex
	}, `${r}-${n.text}`))
});
// src/lib/keyboard.ts
function Lt(e, t) {
	let n = {
		ArrowLeft: t.previous,
		ArrowRight: t.next
	}[e.key];
	n && (e.preventDefault(), n());
}
// src/components/UspNavigation.tsx
var Rt = ({ navigation: e }) => {
	let { t } = Q();
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("button", {
		type: "button",
		className: "usp-arrow usp-arrow--previous",
		"aria-label": t("Previous selling point"),
		onClick: e.previous,
		onKeyDown: (t) => Lt(t, e),
		"data-usp-prev": !0,
		children: /* @__PURE__ */ s("span", {
			"aria-hidden": "true",
			children: "‹"
		})
	}), /* @__PURE__ */ s("button", {
		type: "button",
		className: "usp-arrow usp-arrow--next",
		"aria-label": t("Next selling point"),
		onClick: e.next,
		onKeyDown: (t) => Lt(t, e),
		"data-usp-next": !0,
		children: /* @__PURE__ */ s("span", {
			"aria-hidden": "true",
			children: "›"
		})
	})] });
}, $ = (e, t) => (e + t) % t;
function zt({ total: e, timer: n }) {
	let [i, o] = a(0), [s, c] = a(e > 1), [l, u] = a(!1), d = s && !l;
	r(() => {
		if (!d || e < 2) return;
		let t = window.setInterval(() => {
			o((t) => $(t + 1, e));
		}, n);
		return () => window.clearInterval(t);
	}, [
		d,
		n,
		e
	]);
	let f = t(() => {
		c(!1), o((t) => $(t - 1, e));
	}, [e]), p = t(() => {
		c(!1), o((t) => $(t + 1, e));
	}, [e]), ee = t(() => u(!0), []), m = t((e) => {
		e.currentTarget.contains(e.relatedTarget) || u(!1);
	}, []);
	return {
		slider: {
			activeIndex: i,
			autoplay: s,
			rotating: d
		},
		navigation: {
			previous: f,
			next: p
		},
		focus: {
			onFocus: ee,
			onBlur: m
		}
	};
}
// src/components/UspWidget.tsx
var Bt = ({ config: e }) => {
	let { t } = Q(), { slides: n } = e.data, { theme: r, timer: i } = e.settings, { slider: a, navigation: o, focus: l } = zt({
		total: n.length,
		timer: i
	});
	return /* @__PURE__ */ c("section", {
		className: `reactedge-usp usp-panel ${r}`,
		"aria-label": t("Unique selling points"),
		"aria-roledescription": "carousel",
		"data-usp-widget": !0,
		"data-usp-theme": r,
		"data-usp-autoplay": a.autoplay ? "on" : "off",
		"data-usp-paused": a.autoplay && !a.rotating,
		onFocus: l.onFocus,
		onBlur: l.onBlur,
		children: [/* @__PURE__ */ s(It, {
			slides: n,
			slider: a
		}), n.length > 1 && /* @__PURE__ */ s(Rt, { navigation: o })]
	});
};
// src/activity/Context/useActivityContext.ts
function Vt() {
	let e = n(kt);
	if (!e) throw Error("useInstanceState must be used within InstanceStateProvider");
	return e;
}
// src/lib/translate.ts
function Ht(e) {
	return (t, ...n) => {
		let r = e?.[t] ?? t;
		n.forEach((e, t) => {
			let n = t + 1;
			r = r.replace(RegExp(`%${n}`, "g"), String(e));
		});
		let i = 0;
		return r = r.replace(/%s/g, () => i < n.length ? String(n[i++]) : "%s"), r;
	};
}
// src/state/Translation/TranslationStateProvider.tsx
var Ut = Pt.Provider, Wt = ({ children: e, translations: t }) => {
	let n = i(() => Ht(t), [t]);
	return /* @__PURE__ */ s(Ut, {
		value: { t: n },
		children: e
	});
}, Gt = ({ contract: e }) => {
	let t = Ot(e, Vt());
	return t ? /* @__PURE__ */ s(Wt, {
		translations: t.translations,
		children: /* @__PURE__ */ s(Bt, { config: t })
	}) : null;
};
// src/bootstrap/widget-root.tsx
function Kt({ contract: e, bootstrap: t, hostElement: n }) {
	return /* @__PURE__ */ s(Nt, {
		...n ? { hostElement: n } : {},
		children: /* @__PURE__ */ s(Gt, {
			contract: e,
			bootstrap: t
		})
	});
}
// src/bootstrap/view/Widget.tsx
function qt({ container: e, contract: t, bootstrap: n, hydrate: r = !1 }) {
	let i = /* @__PURE__ */ s(Kt, {
		contract: t,
		bootstrap: n
	});
	r ? u(e, i) : l(e).render(i);
}
// src/bootstrap/view/WidgetView.tsx
var Jt = ({ contract: e }) => {
	let t = Ot(e);
	return t ? /* @__PURE__ */ s(Wt, {
		translations: t.translations,
		children: /* @__PURE__ */ s(Bt, { config: t })
	}) : null;
};
// src/bootstrap/widget-ssr-component.tsx
function Yt({ contract: e }) {
	return /* @__PURE__ */ s(Jt, { contract: e });
}
export { qt as Widget, Yt as WidgetComponent };
