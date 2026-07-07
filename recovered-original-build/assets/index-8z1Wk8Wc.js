const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = ["assets/Terminal-BuO80Jf_.js", "assets/Terminal-Ct3GM8Ri.css"]),
) => i.map((i) => d[i]);
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
  new MutationObserver((i) => {
    for (const o of i)
      if (o.type === "childList")
        for (const s of o.addedNodes)
          s.tagName === "LINK" && s.rel === "modulepreload" && r(s);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(i) {
    const o = {};
    return (
      i.integrity && (o.integrity = i.integrity),
      i.referrerPolicy && (o.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : i.crossOrigin === "anonymous"
          ? (o.credentials = "omit")
          : (o.credentials = "same-origin"),
      o
    );
  }
  function r(i) {
    if (i.ep) return;
    i.ep = !0;
    const o = n(i);
    fetch(i.href, o);
  }
})();
/**
 * @vue/shared v3.5.21
 *
 * @license MIT
 **/ function jo(e) {
  const t = Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const we = {},
  In = [],
  Et = () => {},
  hl = () => !1,
  _i = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
  Bo = (e) => e.startsWith("onUpdate:"),
  Ve = Object.assign,
  Wo = (e, t) => {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
  },
  Ac = Object.prototype.hasOwnProperty,
  ge = (e, t) => Ac.call(e, t),
  te = Array.isArray,
  Ln = (e) => Mr(e) === "[object Map]",
  xi = (e) => Mr(e) === "[object Set]",
  Ns = (e) => Mr(e) === "[object Date]",
  se = (e) => typeof e == "function",
  Ee = (e) => typeof e == "string",
  pt = (e) => typeof e == "symbol",
  ke = (e) => e !== null && typeof e == "object",
  vl = (e) => (ke(e) || se(e)) && se(e.then) && se(e.catch),
  pl = Object.prototype.toString,
  Mr = (e) => pl.call(e),
  qc = (e) => Mr(e).slice(8, -1),
  ml = (e) => Mr(e) === "[object Object]",
  Uo = (e) =>
    Ee(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
  ar = jo(
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted",
  ),
  Mi = (e) => {
    const t = Object.create(null);
    return (n) => t[n] || (t[n] = e(n));
  },
  Qc = /-\w/g,
  at = Mi((e) => e.replace(Qc, (t) => t.slice(1).toUpperCase())),
  jc = /\B([A-Z])/g,
  En = Mi((e) => e.replace(jc, "-$1").toLowerCase()),
  Ci = Mi((e) => e.charAt(0).toUpperCase() + e.slice(1)),
  qi = Mi((e) => (e ? `on${Ci(e)}` : "")),
  tn = (e, t) => !Object.is(e, t),
  Qr = (e, ...t) => {
    for (let n = 0; n < e.length; n++) e[n](...t);
  },
  gl = (e, t, n, r = !1) => {
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      writable: r,
      value: n,
    });
  },
  Zr = (e) => {
    const t = parseFloat(e);
    return isNaN(t) ? e : t;
  },
  Bc = (e) => {
    const t = Ee(e) ? Number(e) : NaN;
    return isNaN(t) ? e : t;
  };
let Fs;
const Ei = () =>
  Fs ||
  (Fs =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
        ? self
        : typeof window < "u"
          ? window
          : typeof global < "u"
            ? global
            : {});
function bn(e) {
  if (te(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n],
        i = Ee(r) ? Kc(r) : bn(r);
      if (i) for (const o in i) t[o] = i[o];
    }
    return t;
  } else if (Ee(e) || ke(e)) return e;
}
const Wc = /;(?![^(]*\))/g,
  Uc = /:([^]+)/,
  Yc = /\/\*[^]*?\*\//g;
function Kc(e) {
  const t = {};
  return (
    e
      .replace(Yc, "")
      .split(Wc)
      .forEach((n) => {
        if (n) {
          const r = n.split(Uc);
          r.length > 1 && (t[r[0].trim()] = r[1].trim());
        }
      }),
    t
  );
}
function qe(e) {
  let t = "";
  if (Ee(e)) t = e;
  else if (te(e))
    for (let n = 0; n < e.length; n++) {
      const r = qe(e[n]);
      r && (t += r + " ");
    }
  else if (ke(e)) for (const n in e) e[n] && (t += n + " ");
  return t.trim();
}
const Gc =
    "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",
  Xc = jo(Gc);
function yl(e) {
  return !!e || e === "";
}
function Jc(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let r = 0; n && r < e.length; r++) n = Ti(e[r], t[r]);
  return n;
}
function Ti(e, t) {
  if (e === t) return !0;
  let n = Ns(e),
    r = Ns(t);
  if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
  if (((n = pt(e)), (r = pt(t)), n || r)) return e === t;
  if (((n = te(e)), (r = te(t)), n || r)) return n && r ? Jc(e, t) : !1;
  if (((n = ke(e)), (r = ke(t)), n || r)) {
    if (!n || !r) return !1;
    const i = Object.keys(e).length,
      o = Object.keys(t).length;
    if (i !== o) return !1;
    for (const s in e) {
      const a = e.hasOwnProperty(s),
        l = t.hasOwnProperty(s);
      if ((a && !l) || (!a && l) || !Ti(e[s], t[s])) return !1;
    }
  }
  return String(e) === String(t);
}
function Zc(e, t) {
  return e.findIndex((n) => Ti(n, t));
}
const bl = (e) => !!(e && e.__v_isRef === !0),
  fe = (e) =>
    Ee(e)
      ? e
      : e == null
        ? ""
        : te(e) || (ke(e) && (e.toString === pl || !se(e.toString)))
          ? bl(e)
            ? fe(e.value)
            : JSON.stringify(e, wl, 2)
          : String(e),
  wl = (e, t) =>
    bl(t)
      ? wl(e, t.value)
      : Ln(t)
        ? {
            [`Map(${t.size})`]: [...t.entries()].reduce(
              (n, [r, i], o) => ((n[Qi(r, o) + " =>"] = i), n),
              {},
            ),
          }
        : xi(t)
          ? { [`Set(${t.size})`]: [...t.values()].map((n) => Qi(n)) }
          : pt(t)
            ? Qi(t)
            : ke(t) && !te(t) && !ml(t)
              ? String(t)
              : t,
  Qi = (e, t = "") => {
    var n;
    return pt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e;
  };
/**
* @vue/reactivity v3.5.21

* @license MIT
**/ let Le;
class ef {
  constructor(t = !1) {
    ((this.detached = t),
      (this._active = !0),
      (this._on = 0),
      (this.effects = []),
      (this.cleanups = []),
      (this._isPaused = !1),
      (this.parent = Le),
      !t &&
        Le &&
        (this.index = (Le.scopes || (Le.scopes = [])).push(this) - 1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].pause();
    }
  }
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Le;
      try {
        return ((Le = this), t());
      } finally {
        Le = n;
      }
    }
  }
  on() {
    ++this._on === 1 && ((this.prevScope = Le), (Le = this));
  }
  off() {
    this._on > 0 &&
      --this._on === 0 &&
      ((Le = this.prevScope), (this.prevScope = void 0));
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, r;
      for (n = 0, r = this.effects.length; n < r; n++) this.effects[n].stop();
      for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++)
        this.cleanups[n]();
      if (((this.cleanups.length = 0), this.scopes)) {
        for (n = 0, r = this.scopes.length; n < r; n++) this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i &&
          i !== this &&
          ((this.parent.scopes[this.index] = i), (i.index = this.index));
      }
      this.parent = void 0;
    }
  }
}
function Yo() {
  return Le;
}
function Ko(e, t = !1) {
  Le && Le.cleanups.push(e);
}
let _e;
const ji = new WeakSet();
class kl {
  constructor(t) {
    ((this.fn = t),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 5),
      (this.next = void 0),
      (this.cleanup = void 0),
      (this.scheduler = void 0),
      Le && Le.active && Le.effects.push(this));
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 &&
      ((this.flags &= -65), ji.has(this) && (ji.delete(this), this.trigger()));
  }
  notify() {
    (this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || _l(this);
  }
  run() {
    if (!(this.flags & 1)) return this.fn();
    ((this.flags |= 2), $s(this), xl(this));
    const t = _e,
      n = vt;
    ((_e = this), (vt = !0));
    try {
      return this.fn();
    } finally {
      (Ml(this), (_e = t), (vt = n), (this.flags &= -3));
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep) Jo(t);
      ((this.deps = this.depsTail = void 0),
        $s(this),
        this.onStop && this.onStop(),
        (this.flags &= -2));
    }
  }
  trigger() {
    this.flags & 64
      ? ji.add(this)
      : this.scheduler
        ? this.scheduler()
        : this.runIfDirty();
  }
  runIfDirty() {
    po(this) && this.run();
  }
  get dirty() {
    return po(this);
  }
}
let Sl = 0,
  lr,
  ur;
function _l(e, t = !1) {
  if (((e.flags |= 8), t)) {
    ((e.next = ur), (ur = e));
    return;
  }
  ((e.next = lr), (lr = e));
}
function Go() {
  Sl++;
}
function Xo() {
  if (--Sl > 0) return;
  if (ur) {
    let t = ur;
    for (ur = void 0; t; ) {
      const n = t.next;
      ((t.next = void 0), (t.flags &= -9), (t = n));
    }
  }
  let e;
  for (; lr; ) {
    let t = lr;
    for (lr = void 0; t; ) {
      const n = t.next;
      if (((t.next = void 0), (t.flags &= -9), t.flags & 1))
        try {
          t.trigger();
        } catch (r) {
          e || (e = r);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function xl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    ((t.version = -1),
      (t.prevActiveLink = t.dep.activeLink),
      (t.dep.activeLink = t));
}
function Ml(e) {
  let t,
    n = e.depsTail,
    r = n;
  for (; r; ) {
    const i = r.prevDep;
    (r.version === -1 ? (r === n && (n = i), Jo(r), tf(r)) : (t = r),
      (r.dep.activeLink = r.prevActiveLink),
      (r.prevActiveLink = void 0),
      (r = i));
  }
  ((e.deps = t), (e.depsTail = n));
}
function po(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (
      t.dep.version !== t.version ||
      (t.dep.computed && (Cl(t.dep.computed) || t.dep.version !== t.version))
    )
      return !0;
  return !!e._dirty;
}
function Cl(e) {
  if (
    (e.flags & 4 && !(e.flags & 16)) ||
    ((e.flags &= -17), e.globalVersion === pr) ||
    ((e.globalVersion = pr),
    !e.isSSR && e.flags & 128 && ((!e.deps && !e._dirty) || !po(e)))
  )
    return;
  e.flags |= 2;
  const t = e.dep,
    n = _e,
    r = vt;
  ((_e = e), (vt = !0));
  try {
    xl(e);
    const i = e.fn(e._value);
    (t.version === 0 || tn(i, e._value)) &&
      ((e.flags |= 128), (e._value = i), t.version++);
  } catch (i) {
    throw (t.version++, i);
  } finally {
    ((_e = n), (vt = r), Ml(e), (e.flags &= -3));
  }
}
function Jo(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: i } = e;
  if (
    (r && ((r.nextSub = i), (e.prevSub = void 0)),
    i && ((i.prevSub = r), (e.nextSub = void 0)),
    n.subs === e && ((n.subs = r), !r && n.computed))
  ) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep) Jo(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function tf(e) {
  const { prevDep: t, nextDep: n } = e;
  (t && ((t.nextDep = n), (e.prevDep = void 0)),
    n && ((n.prevDep = t), (e.nextDep = void 0)));
}
let vt = !0;
const El = [];
function Rt() {
  (El.push(vt), (vt = !1));
}
function At() {
  const e = El.pop();
  vt = e === void 0 ? !0 : e;
}
function $s(e) {
  const { cleanup: t } = e;
  if (((e.cleanup = void 0), t)) {
    const n = _e;
    _e = void 0;
    try {
      t();
    } finally {
      _e = n;
    }
  }
}
let pr = 0;
class nf {
  constructor(t, n) {
    ((this.sub = t),
      (this.dep = n),
      (this.version = n.version),
      (this.nextDep =
        this.prevDep =
        this.nextSub =
        this.prevSub =
        this.prevActiveLink =
          void 0));
  }
}
class Zo {
  constructor(t) {
    ((this.computed = t),
      (this.version = 0),
      (this.activeLink = void 0),
      (this.subs = void 0),
      (this.map = void 0),
      (this.key = void 0),
      (this.sc = 0),
      (this.__v_skip = !0));
  }
  track(t) {
    if (!_e || !vt || _e === this.computed) return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== _e)
      ((n = this.activeLink = new nf(_e, this)),
        _e.deps
          ? ((n.prevDep = _e.depsTail),
            (_e.depsTail.nextDep = n),
            (_e.depsTail = n))
          : (_e.deps = _e.depsTail = n),
        Tl(n));
    else if (n.version === -1 && ((n.version = this.version), n.nextDep)) {
      const r = n.nextDep;
      ((r.prevDep = n.prevDep),
        n.prevDep && (n.prevDep.nextDep = r),
        (n.prevDep = _e.depsTail),
        (n.nextDep = void 0),
        (_e.depsTail.nextDep = n),
        (_e.depsTail = n),
        _e.deps === n && (_e.deps = r));
    }
    return n;
  }
  trigger(t) {
    (this.version++, pr++, this.notify(t));
  }
  notify(t) {
    Go();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Xo();
    }
  }
}
function Tl(e) {
  if ((e.dep.sc++, e.sub.flags & 4)) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep) Tl(r);
    }
    const n = e.dep.subs;
    (n !== e && ((e.prevSub = n), n && (n.nextSub = e)), (e.dep.subs = e));
  }
}
const ei = new WeakMap(),
  wn = Symbol(""),
  mo = Symbol(""),
  mr = Symbol("");
function He(e, t, n) {
  if (vt && _e) {
    let r = ei.get(e);
    r || ei.set(e, (r = new Map()));
    let i = r.get(n);
    (i || (r.set(n, (i = new Zo())), (i.map = r), (i.key = n)), i.track());
  }
}
function Lt(e, t, n, r, i, o) {
  const s = ei.get(e);
  if (!s) {
    pr++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if ((Go(), t === "clear")) s.forEach(a);
  else {
    const l = te(e),
      u = l && Uo(n);
    if (l && n === "length") {
      const c = Number(r);
      s.forEach((f, d) => {
        (d === "length" || d === mr || (!pt(d) && d >= c)) && a(f);
      });
    } else
      switch (
        ((n !== void 0 || s.has(void 0)) && a(s.get(n)), u && a(s.get(mr)), t)
      ) {
        case "add":
          l ? u && a(s.get("length")) : (a(s.get(wn)), Ln(e) && a(s.get(mo)));
          break;
        case "delete":
          l || (a(s.get(wn)), Ln(e) && a(s.get(mo)));
          break;
        case "set":
          Ln(e) && a(s.get(wn));
          break;
      }
  }
  Xo();
}
function rf(e, t) {
  const n = ei.get(e);
  return n && n.get(t);
}
function Vn(e) {
  const t = he(e);
  return t === e ? t : (He(t, "iterate", mr), st(e) ? t : t.map(Fe));
}
function Oi(e) {
  return (He((e = he(e)), "iterate", mr), e);
}
const of = {
  __proto__: null,
  [Symbol.iterator]() {
    return Bi(this, Symbol.iterator, Fe);
  },
  concat(...e) {
    return Vn(this).concat(...e.map((t) => (te(t) ? Vn(t) : t)));
  },
  entries() {
    return Bi(this, "entries", (e) => ((e[1] = Fe(e[1])), e));
  },
  every(e, t) {
    return $t(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return $t(this, "filter", e, t, (n) => n.map(Fe), arguments);
  },
  find(e, t) {
    return $t(this, "find", e, t, Fe, arguments);
  },
  findIndex(e, t) {
    return $t(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return $t(this, "findLast", e, t, Fe, arguments);
  },
  findLastIndex(e, t) {
    return $t(this, "findLastIndex", e, t, void 0, arguments);
  },
  forEach(e, t) {
    return $t(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Wi(this, "includes", e);
  },
  indexOf(...e) {
    return Wi(this, "indexOf", e);
  },
  join(e) {
    return Vn(this).join(e);
  },
  lastIndexOf(...e) {
    return Wi(this, "lastIndexOf", e);
  },
  map(e, t) {
    return $t(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Zn(this, "pop");
  },
  push(...e) {
    return Zn(this, "push", e);
  },
  reduce(e, ...t) {
    return Ps(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ps(this, "reduceRight", e, t);
  },
  shift() {
    return Zn(this, "shift");
  },
  some(e, t) {
    return $t(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Zn(this, "splice", e);
  },
  toReversed() {
    return Vn(this).toReversed();
  },
  toSorted(e) {
    return Vn(this).toSorted(e);
  },
  toSpliced(...e) {
    return Vn(this).toSpliced(...e);
  },
  unshift(...e) {
    return Zn(this, "unshift", e);
  },
  values() {
    return Bi(this, "values", Fe);
  },
};
function Bi(e, t, n) {
  const r = Oi(e),
    i = r[t]();
  return (
    r !== e &&
      !st(e) &&
      ((i._next = i.next),
      (i.next = () => {
        const o = i._next();
        return (o.value && (o.value = n(o.value)), o);
      })),
    i
  );
}
const sf = Array.prototype;
function $t(e, t, n, r, i, o) {
  const s = Oi(e),
    a = s !== e && !st(e),
    l = s[t];
  if (l !== sf[t]) {
    const f = l.apply(e, o);
    return a ? Fe(f) : f;
  }
  let u = n;
  s !== e &&
    (a
      ? (u = function (f, d) {
          return n.call(this, Fe(f), d, e);
        })
      : n.length > 2 &&
        (u = function (f, d) {
          return n.call(this, f, d, e);
        }));
  const c = l.call(s, u, r);
  return a && i ? i(c) : c;
}
function Ps(e, t, n, r) {
  const i = Oi(e);
  let o = n;
  return (
    i !== e &&
      (st(e)
        ? n.length > 3 &&
          (o = function (s, a, l) {
            return n.call(this, s, a, l, e);
          })
        : (o = function (s, a, l) {
            return n.call(this, s, Fe(a), l, e);
          })),
    i[t](o, ...r)
  );
}
function Wi(e, t, n) {
  const r = he(e);
  He(r, "iterate", mr);
  const i = r[t](...n);
  return (i === -1 || i === !1) && ns(n[0])
    ? ((n[0] = he(n[0])), r[t](...n))
    : i;
}
function Zn(e, t, n = []) {
  (Rt(), Go());
  const r = he(e)[t].apply(e, n);
  return (Xo(), At(), r);
}
const af = jo("__proto__,__v_isRef,__isVue"),
  Ol = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((e) => e !== "arguments" && e !== "caller")
      .map((e) => Symbol[e])
      .filter(pt),
  );
function lf(e) {
  pt(e) || (e = String(e));
  const t = he(this);
  return (He(t, "has", e), t.hasOwnProperty(e));
}
class Dl {
  constructor(t = !1, n = !1) {
    ((this._isReadonly = t), (this._isShallow = n));
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly,
      o = this._isShallow;
    if (n === "__v_isReactive") return !i;
    if (n === "__v_isReadonly") return i;
    if (n === "__v_isShallow") return o;
    if (n === "__v_raw")
      return r === (i ? (o ? yf : $l) : o ? Fl : Nl).get(t) ||
        Object.getPrototypeOf(t) === Object.getPrototypeOf(r)
        ? t
        : void 0;
    const s = te(t);
    if (!i) {
      let l;
      if (s && (l = of[n])) return l;
      if (n === "hasOwnProperty") return lf;
    }
    const a = Reflect.get(t, n, De(t) ? t : r);
    return (pt(n) ? Ol.has(n) : af(n)) || (i || He(t, "get", n), o)
      ? a
      : De(a)
        ? s && Uo(n)
          ? a
          : a.value
        : ke(a)
          ? i
            ? Pl(a)
            : Xe(a)
          : a;
  }
}
class Vl extends Dl {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, i) {
    let o = t[n];
    if (!this._isShallow) {
      const l = nn(o);
      if (
        (!st(r) && !nn(r) && ((o = he(o)), (r = he(r))),
        !te(t) && De(o) && !De(r))
      )
        return (l || (o.value = r), !0);
    }
    const s = te(t) && Uo(n) ? Number(n) < t.length : ge(t, n),
      a = Reflect.set(t, n, r, De(t) ? t : i);
    return (
      t === he(i) && (s ? tn(r, o) && Lt(t, "set", n, r) : Lt(t, "add", n, r)),
      a
    );
  }
  deleteProperty(t, n) {
    const r = ge(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return (i && r && Lt(t, "delete", n, void 0), i);
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return ((!pt(n) || !Ol.has(n)) && He(t, "has", n), r);
  }
  ownKeys(t) {
    return (He(t, "iterate", te(t) ? "length" : wn), Reflect.ownKeys(t));
  }
}
class uf extends Dl {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const cf = new Vl(),
  ff = new uf(),
  df = new Vl(!0);
const go = (e) => e,
  Pr = (e) => Reflect.getPrototypeOf(e);
function hf(e, t, n) {
  return function (...r) {
    const i = this.__v_raw,
      o = he(i),
      s = Ln(o),
      a = e === "entries" || (e === Symbol.iterator && s),
      l = e === "keys" && s,
      u = i[e](...r),
      c = n ? go : t ? ti : Fe;
    return (
      !t && He(o, "iterate", l ? mo : wn),
      {
        next() {
          const { value: f, done: d } = u.next();
          return d
            ? { value: f, done: d }
            : { value: a ? [c(f[0]), c(f[1])] : c(f), done: d };
        },
        [Symbol.iterator]() {
          return this;
        },
      }
    );
  };
}
function zr(e) {
  return function (...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function vf(e, t) {
  const n = {
    get(i) {
      const o = this.__v_raw,
        s = he(o),
        a = he(i);
      e || (tn(i, a) && He(s, "get", i), He(s, "get", a));
      const { has: l } = Pr(s),
        u = t ? go : e ? ti : Fe;
      if (l.call(s, i)) return u(o.get(i));
      if (l.call(s, a)) return u(o.get(a));
      o !== s && o.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return (!e && He(he(i), "iterate", wn), i.size);
    },
    has(i) {
      const o = this.__v_raw,
        s = he(o),
        a = he(i);
      return (
        e || (tn(i, a) && He(s, "has", i), He(s, "has", a)),
        i === a ? o.has(i) : o.has(i) || o.has(a)
      );
    },
    forEach(i, o) {
      const s = this,
        a = s.__v_raw,
        l = he(a),
        u = t ? go : e ? ti : Fe;
      return (
        !e && He(l, "iterate", wn),
        a.forEach((c, f) => i.call(o, u(c), u(f), s))
      );
    },
  };
  return (
    Ve(
      n,
      e
        ? {
            add: zr("add"),
            set: zr("set"),
            delete: zr("delete"),
            clear: zr("clear"),
          }
        : {
            add(i) {
              !t && !st(i) && !nn(i) && (i = he(i));
              const o = he(this);
              return (
                Pr(o).has.call(o, i) || (o.add(i), Lt(o, "add", i, i)),
                this
              );
            },
            set(i, o) {
              !t && !st(o) && !nn(o) && (o = he(o));
              const s = he(this),
                { has: a, get: l } = Pr(s);
              let u = a.call(s, i);
              u || ((i = he(i)), (u = a.call(s, i)));
              const c = l.call(s, i);
              return (
                s.set(i, o),
                u ? tn(o, c) && Lt(s, "set", i, o) : Lt(s, "add", i, o),
                this
              );
            },
            delete(i) {
              const o = he(this),
                { has: s, get: a } = Pr(o);
              let l = s.call(o, i);
              (l || ((i = he(i)), (l = s.call(o, i))), a && a.call(o, i));
              const u = o.delete(i);
              return (l && Lt(o, "delete", i, void 0), u);
            },
            clear() {
              const i = he(this),
                o = i.size !== 0,
                s = i.clear();
              return (o && Lt(i, "clear", void 0, void 0), s);
            },
          },
    ),
    ["keys", "values", "entries", Symbol.iterator].forEach((i) => {
      n[i] = hf(i, e, t);
    }),
    n
  );
}
function es(e, t) {
  const n = vf(e, t);
  return (r, i, o) =>
    i === "__v_isReactive"
      ? !e
      : i === "__v_isReadonly"
        ? e
        : i === "__v_raw"
          ? r
          : Reflect.get(ge(n, i) && i in r ? n : r, i, o);
}
const pf = { get: es(!1, !1) },
  mf = { get: es(!1, !0) },
  gf = { get: es(!0, !1) };
const Nl = new WeakMap(),
  Fl = new WeakMap(),
  $l = new WeakMap(),
  yf = new WeakMap();
function bf(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function wf(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : bf(qc(e));
}
function Xe(e) {
  return nn(e) ? e : ts(e, !1, cf, pf, Nl);
}
function kf(e) {
  return ts(e, !1, df, mf, Fl);
}
function Pl(e) {
  return ts(e, !0, ff, gf, $l);
}
function ts(e, t, n, r, i) {
  if (!ke(e) || (e.__v_raw && !(t && e.__v_isReactive))) return e;
  const o = wf(e);
  if (o === 0) return e;
  const s = i.get(e);
  if (s) return s;
  const a = new Proxy(e, o === 2 ? r : n);
  return (i.set(e, a), a);
}
function Hn(e) {
  return nn(e) ? Hn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function nn(e) {
  return !!(e && e.__v_isReadonly);
}
function st(e) {
  return !!(e && e.__v_isShallow);
}
function ns(e) {
  return e ? !!e.__v_raw : !1;
}
function he(e) {
  const t = e && e.__v_raw;
  return t ? he(t) : e;
}
function zl(e) {
  return (
    !ge(e, "__v_skip") && Object.isExtensible(e) && gl(e, "__v_skip", !0),
    e
  );
}
const Fe = (e) => (ke(e) ? Xe(e) : e),
  ti = (e) => (ke(e) ? Pl(e) : e);
function De(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function J(e) {
  return Il(e, !1);
}
function Ui(e) {
  return Il(e, !0);
}
function Il(e, t) {
  return De(e) ? e : new Sf(e, t);
}
class Sf {
  constructor(t, n) {
    ((this.dep = new Zo()),
      (this.__v_isRef = !0),
      (this.__v_isShallow = !1),
      (this._rawValue = n ? t : he(t)),
      (this._value = n ? t : Fe(t)),
      (this.__v_isShallow = n));
  }
  get value() {
    return (this.dep.track(), this._value);
  }
  set value(t) {
    const n = this._rawValue,
      r = this.__v_isShallow || st(t) || nn(t);
    ((t = r ? t : he(t)),
      tn(t, n) &&
        ((this._rawValue = t),
        (this._value = r ? t : Fe(t)),
        this.dep.trigger()));
  }
}
function Wn(e) {
  return De(e) ? e.value : e;
}
const _f = {
  get: (e, t, n) => (t === "__v_raw" ? e : Wn(Reflect.get(e, t, n))),
  set: (e, t, n, r) => {
    const i = e[t];
    return De(i) && !De(n) ? ((i.value = n), !0) : Reflect.set(e, t, n, r);
  },
};
function Ll(e) {
  return Hn(e) ? e : new Proxy(e, _f);
}
function xf(e) {
  const t = te(e) ? new Array(e.length) : {};
  for (const n in e) t[n] = Cf(e, n);
  return t;
}
class Mf {
  constructor(t, n, r) {
    ((this._object = t),
      (this._key = n),
      (this._defaultValue = r),
      (this.__v_isRef = !0),
      (this._value = void 0));
  }
  get value() {
    const t = this._object[this._key];
    return (this._value = t === void 0 ? this._defaultValue : t);
  }
  set value(t) {
    this._object[this._key] = t;
  }
  get dep() {
    return rf(he(this._object), this._key);
  }
}
function Cf(e, t, n) {
  const r = e[t];
  return De(r) ? r : new Mf(e, t, n);
}
class Ef {
  constructor(t, n, r) {
    ((this.fn = t),
      (this.setter = n),
      (this._value = void 0),
      (this.dep = new Zo(this)),
      (this.__v_isRef = !0),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 16),
      (this.globalVersion = pr - 1),
      (this.next = void 0),
      (this.effect = this),
      (this.__v_isReadonly = !n),
      (this.isSSR = r));
  }
  notify() {
    if (((this.flags |= 16), !(this.flags & 8) && _e !== this))
      return (_l(this, !0), !0);
  }
  get value() {
    const t = this.dep.track();
    return (Cl(this), t && (t.version = this.dep.version), this._value);
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Tf(e, t, n = !1) {
  let r, i;
  return (se(e) ? (r = e) : ((r = e.get), (i = e.set)), new Ef(r, i, n));
}
const Ir = {},
  ni = new WeakMap();
let hn;
function Of(e, t = !1, n = hn) {
  if (n) {
    let r = ni.get(n);
    (r || ni.set(n, (r = [])), r.push(e));
  }
}
function Df(e, t, n = we) {
  const {
      immediate: r,
      deep: i,
      once: o,
      scheduler: s,
      augmentJob: a,
      call: l,
    } = n,
    u = (C) => (i ? C : st(C) || i === !1 || i === 0 ? Ht(C, 1) : Ht(C));
  let c,
    f,
    d,
    v,
    y = !1,
    m = !1;
  if (
    (De(e)
      ? ((f = () => e.value), (y = st(e)))
      : Hn(e)
        ? ((f = () => u(e)), (y = !0))
        : te(e)
          ? ((m = !0),
            (y = e.some((C) => Hn(C) || st(C))),
            (f = () =>
              e.map((C) => {
                if (De(C)) return C.value;
                if (Hn(C)) return u(C);
                if (se(C)) return l ? l(C, 2) : C();
              })))
          : se(e)
            ? t
              ? (f = l ? () => l(e, 2) : e)
              : (f = () => {
                  if (d) {
                    Rt();
                    try {
                      d();
                    } finally {
                      At();
                    }
                  }
                  const C = hn;
                  hn = c;
                  try {
                    return l ? l(e, 3, [v]) : e(v);
                  } finally {
                    hn = C;
                  }
                })
            : (f = Et),
    t && i)
  ) {
    const C = f,
      $ = i === !0 ? 1 / 0 : i;
    f = () => Ht(C(), $);
  }
  const x = Yo(),
    T = () => {
      (c.stop(), x && x.active && Wo(x.effects, c));
    };
  if (o && t) {
    const C = t;
    t = (...$) => {
      (C(...$), T());
    };
  }
  let D = m ? new Array(e.length).fill(Ir) : Ir;
  const N = (C) => {
    if (!(!(c.flags & 1) || (!c.dirty && !C)))
      if (t) {
        const $ = c.run();
        if (i || y || (m ? $.some((g, E) => tn(g, D[E])) : tn($, D))) {
          d && d();
          const g = hn;
          hn = c;
          try {
            const E = [$, D === Ir ? void 0 : m && D[0] === Ir ? [] : D, v];
            ((D = $), l ? l(t, 3, E) : t(...E));
          } finally {
            hn = g;
          }
        }
      } else c.run();
  };
  return (
    a && a(N),
    (c = new kl(f)),
    (c.scheduler = s ? () => s(N, !1) : N),
    (v = (C) => Of(C, !1, c)),
    (d = c.onStop =
      () => {
        const C = ni.get(c);
        if (C) {
          if (l) l(C, 4);
          else for (const $ of C) $();
          ni.delete(c);
        }
      }),
    t ? (r ? N(!0) : (D = c.run())) : s ? s(N.bind(null, !0), !0) : c.run(),
    (T.pause = c.pause.bind(c)),
    (T.resume = c.resume.bind(c)),
    (T.stop = T),
    T
  );
}
function Ht(e, t = 1 / 0, n) {
  if (
    t <= 0 ||
    !ke(e) ||
    e.__v_skip ||
    ((n = n || new Map()), (n.get(e) || 0) >= t)
  )
    return e;
  if ((n.set(e, t), t--, De(e))) Ht(e.value, t, n);
  else if (te(e)) for (let r = 0; r < e.length; r++) Ht(e[r], t, n);
  else if (xi(e) || Ln(e))
    e.forEach((r) => {
      Ht(r, t, n);
    });
  else if (ml(e)) {
    for (const r in e) Ht(e[r], t, n);
    for (const r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && Ht(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.21

* @license MIT
**/ function Cr(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (i) {
    Er(i, t, n);
  }
}
function mt(e, t, n, r) {
  if (se(e)) {
    const i = Cr(e, t, n, r);
    return (
      i &&
        vl(i) &&
        i.catch((o) => {
          Er(o, t, n);
        }),
      i
    );
  }
  if (te(e)) {
    const i = [];
    for (let o = 0; o < e.length; o++) i.push(mt(e[o], t, n, r));
    return i;
  }
}
function Er(e, t, n, r = !0) {
  const i = t ? t.vnode : null,
    { errorHandler: o, throwUnhandledErrorInProduction: s } =
      (t && t.appContext.config) || we;
  if (t) {
    let a = t.parent;
    const l = t.proxy,
      u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const c = a.ec;
      if (c) {
        for (let f = 0; f < c.length; f++) if (c[f](e, l, u) === !1) return;
      }
      a = a.parent;
    }
    if (o) {
      (Rt(), Cr(o, null, 10, [e, l, u]), At());
      return;
    }
  }
  Vf(e, n, i, r, s);
}
function Vf(e, t, n, r = !0, i = !1) {
  if (i) throw e;
  console.error(e);
}
const We = [];
let Mt = -1;
const Rn = [];
let Kt = null,
  $n = 0;
const Hl = Promise.resolve();
let ri = null;
function Zt(e) {
  const t = ri || Hl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Nf(e) {
  let t = Mt + 1,
    n = We.length;
  for (; t < n; ) {
    const r = (t + n) >>> 1,
      i = We[r],
      o = gr(i);
    o < e || (o === e && i.flags & 2) ? (t = r + 1) : (n = r);
  }
  return t;
}
function rs(e) {
  if (!(e.flags & 1)) {
    const t = gr(e),
      n = We[We.length - 1];
    (!n || (!(e.flags & 2) && t >= gr(n)) ? We.push(e) : We.splice(Nf(t), 0, e),
      (e.flags |= 1),
      Rl());
  }
}
function Rl() {
  ri || (ri = Hl.then(ql));
}
function Ff(e) {
  (te(e)
    ? Rn.push(...e)
    : Kt && e.id === -1
      ? Kt.splice($n + 1, 0, e)
      : e.flags & 1 || (Rn.push(e), (e.flags |= 1)),
    Rl());
}
function zs(e, t, n = Mt + 1) {
  for (; n < We.length; n++) {
    const r = We[n];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid) continue;
      (We.splice(n, 1),
        n--,
        r.flags & 4 && (r.flags &= -2),
        r(),
        r.flags & 4 || (r.flags &= -2));
    }
  }
}
function Al(e) {
  if (Rn.length) {
    const t = [...new Set(Rn)].sort((n, r) => gr(n) - gr(r));
    if (((Rn.length = 0), Kt)) {
      Kt.push(...t);
      return;
    }
    for (Kt = t, $n = 0; $n < Kt.length; $n++) {
      const n = Kt[$n];
      (n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), (n.flags &= -2));
    }
    ((Kt = null), ($n = 0));
  }
}
const gr = (e) => (e.id == null ? (e.flags & 2 ? -1 : 1 / 0) : e.id);
function ql(e) {
  try {
    for (Mt = 0; Mt < We.length; Mt++) {
      const t = We[Mt];
      t &&
        !(t.flags & 8) &&
        (t.flags & 4 && (t.flags &= -2),
        Cr(t, t.i, t.i ? 15 : 14),
        t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Mt < We.length; Mt++) {
      const t = We[Mt];
      t && (t.flags &= -2);
    }
    ((Mt = -1),
      (We.length = 0),
      Al(),
      (ri = null),
      (We.length || Rn.length) && ql());
  }
}
let Pe = null,
  Ql = null;
function ii(e) {
  const t = Pe;
  return ((Pe = e), (Ql = (e && e.type.__scopeId) || null), t);
}
function ce(e, t = Pe, n) {
  if (!t || e._n) return e;
  const r = (...i) => {
    r._d && ai(-1);
    const o = ii(t);
    let s;
    try {
      s = e(...i);
    } finally {
      (ii(o), r._d && ai(1));
    }
    return s;
  };
  return ((r._n = !0), (r._c = !0), (r._d = !0), r);
}
function jl(e, t) {
  if (Pe === null) return e;
  const n = Fi(Pe),
    r = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [o, s, a, l = we] = t[i];
    o &&
      (se(o) && (o = { mounted: o, updated: o }),
      o.deep && Ht(s),
      r.push({
        dir: o,
        instance: n,
        value: s,
        oldValue: void 0,
        arg: a,
        modifiers: l,
      }));
  }
  return e;
}
function cn(e, t, n, r) {
  const i = e.dirs,
    o = t && t.dirs;
  for (let s = 0; s < i.length; s++) {
    const a = i[s];
    o && (a.oldValue = o[s].value);
    let l = a.dir[r];
    l && (Rt(), mt(l, n, 8, [e.el, a, e, t]), At());
  }
}
const Bl = Symbol("_vte"),
  Wl = (e) => e.__isTeleport,
  cr = (e) => e && (e.disabled || e.disabled === ""),
  Is = (e) => e && (e.defer || e.defer === ""),
  Ls = (e) => typeof SVGElement < "u" && e instanceof SVGElement,
  Hs = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement,
  yo = (e, t) => {
    const n = e && e.to;
    return Ee(n) ? (t ? t(n) : null) : n;
  },
  Ul = {
    name: "Teleport",
    __isTeleport: !0,
    process(e, t, n, r, i, o, s, a, l, u) {
      const {
          mc: c,
          pc: f,
          pbc: d,
          o: { insert: v, querySelector: y, createText: m, createComment: x },
        } = u,
        T = cr(t.props);
      let { shapeFlag: D, children: N, dynamicChildren: C } = t;
      if (e == null) {
        const $ = (t.el = m("")),
          g = (t.anchor = m(""));
        (v($, n, r), v(g, n, r));
        const E = (S, V) => {
            D & 16 &&
              (i && i.isCE && (i.ce._teleportTarget = S),
              c(N, S, V, i, o, s, a, l));
          },
          k = () => {
            const S = (t.target = yo(t.props, y)),
              V = Yl(S, t, m, v);
            S &&
              (s !== "svg" && Ls(S)
                ? (s = "svg")
                : s !== "mathml" && Hs(S) && (s = "mathml"),
              T || (E(S, V), jr(t, !1)));
          };
        (T && (E(n, g), jr(t, !0)),
          Is(t.props)
            ? ((t.el.__isMounted = !1),
              Be(() => {
                (k(), delete t.el.__isMounted);
              }, o))
            : k());
      } else {
        if (Is(t.props) && e.el.__isMounted === !1) {
          Be(() => {
            Ul.process(e, t, n, r, i, o, s, a, l, u);
          }, o);
          return;
        }
        ((t.el = e.el), (t.targetStart = e.targetStart));
        const $ = (t.anchor = e.anchor),
          g = (t.target = e.target),
          E = (t.targetAnchor = e.targetAnchor),
          k = cr(e.props),
          S = k ? n : g,
          V = k ? $ : E;
        if (
          (s === "svg" || Ls(g)
            ? (s = "svg")
            : (s === "mathml" || Hs(g)) && (s = "mathml"),
          C
            ? (d(e.dynamicChildren, C, S, i, o, s, a), us(e, t, !0))
            : l || f(e, t, S, V, i, o, s, a, !1),
          T)
        )
          k
            ? t.props &&
              e.props &&
              t.props.to !== e.props.to &&
              (t.props.to = e.props.to)
            : Lr(t, n, $, u, 1);
        else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
          const w = (t.target = yo(t.props, y));
          w && Lr(t, w, null, u, 0);
        } else k && Lr(t, g, E, u, 1);
        jr(t, T);
      }
    },
    remove(e, t, n, { um: r, o: { remove: i } }, o) {
      const {
        shapeFlag: s,
        children: a,
        anchor: l,
        targetStart: u,
        targetAnchor: c,
        target: f,
        props: d,
      } = e;
      if ((f && (i(u), i(c)), o && i(l), s & 16)) {
        const v = o || !cr(d);
        for (let y = 0; y < a.length; y++) {
          const m = a[y];
          r(m, t, n, v, !!m.dynamicChildren);
        }
      }
    },
    move: Lr,
    hydrate: $f,
  };
function Lr(e, t, n, { o: { insert: r }, m: i }, o = 2) {
  o === 0 && r(e.targetAnchor, t, n);
  const { el: s, anchor: a, shapeFlag: l, children: u, props: c } = e,
    f = o === 2;
  if ((f && r(s, t, n), (!f || cr(c)) && l & 16))
    for (let d = 0; d < u.length; d++) i(u[d], t, n, 2);
  f && r(a, t, n);
}
function $f(
  e,
  t,
  n,
  r,
  i,
  o,
  {
    o: {
      nextSibling: s,
      parentNode: a,
      querySelector: l,
      insert: u,
      createText: c,
    },
  },
  f,
) {
  function d(m, x, T, D) {
    ((x.anchor = f(s(m), x, a(m), n, r, i, o)),
      (x.targetStart = T),
      (x.targetAnchor = D));
  }
  const v = (t.target = yo(t.props, l)),
    y = cr(t.props);
  if (v) {
    const m = v._lpa || v.firstChild;
    if (t.shapeFlag & 16)
      if (y) d(e, t, m, m && s(m));
      else {
        t.anchor = s(e);
        let x = m;
        for (; x; ) {
          if (x && x.nodeType === 8) {
            if (x.data === "teleport start anchor") t.targetStart = x;
            else if (x.data === "teleport anchor") {
              ((t.targetAnchor = x),
                (v._lpa = t.targetAnchor && s(t.targetAnchor)));
              break;
            }
          }
          x = s(x);
        }
        (t.targetAnchor || Yl(v, t, c, u), f(m && s(m), t, v, n, r, i, o));
      }
    jr(t, y);
  } else y && t.shapeFlag & 16 && d(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Pf = Ul;
function jr(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let r, i;
    for (
      t
        ? ((r = e.el), (i = e.anchor))
        : ((r = e.targetStart), (i = e.targetAnchor));
      r && r !== i;
    )
      (r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid),
        (r = r.nextSibling));
    n.ut();
  }
}
function Yl(e, t, n, r) {
  const i = (t.targetStart = n("")),
    o = (t.targetAnchor = n(""));
  return ((i[Bl] = o), e && (r(i, e), r(o, e)), o);
}
const It = Symbol("_leaveCb"),
  Hr = Symbol("_enterCb");
function Kl() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: new Map(),
  };
  return (
    Ot(() => {
      e.isMounted = !0;
    }),
    on(() => {
      e.isUnmounting = !0;
    }),
    e
  );
}
const ot = [Function, Array],
  Gl = {
    mode: String,
    appear: Boolean,
    persisted: Boolean,
    onBeforeEnter: ot,
    onEnter: ot,
    onAfterEnter: ot,
    onEnterCancelled: ot,
    onBeforeLeave: ot,
    onLeave: ot,
    onAfterLeave: ot,
    onLeaveCancelled: ot,
    onBeforeAppear: ot,
    onAppear: ot,
    onAfterAppear: ot,
    onAppearCancelled: ot,
  },
  Xl = (e) => {
    const t = e.subTree;
    return t.component ? Xl(t.component) : t;
  },
  zf = {
    name: "BaseTransition",
    props: Gl,
    setup(e, { slots: t }) {
      const n = Or(),
        r = Kl();
      return () => {
        const i = t.default && is(t.default(), !0);
        if (!i || !i.length) return;
        const o = Jl(i),
          s = he(e),
          { mode: a } = s;
        if (r.isLeaving) return Yi(o);
        const l = Rs(o);
        if (!l) return Yi(o);
        let u = yr(l, s, r, n, (f) => (u = f));
        l.type !== Re && _n(l, u);
        let c = n.subTree && Rs(n.subTree);
        if (c && c.type !== Re && !pn(c, l) && Xl(n).type !== Re) {
          let f = yr(c, s, r, n);
          if ((_n(c, f), a === "out-in" && l.type !== Re))
            return (
              (r.isLeaving = !0),
              (f.afterLeave = () => {
                ((r.isLeaving = !1),
                  n.job.flags & 8 || n.update(),
                  delete f.afterLeave,
                  (c = void 0));
              }),
              Yi(o)
            );
          a === "in-out" && l.type !== Re
            ? (f.delayLeave = (d, v, y) => {
                const m = Zl(r, c);
                ((m[String(c.key)] = c),
                  (d[It] = () => {
                    (v(),
                      (d[It] = void 0),
                      delete u.delayedLeave,
                      (c = void 0));
                  }),
                  (u.delayedLeave = () => {
                    (y(), delete u.delayedLeave, (c = void 0));
                  }));
              })
            : (c = void 0);
        } else c && (c = void 0);
        return o;
      };
    },
  };
function Jl(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Re) {
        t = n;
        break;
      }
  }
  return t;
}
const If = zf;
function Zl(e, t) {
  const { leavingVNodes: n } = e;
  let r = n.get(t.type);
  return (r || ((r = Object.create(null)), n.set(t.type, r)), r);
}
function yr(e, t, n, r, i) {
  const {
      appear: o,
      mode: s,
      persisted: a = !1,
      onBeforeEnter: l,
      onEnter: u,
      onAfterEnter: c,
      onEnterCancelled: f,
      onBeforeLeave: d,
      onLeave: v,
      onAfterLeave: y,
      onLeaveCancelled: m,
      onBeforeAppear: x,
      onAppear: T,
      onAfterAppear: D,
      onAppearCancelled: N,
    } = t,
    C = String(e.key),
    $ = Zl(n, e),
    g = (S, V) => {
      S && mt(S, r, 9, V);
    },
    E = (S, V) => {
      const w = V[1];
      (g(S, V),
        te(S) ? S.every((b) => b.length <= 1) && w() : S.length <= 1 && w());
    },
    k = {
      mode: s,
      persisted: a,
      beforeEnter(S) {
        let V = l;
        if (!n.isMounted)
          if (o) V = x || l;
          else return;
        S[It] && S[It](!0);
        const w = $[C];
        (w && pn(e, w) && w.el[It] && w.el[It](), g(V, [S]));
      },
      enter(S) {
        let V = u,
          w = c,
          b = f;
        if (!n.isMounted)
          if (o) ((V = T || u), (w = D || c), (b = N || f));
          else return;
        let O = !1;
        const Y = (S[Hr] = (B) => {
          O ||
            ((O = !0),
            B ? g(b, [S]) : g(w, [S]),
            k.delayedLeave && k.delayedLeave(),
            (S[Hr] = void 0));
        });
        V ? E(V, [S, Y]) : Y();
      },
      leave(S, V) {
        const w = String(e.key);
        if ((S[Hr] && S[Hr](!0), n.isUnmounting)) return V();
        g(d, [S]);
        let b = !1;
        const O = (S[It] = (Y) => {
          b ||
            ((b = !0),
            V(),
            Y ? g(m, [S]) : g(y, [S]),
            (S[It] = void 0),
            $[w] === e && delete $[w]);
        });
        (($[w] = e), v ? E(v, [S, O]) : O());
      },
      clone(S) {
        const V = yr(S, t, n, r, i);
        return (i && i(V), V);
      },
    };
  return k;
}
function Yi(e) {
  if (Tr(e)) return ((e = rn(e)), (e.children = null), e);
}
function Rs(e) {
  if (!Tr(e)) return Wl(e.type) && e.children ? Jl(e.children) : e;
  if (e.component) return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16) return n[0];
    if (t & 32 && se(n.default)) return n.default();
  }
}
function _n(e, t) {
  e.shapeFlag & 6 && e.component
    ? ((e.transition = t), _n(e.component.subTree, t))
    : e.shapeFlag & 128
      ? ((e.ssContent.transition = t.clone(e.ssContent)),
        (e.ssFallback.transition = t.clone(e.ssFallback)))
      : (e.transition = t);
}
function is(e, t = !1, n) {
  let r = [],
    i = 0;
  for (let o = 0; o < e.length; o++) {
    let s = e[o];
    const a = n == null ? s.key : String(n) + String(s.key != null ? s.key : o);
    s.type === pe
      ? (s.patchFlag & 128 && i++, (r = r.concat(is(s.children, t, a))))
      : (t || s.type !== Re) && r.push(a != null ? rn(s, { key: a }) : s);
  }
  if (i > 1) for (let o = 0; o < r.length; o++) r[o].patchFlag = -2;
  return r;
}
function Se(e, t) {
  return se(e) ? Ve({ name: e.name }, t, { setup: e }) : e;
}
function os(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const oi = new WeakMap();
function fr(e, t, n, r, i = !1) {
  if (te(e)) {
    e.forEach((y, m) => fr(y, t && (te(t) ? t[m] : t), n, r, i));
    return;
  }
  if (An(r) && !i) {
    r.shapeFlag & 512 &&
      r.type.__asyncResolved &&
      r.component.subTree.component &&
      fr(e, t, n, r.component.subTree);
    return;
  }
  const o = r.shapeFlag & 4 ? Fi(r.component) : r.el,
    s = i ? null : o,
    { i: a, r: l } = e,
    u = t && t.r,
    c = a.refs === we ? (a.refs = {}) : a.refs,
    f = a.setupState,
    d = he(f),
    v = f === we ? hl : (y) => ge(d, y);
  if (u != null && u !== l) {
    if ((As(t), Ee(u))) ((c[u] = null), v(u) && (f[u] = null));
    else if (De(u)) {
      u.value = null;
      const y = t;
      y.k && (c[y.k] = null);
    }
  }
  if (se(l)) Cr(l, a, 12, [s, c]);
  else {
    const y = Ee(l),
      m = De(l);
    if (y || m) {
      const x = () => {
        if (e.f) {
          const T = y ? (v(l) ? f[l] : c[l]) : l.value;
          if (i) te(T) && Wo(T, o);
          else if (te(T)) T.includes(o) || T.push(o);
          else if (y) ((c[l] = [o]), v(l) && (f[l] = c[l]));
          else {
            const D = [o];
            ((l.value = D), e.k && (c[e.k] = D));
          }
        } else
          y
            ? ((c[l] = s), v(l) && (f[l] = s))
            : m && ((l.value = s), e.k && (c[e.k] = s));
      };
      if (s) {
        const T = () => {
          (x(), oi.delete(e));
        };
        ((T.id = -1), oi.set(e, T), Be(T, n));
      } else (As(e), x());
    }
  }
}
function As(e) {
  const t = oi.get(e);
  t && ((t.flags |= 8), oi.delete(e));
}
const qs = (e) => e.nodeType === 8;
Ei().requestIdleCallback;
Ei().cancelIdleCallback;
function Lf(e, t) {
  if (qs(e) && e.data === "[") {
    let n = 1,
      r = e.nextSibling;
    for (; r; ) {
      if (r.nodeType === 1) {
        if (t(r) === !1) break;
      } else if (qs(r))
        if (r.data === "]") {
          if (--n === 0) break;
        } else r.data === "[" && n++;
      r = r.nextSibling;
    }
  } else t(e);
}
const An = (e) => !!e.type.__asyncLoader;
function bo(e) {
  se(e) && (e = { loader: e });
  const {
    loader: t,
    loadingComponent: n,
    errorComponent: r,
    delay: i = 200,
    hydrate: o,
    timeout: s,
    suspensible: a = !0,
    onError: l,
  } = e;
  let u = null,
    c,
    f = 0;
  const d = () => (f++, (u = null), v()),
    v = () => {
      let y;
      return (
        u ||
        (y = u =
          t()
            .catch((m) => {
              if (((m = m instanceof Error ? m : new Error(String(m))), l))
                return new Promise((x, T) => {
                  l(
                    m,
                    () => x(d()),
                    () => T(m),
                    f + 1,
                  );
                });
              throw m;
            })
            .then((m) =>
              y !== u && u
                ? u
                : (m &&
                    (m.__esModule || m[Symbol.toStringTag] === "Module") &&
                    (m = m.default),
                  (c = m),
                  m),
            ))
      );
    };
  return Se({
    name: "AsyncComponentWrapper",
    __asyncLoader: v,
    __asyncHydrate(y, m, x) {
      let T = !1;
      (m.bu || (m.bu = [])).push(() => (T = !0));
      const D = () => {
          T || x();
        },
        N = o
          ? () => {
              const C = o(D, ($) => Lf(y, $));
              C && (m.bum || (m.bum = [])).push(C);
            }
          : D;
      c ? N() : v().then(() => !m.isUnmounted && N());
    },
    get __asyncResolved() {
      return c;
    },
    setup() {
      const y = $e;
      if ((os(y), c)) return () => Ki(c, y);
      const m = (N) => {
        ((u = null), Er(N, y, 13, !r));
      };
      if ((a && y.suspense) || Un)
        return v()
          .then((N) => () => Ki(N, y))
          .catch((N) => (m(N), () => (r ? oe(r, { error: N }) : null)));
      const x = J(!1),
        T = J(),
        D = J(!!i);
      return (
        i &&
          setTimeout(() => {
            D.value = !1;
          }, i),
        s != null &&
          setTimeout(() => {
            if (!x.value && !T.value) {
              const N = new Error(`Async component timed out after ${s}ms.`);
              (m(N), (T.value = N));
            }
          }, s),
        v()
          .then(() => {
            ((x.value = !0),
              y.parent && Tr(y.parent.vnode) && y.parent.update());
          })
          .catch((N) => {
            (m(N), (T.value = N));
          }),
        () => {
          if (x.value && c) return Ki(c, y);
          if (T.value && r) return oe(r, { error: T.value });
          if (n && !D.value) return oe(n);
        }
      );
    },
  });
}
function Ki(e, t) {
  const { ref: n, props: r, children: i, ce: o } = t.vnode,
    s = oe(e, r, i);
  return ((s.ref = n), (s.ce = o), delete t.vnode.ce, s);
}
const Tr = (e) => e.type.__isKeepAlive;
function Hf(e, t) {
  eu(e, "a", t);
}
function Rf(e, t) {
  eu(e, "da", t);
}
function eu(e, t, n = $e) {
  const r =
    e.__wdc ||
    (e.__wdc = () => {
      let i = n;
      for (; i; ) {
        if (i.isDeactivated) return;
        i = i.parent;
      }
      return e();
    });
  if ((Di(t, r, n), n)) {
    let i = n.parent;
    for (; i && i.parent; )
      (Tr(i.parent.vnode) && Af(r, t, n, i), (i = i.parent));
  }
}
function Af(e, t, n, r) {
  const i = Di(t, e, r, !0);
  ss(() => {
    Wo(r[t], i);
  }, n);
}
function Di(e, t, n = $e, r = !1) {
  if (n) {
    const i = n[e] || (n[e] = []),
      o =
        t.__weh ||
        (t.__weh = (...s) => {
          Rt();
          const a = Dr(n),
            l = mt(t, n, e, s);
          return (a(), At(), l);
        });
    return (r ? i.unshift(o) : i.push(o), o);
  }
}
const qt =
    (e) =>
    (t, n = $e) => {
      (!Un || e === "sp") && Di(e, (...r) => t(...r), n);
    },
  qf = qt("bm"),
  Ot = qt("m"),
  tu = qt("bu"),
  nu = qt("u"),
  on = qt("bum"),
  ss = qt("um"),
  ru = qt("sp"),
  Qf = qt("rtg"),
  jf = qt("rtc");
function Bf(e, t = $e) {
  Di("ec", e, t);
}
const iu = "components";
function re(e, t) {
  return au(iu, e, !0, t) || e;
}
const ou = Symbol.for("v-ndc");
function su(e) {
  return Ee(e) ? au(iu, e, !1) || e : e || ou;
}
function au(e, t, n = !0, r = !1) {
  const i = Pe || $e;
  if (i) {
    const o = i.type;
    {
      const a = Nd(o, !1);
      if (a && (a === t || a === at(t) || a === Ci(at(t)))) return o;
    }
    const s = Qs(i[e] || o[e], t) || Qs(i.appContext[e], t);
    return !s && r ? o : s;
  }
}
function Qs(e, t) {
  return e && (e[t] || e[at(t)] || e[Ci(at(t))]);
}
function Je(e, t, n, r) {
  let i;
  const o = n,
    s = te(e);
  if (s || Ee(e)) {
    const a = s && Hn(e);
    let l = !1,
      u = !1;
    (a && ((l = !st(e)), (u = nn(e)), (e = Oi(e))), (i = new Array(e.length)));
    for (let c = 0, f = e.length; c < f; c++)
      i[c] = t(l ? (u ? ti(Fe(e[c])) : Fe(e[c])) : e[c], c, void 0, o);
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let a = 0; a < e; a++) i[a] = t(a + 1, a, void 0, o);
  } else if (ke(e))
    if (e[Symbol.iterator]) i = Array.from(e, (a, l) => t(a, l, void 0, o));
    else {
      const a = Object.keys(e);
      i = new Array(a.length);
      for (let l = 0, u = a.length; l < u; l++) {
        const c = a[l];
        i[l] = t(e[c], c, l, o);
      }
    }
  else i = [];
  return i;
}
function lu(e, t) {
  for (let n = 0; n < t.length; n++) {
    const r = t[n];
    if (te(r)) for (let i = 0; i < r.length; i++) e[r[i].name] = r[i].fn;
    else
      r &&
        (e[r.name] = r.key
          ? (...i) => {
              const o = r.fn(...i);
              return (o && (o.key = r.key), o);
            }
          : r.fn);
  }
  return e;
}
function en(e, t, n = {}, r, i) {
  if (Pe.ce || (Pe.parent && An(Pe.parent) && Pe.parent.ce))
    return (
      t !== "default" && (n.name = t),
      F(),
      de(pe, null, [oe("slot", n, r && r())], 64)
    );
  let o = e[t];
  (o && o._c && (o._d = !1), F());
  const s = o && uu(o(n)),
    a = n.key || (s && s.key),
    l = de(
      pe,
      { key: (a && !pt(a) ? a : `_${t}`) + (!s && r ? "_fb" : "") },
      s || (r ? r() : []),
      s && e._ === 1 ? 64 : -2,
    );
  return (
    l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]),
    o && o._c && (o._d = !0),
    l
  );
}
function uu(e) {
  return e.some((t) =>
    wr(t) ? !(t.type === Re || (t.type === pe && !uu(t.children))) : !0,
  )
    ? e
    : null;
}
const wo = (e) => (e ? (Ou(e) ? Fi(e) : wo(e.parent)) : null),
  dr = Ve(Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => wo(e.parent),
    $root: (e) => wo(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => fu(e),
    $forceUpdate: (e) =>
      e.f ||
      (e.f = () => {
        rs(e.update);
      }),
    $nextTick: (e) => e.n || (e.n = Zt.bind(e.proxy)),
    $watch: (e) => hd.bind(e),
  }),
  Gi = (e, t) => e !== we && !e.__isScriptSetup && ge(e, t),
  Wf = {
    get({ _: e }, t) {
      if (t === "__v_skip") return !0;
      const {
        ctx: n,
        setupState: r,
        data: i,
        props: o,
        accessCache: s,
        type: a,
        appContext: l,
      } = e;
      let u;
      if (t[0] !== "$") {
        const v = s[t];
        if (v !== void 0)
          switch (v) {
            case 1:
              return r[t];
            case 2:
              return i[t];
            case 4:
              return n[t];
            case 3:
              return o[t];
          }
        else {
          if (Gi(r, t)) return ((s[t] = 1), r[t]);
          if (i !== we && ge(i, t)) return ((s[t] = 2), i[t]);
          if ((u = e.propsOptions[0]) && ge(u, t)) return ((s[t] = 3), o[t]);
          if (n !== we && ge(n, t)) return ((s[t] = 4), n[t]);
          ko && (s[t] = 0);
        }
      }
      const c = dr[t];
      let f, d;
      if (c) return (t === "$attrs" && He(e.attrs, "get", ""), c(e));
      if ((f = a.__cssModules) && (f = f[t])) return f;
      if (n !== we && ge(n, t)) return ((s[t] = 4), n[t]);
      if (((d = l.config.globalProperties), ge(d, t))) return d[t];
    },
    set({ _: e }, t, n) {
      const { data: r, setupState: i, ctx: o } = e;
      return Gi(i, t)
        ? ((i[t] = n), !0)
        : r !== we && ge(r, t)
          ? ((r[t] = n), !0)
          : ge(e.props, t) || (t[0] === "$" && t.slice(1) in e)
            ? !1
            : ((o[t] = n), !0);
    },
    has(
      {
        _: {
          data: e,
          setupState: t,
          accessCache: n,
          ctx: r,
          appContext: i,
          propsOptions: o,
          type: s,
        },
      },
      a,
    ) {
      let l, u;
      return !!(
        n[a] ||
        (e !== we && a[0] !== "$" && ge(e, a)) ||
        Gi(t, a) ||
        ((l = o[0]) && ge(l, a)) ||
        ge(r, a) ||
        ge(dr, a) ||
        ge(i.config.globalProperties, a) ||
        ((u = s.__cssModules) && u[a])
      );
    },
    defineProperty(e, t, n) {
      return (
        n.get != null
          ? (e._.accessCache[t] = 0)
          : ge(n, "value") && this.set(e, t, n.value, null),
        Reflect.defineProperty(e, t, n)
      );
    },
  };
function js(e) {
  return te(e) ? e.reduce((t, n) => ((t[n] = null), t), {}) : e;
}
let ko = !0;
function Uf(e) {
  const t = fu(e),
    n = e.proxy,
    r = e.ctx;
  ((ko = !1), t.beforeCreate && Bs(t.beforeCreate, e, "bc"));
  const {
    data: i,
    computed: o,
    methods: s,
    watch: a,
    provide: l,
    inject: u,
    created: c,
    beforeMount: f,
    mounted: d,
    beforeUpdate: v,
    updated: y,
    activated: m,
    deactivated: x,
    beforeDestroy: T,
    beforeUnmount: D,
    destroyed: N,
    unmounted: C,
    render: $,
    renderTracked: g,
    renderTriggered: E,
    errorCaptured: k,
    serverPrefetch: S,
    expose: V,
    inheritAttrs: w,
    components: b,
    directives: O,
    filters: Y,
  } = t;
  if ((u && Yf(u, r, null), s))
    for (const G in s) {
      const ae = s[G];
      se(ae) && (r[G] = ae.bind(n));
    }
  if (i) {
    const G = i.call(n, n);
    ke(G) && (e.data = Xe(G));
  }
  if (((ko = !0), o))
    for (const G in o) {
      const ae = o[G],
        Ie = se(ae) ? ae.bind(n, n) : se(ae.get) ? ae.get.bind(n, n) : Et,
        bt = !se(ae) && se(ae.set) ? ae.set.bind(n) : Et,
        Ze = le({ get: Ie, set: bt });
      Object.defineProperty(r, G, {
        enumerable: !0,
        configurable: !0,
        get: () => Ze.value,
        set: (Ke) => (Ze.value = Ke),
      });
    }
  if (a) for (const G in a) cu(a[G], r, n, G);
  if (l) {
    const G = se(l) ? l.call(n) : l;
    Reflect.ownKeys(G).forEach((ae) => {
      hu(ae, G[ae]);
    });
  }
  c && Bs(c, e, "c");
  function W(G, ae) {
    te(ae) ? ae.forEach((Ie) => G(Ie.bind(n))) : ae && G(ae.bind(n));
  }
  if (
    (W(qf, f),
    W(Ot, d),
    W(tu, v),
    W(nu, y),
    W(Hf, m),
    W(Rf, x),
    W(Bf, k),
    W(jf, g),
    W(Qf, E),
    W(on, D),
    W(ss, C),
    W(ru, S),
    te(V))
  )
    if (V.length) {
      const G = e.exposed || (e.exposed = {});
      V.forEach((ae) => {
        Object.defineProperty(G, ae, {
          get: () => n[ae],
          set: (Ie) => (n[ae] = Ie),
          enumerable: !0,
        });
      });
    } else e.exposed || (e.exposed = {});
  ($ && e.render === Et && (e.render = $),
    w != null && (e.inheritAttrs = w),
    b && (e.components = b),
    O && (e.directives = O),
    S && os(e));
}
function Yf(e, t, n = Et) {
  te(e) && (e = So(e));
  for (const r in e) {
    const i = e[r];
    let o;
    (ke(i)
      ? "default" in i
        ? (o = Tt(i.from || r, i.default, !0))
        : (o = Tt(i.from || r))
      : (o = Tt(i)),
      De(o)
        ? Object.defineProperty(t, r, {
            enumerable: !0,
            configurable: !0,
            get: () => o.value,
            set: (s) => (o.value = s),
          })
        : (t[r] = o));
  }
}
function Bs(e, t, n) {
  mt(te(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function cu(e, t, n, r) {
  let i = r.includes(".") ? xu(n, r) : () => n[r];
  if (Ee(e)) {
    const o = t[e];
    se(o) && Ue(i, o);
  } else if (se(e)) Ue(i, e.bind(n));
  else if (ke(e))
    if (te(e)) e.forEach((o) => cu(o, t, n, r));
    else {
      const o = se(e.handler) ? e.handler.bind(n) : t[e.handler];
      se(o) && Ue(i, o, e);
    }
}
function fu(e) {
  const t = e.type,
    { mixins: n, extends: r } = t,
    {
      mixins: i,
      optionsCache: o,
      config: { optionMergeStrategies: s },
    } = e.appContext,
    a = o.get(t);
  let l;
  return (
    a
      ? (l = a)
      : !i.length && !n && !r
        ? (l = t)
        : ((l = {}),
          i.length && i.forEach((u) => si(l, u, s, !0)),
          si(l, t, s)),
    ke(t) && o.set(t, l),
    l
  );
}
function si(e, t, n, r = !1) {
  const { mixins: i, extends: o } = t;
  (o && si(e, o, n, !0), i && i.forEach((s) => si(e, s, n, !0)));
  for (const s in t)
    if (!(r && s === "expose")) {
      const a = Kf[s] || (n && n[s]);
      e[s] = a ? a(e[s], t[s]) : t[s];
    }
  return e;
}
const Kf = {
  data: Ws,
  props: Us,
  emits: Us,
  methods: or,
  computed: or,
  beforeCreate: je,
  created: je,
  beforeMount: je,
  mounted: je,
  beforeUpdate: je,
  updated: je,
  beforeDestroy: je,
  beforeUnmount: je,
  destroyed: je,
  unmounted: je,
  activated: je,
  deactivated: je,
  errorCaptured: je,
  serverPrefetch: je,
  components: or,
  directives: or,
  watch: Xf,
  provide: Ws,
  inject: Gf,
};
function Ws(e, t) {
  return t
    ? e
      ? function () {
          return Ve(
            se(e) ? e.call(this, this) : e,
            se(t) ? t.call(this, this) : t,
          );
        }
      : t
    : e;
}
function Gf(e, t) {
  return or(So(e), So(t));
}
function So(e) {
  if (te(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
    return t;
  }
  return e;
}
function je(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function or(e, t) {
  return e ? Ve(Object.create(null), e, t) : t;
}
function Us(e, t) {
  return e
    ? te(e) && te(t)
      ? [...new Set([...e, ...t])]
      : Ve(Object.create(null), js(e), js(t ?? {}))
    : t;
}
function Xf(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ve(Object.create(null), e);
  for (const r in t) n[r] = je(e[r], t[r]);
  return n;
}
function du() {
  return {
    app: null,
    config: {
      isNativeTag: hl,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  };
}
let Jf = 0;
function Zf(e, t) {
  return function (r, i = null) {
    (se(r) || (r = Ve({}, r)), i != null && !ke(i) && (i = null));
    const o = du(),
      s = new WeakSet(),
      a = [];
    let l = !1;
    const u = (o.app = {
      _uid: Jf++,
      _component: r,
      _props: i,
      _container: null,
      _context: o,
      _instance: null,
      version: $d,
      get config() {
        return o.config;
      },
      set config(c) {},
      use(c, ...f) {
        return (
          s.has(c) ||
            (c && se(c.install)
              ? (s.add(c), c.install(u, ...f))
              : se(c) && (s.add(c), c(u, ...f))),
          u
        );
      },
      mixin(c) {
        return (o.mixins.includes(c) || o.mixins.push(c), u);
      },
      component(c, f) {
        return f ? ((o.components[c] = f), u) : o.components[c];
      },
      directive(c, f) {
        return f ? ((o.directives[c] = f), u) : o.directives[c];
      },
      mount(c, f, d) {
        if (!l) {
          const v = u._ceVNode || oe(r, i);
          return (
            (v.appContext = o),
            d === !0 ? (d = "svg") : d === !1 && (d = void 0),
            e(v, c, d),
            (l = !0),
            (u._container = c),
            (c.__vue_app__ = u),
            Fi(v.component)
          );
        }
      },
      onUnmount(c) {
        a.push(c);
      },
      unmount() {
        l &&
          (mt(a, u._instance, 16),
          e(null, u._container),
          delete u._container.__vue_app__);
      },
      provide(c, f) {
        return ((o.provides[c] = f), u);
      },
      runWithContext(c) {
        const f = kn;
        kn = u;
        try {
          return c();
        } finally {
          kn = f;
        }
      },
    });
    return u;
  };
}
let kn = null;
function hu(e, t) {
  if ($e) {
    let n = $e.provides;
    const r = $e.parent && $e.parent.provides;
    (r === n && (n = $e.provides = Object.create(r)), (n[e] = t));
  }
}
function Tt(e, t, n = !1) {
  const r = Or();
  if (r || kn) {
    let i = kn
      ? kn._context.provides
      : r
        ? r.parent == null || r.ce
          ? r.vnode.appContext && r.vnode.appContext.provides
          : r.parent.provides
        : void 0;
    if (i && e in i) return i[e];
    if (arguments.length > 1) return n && se(t) ? t.call(r && r.proxy) : t;
  }
}
function ed() {
  return !!(Or() || kn);
}
const vu = {},
  pu = () => Object.create(vu),
  mu = (e) => Object.getPrototypeOf(e) === vu;
function td(e, t, n, r = !1) {
  const i = {},
    o = pu();
  ((e.propsDefaults = Object.create(null)), gu(e, t, i, o));
  for (const s in e.propsOptions[0]) s in i || (i[s] = void 0);
  (n ? (e.props = r ? i : kf(i)) : e.type.props ? (e.props = i) : (e.props = o),
    (e.attrs = o));
}
function nd(e, t, n, r) {
  const {
      props: i,
      attrs: o,
      vnode: { patchFlag: s },
    } = e,
    a = he(i),
    [l] = e.propsOptions;
  let u = !1;
  if ((r || s > 0) && !(s & 16)) {
    if (s & 8) {
      const c = e.vnode.dynamicProps;
      for (let f = 0; f < c.length; f++) {
        let d = c[f];
        if (Vi(e.emitsOptions, d)) continue;
        const v = t[d];
        if (l)
          if (ge(o, d)) v !== o[d] && ((o[d] = v), (u = !0));
          else {
            const y = at(d);
            i[y] = _o(l, a, y, v, e, !1);
          }
        else v !== o[d] && ((o[d] = v), (u = !0));
      }
    }
  } else {
    gu(e, t, i, o) && (u = !0);
    let c;
    for (const f in a)
      (!t || (!ge(t, f) && ((c = En(f)) === f || !ge(t, c)))) &&
        (l
          ? n &&
            (n[f] !== void 0 || n[c] !== void 0) &&
            (i[f] = _o(l, a, f, void 0, e, !0))
          : delete i[f]);
    if (o !== a)
      for (const f in o) (!t || !ge(t, f)) && (delete o[f], (u = !0));
  }
  u && Lt(e.attrs, "set", "");
}
function gu(e, t, n, r) {
  const [i, o] = e.propsOptions;
  let s = !1,
    a;
  if (t)
    for (let l in t) {
      if (ar(l)) continue;
      const u = t[l];
      let c;
      i && ge(i, (c = at(l)))
        ? !o || !o.includes(c)
          ? (n[c] = u)
          : ((a || (a = {}))[c] = u)
        : Vi(e.emitsOptions, l) ||
          ((!(l in r) || u !== r[l]) && ((r[l] = u), (s = !0)));
    }
  if (o) {
    const l = he(n),
      u = a || we;
    for (let c = 0; c < o.length; c++) {
      const f = o[c];
      n[f] = _o(i, l, f, u[f], e, !ge(u, f));
    }
  }
  return s;
}
function _o(e, t, n, r, i, o) {
  const s = e[n];
  if (s != null) {
    const a = ge(s, "default");
    if (a && r === void 0) {
      const l = s.default;
      if (s.type !== Function && !s.skipFactory && se(l)) {
        const { propsDefaults: u } = i;
        if (n in u) r = u[n];
        else {
          const c = Dr(i);
          ((r = u[n] = l.call(null, t)), c());
        }
      } else r = l;
      i.ce && i.ce._setProp(n, r);
    }
    s[0] &&
      (o && !a ? (r = !1) : s[1] && (r === "" || r === En(n)) && (r = !0));
  }
  return r;
}
const rd = new WeakMap();
function yu(e, t, n = !1) {
  const r = n ? rd : t.propsCache,
    i = r.get(e);
  if (i) return i;
  const o = e.props,
    s = {},
    a = [];
  let l = !1;
  if (!se(e)) {
    const c = (f) => {
      l = !0;
      const [d, v] = yu(f, t, !0);
      (Ve(s, d), v && a.push(...v));
    };
    (!n && t.mixins.length && t.mixins.forEach(c),
      e.extends && c(e.extends),
      e.mixins && e.mixins.forEach(c));
  }
  if (!o && !l) return (ke(e) && r.set(e, In), In);
  if (te(o))
    for (let c = 0; c < o.length; c++) {
      const f = at(o[c]);
      Ys(f) && (s[f] = we);
    }
  else if (o)
    for (const c in o) {
      const f = at(c);
      if (Ys(f)) {
        const d = o[c],
          v = (s[f] = te(d) || se(d) ? { type: d } : Ve({}, d)),
          y = v.type;
        let m = !1,
          x = !0;
        if (te(y))
          for (let T = 0; T < y.length; ++T) {
            const D = y[T],
              N = se(D) && D.name;
            if (N === "Boolean") {
              m = !0;
              break;
            } else N === "String" && (x = !1);
          }
        else m = se(y) && y.name === "Boolean";
        ((v[0] = m), (v[1] = x), (m || ge(v, "default")) && a.push(f));
      }
    }
  const u = [s, a];
  return (ke(e) && r.set(e, u), u);
}
function Ys(e) {
  return e[0] !== "$" && !ar(e);
}
const as = (e) => e === "_" || e === "_ctx" || e === "$stable",
  ls = (e) => (te(e) ? e.map(Ct) : [Ct(e)]),
  id = (e, t, n) => {
    if (t._n) return t;
    const r = ce((...i) => ls(t(...i)), n);
    return ((r._c = !1), r);
  },
  bu = (e, t, n) => {
    const r = e._ctx;
    for (const i in e) {
      if (as(i)) continue;
      const o = e[i];
      if (se(o)) t[i] = id(i, o, r);
      else if (o != null) {
        const s = ls(o);
        t[i] = () => s;
      }
    }
  },
  wu = (e, t) => {
    const n = ls(t);
    e.slots.default = () => n;
  },
  ku = (e, t, n) => {
    for (const r in t) (n || !as(r)) && (e[r] = t[r]);
  },
  od = (e, t, n) => {
    const r = (e.slots = pu());
    if (e.vnode.shapeFlag & 32) {
      const i = t._;
      i ? (ku(r, t, n), n && gl(r, "_", i, !0)) : bu(t, r);
    } else t && wu(e, t);
  },
  sd = (e, t, n) => {
    const { vnode: r, slots: i } = e;
    let o = !0,
      s = we;
    if (r.shapeFlag & 32) {
      const a = t._;
      (a
        ? n && a === 1
          ? (o = !1)
          : ku(i, t, n)
        : ((o = !t.$stable), bu(t, i)),
        (s = t));
    } else t && (wu(e, t), (s = { default: 1 }));
    if (o) for (const a in i) !as(a) && s[a] == null && delete i[a];
  },
  Be = kd;
function ad(e) {
  return ld(e);
}
function ld(e, t) {
  const n = Ei();
  n.__VUE__ = !0;
  const {
      insert: r,
      remove: i,
      patchProp: o,
      createElement: s,
      createText: a,
      createComment: l,
      setText: u,
      setElementText: c,
      parentNode: f,
      nextSibling: d,
      setScopeId: v = Et,
      insertStaticContent: y,
    } = e,
    m = (
      h,
      p,
      M,
      L = null,
      z = null,
      P = null,
      Q = void 0,
      q = null,
      A = !!p.dynamicChildren,
    ) => {
      if (h === p) return;
      (h && !pn(h, p) && ((L = et(h)), Ke(h, z, P, !0), (h = null)),
        p.patchFlag === -2 && ((A = !1), (p.dynamicChildren = null)));
      const { type: H, ref: ne, shapeFlag: j } = p;
      switch (H) {
        case Ni:
          x(h, p, M, L);
          break;
        case Re:
          T(h, p, M, L);
          break;
        case Br:
          h == null && D(p, M, L, Q);
          break;
        case pe:
          b(h, p, M, L, z, P, Q, q, A);
          break;
        default:
          j & 1
            ? $(h, p, M, L, z, P, Q, q, A)
            : j & 6
              ? O(h, p, M, L, z, P, Q, q, A)
              : (j & 64 || j & 128) && H.process(h, p, M, L, z, P, Q, q, A, it);
      }
      ne != null && z
        ? fr(ne, h && h.ref, P, p || h, !p)
        : ne == null && h && h.ref != null && fr(h.ref, null, P, h, !0);
    },
    x = (h, p, M, L) => {
      if (h == null) r((p.el = a(p.children)), M, L);
      else {
        const z = (p.el = h.el);
        p.children !== h.children && u(z, p.children);
      }
    },
    T = (h, p, M, L) => {
      h == null ? r((p.el = l(p.children || "")), M, L) : (p.el = h.el);
    },
    D = (h, p, M, L) => {
      [h.el, h.anchor] = y(h.children, p, M, L, h.el, h.anchor);
    },
    N = ({ el: h, anchor: p }, M, L) => {
      let z;
      for (; h && h !== p; ) ((z = d(h)), r(h, M, L), (h = z));
      r(p, M, L);
    },
    C = ({ el: h, anchor: p }) => {
      let M;
      for (; h && h !== p; ) ((M = d(h)), i(h), (h = M));
      i(p);
    },
    $ = (h, p, M, L, z, P, Q, q, A) => {
      (p.type === "svg" ? (Q = "svg") : p.type === "math" && (Q = "mathml"),
        h == null ? g(p, M, L, z, P, Q, q, A) : S(h, p, z, P, Q, q, A));
    },
    g = (h, p, M, L, z, P, Q, q) => {
      let A, H;
      const { props: ne, shapeFlag: j, transition: Z, dirs: ie } = h;
      if (
        ((A = h.el = s(h.type, P, ne && ne.is, ne)),
        j & 8
          ? c(A, h.children)
          : j & 16 && k(h.children, A, null, L, z, Xi(h, P), Q, q),
        ie && cn(h, null, L, "created"),
        E(A, h, h.scopeId, Q, L),
        ne)
      ) {
        for (const X in ne)
          X !== "value" && !ar(X) && o(A, X, null, ne[X], P, L);
        ("value" in ne && o(A, "value", null, ne.value, P),
          (H = ne.onVnodeBeforeMount) && _t(H, L, h));
      }
      ie && cn(h, null, L, "beforeMount");
      const I = ud(z, Z);
      (I && Z.beforeEnter(A),
        r(A, p, M),
        ((H = ne && ne.onVnodeMounted) || I || ie) &&
          Be(() => {
            (H && _t(H, L, h),
              I && Z.enter(A),
              ie && cn(h, null, L, "mounted"));
          }, z));
    },
    E = (h, p, M, L, z) => {
      if ((M && v(h, M), L)) for (let P = 0; P < L.length; P++) v(h, L[P]);
      if (z) {
        let P = z.subTree;
        if (
          p === P ||
          (Cu(P.type) && (P.ssContent === p || P.ssFallback === p))
        ) {
          const Q = z.vnode;
          E(h, Q, Q.scopeId, Q.slotScopeIds, z.parent);
        }
      }
    },
    k = (h, p, M, L, z, P, Q, q, A = 0) => {
      for (let H = A; H < h.length; H++) {
        const ne = (h[H] = q ? Gt(h[H]) : Ct(h[H]));
        m(null, ne, p, M, L, z, P, Q, q);
      }
    },
    S = (h, p, M, L, z, P, Q) => {
      const q = (p.el = h.el);
      let { patchFlag: A, dynamicChildren: H, dirs: ne } = p;
      A |= h.patchFlag & 16;
      const j = h.props || we,
        Z = p.props || we;
      let ie;
      if (
        (M && fn(M, !1),
        (ie = Z.onVnodeBeforeUpdate) && _t(ie, M, p, h),
        ne && cn(p, h, M, "beforeUpdate"),
        M && fn(M, !0),
        ((j.innerHTML && Z.innerHTML == null) ||
          (j.textContent && Z.textContent == null)) &&
          c(q, ""),
        H
          ? V(h.dynamicChildren, H, q, M, L, Xi(p, z), P)
          : Q || ae(h, p, q, null, M, L, Xi(p, z), P, !1),
        A > 0)
      ) {
        if (A & 16) w(q, j, Z, M, z);
        else if (
          (A & 2 && j.class !== Z.class && o(q, "class", null, Z.class, z),
          A & 4 && o(q, "style", j.style, Z.style, z),
          A & 8)
        ) {
          const I = p.dynamicProps;
          for (let X = 0; X < I.length; X++) {
            const ee = I[X],
              me = j[ee],
              Te = Z[ee];
            (Te !== me || ee === "value") && o(q, ee, me, Te, z, M);
          }
        }
        A & 1 && h.children !== p.children && c(q, p.children);
      } else !Q && H == null && w(q, j, Z, M, z);
      ((ie = Z.onVnodeUpdated) || ne) &&
        Be(() => {
          (ie && _t(ie, M, p, h), ne && cn(p, h, M, "updated"));
        }, L);
    },
    V = (h, p, M, L, z, P, Q) => {
      for (let q = 0; q < p.length; q++) {
        const A = h[q],
          H = p[q],
          ne =
            A.el && (A.type === pe || !pn(A, H) || A.shapeFlag & 198)
              ? f(A.el)
              : M;
        m(A, H, ne, null, L, z, P, Q, !0);
      }
    },
    w = (h, p, M, L, z) => {
      if (p !== M) {
        if (p !== we)
          for (const P in p) !ar(P) && !(P in M) && o(h, P, p[P], null, z, L);
        for (const P in M) {
          if (ar(P)) continue;
          const Q = M[P],
            q = p[P];
          Q !== q && P !== "value" && o(h, P, q, Q, z, L);
        }
        "value" in M && o(h, "value", p.value, M.value, z);
      }
    },
    b = (h, p, M, L, z, P, Q, q, A) => {
      const H = (p.el = h ? h.el : a("")),
        ne = (p.anchor = h ? h.anchor : a(""));
      let { patchFlag: j, dynamicChildren: Z, slotScopeIds: ie } = p;
      (ie && (q = q ? q.concat(ie) : ie),
        h == null
          ? (r(H, M, L), r(ne, M, L), k(p.children || [], M, ne, z, P, Q, q, A))
          : j > 0 && j & 64 && Z && h.dynamicChildren
            ? (V(h.dynamicChildren, Z, M, z, P, Q, q),
              (p.key != null || (z && p === z.subTree)) && us(h, p, !0))
            : ae(h, p, M, ne, z, P, Q, q, A));
    },
    O = (h, p, M, L, z, P, Q, q, A) => {
      ((p.slotScopeIds = q),
        h == null
          ? p.shapeFlag & 512
            ? z.ctx.activate(p, M, L, Q, A)
            : Y(p, M, L, z, P, Q, A)
          : B(h, p, A));
    },
    Y = (h, p, M, L, z, P, Q) => {
      const q = (h.component = Ed(h, L, z));
      if ((Tr(h) && (q.ctx.renderer = it), Td(q, !1, Q), q.asyncDep)) {
        if ((z && z.registerDep(q, W, Q), !h.el)) {
          const A = (q.subTree = oe(Re));
          (T(null, A, p, M), (h.placeholder = A.el));
        }
      } else W(q, h, p, M, z, P, Q);
    },
    B = (h, p, M) => {
      const L = (p.component = h.component);
      if (bd(h, p, M))
        if (L.asyncDep && !L.asyncResolved) {
          G(L, p, M);
          return;
        } else ((L.next = p), L.update());
      else ((p.el = h.el), (L.vnode = p));
    },
    W = (h, p, M, L, z, P, Q) => {
      const q = () => {
        if (h.isMounted) {
          let { next: j, bu: Z, u: ie, parent: I, vnode: X } = h;
          {
            const xe = Su(h);
            if (xe) {
              (j && ((j.el = X.el), G(h, j, Q)),
                xe.asyncDep.then(() => {
                  h.isUnmounted || q();
                }));
              return;
            }
          }
          let ee = j,
            me;
          (fn(h, !1),
            j ? ((j.el = X.el), G(h, j, Q)) : (j = X),
            Z && Qr(Z),
            (me = j.props && j.props.onVnodeBeforeUpdate) && _t(me, I, j, X),
            fn(h, !0));
          const Te = Gs(h),
            Qe = h.subTree;
          ((h.subTree = Te),
            m(Qe, Te, f(Qe.el), et(Qe), h, z, P),
            (j.el = Te.el),
            ee === null && wd(h, Te.el),
            ie && Be(ie, z),
            (me = j.props && j.props.onVnodeUpdated) &&
              Be(() => _t(me, I, j, X), z));
        } else {
          let j;
          const { el: Z, props: ie } = p,
            { bm: I, m: X, parent: ee, root: me, type: Te } = h,
            Qe = An(p);
          (fn(h, !1),
            I && Qr(I),
            !Qe && (j = ie && ie.onVnodeBeforeMount) && _t(j, ee, p),
            fn(h, !0));
          {
            me.ce &&
              me.ce._def.shadowRoot !== !1 &&
              me.ce._injectChildStyle(Te);
            const xe = (h.subTree = Gs(h));
            (m(null, xe, M, L, h, z, P), (p.el = xe.el));
          }
          if ((X && Be(X, z), !Qe && (j = ie && ie.onVnodeMounted))) {
            const xe = p;
            Be(() => _t(j, ee, xe), z);
          }
          ((p.shapeFlag & 256 ||
            (ee && An(ee.vnode) && ee.vnode.shapeFlag & 256)) &&
            h.a &&
            Be(h.a, z),
            (h.isMounted = !0),
            (p = M = L = null));
        }
      };
      h.scope.on();
      const A = (h.effect = new kl(q));
      h.scope.off();
      const H = (h.update = A.run.bind(A)),
        ne = (h.job = A.runIfDirty.bind(A));
      ((ne.i = h),
        (ne.id = h.uid),
        (A.scheduler = () => rs(ne)),
        fn(h, !0),
        H());
    },
    G = (h, p, M) => {
      p.component = h;
      const L = h.vnode.props;
      ((h.vnode = p),
        (h.next = null),
        nd(h, p.props, L, M),
        sd(h, p.children, M),
        Rt(),
        zs(h),
        At());
    },
    ae = (h, p, M, L, z, P, Q, q, A = !1) => {
      const H = h && h.children,
        ne = h ? h.shapeFlag : 0,
        j = p.children,
        { patchFlag: Z, shapeFlag: ie } = p;
      if (Z > 0) {
        if (Z & 128) {
          bt(H, j, M, L, z, P, Q, q, A);
          return;
        } else if (Z & 256) {
          Ie(H, j, M, L, z, P, Q, q, A);
          return;
        }
      }
      ie & 8
        ? (ne & 16 && rt(H, z, P), j !== H && c(M, j))
        : ne & 16
          ? ie & 16
            ? bt(H, j, M, L, z, P, Q, q, A)
            : rt(H, z, P, !0)
          : (ne & 8 && c(M, ""), ie & 16 && k(j, M, L, z, P, Q, q, A));
    },
    Ie = (h, p, M, L, z, P, Q, q, A) => {
      ((h = h || In), (p = p || In));
      const H = h.length,
        ne = p.length,
        j = Math.min(H, ne);
      let Z;
      for (Z = 0; Z < j; Z++) {
        const ie = (p[Z] = A ? Gt(p[Z]) : Ct(p[Z]));
        m(h[Z], ie, M, null, z, P, Q, q, A);
      }
      H > ne ? rt(h, z, P, !0, !1, j) : k(p, M, L, z, P, Q, q, A, j);
    },
    bt = (h, p, M, L, z, P, Q, q, A) => {
      let H = 0;
      const ne = p.length;
      let j = h.length - 1,
        Z = ne - 1;
      for (; H <= j && H <= Z; ) {
        const ie = h[H],
          I = (p[H] = A ? Gt(p[H]) : Ct(p[H]));
        if (pn(ie, I)) m(ie, I, M, null, z, P, Q, q, A);
        else break;
        H++;
      }
      for (; H <= j && H <= Z; ) {
        const ie = h[j],
          I = (p[Z] = A ? Gt(p[Z]) : Ct(p[Z]));
        if (pn(ie, I)) m(ie, I, M, null, z, P, Q, q, A);
        else break;
        (j--, Z--);
      }
      if (H > j) {
        if (H <= Z) {
          const ie = Z + 1,
            I = ie < ne ? p[ie].el : L;
          for (; H <= Z; )
            (m(null, (p[H] = A ? Gt(p[H]) : Ct(p[H])), M, I, z, P, Q, q, A),
              H++);
        }
      } else if (H > Z) for (; H <= j; ) (Ke(h[H], z, P, !0), H++);
      else {
        const ie = H,
          I = H,
          X = new Map();
        for (H = I; H <= Z; H++) {
          const tt = (p[H] = A ? Gt(p[H]) : Ct(p[H]));
          tt.key != null && X.set(tt.key, H);
        }
        let ee,
          me = 0;
        const Te = Z - I + 1;
        let Qe = !1,
          xe = 0;
        const Ft = new Array(Te);
        for (H = 0; H < Te; H++) Ft[H] = 0;
        for (H = ie; H <= j; H++) {
          const tt = h[H];
          if (me >= Te) {
            Ke(tt, z, P, !0);
            continue;
          }
          let St;
          if (tt.key != null) St = X.get(tt.key);
          else
            for (ee = I; ee <= Z; ee++)
              if (Ft[ee - I] === 0 && pn(tt, p[ee])) {
                St = ee;
                break;
              }
          St === void 0
            ? Ke(tt, z, P, !0)
            : ((Ft[St - I] = H + 1),
              St >= xe ? (xe = St) : (Qe = !0),
              m(tt, p[St], M, null, z, P, Q, q, A),
              me++);
        }
        const Os = Qe ? cd(Ft) : In;
        for (ee = Os.length - 1, H = Te - 1; H >= 0; H--) {
          const tt = I + H,
            St = p[tt],
            Ds = p[tt + 1],
            Vs = tt + 1 < ne ? Ds.el || Ds.placeholder : L;
          Ft[H] === 0
            ? m(null, St, M, Vs, z, P, Q, q, A)
            : Qe && (ee < 0 || H !== Os[ee] ? Ze(St, M, Vs, 2) : ee--);
        }
      }
    },
    Ze = (h, p, M, L, z = null) => {
      const { el: P, type: Q, transition: q, children: A, shapeFlag: H } = h;
      if (H & 6) {
        Ze(h.component.subTree, p, M, L);
        return;
      }
      if (H & 128) {
        h.suspense.move(p, M, L);
        return;
      }
      if (H & 64) {
        Q.move(h, p, M, it);
        return;
      }
      if (Q === pe) {
        r(P, p, M);
        for (let j = 0; j < A.length; j++) Ze(A[j], p, M, L);
        r(h.anchor, p, M);
        return;
      }
      if (Q === Br) {
        N(h, p, M);
        return;
      }
      if (L !== 2 && H & 1 && q)
        if (L === 0) (q.beforeEnter(P), r(P, p, M), Be(() => q.enter(P), z));
        else {
          const { leave: j, delayLeave: Z, afterLeave: ie } = q,
            I = () => {
              h.ctx.isUnmounted ? i(P) : r(P, p, M);
            },
            X = () => {
              (P._isLeaving && P[It](!0),
                j(P, () => {
                  (I(), ie && ie());
                }));
            };
          Z ? Z(P, I, X) : X();
        }
      else r(P, p, M);
    },
    Ke = (h, p, M, L = !1, z = !1) => {
      const {
        type: P,
        props: Q,
        ref: q,
        children: A,
        dynamicChildren: H,
        shapeFlag: ne,
        patchFlag: j,
        dirs: Z,
        cacheIndex: ie,
      } = h;
      if (
        (j === -2 && (z = !1),
        q != null && (Rt(), fr(q, null, M, h, !0), At()),
        ie != null && (p.renderCache[ie] = void 0),
        ne & 256)
      ) {
        p.ctx.deactivate(h);
        return;
      }
      const I = ne & 1 && Z,
        X = !An(h);
      let ee;
      if ((X && (ee = Q && Q.onVnodeBeforeUnmount) && _t(ee, p, h), ne & 6))
        ut(h.component, M, L);
      else {
        if (ne & 128) {
          h.suspense.unmount(M, L);
          return;
        }
        (I && cn(h, null, p, "beforeUnmount"),
          ne & 64
            ? h.type.remove(h, p, M, it, L)
            : H && !H.hasOnce && (P !== pe || (j > 0 && j & 64))
              ? rt(H, p, M, !1, !0)
              : ((P === pe && j & 384) || (!z && ne & 16)) && rt(A, p, M),
          L && Vt(h));
      }
      ((X && (ee = Q && Q.onVnodeUnmounted)) || I) &&
        Be(() => {
          (ee && _t(ee, p, h), I && cn(h, null, p, "unmounted"));
        }, M);
    },
    Vt = (h) => {
      const { type: p, el: M, anchor: L, transition: z } = h;
      if (p === pe) {
        wt(M, L);
        return;
      }
      if (p === Br) {
        C(h);
        return;
      }
      const P = () => {
        (i(M), z && !z.persisted && z.afterLeave && z.afterLeave());
      };
      if (h.shapeFlag & 1 && z && !z.persisted) {
        const { leave: Q, delayLeave: q } = z,
          A = () => Q(M, P);
        q ? q(h.el, P, A) : A();
      } else P();
    },
    wt = (h, p) => {
      let M;
      for (; h !== p; ) ((M = d(h)), i(h), (h = M));
      i(p);
    },
    ut = (h, p, M) => {
      const { bum: L, scope: z, job: P, subTree: Q, um: q, m: A, a: H } = h;
      (Ks(A),
        Ks(H),
        L && Qr(L),
        z.stop(),
        P && ((P.flags |= 8), Ke(Q, h, p, M)),
        q && Be(q, p),
        Be(() => {
          h.isUnmounted = !0;
        }, p));
    },
    rt = (h, p, M, L = !1, z = !1, P = 0) => {
      for (let Q = P; Q < h.length; Q++) Ke(h[Q], p, M, L, z);
    },
    et = (h) => {
      if (h.shapeFlag & 6) return et(h.component.subTree);
      if (h.shapeFlag & 128) return h.suspense.next();
      const p = d(h.anchor || h.el),
        M = p && p[Bl];
      return M ? d(M) : p;
    };
  let Nt = !1;
  const kt = (h, p, M) => {
      (h == null
        ? p._vnode && Ke(p._vnode, null, null, !0)
        : m(p._vnode || null, h, p, null, null, null, M),
        (p._vnode = h),
        Nt || ((Nt = !0), zs(), Al(), (Nt = !1)));
    },
    it = {
      p: m,
      um: Ke,
      m: Ze,
      r: Vt,
      mt: Y,
      mc: k,
      pc: ae,
      pbc: V,
      n: et,
      o: e,
    };
  return { render: kt, hydrate: void 0, createApp: Zf(kt) };
}
function Xi({ type: e, props: t }, n) {
  return (n === "svg" && e === "foreignObject") ||
    (n === "mathml" &&
      e === "annotation-xml" &&
      t &&
      t.encoding &&
      t.encoding.includes("html"))
    ? void 0
    : n;
}
function fn({ effect: e, job: t }, n) {
  n ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5));
}
function ud(e, t) {
  return (!e || (e && !e.pendingBranch)) && t && !t.persisted;
}
function us(e, t, n = !1) {
  const r = e.children,
    i = t.children;
  if (te(r) && te(i))
    for (let o = 0; o < r.length; o++) {
      const s = r[o];
      let a = i[o];
      (a.shapeFlag & 1 &&
        !a.dynamicChildren &&
        ((a.patchFlag <= 0 || a.patchFlag === 32) &&
          ((a = i[o] = Gt(i[o])), (a.el = s.el)),
        !n && a.patchFlag !== -2 && us(s, a)),
        a.type === Ni && a.patchFlag !== -1 && (a.el = s.el),
        a.type === Re && !a.el && (a.el = s.el));
    }
}
function cd(e) {
  const t = e.slice(),
    n = [0];
  let r, i, o, s, a;
  const l = e.length;
  for (r = 0; r < l; r++) {
    const u = e[r];
    if (u !== 0) {
      if (((i = n[n.length - 1]), e[i] < u)) {
        ((t[r] = i), n.push(r));
        continue;
      }
      for (o = 0, s = n.length - 1; o < s; )
        ((a = (o + s) >> 1), e[n[a]] < u ? (o = a + 1) : (s = a));
      u < e[n[o]] && (o > 0 && (t[r] = n[o - 1]), (n[o] = r));
    }
  }
  for (o = n.length, s = n[o - 1]; o-- > 0; ) ((n[o] = s), (s = t[s]));
  return n;
}
function Su(e) {
  const t = e.subTree.component;
  if (t) return t.asyncDep && !t.asyncResolved ? t : Su(t);
}
function Ks(e) {
  if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
const fd = Symbol.for("v-scx"),
  dd = () => Tt(fd);
function Ue(e, t, n) {
  return _u(e, t, n);
}
function _u(e, t, n = we) {
  const { immediate: r, deep: i, flush: o, once: s } = n,
    a = Ve({}, n),
    l = (t && r) || (!t && o !== "post");
  let u;
  if (Un) {
    if (o === "sync") {
      const v = dd();
      u = v.__watcherHandles || (v.__watcherHandles = []);
    } else if (!l) {
      const v = () => {};
      return ((v.stop = Et), (v.resume = Et), (v.pause = Et), v);
    }
  }
  const c = $e;
  a.call = (v, y, m) => mt(v, c, y, m);
  let f = !1;
  (o === "post"
    ? (a.scheduler = (v) => {
        Be(v, c && c.suspense);
      })
    : o !== "sync" &&
      ((f = !0),
      (a.scheduler = (v, y) => {
        y ? v() : rs(v);
      })),
    (a.augmentJob = (v) => {
      (t && (v.flags |= 4),
        f && ((v.flags |= 2), c && ((v.id = c.uid), (v.i = c))));
    }));
  const d = Df(e, t, a);
  return (Un && (u ? u.push(d) : l && d()), d);
}
function hd(e, t, n) {
  const r = this.proxy,
    i = Ee(e) ? (e.includes(".") ? xu(r, e) : () => r[e]) : e.bind(r, r);
  let o;
  se(t) ? (o = t) : ((o = t.handler), (n = t));
  const s = Dr(this),
    a = _u(i, o.bind(r), n);
  return (s(), a);
}
function xu(e, t) {
  const n = t.split(".");
  return () => {
    let r = e;
    for (let i = 0; i < n.length && r; i++) r = r[n[i]];
    return r;
  };
}
const vd = (e, t) =>
  t === "modelValue" || t === "model-value"
    ? e.modelModifiers
    : e[`${t}Modifiers`] || e[`${at(t)}Modifiers`] || e[`${En(t)}Modifiers`];
function pd(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || we;
  let i = n;
  const o = t.startsWith("update:"),
    s = o && vd(r, t.slice(7));
  s &&
    (s.trim && (i = n.map((c) => (Ee(c) ? c.trim() : c))),
    s.number && (i = n.map(Zr)));
  let a,
    l = r[(a = qi(t))] || r[(a = qi(at(t)))];
  (!l && o && (l = r[(a = qi(En(t)))]), l && mt(l, e, 6, i));
  const u = r[a + "Once"];
  if (u) {
    if (!e.emitted) e.emitted = {};
    else if (e.emitted[a]) return;
    ((e.emitted[a] = !0), mt(u, e, 6, i));
  }
}
const md = new WeakMap();
function Mu(e, t, n = !1) {
  const r = n ? md : t.emitsCache,
    i = r.get(e);
  if (i !== void 0) return i;
  const o = e.emits;
  let s = {},
    a = !1;
  if (!se(e)) {
    const l = (u) => {
      const c = Mu(u, t, !0);
      c && ((a = !0), Ve(s, c));
    };
    (!n && t.mixins.length && t.mixins.forEach(l),
      e.extends && l(e.extends),
      e.mixins && e.mixins.forEach(l));
  }
  return !o && !a
    ? (ke(e) && r.set(e, null), null)
    : (te(o) ? o.forEach((l) => (s[l] = null)) : Ve(s, o),
      ke(e) && r.set(e, s),
      s);
}
function Vi(e, t) {
  return !e || !_i(t)
    ? !1
    : ((t = t.slice(2).replace(/Once$/, "")),
      ge(e, t[0].toLowerCase() + t.slice(1)) || ge(e, En(t)) || ge(e, t));
}
function Gs(e) {
  const {
      type: t,
      vnode: n,
      proxy: r,
      withProxy: i,
      propsOptions: [o],
      slots: s,
      attrs: a,
      emit: l,
      render: u,
      renderCache: c,
      props: f,
      data: d,
      setupState: v,
      ctx: y,
      inheritAttrs: m,
    } = e,
    x = ii(e);
  let T, D;
  try {
    if (n.shapeFlag & 4) {
      const C = i || r,
        $ = C;
      ((T = Ct(u.call($, C, c, f, v, d, y))), (D = a));
    } else {
      const C = t;
      ((T = Ct(
        C.length > 1 ? C(f, { attrs: a, slots: s, emit: l }) : C(f, null),
      )),
        (D = t.props ? a : gd(a)));
    }
  } catch (C) {
    ((hr.length = 0), Er(C, e, 1), (T = oe(Re)));
  }
  let N = T;
  if (D && m !== !1) {
    const C = Object.keys(D),
      { shapeFlag: $ } = N;
    C.length &&
      $ & 7 &&
      (o && C.some(Bo) && (D = yd(D, o)), (N = rn(N, D, !1, !0)));
  }
  return (
    n.dirs &&
      ((N = rn(N, null, !1, !0)),
      (N.dirs = N.dirs ? N.dirs.concat(n.dirs) : n.dirs)),
    n.transition && _n(N, n.transition),
    (T = N),
    ii(x),
    T
  );
}
const gd = (e) => {
    let t;
    for (const n in e)
      (n === "class" || n === "style" || _i(n)) && ((t || (t = {}))[n] = e[n]);
    return t;
  },
  yd = (e, t) => {
    const n = {};
    for (const r in e) (!Bo(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
    return n;
  };
function bd(e, t, n) {
  const { props: r, children: i, component: o } = e,
    { props: s, children: a, patchFlag: l } = t,
    u = o.emitsOptions;
  if (t.dirs || t.transition) return !0;
  if (n && l >= 0) {
    if (l & 1024) return !0;
    if (l & 16) return r ? Xs(r, s, u) : !!s;
    if (l & 8) {
      const c = t.dynamicProps;
      for (let f = 0; f < c.length; f++) {
        const d = c[f];
        if (s[d] !== r[d] && !Vi(u, d)) return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable)
      ? !0
      : r === s
        ? !1
        : r
          ? s
            ? Xs(r, s, u)
            : !0
          : !!s;
  return !1;
}
function Xs(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length) return !0;
  for (let i = 0; i < r.length; i++) {
    const o = r[i];
    if (t[o] !== e[o] && !Vi(n, o)) return !0;
  }
  return !1;
}
function wd({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const r = t.subTree;
    if ((r.suspense && r.suspense.activeBranch === e && (r.el = e.el), r === e))
      (((e = t.vnode).el = n), (t = t.parent));
    else break;
  }
}
const Cu = (e) => e.__isSuspense;
function kd(e, t) {
  t && t.pendingBranch
    ? te(e)
      ? t.effects.push(...e)
      : t.effects.push(e)
    : Ff(e);
}
const pe = Symbol.for("v-fgt"),
  Ni = Symbol.for("v-txt"),
  Re = Symbol.for("v-cmt"),
  Br = Symbol.for("v-stc"),
  hr = [];
let nt = null;
function F(e = !1) {
  hr.push((nt = e ? null : []));
}
function Sd() {
  (hr.pop(), (nt = hr[hr.length - 1] || null));
}
let br = 1;
function ai(e, t = !1) {
  ((br += e), e < 0 && nt && t && (nt.hasOnce = !0));
}
function Eu(e) {
  return (
    (e.dynamicChildren = br > 0 ? nt || In : null),
    Sd(),
    br > 0 && nt && nt.push(e),
    e
  );
}
function U(e, t, n, r, i, o) {
  return Eu(_(e, t, n, r, i, o, !0));
}
function de(e, t, n, r, i) {
  return Eu(oe(e, t, n, r, i, !0));
}
function wr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function pn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Tu = ({ key: e }) => e ?? null,
  Wr = ({ ref: e, ref_key: t, ref_for: n }) => (
    typeof e == "number" && (e = "" + e),
    e != null
      ? Ee(e) || De(e) || se(e)
        ? { i: Pe, r: e, k: t, f: !!n }
        : e
      : null
  );
function _(
  e,
  t = null,
  n = null,
  r = 0,
  i = null,
  o = e === pe ? 0 : 1,
  s = !1,
  a = !1,
) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Tu(t),
    ref: t && Wr(t),
    scopeId: Ql,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: o,
    patchFlag: r,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: Pe,
  };
  return (
    a
      ? (cs(l, n), o & 128 && e.normalize(l))
      : n && (l.shapeFlag |= Ee(n) ? 8 : 16),
    br > 0 &&
      !s &&
      nt &&
      (l.patchFlag > 0 || o & 6) &&
      l.patchFlag !== 32 &&
      nt.push(l),
    l
  );
}
const oe = _d;
function _d(e, t = null, n = null, r = 0, i = null, o = !1) {
  if (((!e || e === ou) && (e = Re), wr(e))) {
    const a = rn(e, t, !0);
    return (
      n && cs(a, n),
      br > 0 &&
        !o &&
        nt &&
        (a.shapeFlag & 6 ? (nt[nt.indexOf(e)] = a) : nt.push(a)),
      (a.patchFlag = -2),
      a
    );
  }
  if ((Fd(e) && (e = e.__vccOpts), t)) {
    t = xd(t);
    let { class: a, style: l } = t;
    (a && !Ee(a) && (t.class = qe(a)),
      ke(l) && (ns(l) && !te(l) && (l = Ve({}, l)), (t.style = bn(l))));
  }
  const s = Ee(e) ? 1 : Cu(e) ? 128 : Wl(e) ? 64 : ke(e) ? 4 : se(e) ? 2 : 0;
  return _(e, t, n, r, i, s, o, !0);
}
function xd(e) {
  return e ? (ns(e) || mu(e) ? Ve({}, e) : e) : null;
}
function rn(e, t, n = !1, r = !1) {
  const { props: i, ref: o, patchFlag: s, children: a, transition: l } = e,
    u = t ? gt(i || {}, t) : i,
    c = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: e.type,
      props: u,
      key: u && Tu(u),
      ref:
        t && t.ref
          ? n && o
            ? te(o)
              ? o.concat(Wr(t))
              : [o, Wr(t)]
            : Wr(t)
          : o,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: a,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      patchFlag: t && e.type !== pe ? (s === -1 ? 16 : s | 16) : s,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: l,
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && rn(e.ssContent),
      ssFallback: e.ssFallback && rn(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce,
    };
  return (l && r && _n(c, l.clone(c)), c);
}
function be(e = " ", t = 0) {
  return oe(Ni, null, e, t);
}
function lt(e, t) {
  const n = oe(Br, null, e);
  return ((n.staticCount = t), n);
}
function Ce(e = "", t = !1) {
  return t ? (F(), de(Re, null, e)) : oe(Re, null, e);
}
function Ct(e) {
  return e == null || typeof e == "boolean"
    ? oe(Re)
    : te(e)
      ? oe(pe, null, e.slice())
      : wr(e)
        ? Gt(e)
        : oe(Ni, null, String(e));
}
function Gt(e) {
  return (e.el === null && e.patchFlag !== -1) || e.memo ? e : rn(e);
}
function cs(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null) t = null;
  else if (te(t)) n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), cs(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !mu(t)
        ? (t._ctx = Pe)
        : i === 3 &&
          Pe &&
          (Pe.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)));
    }
  else
    se(t)
      ? ((t = { default: t, _ctx: Pe }), (n = 32))
      : ((t = String(t)), r & 64 ? ((n = 16), (t = [be(t)])) : (n = 8));
  ((e.children = t), (e.shapeFlag |= n));
}
function gt(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const i in r)
      if (i === "class")
        t.class !== r.class && (t.class = qe([t.class, r.class]));
      else if (i === "style") t.style = bn([t.style, r.style]);
      else if (_i(i)) {
        const o = t[i],
          s = r[i];
        s &&
          o !== s &&
          !(te(o) && o.includes(s)) &&
          (t[i] = o ? [].concat(o, s) : s);
      } else i !== "" && (t[i] = r[i]);
  }
  return t;
}
function _t(e, t, n, r = null) {
  mt(e, t, 7, [n, r]);
}
const Md = du();
let Cd = 0;
function Ed(e, t, n) {
  const r = e.type,
    i = (t ? t.appContext : e.appContext) || Md,
    o = {
      uid: Cd++,
      vnode: e,
      type: r,
      parent: t,
      appContext: i,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      job: null,
      scope: new ef(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: t ? t.provides : Object.create(i.provides),
      ids: t ? t.ids : ["", 0, 0],
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: yu(r, i),
      emitsOptions: Mu(r, i),
      emit: null,
      emitted: null,
      propsDefaults: we,
      inheritAttrs: r.inheritAttrs,
      ctx: we,
      data: we,
      props: we,
      attrs: we,
      slots: we,
      refs: we,
      setupState: we,
      setupContext: null,
      suspense: n,
      suspenseId: n ? n.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
    };
  return (
    (o.ctx = { _: o }),
    (o.root = t ? t.root : o),
    (o.emit = pd.bind(null, o)),
    e.ce && e.ce(o),
    o
  );
}
let $e = null;
const Or = () => $e || Pe;
let li, xo;
{
  const e = Ei(),
    t = (n, r) => {
      let i;
      return (
        (i = e[n]) || (i = e[n] = []),
        i.push(r),
        (o) => {
          i.length > 1 ? i.forEach((s) => s(o)) : i[0](o);
        }
      );
    };
  ((li = t("__VUE_INSTANCE_SETTERS__", (n) => ($e = n))),
    (xo = t("__VUE_SSR_SETTERS__", (n) => (Un = n))));
}
const Dr = (e) => {
    const t = $e;
    return (
      li(e),
      e.scope.on(),
      () => {
        (e.scope.off(), li(t));
      }
    );
  },
  Js = () => {
    ($e && $e.scope.off(), li(null));
  };
function Ou(e) {
  return e.vnode.shapeFlag & 4;
}
let Un = !1;
function Td(e, t = !1, n = !1) {
  t && xo(t);
  const { props: r, children: i } = e.vnode,
    o = Ou(e);
  (td(e, r, o, t), od(e, i, n || t));
  const s = o ? Od(e, t) : void 0;
  return (t && xo(!1), s);
}
function Od(e, t) {
  const n = e.type;
  ((e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, Wf)));
  const { setup: r } = n;
  if (r) {
    Rt();
    const i = (e.setupContext = r.length > 1 ? Vd(e) : null),
      o = Dr(e),
      s = Cr(r, e, 0, [e.props, i]),
      a = vl(s);
    if ((At(), o(), (a || e.sp) && !An(e) && os(e), a)) {
      if ((s.then(Js, Js), t))
        return s
          .then((l) => {
            Zs(e, l);
          })
          .catch((l) => {
            Er(l, e, 0);
          });
      e.asyncDep = s;
    } else Zs(e, s);
  } else Du(e);
}
function Zs(e, t, n) {
  (se(t)
    ? e.type.__ssrInlineRender
      ? (e.ssrRender = t)
      : (e.render = t)
    : ke(t) && (e.setupState = Ll(t)),
    Du(e));
}
function Du(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || Et);
  {
    const i = Dr(e);
    Rt();
    try {
      Uf(e);
    } finally {
      (At(), i());
    }
  }
}
const Dd = {
  get(e, t) {
    return (He(e, "get", ""), e[t]);
  },
};
function Vd(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Dd),
    slots: e.slots,
    emit: e.emit,
    expose: t,
  };
}
function Fi(e) {
  return e.exposed
    ? e.exposeProxy ||
        (e.exposeProxy = new Proxy(Ll(zl(e.exposed)), {
          get(t, n) {
            if (n in t) return t[n];
            if (n in dr) return dr[n](e);
          },
          has(t, n) {
            return n in t || n in dr;
          },
        }))
    : e.proxy;
}
function Nd(e, t = !0) {
  return se(e) ? e.displayName || e.name : e.name || (t && e.__name);
}
function Fd(e) {
  return se(e) && "__vccOpts" in e;
}
const le = (e, t) => Tf(e, t, Un);
function ht(e, t, n) {
  const r = (o, s, a) => {
      ai(-1);
      try {
        return oe(o, s, a);
      } finally {
        ai(1);
      }
    },
    i = arguments.length;
  return i === 2
    ? ke(t) && !te(t)
      ? wr(t)
        ? r(e, null, [t])
        : r(e, t)
      : r(e, null, t)
    : (i > 3
        ? (n = Array.prototype.slice.call(arguments, 2))
        : i === 3 && wr(n) && (n = [n]),
      r(e, t, n));
}
const $d = "3.5.21";
/**
* @vue/runtime-dom v3.5.21

* @license MIT
**/ let Mo;
const ea = typeof window < "u" && window.trustedTypes;
if (ea)
  try {
    Mo = ea.createPolicy("vue", { createHTML: (e) => e });
  } catch {}
const Vu = Mo ? (e) => Mo.createHTML(e) : (e) => e,
  Pd = "http://www.w3.org/2000/svg",
  zd = "http://www.w3.org/1998/Math/MathML",
  Pt = typeof document < "u" ? document : null,
  ta = Pt && Pt.createElement("template"),
  Id = {
    insert: (e, t, n) => {
      t.insertBefore(e, n || null);
    },
    remove: (e) => {
      const t = e.parentNode;
      t && t.removeChild(e);
    },
    createElement: (e, t, n, r) => {
      const i =
        t === "svg"
          ? Pt.createElementNS(Pd, e)
          : t === "mathml"
            ? Pt.createElementNS(zd, e)
            : n
              ? Pt.createElement(e, { is: n })
              : Pt.createElement(e);
      return (
        e === "select" &&
          r &&
          r.multiple != null &&
          i.setAttribute("multiple", r.multiple),
        i
      );
    },
    createText: (e) => Pt.createTextNode(e),
    createComment: (e) => Pt.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t;
    },
    setElementText: (e, t) => {
      e.textContent = t;
    },
    parentNode: (e) => e.parentNode,
    nextSibling: (e) => e.nextSibling,
    querySelector: (e) => Pt.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, "");
    },
    insertStaticContent(e, t, n, r, i, o) {
      const s = n ? n.previousSibling : t.lastChild;
      if (i && (i === o || i.nextSibling))
        for (
          ;
          t.insertBefore(i.cloneNode(!0), n),
            !(i === o || !(i = i.nextSibling));
        );
      else {
        ta.innerHTML = Vu(
          r === "svg"
            ? `<svg>${e}</svg>`
            : r === "mathml"
              ? `<math>${e}</math>`
              : e,
        );
        const a = ta.content;
        if (r === "svg" || r === "mathml") {
          const l = a.firstChild;
          for (; l.firstChild; ) a.appendChild(l.firstChild);
          a.removeChild(l);
        }
        t.insertBefore(a, n);
      }
      return [
        s ? s.nextSibling : t.firstChild,
        n ? n.previousSibling : t.lastChild,
      ];
    },
  },
  Bt = "transition",
  er = "animation",
  Yn = Symbol("_vtc"),
  Nu = {
    name: String,
    type: String,
    css: { type: Boolean, default: !0 },
    duration: [String, Number, Object],
    enterFromClass: String,
    enterActiveClass: String,
    enterToClass: String,
    appearFromClass: String,
    appearActiveClass: String,
    appearToClass: String,
    leaveFromClass: String,
    leaveActiveClass: String,
    leaveToClass: String,
  },
  Fu = Ve({}, Gl, Nu),
  Ld = (e) => ((e.displayName = "Transition"), (e.props = Fu), e),
  fs = Ld((e, { slots: t }) => ht(If, $u(e), t)),
  dn = (e, t = []) => {
    te(e) ? e.forEach((n) => n(...t)) : e && e(...t);
  },
  na = (e) => (e ? (te(e) ? e.some((t) => t.length > 1) : e.length > 1) : !1);
function $u(e) {
  const t = {};
  for (const b in e) b in Nu || (t[b] = e[b]);
  if (e.css === !1) return t;
  const {
      name: n = "v",
      type: r,
      duration: i,
      enterFromClass: o = `${n}-enter-from`,
      enterActiveClass: s = `${n}-enter-active`,
      enterToClass: a = `${n}-enter-to`,
      appearFromClass: l = o,
      appearActiveClass: u = s,
      appearToClass: c = a,
      leaveFromClass: f = `${n}-leave-from`,
      leaveActiveClass: d = `${n}-leave-active`,
      leaveToClass: v = `${n}-leave-to`,
    } = e,
    y = Hd(i),
    m = y && y[0],
    x = y && y[1],
    {
      onBeforeEnter: T,
      onEnter: D,
      onEnterCancelled: N,
      onLeave: C,
      onLeaveCancelled: $,
      onBeforeAppear: g = T,
      onAppear: E = D,
      onAppearCancelled: k = N,
    } = t,
    S = (b, O, Y, B) => {
      ((b._enterCancelled = B), Ut(b, O ? c : a), Ut(b, O ? u : s), Y && Y());
    },
    V = (b, O) => {
      ((b._isLeaving = !1), Ut(b, f), Ut(b, v), Ut(b, d), O && O());
    },
    w = (b) => (O, Y) => {
      const B = b ? E : D,
        W = () => S(O, b, Y);
      (dn(B, [O, W]),
        ra(() => {
          (Ut(O, b ? l : o), xt(O, b ? c : a), na(B) || ia(O, r, m, W));
        }));
    };
  return Ve(t, {
    onBeforeEnter(b) {
      (dn(T, [b]), xt(b, o), xt(b, s));
    },
    onBeforeAppear(b) {
      (dn(g, [b]), xt(b, l), xt(b, u));
    },
    onEnter: w(!1),
    onAppear: w(!0),
    onLeave(b, O) {
      b._isLeaving = !0;
      const Y = () => V(b, O);
      (xt(b, f),
        b._enterCancelled ? (xt(b, d), Co()) : (Co(), xt(b, d)),
        ra(() => {
          b._isLeaving && (Ut(b, f), xt(b, v), na(C) || ia(b, r, x, Y));
        }),
        dn(C, [b, Y]));
    },
    onEnterCancelled(b) {
      (S(b, !1, void 0, !0), dn(N, [b]));
    },
    onAppearCancelled(b) {
      (S(b, !0, void 0, !0), dn(k, [b]));
    },
    onLeaveCancelled(b) {
      (V(b), dn($, [b]));
    },
  });
}
function Hd(e) {
  if (e == null) return null;
  if (ke(e)) return [Ji(e.enter), Ji(e.leave)];
  {
    const t = Ji(e);
    return [t, t];
  }
}
function Ji(e) {
  return Bc(e);
}
function xt(e, t) {
  (t.split(/\s+/).forEach((n) => n && e.classList.add(n)),
    (e[Yn] || (e[Yn] = new Set())).add(t));
}
function Ut(e, t) {
  t.split(/\s+/).forEach((r) => r && e.classList.remove(r));
  const n = e[Yn];
  n && (n.delete(t), n.size || (e[Yn] = void 0));
}
function ra(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Rd = 0;
function ia(e, t, n, r) {
  const i = (e._endId = ++Rd),
    o = () => {
      i === e._endId && r();
    };
  if (n != null) return setTimeout(o, n);
  const { type: s, timeout: a, propCount: l } = Pu(e, t);
  if (!s) return r();
  const u = s + "end";
  let c = 0;
  const f = () => {
      (e.removeEventListener(u, d), o());
    },
    d = (v) => {
      v.target === e && ++c >= l && f();
    };
  (setTimeout(() => {
    c < l && f();
  }, a + 1),
    e.addEventListener(u, d));
}
function Pu(e, t) {
  const n = window.getComputedStyle(e),
    r = (y) => (n[y] || "").split(", "),
    i = r(`${Bt}Delay`),
    o = r(`${Bt}Duration`),
    s = oa(i, o),
    a = r(`${er}Delay`),
    l = r(`${er}Duration`),
    u = oa(a, l);
  let c = null,
    f = 0,
    d = 0;
  t === Bt
    ? s > 0 && ((c = Bt), (f = s), (d = o.length))
    : t === er
      ? u > 0 && ((c = er), (f = u), (d = l.length))
      : ((f = Math.max(s, u)),
        (c = f > 0 ? (s > u ? Bt : er) : null),
        (d = c ? (c === Bt ? o.length : l.length) : 0));
  const v =
    c === Bt &&
    /\b(?:transform|all)(?:,|$)/.test(r(`${Bt}Property`).toString());
  return { type: c, timeout: f, propCount: d, hasTransform: v };
}
function oa(e, t) {
  for (; e.length < t.length; ) e = e.concat(e);
  return Math.max(...t.map((n, r) => sa(n) + sa(e[r])));
}
function sa(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Co() {
  return document.body.offsetHeight;
}
function Ad(e, t, n) {
  const r = e[Yn];
  (r && (t = (t ? [t, ...r] : [...r]).join(" ")),
    t == null
      ? e.removeAttribute("class")
      : n
        ? e.setAttribute("class", t)
        : (e.className = t));
}
const aa = Symbol("_vod"),
  qd = Symbol("_vsh"),
  Qd = Symbol(""),
  jd = /(?:^|;)\s*display\s*:/;
function Bd(e, t, n) {
  const r = e.style,
    i = Ee(n);
  let o = !1;
  if (n && !i) {
    if (t)
      if (Ee(t))
        for (const s of t.split(";")) {
          const a = s.slice(0, s.indexOf(":")).trim();
          n[a] == null && Ur(r, a, "");
        }
      else for (const s in t) n[s] == null && Ur(r, s, "");
    for (const s in n) (s === "display" && (o = !0), Ur(r, s, n[s]));
  } else if (i) {
    if (t !== n) {
      const s = r[Qd];
      (s && (n += ";" + s), (r.cssText = n), (o = jd.test(n)));
    }
  } else t && e.removeAttribute("style");
  aa in e && ((e[aa] = o ? r.display : ""), e[qd] && (r.display = "none"));
}
const la = /\s*!important$/;
function Ur(e, t, n) {
  if (te(n)) n.forEach((r) => Ur(e, t, r));
  else if ((n == null && (n = ""), t.startsWith("--"))) e.setProperty(t, n);
  else {
    const r = Wd(e, t);
    la.test(n)
      ? e.setProperty(En(r), n.replace(la, ""), "important")
      : (e[r] = n);
  }
}
const ua = ["Webkit", "Moz", "ms"],
  Zi = {};
function Wd(e, t) {
  const n = Zi[t];
  if (n) return n;
  let r = at(t);
  if (r !== "filter" && r in e) return (Zi[t] = r);
  r = Ci(r);
  for (let i = 0; i < ua.length; i++) {
    const o = ua[i] + r;
    if (o in e) return (Zi[t] = o);
  }
  return t;
}
const ca = "http://www.w3.org/1999/xlink";
function fa(e, t, n, r, i, o = Xc(t)) {
  r && t.startsWith("xlink:")
    ? n == null
      ? e.removeAttributeNS(ca, t.slice(6, t.length))
      : e.setAttributeNS(ca, t, n)
    : n == null || (o && !yl(n))
      ? e.removeAttribute(t)
      : e.setAttribute(t, o ? "" : pt(n) ? String(n) : n);
}
function da(e, t, n, r, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Vu(n) : n);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && !o.includes("-")) {
    const a = o === "OPTION" ? e.getAttribute("value") || "" : e.value,
      l = n == null ? (e.type === "checkbox" ? "on" : "") : String(n);
    ((a !== l || !("_value" in e)) && (e.value = l),
      n == null && e.removeAttribute(t),
      (e._value = n));
    return;
  }
  let s = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean"
      ? (n = yl(n))
      : n == null && a === "string"
        ? ((n = ""), (s = !0))
        : a === "number" && ((n = 0), (s = !0));
  }
  try {
    e[t] = n;
  } catch {}
  s && e.removeAttribute(i || t);
}
function mn(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Ud(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const ha = Symbol("_vei");
function Yd(e, t, n, r, i = null) {
  const o = e[ha] || (e[ha] = {}),
    s = o[t];
  if (r && s) s.value = r;
  else {
    const [a, l] = Kd(t);
    if (r) {
      const u = (o[t] = Jd(r, i));
      mn(e, a, u, l);
    } else s && (Ud(e, a, s, l), (o[t] = void 0));
  }
}
const va = /(?:Once|Passive|Capture)$/;
function Kd(e) {
  let t;
  if (va.test(e)) {
    t = {};
    let r;
    for (; (r = e.match(va)); )
      ((e = e.slice(0, e.length - r[0].length)), (t[r[0].toLowerCase()] = !0));
  }
  return [e[2] === ":" ? e.slice(3) : En(e.slice(2)), t];
}
let eo = 0;
const Gd = Promise.resolve(),
  Xd = () => eo || (Gd.then(() => (eo = 0)), (eo = Date.now()));
function Jd(e, t) {
  const n = (r) => {
    if (!r._vts) r._vts = Date.now();
    else if (r._vts <= n.attached) return;
    mt(Zd(r, n.value), t, 5, [r]);
  };
  return ((n.value = e), (n.attached = Xd()), n);
}
function Zd(e, t) {
  if (te(t)) {
    const n = e.stopImmediatePropagation;
    return (
      (e.stopImmediatePropagation = () => {
        (n.call(e), (e._stopped = !0));
      }),
      t.map((r) => (i) => !i._stopped && r && r(i))
    );
  } else return t;
}
const pa = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    e.charCodeAt(2) > 96 &&
    e.charCodeAt(2) < 123,
  eh = (e, t, n, r, i, o) => {
    const s = i === "svg";
    t === "class"
      ? Ad(e, r, s)
      : t === "style"
        ? Bd(e, n, r)
        : _i(t)
          ? Bo(t) || Yd(e, t, n, r, o)
          : (
                t[0] === "."
                  ? ((t = t.slice(1)), !0)
                  : t[0] === "^"
                    ? ((t = t.slice(1)), !1)
                    : th(e, t, r, s)
              )
            ? (da(e, t, r),
              !e.tagName.includes("-") &&
                (t === "value" || t === "checked" || t === "selected") &&
                fa(e, t, r, s, o, t !== "value"))
            : e._isVueCE && (/[A-Z]/.test(t) || !Ee(r))
              ? da(e, at(t), r, o, t)
              : (t === "true-value"
                  ? (e._trueValue = r)
                  : t === "false-value" && (e._falseValue = r),
                fa(e, t, r, s));
  };
function th(e, t, n, r) {
  if (r)
    return !!(
      t === "innerHTML" ||
      t === "textContent" ||
      (t in e && pa(t) && se(n))
    );
  if (
    t === "spellcheck" ||
    t === "draggable" ||
    t === "translate" ||
    t === "autocorrect" ||
    t === "form" ||
    (t === "list" && e.tagName === "INPUT") ||
    (t === "type" && e.tagName === "TEXTAREA")
  )
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return pa(t) && Ee(n) ? !1 : t in e;
}
const zu = new WeakMap(),
  Iu = new WeakMap(),
  ui = Symbol("_moveCb"),
  ma = Symbol("_enterCb"),
  nh = (e) => (delete e.props.mode, e),
  rh = nh({
    name: "TransitionGroup",
    props: Ve({}, Fu, { tag: String, moveClass: String }),
    setup(e, { slots: t }) {
      const n = Or(),
        r = Kl();
      let i, o;
      return (
        nu(() => {
          if (!i.length) return;
          const s = e.moveClass || `${e.name || "v"}-move`;
          if (!ah(i[0].el, n.vnode.el, s)) {
            i = [];
            return;
          }
          (i.forEach(ih), i.forEach(oh));
          const a = i.filter(sh);
          (Co(),
            a.forEach((l) => {
              const u = l.el,
                c = u.style;
              (xt(u, s),
                (c.transform = c.webkitTransform = c.transitionDuration = ""));
              const f = (u[ui] = (d) => {
                (d && d.target !== u) ||
                  ((!d || d.propertyName.endsWith("transform")) &&
                    (u.removeEventListener("transitionend", f),
                    (u[ui] = null),
                    Ut(u, s)));
              });
              u.addEventListener("transitionend", f);
            }),
            (i = []));
        }),
        () => {
          const s = he(e),
            a = $u(s);
          let l = s.tag || pe;
          if (((i = []), o))
            for (let u = 0; u < o.length; u++) {
              const c = o[u];
              c.el &&
                c.el instanceof Element &&
                (i.push(c),
                _n(c, yr(c, a, r, n)),
                zu.set(c, c.el.getBoundingClientRect()));
            }
          o = t.default ? is(t.default()) : [];
          for (let u = 0; u < o.length; u++) {
            const c = o[u];
            c.key != null && _n(c, yr(c, a, r, n));
          }
          return oe(l, null, o);
        }
      );
    },
  }),
  Lu = rh;
function ih(e) {
  const t = e.el;
  (t[ui] && t[ui](), t[ma] && t[ma]());
}
function oh(e) {
  Iu.set(e, e.el.getBoundingClientRect());
}
function sh(e) {
  const t = zu.get(e),
    n = Iu.get(e),
    r = t.left - n.left,
    i = t.top - n.top;
  if (r || i) {
    const o = e.el.style;
    return (
      (o.transform = o.webkitTransform = `translate(${r}px,${i}px)`),
      (o.transitionDuration = "0s"),
      e
    );
  }
}
function ah(e, t, n) {
  const r = e.cloneNode(),
    i = e[Yn];
  (i &&
    i.forEach((a) => {
      a.split(/\s+/).forEach((l) => l && r.classList.remove(l));
    }),
    n.split(/\s+/).forEach((a) => a && r.classList.add(a)),
    (r.style.display = "none"));
  const o = t.nodeType === 1 ? t : t.parentNode;
  o.appendChild(r);
  const { hasTransform: s } = Pu(r);
  return (o.removeChild(r), s);
}
const ci = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return te(t) ? (n) => Qr(t, n) : t;
};
function lh(e) {
  e.target.composing = !0;
}
function ga(e) {
  const t = e.target;
  t.composing && ((t.composing = !1), t.dispatchEvent(new Event("input")));
}
const qn = Symbol("_assign"),
  uh = {
    created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
      e[qn] = ci(i);
      const o = r || (i.props && i.props.type === "number");
      (mn(e, t ? "change" : "input", (s) => {
        if (s.target.composing) return;
        let a = e.value;
        (n && (a = a.trim()), o && (a = Zr(a)), e[qn](a));
      }),
        n &&
          mn(e, "change", () => {
            e.value = e.value.trim();
          }),
        t ||
          (mn(e, "compositionstart", lh),
          mn(e, "compositionend", ga),
          mn(e, "change", ga)));
    },
    mounted(e, { value: t }) {
      e.value = t ?? "";
    },
    beforeUpdate(
      e,
      { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: o } },
      s,
    ) {
      if (((e[qn] = ci(s)), e.composing)) return;
      const a =
          (o || e.type === "number") && !/^0\d/.test(e.value)
            ? Zr(e.value)
            : e.value,
        l = t ?? "";
      a !== l &&
        ((document.activeElement === e &&
          e.type !== "range" &&
          ((r && t === n) || (i && e.value.trim() === l))) ||
          (e.value = l));
    },
  },
  ch = {
    deep: !0,
    created(e, { value: t, modifiers: { number: n } }, r) {
      const i = xi(t);
      (mn(e, "change", () => {
        const o = Array.prototype.filter
          .call(e.options, (s) => s.selected)
          .map((s) => (n ? Zr(fi(s)) : fi(s)));
        (e[qn](e.multiple ? (i ? new Set(o) : o) : o[0]),
          (e._assigning = !0),
          Zt(() => {
            e._assigning = !1;
          }));
      }),
        (e[qn] = ci(r)));
    },
    mounted(e, { value: t }) {
      ya(e, t);
    },
    beforeUpdate(e, t, n) {
      e[qn] = ci(n);
    },
    updated(e, { value: t }) {
      e._assigning || ya(e, t);
    },
  };
function ya(e, t) {
  const n = e.multiple,
    r = te(t);
  if (!(n && !r && !xi(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const s = e.options[i],
        a = fi(s);
      if (n)
        if (r) {
          const l = typeof a;
          l === "string" || l === "number"
            ? (s.selected = t.some((u) => String(u) === String(a)))
            : (s.selected = Zc(t, a) > -1);
        } else s.selected = t.has(a);
      else if (Ti(fi(s), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function fi(e) {
  return "_value" in e ? e._value : e.value;
}
const fh = ["ctrl", "shift", "alt", "meta"],
  dh = {
    stop: (e) => e.stopPropagation(),
    prevent: (e) => e.preventDefault(),
    self: (e) => e.target !== e.currentTarget,
    ctrl: (e) => !e.ctrlKey,
    shift: (e) => !e.shiftKey,
    alt: (e) => !e.altKey,
    meta: (e) => !e.metaKey,
    left: (e) => "button" in e && e.button !== 0,
    middle: (e) => "button" in e && e.button !== 1,
    right: (e) => "button" in e && e.button !== 2,
    exact: (e, t) => fh.some((n) => e[`${n}Key`] && !t.includes(n)),
  },
  Yr = (e, t) => {
    const n = e._withMods || (e._withMods = {}),
      r = t.join(".");
    return (
      n[r] ||
      (n[r] = (i, ...o) => {
        for (let s = 0; s < t.length; s++) {
          const a = dh[t[s]];
          if (a && a(i, t)) return;
        }
        return e(i, ...o);
      })
    );
  },
  hh = Ve({ patchProp: eh }, Id);
let ba;
function vh() {
  return ba || (ba = ad(hh));
}
const ph = (...e) => {
  const t = vh().createApp(...e),
    { mount: n } = t;
  return (
    (t.mount = (r) => {
      const i = gh(r);
      if (!i) return;
      const o = t._component;
      (!se(o) && !o.render && !o.template && (o.template = i.innerHTML),
        i.nodeType === 1 && (i.textContent = ""));
      const s = n(i, !1, mh(i));
      return (
        i instanceof Element &&
          (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")),
        s
      );
    }),
    t
  );
};
function mh(e) {
  if (e instanceof SVGElement) return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function gh(e) {
  return Ee(e) ? document.querySelector(e) : e;
}
function yh(e) {
  if (!e.defaultPrevented && !(e.button !== void 0 && e.button !== 0))
    return (e.preventDefault && e.preventDefault(), !0);
}
function bh(e) {
  const t = an(),
    n = le(() => t.resolve(Wn(e)));
  function r() {
    t.push(Wn(e));
  }
  return { href: n, navigate: r };
}
const wh = Se({
  name: "BasedLink",
  props: {
    to: { type: [Object, String], required: !0 },
    preventNavigation: { type: Boolean, default: !1 },
  },
  emits: ["click"],
  setup(e, { slots: t, attrs: n, emit: r }) {
    if (typeof e.to == "string") {
      const s = e.to,
        a = (l) => {
          (e.preventNavigation && l.preventDefault(), r("click", l));
        };
      return () => {
        const l = t.default && t.default();
        return ht("a", { href: s, onClick: a, target: "_blank", ...n }, l);
      };
    }
    const i = Xe(bh(e.to)),
      o = (s) => {
        (yh(s) && !e.preventNavigation && i.navigate(), r("click", s));
      };
    return () => {
      const s = t.default && t.default(i);
      return ht("a", { href: i.href, onClick: o, ...n }, s);
    };
  },
});
var $i = function () {
    return typeof document < "u" && typeof window < "u";
  },
  kh = function (t, n) {
    return new Promise(function (r, i) {
      var o = document.head || document.getElementsByTagName("head")[0],
        s = document.createElement("script");
      if (((s.async = !0), (s.src = t), (s.charset = "utf-8"), n)) {
        var a = document.createElement("link");
        ((a.href = n), (a.rel = "preconnect"), o.appendChild(a));
      }
      (o.appendChild(s), (s.onload = r), (s.onerror = i));
    });
  },
  Sh = function () {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
      n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    Object.keys(n).forEach(function (r) {
      t[r] = n[r];
    });
  },
  Hu = Xe({
    property: null,
    isEnabled: !0,
    disableScriptLoader: !1,
    useDebugger: !1,
    globalObjectName: "gtag",
    dataLayerName: "dataLayer",
    resourceURL: "https://www.googletagmanager.com/gtag/js",
    preconnectOrigin: "https://www.googletagmanager.com",
    customResource: null,
    appName: null,
    appId: null,
    appVersion: null,
  }),
  sn = function () {
    return xf(Hu);
  },
  Ru = le(function () {
    var e = sn(),
      t = e.property;
    if (t.value)
      return Array.isArray(t.value)
        ? t.value.find(function (n) {
            return n.default === !0;
          }) || t.value[0]
        : t.value;
  }),
  _h = le(function () {
    var e = sn(),
      t = e.property;
    return !!(t.value && t.value.id !== null);
  }),
  kr = le(function () {
    var e = sn(),
      t = e.property;
    return Array.isArray(t.value) ? t.value : [t.value];
  }),
  xh = le(function () {
    var e = sn(),
      t = e.isEnabled,
      n = Ru.value;
    return !!(n && n.id && t.value);
  }),
  Vr = function () {
    var e;
    if ($i()) {
      for (
        var t = sn(),
          n = t.globalObjectName,
          r = t.useDebugger,
          i = arguments.length,
          o = new Array(i),
          s = 0;
        s < i;
        s++
      )
        o[s] = arguments[s];
      (r.value && console.warn("[vue-gtag] Debugger:", o),
        (e = window)[n.value].apply(e, o));
    }
  },
  ds = function () {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
      t[n] = arguments[n];
    kr.value.forEach(function (r) {
      Vr.apply(void 0, ["config", r.id].concat(t));
    });
  },
  Mh = function (e) {
    ds({ custom_map: e });
  },
  Ch = function () {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
    $i() &&
      kr.value.forEach(function (t) {
        window["ga-disable-".concat(t.id)] = e;
      });
  },
  Tn = function (e) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      n = Object.assign({}, t);
    (!n.send_to &&
      kr.value.length > 1 &&
      (n.send_to = kr.value.map(function (r) {
        return r.id;
      })),
      Vr("event", e, n));
  },
  Eh = function () {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
      t[n] = arguments[n];
    Tn.apply(void 0, ["exception"].concat(t));
  },
  Th = function () {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
      t[n] = arguments[n];
    ds.apply(void 0, ["linker"].concat(t));
  },
  Oh = function (e) {
    var t = {};
    (typeof e == "string"
      ? (t = { page_path: e, page_location: window.location.href })
      : (t = e),
      typeof t.send_page_view > "u" && (t.send_page_view = !0),
      Tn("page_view", t));
  },
  Dh = function () {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
      t[n] = arguments[n];
    Tn.apply(void 0, ["purchase"].concat(t));
  },
  Vh = function () {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
      t[n] = arguments[n];
    Tn.apply(void 0, ["refund"].concat(t));
  },
  Nh = function () {
    for (
      var e = sn(),
        t = e.appName,
        n = e.appId,
        r = e.appVersion,
        i = arguments.length,
        o = new Array(i),
        s = 0;
      s < i;
      s++
    )
      o[s] = arguments[s];
    var a = o[0],
      l = {};
    (typeof a == "string" ? (l = { screen_name: a }) : (l = a),
      l.app_name == null && t.value != null && (l.app_name = t.value),
      l.app_id == null && n.value != null && (l.app_id = n.value),
      l.app_version == null && r.value != null && (l.app_version = r.value),
      Tn("screen_view", l));
  },
  Fh = function () {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
      t[n] = arguments[n];
    Vr.apply(void 0, ["set"].concat(t));
  },
  $h = function () {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
      t[n] = arguments[n];
    Tn.apply(void 0, ["timing_complete"].concat(t));
  },
  Au = Object.freeze({
    __proto__: null,
    config: ds,
    customMap: Mh,
    disable: Ch,
    event: Tn,
    exception: Eh,
    linker: Th,
    pageview: Oh,
    purchase: Dh,
    query: Vr,
    refund: Vh,
    screenview: Nh,
    set: Fh,
    time: $h,
  }),
  wa = J(!1),
  ka = J(!1),
  Ph = function () {
    var t = sn(),
      n = t.disableScriptLoader,
      r = t.preconnectOrigin,
      i = t.resourceURL,
      o = t.dataLayerName;
    if (!(!$i() || !_h.value || ka.value)) {
      if (
        ((ka.value = !0),
        kr.value.forEach(function (a) {
          var l = Object.assign({ send_page_view: !1 }, a.params);
          Vr("config", a.id, l);
        }),
        n.value)
      ) {
        wa.value = !0;
        return;
      }
      var s = ""
        .concat(i.value, "?id=")
        .concat(Ru.value.id, "&l=")
        .concat(o.value);
      kh(s, r.value).then(function () {
        wa.value = !0;
      });
    }
  },
  zh = function () {
    Ue(
      function () {
        return xh.value;
      },
      function (t) {
        return t && Ph();
      },
      { immediate: !0 },
    );
  },
  Ih = function () {
    if ($i()) {
      var e = sn(),
        t = e.globalObjectName,
        n = e.dataLayerName;
      (window[t.value] == null &&
        ((window[n.value] = window[n.value] || []),
        (window[t.value] = function () {
          window[n.value].push(arguments);
        })),
        window[t.value]("js", new Date()));
    }
  },
  Pi = function () {
    return Au;
  };
Xe({ template: null, useScreenview: !1, skipSamePath: !0 });
var Lh = {
  install: function (t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    (Sh(Hu, n), Ih(), zh(), (t.config.globalProperties.$gtag = Au));
  },
};
function Hh(e) {
  const { set: t, pageview: n } = Pi(),
    r = e?.currentRoute.value.views;
  let i = "home";
  (r && r.length && (i = r[r.length - 1].name),
    t({ page_title: i }),
    n({ page_title: i }));
}
function Rh(e) {
  return function (t) {
    const { set: n, pageview: r } = Pi();
    if (e.find((o) => o.name === t.name)) {
      const o = [t.name, t.param].filter((s) => s).join(" / ");
      (n({ page_title: o }), r({ page_title: o }));
    }
  };
}
function Ah(e) {
  const { event: t } = Pi();
  t("view_item", { currency: "GBP", items: [e] });
}
function qh(e) {
  const { event: t } = Pi(),
    n = [
      {
        item_id: e.variantId,
        item_name: e.productTitle,
        item_variant: e.variantTitle,
        price: e.price,
        quantity: e.quantity,
      },
    ];
  t("add_to_cart", { currency: "GBP", items: n });
}
const Qh = {
    install(e, t) {
      if (
        (e.use(Lh, { property: { id: t.id }, useDebugger: t.debug || !1 }),
        Hh(t.router),
        t.router)
      ) {
        const { routes: n } = t.router;
        t.router.afterPush(Rh(n));
      }
    },
  },
  jh = `query Collection($handle: String!) {
  collectionByHandle(handle: $handle) {
    products(first: 50) {
      edges {
        node {
          id
          title
          handle
          productType
          images(first: 1) {
            edges {
              node {
                id
                altText
                thumbnailSmall: transformedSrc(maxWidth: 100)
                thumbnailLarge: transformedSrc(maxWidth: 500)
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                availableForSale
                priceV2 {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  }
}
`,
  Bh = {
    kind: "Document",
    definitions: [
      {
        kind: "OperationDefinition",
        operation: "query",
        name: { kind: "Name", value: "Collection" },
        variableDefinitions: [
          {
            kind: "VariableDefinition",
            variable: {
              kind: "Variable",
              name: { kind: "Name", value: "handle" },
            },
            type: {
              kind: "NonNullType",
              type: {
                kind: "NamedType",
                name: { kind: "Name", value: "String" },
              },
            },
            directives: [],
          },
        ],
        directives: [],
        selectionSet: {
          kind: "SelectionSet",
          selections: [
            {
              kind: "Field",
              name: { kind: "Name", value: "collectionByHandle" },
              arguments: [
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "handle" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "handle" },
                  },
                },
              ],
              directives: [],
              selectionSet: {
                kind: "SelectionSet",
                selections: [
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "products" },
                    arguments: [
                      {
                        kind: "Argument",
                        name: { kind: "Name", value: "first" },
                        value: { kind: "IntValue", value: "50" },
                      },
                    ],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "edges" },
                          arguments: [],
                          directives: [],
                          selectionSet: {
                            kind: "SelectionSet",
                            selections: [
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "node" },
                                arguments: [],
                                directives: [],
                                selectionSet: {
                                  kind: "SelectionSet",
                                  selections: [
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "id" },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "title" },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "handle" },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: {
                                        kind: "Name",
                                        value: "productType",
                                      },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "images" },
                                      arguments: [
                                        {
                                          kind: "Argument",
                                          name: {
                                            kind: "Name",
                                            value: "first",
                                          },
                                          value: {
                                            kind: "IntValue",
                                            value: "1",
                                          },
                                        },
                                      ],
                                      directives: [],
                                      selectionSet: {
                                        kind: "SelectionSet",
                                        selections: [
                                          {
                                            kind: "Field",
                                            name: {
                                              kind: "Name",
                                              value: "edges",
                                            },
                                            arguments: [],
                                            directives: [],
                                            selectionSet: {
                                              kind: "SelectionSet",
                                              selections: [
                                                {
                                                  kind: "Field",
                                                  name: {
                                                    kind: "Name",
                                                    value: "node",
                                                  },
                                                  arguments: [],
                                                  directives: [],
                                                  selectionSet: {
                                                    kind: "SelectionSet",
                                                    selections: [
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "id",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                      },
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "altText",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                      },
                                                      {
                                                        kind: "Field",
                                                        alias: {
                                                          kind: "Name",
                                                          value:
                                                            "thumbnailSmall",
                                                        },
                                                        name: {
                                                          kind: "Name",
                                                          value:
                                                            "transformedSrc",
                                                        },
                                                        arguments: [
                                                          {
                                                            kind: "Argument",
                                                            name: {
                                                              kind: "Name",
                                                              value: "maxWidth",
                                                            },
                                                            value: {
                                                              kind: "IntValue",
                                                              value: "100",
                                                            },
                                                          },
                                                        ],
                                                        directives: [],
                                                      },
                                                      {
                                                        kind: "Field",
                                                        alias: {
                                                          kind: "Name",
                                                          value:
                                                            "thumbnailLarge",
                                                        },
                                                        name: {
                                                          kind: "Name",
                                                          value:
                                                            "transformedSrc",
                                                        },
                                                        arguments: [
                                                          {
                                                            kind: "Argument",
                                                            name: {
                                                              kind: "Name",
                                                              value: "maxWidth",
                                                            },
                                                            value: {
                                                              kind: "IntValue",
                                                              value: "500",
                                                            },
                                                          },
                                                        ],
                                                        directives: [],
                                                      },
                                                    ],
                                                  },
                                                },
                                              ],
                                            },
                                          },
                                        ],
                                      },
                                    },
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "variants" },
                                      arguments: [
                                        {
                                          kind: "Argument",
                                          name: {
                                            kind: "Name",
                                            value: "first",
                                          },
                                          value: {
                                            kind: "IntValue",
                                            value: "10",
                                          },
                                        },
                                      ],
                                      directives: [],
                                      selectionSet: {
                                        kind: "SelectionSet",
                                        selections: [
                                          {
                                            kind: "Field",
                                            name: {
                                              kind: "Name",
                                              value: "edges",
                                            },
                                            arguments: [],
                                            directives: [],
                                            selectionSet: {
                                              kind: "SelectionSet",
                                              selections: [
                                                {
                                                  kind: "Field",
                                                  name: {
                                                    kind: "Name",
                                                    value: "node",
                                                  },
                                                  arguments: [],
                                                  directives: [],
                                                  selectionSet: {
                                                    kind: "SelectionSet",
                                                    selections: [
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "id",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                      },
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "title",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                      },
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value:
                                                            "availableForSale",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                      },
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "priceV2",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                        selectionSet: {
                                                          kind: "SelectionSet",
                                                          selections: [
                                                            {
                                                              kind: "Field",
                                                              name: {
                                                                kind: "Name",
                                                                value: "amount",
                                                              },
                                                              arguments: [],
                                                              directives: [],
                                                            },
                                                            {
                                                              kind: "Field",
                                                              name: {
                                                                kind: "Name",
                                                                value:
                                                                  "currencyCode",
                                                              },
                                                              arguments: [],
                                                              directives: [],
                                                            },
                                                          ],
                                                        },
                                                      },
                                                    ],
                                                  },
                                                },
                                              ],
                                            },
                                          },
                                        ],
                                      },
                                    },
                                  ],
                                },
                              },
                            ],
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    ],
    loc: {
      start: 0,
      end: 836,
      source: {
        name: "GraphQL request",
        locationOffset: { line: 1, column: 1 },
        body: jh,
      },
    },
  },
  Wh = `mutation cartCreate($input: CartInput!) {
  cartCreate(input: $input) {
    cart {
      id
      checkoutUrl
      lines(first: 50) {
        edges {
          node {
            id
            quantity
            merchandise {
              ... on ProductVariant {
                id
                product {
                  id
                }
              }
            }
          }
        }
      }
    }
    userErrors {
      field
      message
    }
  }
}
`,
  Uh = {
    kind: "Document",
    definitions: [
      {
        kind: "OperationDefinition",
        operation: "mutation",
        name: { kind: "Name", value: "cartCreate" },
        variableDefinitions: [
          {
            kind: "VariableDefinition",
            variable: {
              kind: "Variable",
              name: { kind: "Name", value: "input" },
            },
            type: {
              kind: "NonNullType",
              type: {
                kind: "NamedType",
                name: { kind: "Name", value: "CartInput" },
              },
            },
            directives: [],
          },
        ],
        directives: [],
        selectionSet: {
          kind: "SelectionSet",
          selections: [
            {
              kind: "Field",
              name: { kind: "Name", value: "cartCreate" },
              arguments: [
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "input" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "input" },
                  },
                },
              ],
              directives: [],
              selectionSet: {
                kind: "SelectionSet",
                selections: [
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "cart" },
                    arguments: [],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "id" },
                          arguments: [],
                          directives: [],
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "checkoutUrl" },
                          arguments: [],
                          directives: [],
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "lines" },
                          arguments: [
                            {
                              kind: "Argument",
                              name: { kind: "Name", value: "first" },
                              value: { kind: "IntValue", value: "50" },
                            },
                          ],
                          directives: [],
                          selectionSet: {
                            kind: "SelectionSet",
                            selections: [
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "edges" },
                                arguments: [],
                                directives: [],
                                selectionSet: {
                                  kind: "SelectionSet",
                                  selections: [
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "node" },
                                      arguments: [],
                                      directives: [],
                                      selectionSet: {
                                        kind: "SelectionSet",
                                        selections: [
                                          {
                                            kind: "Field",
                                            name: { kind: "Name", value: "id" },
                                            arguments: [],
                                            directives: [],
                                          },
                                          {
                                            kind: "Field",
                                            name: {
                                              kind: "Name",
                                              value: "quantity",
                                            },
                                            arguments: [],
                                            directives: [],
                                          },
                                          {
                                            kind: "Field",
                                            name: {
                                              kind: "Name",
                                              value: "merchandise",
                                            },
                                            arguments: [],
                                            directives: [],
                                            selectionSet: {
                                              kind: "SelectionSet",
                                              selections: [
                                                {
                                                  kind: "InlineFragment",
                                                  typeCondition: {
                                                    kind: "NamedType",
                                                    name: {
                                                      kind: "Name",
                                                      value: "ProductVariant",
                                                    },
                                                  },
                                                  directives: [],
                                                  selectionSet: {
                                                    kind: "SelectionSet",
                                                    selections: [
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "id",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                      },
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "product",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                        selectionSet: {
                                                          kind: "SelectionSet",
                                                          selections: [
                                                            {
                                                              kind: "Field",
                                                              name: {
                                                                kind: "Name",
                                                                value: "id",
                                                              },
                                                              arguments: [],
                                                              directives: [],
                                                            },
                                                          ],
                                                        },
                                                      },
                                                    ],
                                                  },
                                                },
                                              ],
                                            },
                                          },
                                        ],
                                      },
                                    },
                                  ],
                                },
                              },
                            ],
                          },
                        },
                      ],
                    },
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "userErrors" },
                    arguments: [],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "field" },
                          arguments: [],
                          directives: [],
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "message" },
                          arguments: [],
                          directives: [],
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    ],
    loc: {
      start: 0,
      end: 511,
      source: {
        name: "GraphQL request",
        locationOffset: { line: 1, column: 1 },
        body: Wh,
      },
    },
  },
  Yh = `query cartFetch($input: ID!) {
  cart(id: $input) {
    id
    checkoutUrl
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
              product {
                id
              }
            }
          }
        }
      }
    }
  }
}
`,
  Kh = {
    kind: "Document",
    definitions: [
      {
        kind: "OperationDefinition",
        operation: "query",
        name: { kind: "Name", value: "cartFetch" },
        variableDefinitions: [
          {
            kind: "VariableDefinition",
            variable: {
              kind: "Variable",
              name: { kind: "Name", value: "input" },
            },
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
            },
            directives: [],
          },
        ],
        directives: [],
        selectionSet: {
          kind: "SelectionSet",
          selections: [
            {
              kind: "Field",
              name: { kind: "Name", value: "cart" },
              arguments: [
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "id" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "input" },
                  },
                },
              ],
              directives: [],
              selectionSet: {
                kind: "SelectionSet",
                selections: [
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "id" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "checkoutUrl" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "lines" },
                    arguments: [
                      {
                        kind: "Argument",
                        name: { kind: "Name", value: "first" },
                        value: { kind: "IntValue", value: "50" },
                      },
                    ],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "edges" },
                          arguments: [],
                          directives: [],
                          selectionSet: {
                            kind: "SelectionSet",
                            selections: [
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "node" },
                                arguments: [],
                                directives: [],
                                selectionSet: {
                                  kind: "SelectionSet",
                                  selections: [
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "id" },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "quantity" },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: {
                                        kind: "Name",
                                        value: "merchandise",
                                      },
                                      arguments: [],
                                      directives: [],
                                      selectionSet: {
                                        kind: "SelectionSet",
                                        selections: [
                                          {
                                            kind: "InlineFragment",
                                            typeCondition: {
                                              kind: "NamedType",
                                              name: {
                                                kind: "Name",
                                                value: "ProductVariant",
                                              },
                                            },
                                            directives: [],
                                            selectionSet: {
                                              kind: "SelectionSet",
                                              selections: [
                                                {
                                                  kind: "Field",
                                                  name: {
                                                    kind: "Name",
                                                    value: "id",
                                                  },
                                                  arguments: [],
                                                  directives: [],
                                                },
                                                {
                                                  kind: "Field",
                                                  name: {
                                                    kind: "Name",
                                                    value: "product",
                                                  },
                                                  arguments: [],
                                                  directives: [],
                                                  selectionSet: {
                                                    kind: "SelectionSet",
                                                    selections: [
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "id",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                      },
                                                    ],
                                                  },
                                                },
                                              ],
                                            },
                                          },
                                        ],
                                      },
                                    },
                                  ],
                                },
                              },
                            ],
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    ],
    loc: {
      start: 0,
      end: 389,
      source: {
        name: "GraphQL request",
        locationOffset: { line: 1, column: 1 },
        body: Yh,
      },
    },
  },
  Gh = `mutation cartLinesUpdate(
  $cartId: ID!
  $addLines: [CartLineInput!]!
  $removeLines: [ID!]!
  $updateLines: [CartLineUpdateInput!]!
) {
  cartLinesAdd(cartId: $cartId, lines: $addLines) {
    userErrors {
      field
      message
    }
  }
  cartLinesRemove(cartId: $cartId, lineIds: $removeLines) {
    userErrors {
      field
      message
    }
  }
  cartLinesUpdate(cartId: $cartId, lines: $updateLines) {
    cart {
      id
      checkoutUrl
      totalQuantity
      lines(first: 50) {
        edges {
          node {
            id
            quantity
            merchandise {
              ... on ProductVariant {
                id
                product {
                  id
                }
              }
            }
          }
        }
      }
    }
    userErrors {
      field
      message
    }
  }
}
`,
  Xh = {
    kind: "Document",
    definitions: [
      {
        kind: "OperationDefinition",
        operation: "mutation",
        name: { kind: "Name", value: "cartLinesUpdate" },
        variableDefinitions: [
          {
            kind: "VariableDefinition",
            variable: {
              kind: "Variable",
              name: { kind: "Name", value: "cartId" },
            },
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
            },
            directives: [],
          },
          {
            kind: "VariableDefinition",
            variable: {
              kind: "Variable",
              name: { kind: "Name", value: "addLines" },
            },
            type: {
              kind: "NonNullType",
              type: {
                kind: "ListType",
                type: {
                  kind: "NonNullType",
                  type: {
                    kind: "NamedType",
                    name: { kind: "Name", value: "CartLineInput" },
                  },
                },
              },
            },
            directives: [],
          },
          {
            kind: "VariableDefinition",
            variable: {
              kind: "Variable",
              name: { kind: "Name", value: "removeLines" },
            },
            type: {
              kind: "NonNullType",
              type: {
                kind: "ListType",
                type: {
                  kind: "NonNullType",
                  type: {
                    kind: "NamedType",
                    name: { kind: "Name", value: "ID" },
                  },
                },
              },
            },
            directives: [],
          },
          {
            kind: "VariableDefinition",
            variable: {
              kind: "Variable",
              name: { kind: "Name", value: "updateLines" },
            },
            type: {
              kind: "NonNullType",
              type: {
                kind: "ListType",
                type: {
                  kind: "NonNullType",
                  type: {
                    kind: "NamedType",
                    name: { kind: "Name", value: "CartLineUpdateInput" },
                  },
                },
              },
            },
            directives: [],
          },
        ],
        directives: [],
        selectionSet: {
          kind: "SelectionSet",
          selections: [
            {
              kind: "Field",
              name: { kind: "Name", value: "cartLinesAdd" },
              arguments: [
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "cartId" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "cartId" },
                  },
                },
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "lines" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "addLines" },
                  },
                },
              ],
              directives: [],
              selectionSet: {
                kind: "SelectionSet",
                selections: [
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "userErrors" },
                    arguments: [],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "field" },
                          arguments: [],
                          directives: [],
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "message" },
                          arguments: [],
                          directives: [],
                        },
                      ],
                    },
                  },
                ],
              },
            },
            {
              kind: "Field",
              name: { kind: "Name", value: "cartLinesRemove" },
              arguments: [
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "cartId" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "cartId" },
                  },
                },
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "lineIds" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "removeLines" },
                  },
                },
              ],
              directives: [],
              selectionSet: {
                kind: "SelectionSet",
                selections: [
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "userErrors" },
                    arguments: [],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "field" },
                          arguments: [],
                          directives: [],
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "message" },
                          arguments: [],
                          directives: [],
                        },
                      ],
                    },
                  },
                ],
              },
            },
            {
              kind: "Field",
              name: { kind: "Name", value: "cartLinesUpdate" },
              arguments: [
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "cartId" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "cartId" },
                  },
                },
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "lines" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "updateLines" },
                  },
                },
              ],
              directives: [],
              selectionSet: {
                kind: "SelectionSet",
                selections: [
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "cart" },
                    arguments: [],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "id" },
                          arguments: [],
                          directives: [],
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "checkoutUrl" },
                          arguments: [],
                          directives: [],
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "totalQuantity" },
                          arguments: [],
                          directives: [],
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "lines" },
                          arguments: [
                            {
                              kind: "Argument",
                              name: { kind: "Name", value: "first" },
                              value: { kind: "IntValue", value: "50" },
                            },
                          ],
                          directives: [],
                          selectionSet: {
                            kind: "SelectionSet",
                            selections: [
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "edges" },
                                arguments: [],
                                directives: [],
                                selectionSet: {
                                  kind: "SelectionSet",
                                  selections: [
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "node" },
                                      arguments: [],
                                      directives: [],
                                      selectionSet: {
                                        kind: "SelectionSet",
                                        selections: [
                                          {
                                            kind: "Field",
                                            name: { kind: "Name", value: "id" },
                                            arguments: [],
                                            directives: [],
                                          },
                                          {
                                            kind: "Field",
                                            name: {
                                              kind: "Name",
                                              value: "quantity",
                                            },
                                            arguments: [],
                                            directives: [],
                                          },
                                          {
                                            kind: "Field",
                                            name: {
                                              kind: "Name",
                                              value: "merchandise",
                                            },
                                            arguments: [],
                                            directives: [],
                                            selectionSet: {
                                              kind: "SelectionSet",
                                              selections: [
                                                {
                                                  kind: "InlineFragment",
                                                  typeCondition: {
                                                    kind: "NamedType",
                                                    name: {
                                                      kind: "Name",
                                                      value: "ProductVariant",
                                                    },
                                                  },
                                                  directives: [],
                                                  selectionSet: {
                                                    kind: "SelectionSet",
                                                    selections: [
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "id",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                      },
                                                      {
                                                        kind: "Field",
                                                        name: {
                                                          kind: "Name",
                                                          value: "product",
                                                        },
                                                        arguments: [],
                                                        directives: [],
                                                        selectionSet: {
                                                          kind: "SelectionSet",
                                                          selections: [
                                                            {
                                                              kind: "Field",
                                                              name: {
                                                                kind: "Name",
                                                                value: "id",
                                                              },
                                                              arguments: [],
                                                              directives: [],
                                                            },
                                                          ],
                                                        },
                                                      },
                                                    ],
                                                  },
                                                },
                                              ],
                                            },
                                          },
                                        ],
                                      },
                                    },
                                  ],
                                },
                              },
                            ],
                          },
                        },
                      ],
                    },
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "userErrors" },
                    arguments: [],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "field" },
                          arguments: [],
                          directives: [],
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "message" },
                          arguments: [],
                          directives: [],
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    ],
    loc: {
      start: 0,
      end: 874,
      source: {
        name: "GraphQL request",
        locationOffset: { line: 1, column: 1 },
        body: Gh,
      },
    },
  },
  xn = (e) => e.edges.map((t) => t.node),
  qu = (e) => ({
    ...e,
    title: e.title === "Default Title" ? "One Size" : e.title,
  });
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */ var Eo =
  function (e, t) {
    return (
      (Eo =
        Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array &&
          function (n, r) {
            n.__proto__ = r;
          }) ||
        function (n, r) {
          for (var i in r) r.hasOwnProperty(i) && (n[i] = r[i]);
        }),
      Eo(e, t)
    );
  };
function yt(e, t) {
  Eo(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype =
    t === null ? Object.create(t) : ((n.prototype = t.prototype), new n());
}
var R = function () {
  return (
    (R =
      Object.assign ||
      function (t) {
        for (var n, r = 1, i = arguments.length; r < i; r++) {
          n = arguments[r];
          for (var o in n)
            Object.prototype.hasOwnProperty.call(n, o) && (t[o] = n[o]);
        }
        return t;
      }),
    R.apply(this, arguments)
  );
};
function Jh(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) &&
      t.indexOf(r) < 0 &&
      (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
        (n[r[i]] = e[r[i]]);
  return n;
}
function Xt(e, t, n, r) {
  function i(o) {
    return o instanceof n
      ? o
      : new n(function (s) {
          s(o);
        });
  }
  return new (n || (n = Promise))(function (o, s) {
    function a(c) {
      try {
        u(r.next(c));
      } catch (f) {
        s(f);
      }
    }
    function l(c) {
      try {
        u(r.throw(c));
      } catch (f) {
        s(f);
      }
    }
    function u(c) {
      c.done ? o(c.value) : i(c.value).then(a, l);
    }
    u((r = r.apply(e, [])).next());
  });
}
function Jt(e, t) {
  var n = {
      label: 0,
      sent: function () {
        if (o[0] & 1) throw o[1];
        return o[1];
      },
      trys: [],
      ops: [],
    },
    r,
    i,
    o,
    s;
  return (
    (s = { next: a(0), throw: a(1), return: a(2) }),
    typeof Symbol == "function" &&
      (s[Symbol.iterator] = function () {
        return this;
      }),
    s
  );
  function a(u) {
    return function (c) {
      return l([u, c]);
    };
  }
  function l(u) {
    if (r) throw new TypeError("Generator is already executing.");
    for (; n; )
      try {
        if (
          ((r = 1),
          i &&
            (o =
              u[0] & 2
                ? i.return
                : u[0]
                  ? i.throw || ((o = i.return) && o.call(i), 0)
                  : i.next) &&
            !(o = o.call(i, u[1])).done)
        )
          return o;
        switch (((i = 0), o && (u = [u[0] & 2, o.value]), u[0])) {
          case 0:
          case 1:
            o = u;
            break;
          case 4:
            return (n.label++, { value: u[1], done: !1 });
          case 5:
            (n.label++, (i = u[1]), (u = [0]));
            continue;
          case 7:
            ((u = n.ops.pop()), n.trys.pop());
            continue;
          default:
            if (
              ((o = n.trys),
              !(o = o.length > 0 && o[o.length - 1]) &&
                (u[0] === 6 || u[0] === 2))
            ) {
              n = 0;
              continue;
            }
            if (u[0] === 3 && (!o || (u[1] > o[0] && u[1] < o[3]))) {
              n.label = u[1];
              break;
            }
            if (u[0] === 6 && n.label < o[1]) {
              ((n.label = o[1]), (o = u));
              break;
            }
            if (o && n.label < o[2]) {
              ((n.label = o[2]), n.ops.push(u));
              break;
            }
            (o[2] && n.ops.pop(), n.trys.pop());
            continue;
        }
        u = t.call(e, n);
      } catch (c) {
        ((u = [6, c]), (i = 0));
      } finally {
        r = o = 0;
      }
    if (u[0] & 5) throw u[1];
    return { value: u[0] ? u[1] : void 0, done: !0 };
  }
}
function hs() {
  for (var e = 0, t = 0, n = arguments.length; t < n; t++)
    e += arguments[t].length;
  for (var r = Array(e), i = 0, t = 0; t < n; t++)
    for (var o = arguments[t], s = 0, a = o.length; s < a; s++, i++)
      r[i] = o[s];
  return r;
}
var To =
  typeof Symbol == "function" && typeof Symbol.for == "function"
    ? Symbol.for("nodejs.util.inspect.custom")
    : void 0;
function Kr(e) {
  "@babel/helpers - typeof";
  return (
    typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
      ? (Kr = function (n) {
          return typeof n;
        })
      : (Kr = function (n) {
          return n &&
            typeof Symbol == "function" &&
            n.constructor === Symbol &&
            n !== Symbol.prototype
            ? "symbol"
            : typeof n;
        }),
    Kr(e)
  );
}
var Zh = 10,
  Qu = 2;
function ev(e) {
  return zi(e, []);
}
function zi(e, t) {
  switch (Kr(e)) {
    case "string":
      return JSON.stringify(e);
    case "function":
      return e.name ? "[function ".concat(e.name, "]") : "[function]";
    case "object":
      return e === null ? "null" : tv(e, t);
    default:
      return String(e);
  }
}
function tv(e, t) {
  if (t.indexOf(e) !== -1) return "[Circular]";
  var n = [].concat(t, [e]),
    r = iv(e);
  if (r !== void 0) {
    var i = r.call(e);
    if (i !== e) return typeof i == "string" ? i : zi(i, n);
  } else if (Array.isArray(e)) return rv(e, n);
  return nv(e, n);
}
function nv(e, t) {
  var n = Object.keys(e);
  if (n.length === 0) return "{}";
  if (t.length > Qu) return "[" + ov(e) + "]";
  var r = n.map(function (i) {
    var o = zi(e[i], t);
    return i + ": " + o;
  });
  return "{ " + r.join(", ") + " }";
}
function rv(e, t) {
  if (e.length === 0) return "[]";
  if (t.length > Qu) return "[Array]";
  for (
    var n = Math.min(Zh, e.length), r = e.length - n, i = [], o = 0;
    o < n;
    ++o
  )
    i.push(zi(e[o], t));
  return (
    r === 1
      ? i.push("... 1 more item")
      : r > 1 && i.push("... ".concat(r, " more items")),
    "[" + i.join(", ") + "]"
  );
}
function iv(e) {
  var t = e[String(To)];
  if (typeof t == "function") return t;
  if (typeof e.inspect == "function") return e.inspect;
}
function ov(e) {
  var t = Object.prototype.toString
    .call(e)
    .replace(/^\[object /, "")
    .replace(/]$/, "");
  if (t === "Object" && typeof e.constructor == "function") {
    var n = e.constructor.name;
    if (typeof n == "string" && n !== "") return n;
  }
  return t;
}
function sv(e, t) {
  var n = !!e;
  if (!n) throw new Error("Unexpected invariant triggered.");
}
function ju(e) {
  var t = e.prototype.toJSON;
  (typeof t == "function" || sv(0),
    (e.prototype.inspect = t),
    To && (e.prototype[To] = t));
}
var av = (function () {
  function e(n, r, i) {
    ((this.start = n.start),
      (this.end = r.end),
      (this.startToken = n),
      (this.endToken = r),
      (this.source = i));
  }
  var t = e.prototype;
  return (
    (t.toJSON = function () {
      return { start: this.start, end: this.end };
    }),
    e
  );
})();
ju(av);
var lv = (function () {
  function e(n, r, i, o, s, a, l) {
    ((this.kind = n),
      (this.start = r),
      (this.end = i),
      (this.line = o),
      (this.column = s),
      (this.value = l),
      (this.prev = a),
      (this.next = null));
  }
  var t = e.prototype;
  return (
    (t.toJSON = function () {
      return {
        kind: this.kind,
        value: this.value,
        line: this.line,
        column: this.column,
      };
    }),
    e
  );
})();
ju(lv);
function Sa(e) {
  return e != null && typeof e.kind == "string";
}
var uv = {
    Name: [],
    Document: ["definitions"],
    OperationDefinition: [
      "name",
      "variableDefinitions",
      "directives",
      "selectionSet",
    ],
    VariableDefinition: ["variable", "type", "defaultValue", "directives"],
    Variable: ["name"],
    SelectionSet: ["selections"],
    Field: ["alias", "name", "arguments", "directives", "selectionSet"],
    Argument: ["name", "value"],
    FragmentSpread: ["name", "directives"],
    InlineFragment: ["typeCondition", "directives", "selectionSet"],
    FragmentDefinition: [
      "name",
      "variableDefinitions",
      "typeCondition",
      "directives",
      "selectionSet",
    ],
    IntValue: [],
    FloatValue: [],
    StringValue: [],
    BooleanValue: [],
    NullValue: [],
    EnumValue: [],
    ListValue: ["values"],
    ObjectValue: ["fields"],
    ObjectField: ["name", "value"],
    Directive: ["name", "arguments"],
    NamedType: ["name"],
    ListType: ["type"],
    NonNullType: ["type"],
    SchemaDefinition: ["description", "directives", "operationTypes"],
    OperationTypeDefinition: ["type"],
    ScalarTypeDefinition: ["description", "name", "directives"],
    ObjectTypeDefinition: [
      "description",
      "name",
      "interfaces",
      "directives",
      "fields",
    ],
    FieldDefinition: ["description", "name", "arguments", "type", "directives"],
    InputValueDefinition: [
      "description",
      "name",
      "type",
      "defaultValue",
      "directives",
    ],
    InterfaceTypeDefinition: [
      "description",
      "name",
      "interfaces",
      "directives",
      "fields",
    ],
    UnionTypeDefinition: ["description", "name", "directives", "types"],
    EnumTypeDefinition: ["description", "name", "directives", "values"],
    EnumValueDefinition: ["description", "name", "directives"],
    InputObjectTypeDefinition: ["description", "name", "directives", "fields"],
    DirectiveDefinition: ["description", "name", "arguments", "locations"],
    SchemaExtension: ["directives", "operationTypes"],
    ScalarTypeExtension: ["name", "directives"],
    ObjectTypeExtension: ["name", "interfaces", "directives", "fields"],
    InterfaceTypeExtension: ["name", "interfaces", "directives", "fields"],
    UnionTypeExtension: ["name", "directives", "types"],
    EnumTypeExtension: ["name", "directives", "values"],
    InputObjectTypeExtension: ["name", "directives", "fields"],
  },
  Bu = Object.freeze({});
function Qt(e, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : uv,
    r = void 0,
    i = Array.isArray(e),
    o = [e],
    s = -1,
    a = [],
    l = void 0,
    u = void 0,
    c = void 0,
    f = [],
    d = [],
    v = e;
  do {
    s++;
    var y = s === o.length,
      m = y && a.length !== 0;
    if (y) {
      if (
        ((u = d.length === 0 ? void 0 : f[f.length - 1]),
        (l = c),
        (c = d.pop()),
        m)
      ) {
        if (i) l = l.slice();
        else {
          for (var x = {}, T = 0, D = Object.keys(l); T < D.length; T++) {
            var N = D[T];
            x[N] = l[N];
          }
          l = x;
        }
        for (var C = 0, $ = 0; $ < a.length; $++) {
          var g = a[$][0],
            E = a[$][1];
          (i && (g -= C), i && E === null ? (l.splice(g, 1), C++) : (l[g] = E));
        }
      }
      ((s = r.index),
        (o = r.keys),
        (a = r.edits),
        (i = r.inArray),
        (r = r.prev));
    } else {
      if (((u = c ? (i ? s : o[s]) : void 0), (l = c ? c[u] : v), l == null))
        continue;
      c && f.push(u);
    }
    var k = void 0;
    if (!Array.isArray(l)) {
      if (!Sa(l)) throw new Error("Invalid AST Node: ".concat(ev(l), "."));
      var S = cv(t, l.kind, y);
      if (S) {
        if (((k = S.call(t, l, u, c, f, d)), k === Bu)) break;
        if (k === !1) {
          if (!y) {
            f.pop();
            continue;
          }
        } else if (k !== void 0 && (a.push([u, k]), !y))
          if (Sa(k)) l = k;
          else {
            f.pop();
            continue;
          }
      }
    }
    if ((k === void 0 && m && a.push([u, l]), y)) f.pop();
    else {
      var V;
      ((r = { inArray: i, index: s, keys: o, edits: a, prev: r }),
        (i = Array.isArray(l)),
        (o = i ? l : (V = n[l.kind]) !== null && V !== void 0 ? V : []),
        (s = -1),
        (a = []),
        c && d.push(c),
        (c = l));
    }
  } while (r !== void 0);
  return (a.length !== 0 && (v = a[a.length - 1][1]), v);
}
function cv(e, t, n) {
  var r = e[t];
  if (r) {
    if (!n && typeof r == "function") return r;
    var i = n ? r.leave : r.enter;
    if (typeof i == "function") return i;
  } else {
    var o = n ? e.leave : e.enter;
    if (o) {
      if (typeof o == "function") return o;
      var s = o[t];
      if (typeof s == "function") return s;
    }
  }
}
var to = "Invariant Violation",
  _a = Object.setPrototypeOf,
  fv =
    _a === void 0
      ? function (e, t) {
          return ((e.__proto__ = t), e);
        }
      : _a,
  ze = (function (e) {
    yt(t, e);
    function t(n) {
      n === void 0 && (n = to);
      var r =
        e.call(
          this,
          typeof n == "number"
            ? to +
                ": " +
                n +
                " (see https://github.com/apollographql/invariant-packages)"
            : n,
        ) || this;
      return ((r.framesToPop = 1), (r.name = to), fv(r, t.prototype), r);
    }
    return t;
  })(Error);
function ve(e, t) {
  if (!e) throw new ze(t);
}
function xa(e) {
  return function () {
    return console[e].apply(console, arguments);
  };
}
(function (e) {
  ((e.warn = xa("warn")), (e.error = xa("error")));
})(ve || (ve = {}));
var Ma = { env: {} };
if (typeof process == "object") Ma = process;
else
  try {
    Function("stub", "process = stub")(Ma);
  } catch {}
function Wu(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var no, Ca;
function dv() {
  return (
    Ca ||
      ((Ca = 1),
      (no = function (e, t) {
        (t || (t = {}), typeof t == "function" && (t = { cmp: t }));
        var n = typeof t.cycles == "boolean" ? t.cycles : !1,
          r =
            t.cmp &&
            (function (o) {
              return function (s) {
                return function (a, l) {
                  var u = { key: a, value: s[a] },
                    c = { key: l, value: s[l] };
                  return o(u, c);
                };
              };
            })(t.cmp),
          i = [];
        return (function o(s) {
          if (
            (s && s.toJSON && typeof s.toJSON == "function" && (s = s.toJSON()),
            s !== void 0)
          ) {
            if (typeof s == "number") return isFinite(s) ? "" + s : "null";
            if (typeof s != "object") return JSON.stringify(s);
            var a, l;
            if (Array.isArray(s)) {
              for (l = "[", a = 0; a < s.length; a++)
                (a && (l += ","), (l += o(s[a]) || "null"));
              return l + "]";
            }
            if (s === null) return "null";
            if (i.indexOf(s) !== -1) {
              if (n) return JSON.stringify("__cycle__");
              throw new TypeError("Converting circular structure to JSON");
            }
            var u = i.push(s) - 1,
              c = Object.keys(s).sort(r && r(s));
            for (l = "", a = 0; a < c.length; a++) {
              var f = c[a],
                d = o(s[f]);
              d && (l && (l += ","), (l += JSON.stringify(f) + ":" + d));
            }
            return (i.splice(u, 1), "{" + l + "}");
          }
        })(e);
      })),
    no
  );
}
var hv = dv();
const vv = Wu(hv);
var Uu = Object.prototype,
  Ea = Uu.toString,
  pv = Uu.hasOwnProperty,
  Oo = new Map();
function dt(e, t) {
  try {
    return Do(e, t);
  } finally {
    Oo.clear();
  }
}
function Do(e, t) {
  if (e === t) return !0;
  var n = Ea.call(e),
    r = Ea.call(t);
  if (n !== r) return !1;
  switch (n) {
    case "[object Array]":
      if (e.length !== t.length) return !1;
    case "[object Object]": {
      if (Ta(e, t)) return !0;
      var i = Object.keys(e),
        o = Object.keys(t),
        s = i.length;
      if (s !== o.length) return !1;
      for (var a = 0; a < s; ++a) if (!pv.call(t, i[a])) return !1;
      for (var a = 0; a < s; ++a) {
        var l = i[a];
        if (!Do(e[l], t[l])) return !1;
      }
      return !0;
    }
    case "[object Error]":
      return e.name === t.name && e.message === t.message;
    case "[object Number]":
      if (e !== e) return t !== t;
    case "[object Boolean]":
    case "[object Date]":
      return +e == +t;
    case "[object RegExp]":
    case "[object String]":
      return e == "" + t;
    case "[object Map]":
    case "[object Set]": {
      if (e.size !== t.size) return !1;
      if (Ta(e, t)) return !0;
      for (var u = e.entries(), c = n === "[object Map]"; ; ) {
        var f = u.next();
        if (f.done) break;
        var d = f.value,
          v = d[0],
          y = d[1];
        if (!t.has(v) || (c && !Do(y, t.get(v)))) return !1;
      }
      return !0;
    }
  }
  return !1;
}
function Ta(e, t) {
  var n = Oo.get(e);
  if (n) {
    if (n.has(t)) return !0;
  } else Oo.set(e, (n = new Set()));
  return (n.add(t), !1);
}
function mv(e) {
  return e.kind === "StringValue";
}
function gv(e) {
  return e.kind === "BooleanValue";
}
function yv(e) {
  return e.kind === "IntValue";
}
function bv(e) {
  return e.kind === "FloatValue";
}
function wv(e) {
  return e.kind === "Variable";
}
function kv(e) {
  return e.kind === "ObjectValue";
}
function Sv(e) {
  return e.kind === "ListValue";
}
function _v(e) {
  return e.kind === "EnumValue";
}
function xv(e) {
  return e.kind === "NullValue";
}
function Kn(e, t, n, r) {
  if (yv(n) || bv(n)) e[t.value] = Number(n.value);
  else if (gv(n) || mv(n)) e[t.value] = n.value;
  else if (kv(n)) {
    var i = {};
    (n.fields.map(function (s) {
      return Kn(i, s.name, s.value, r);
    }),
      (e[t.value] = i));
  } else if (wv(n)) {
    var o = (r || {})[n.name.value];
    e[t.value] = o;
  } else if (Sv(n))
    e[t.value] = n.values.map(function (s) {
      var a = {};
      return (Kn(a, t, s, r), a[t.value]);
    });
  else if (_v(n)) e[t.value] = n.value;
  else if (xv(n)) e[t.value] = null;
  else throw new ze(17);
}
function Mv(e, t) {
  var n = null;
  e.directives &&
    ((n = {}),
    e.directives.forEach(function (i) {
      ((n[i.name.value] = {}),
        i.arguments &&
          i.arguments.forEach(function (o) {
            var s = o.name,
              a = o.value;
            return Kn(n[i.name.value], s, a, t);
          }));
    }));
  var r = null;
  return (
    e.arguments &&
      e.arguments.length &&
      ((r = {}),
      e.arguments.forEach(function (i) {
        var o = i.name,
          s = i.value;
        return Kn(r, o, s, t);
      })),
    Yu(e.name.value, r, n)
  );
}
var Cv = ["connection", "include", "skip", "client", "rest", "export"];
function Yu(e, t, n) {
  if (n && n.connection && n.connection.key)
    if (n.connection.filter && n.connection.filter.length > 0) {
      var r = n.connection.filter ? n.connection.filter : [];
      r.sort();
      var i = t,
        o = {};
      return (
        r.forEach(function (l) {
          o[l] = i[l];
        }),
        n.connection.key + "(" + JSON.stringify(o) + ")"
      );
    } else return n.connection.key;
  var s = e;
  if (t) {
    var a = vv(t);
    s += "(" + a + ")";
  }
  return (
    n &&
      Object.keys(n).forEach(function (l) {
        Cv.indexOf(l) === -1 &&
          (n[l] && Object.keys(n[l]).length
            ? (s += "@" + l + "(" + JSON.stringify(n[l]) + ")")
            : (s += "@" + l));
      }),
    s
  );
}
function vs(e, t) {
  if (e.arguments && e.arguments.length) {
    var n = {};
    return (
      e.arguments.forEach(function (r) {
        var i = r.name,
          o = r.value;
        return Kn(n, i, o, t);
      }),
      n
    );
  }
  return null;
}
function Sr(e) {
  return e.alias ? e.alias.value : e.name.value;
}
function Mn(e) {
  return e.kind === "Field";
}
function Ii(e) {
  return e.kind === "InlineFragment";
}
function di(e) {
  return e && e.type === "id" && typeof e.generated == "boolean";
}
function Gr(e, t) {
  return (
    t === void 0 && (t = !1),
    R(
      { type: "id", generated: t },
      typeof e == "string" ? { id: e, typename: void 0 } : e,
    )
  );
}
function Ev(e) {
  return e != null && typeof e == "object" && e.type === "json";
}
function Tv(e, t) {
  if (e.directives && e.directives.length) {
    var n = {};
    return (
      e.directives.forEach(function (r) {
        n[r.name.value] = vs(r, t);
      }),
      n
    );
  }
  return null;
}
function ps(e, t) {
  return (
    t === void 0 && (t = {}),
    Nv(e.directives).every(function (n) {
      var r = n.directive,
        i = n.ifArgument,
        o = !1;
      return (
        i.value.kind === "Variable"
          ? ((o = t[i.value.name.value]), ve(o !== void 0, 13))
          : (o = i.value.value),
        r.name.value === "skip" ? !o : o
      );
    })
  );
}
function Ov(e) {
  var t = [];
  return (
    Qt(e, {
      Directive: function (n) {
        t.push(n.name.value);
      },
    }),
    t
  );
}
function hi(e, t) {
  return Ov(t).some(function (n) {
    return e.indexOf(n) > -1;
  });
}
function Dv(e) {
  return e && hi(["client"], e) && hi(["export"], e);
}
function Vv(e) {
  var t = e.name.value;
  return t === "skip" || t === "include";
}
function Nv(e) {
  return e
    ? e.filter(Vv).map(function (t) {
        var n = t.arguments;
        (t.name.value, ve(n && n.length === 1, 14));
        var r = n[0];
        ve(r.name && r.name.value === "if", 15);
        var i = r.value;
        return (
          ve(i && (i.kind === "Variable" || i.kind === "BooleanValue"), 16),
          { directive: t, ifArgument: r }
        );
      })
    : [];
}
function Oa(e, t) {
  var n = t,
    r = [];
  (e.definitions.forEach(function (o) {
    if (o.kind === "OperationDefinition") throw new ze(11);
    o.kind === "FragmentDefinition" && r.push(o);
  }),
    typeof n > "u" && (ve(r.length === 1, 12), (n = r[0].name.value)));
  var i = R(R({}, e), {
    definitions: hs(
      [
        {
          kind: "OperationDefinition",
          operation: "query",
          selectionSet: {
            kind: "SelectionSet",
            selections: [
              { kind: "FragmentSpread", name: { kind: "Name", value: n } },
            ],
          },
        },
      ],
      e.definitions,
    ),
  });
  return i;
}
function ms(e) {
  for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
  return (
    t.forEach(function (r) {
      typeof r > "u" ||
        r === null ||
        Object.keys(r).forEach(function (i) {
          e[i] = r[i];
        });
    }),
    e
  );
}
function Nr(e) {
  ve(e && e.kind === "Document", 2);
  var t = e.definitions
    .filter(function (n) {
      return n.kind !== "FragmentDefinition";
    })
    .map(function (n) {
      if (n.kind !== "OperationDefinition") throw new ze(3);
      return n;
    });
  return (ve(t.length <= 1, 4), e);
}
function Fr(e) {
  return (
    Nr(e),
    e.definitions.filter(function (t) {
      return t.kind === "OperationDefinition";
    })[0]
  );
}
function gs(e) {
  return (
    e.definitions
      .filter(function (t) {
        return t.kind === "OperationDefinition" && t.name;
      })
      .map(function (t) {
        return t.name.value;
      })[0] || null
  );
}
function Li(e) {
  return e.definitions.filter(function (t) {
    return t.kind === "FragmentDefinition";
  });
}
function Fv(e) {
  var t = Fr(e);
  return (ve(t && t.operation === "query", 6), t);
}
function $v(e) {
  (ve(e.kind === "Document", 7), ve(e.definitions.length <= 1, 8));
  var t = e.definitions[0];
  return (ve(t.kind === "FragmentDefinition", 9), t);
}
function ys(e) {
  Nr(e);
  for (var t, n = 0, r = e.definitions; n < r.length; n++) {
    var i = r[n];
    if (i.kind === "OperationDefinition") {
      var o = i.operation;
      if (o === "query" || o === "mutation" || o === "subscription") return i;
    }
    i.kind === "FragmentDefinition" && !t && (t = i);
  }
  if (t) return t;
  throw new ze(10);
}
function Hi(e) {
  e === void 0 && (e = []);
  var t = {};
  return (
    e.forEach(function (n) {
      t[n.name.value] = n;
    }),
    t
  );
}
function bs(e) {
  if (e && e.variableDefinitions && e.variableDefinitions.length) {
    var t = e.variableDefinitions
      .filter(function (n) {
        var r = n.defaultValue;
        return r;
      })
      .map(function (n) {
        var r = n.variable,
          i = n.defaultValue,
          o = {};
        return (Kn(o, r.name, i), o);
      });
    return ms.apply(void 0, hs([{}], t));
  }
  return {};
}
function Da(e, t, n) {
  var r = 0;
  return (
    e.forEach(function (i, o) {
      t.call(this, i, o, e) && (e[r++] = i);
    }, n),
    (e.length = r),
    e
  );
}
var Pv = { kind: "Field", name: { kind: "Name", value: "__typename" } };
function Ku(e, t) {
  return e.selectionSet.selections.every(function (n) {
    return n.kind === "FragmentSpread" && Ku(t[n.name.value], t);
  });
}
function ws(e) {
  return Ku(Fr(e) || $v(e), Hi(Li(e))) ? null : e;
}
function Va(e) {
  return function (n) {
    return e.some(function (r) {
      return (r.name && r.name === n.name.value) || (r.test && r.test(n));
    });
  };
}
function Gu(e, t) {
  var n = Object.create(null),
    r = [],
    i = Object.create(null),
    o = [],
    s = ws(
      Qt(t, {
        Variable: {
          enter: function (a, l, u) {
            u.kind !== "VariableDefinition" && (n[a.name.value] = !0);
          },
        },
        Field: {
          enter: function (a) {
            if (e && a.directives) {
              var l = e.some(function (u) {
                return u.remove;
              });
              if (l && a.directives && a.directives.some(Va(e)))
                return (
                  a.arguments &&
                    a.arguments.forEach(function (u) {
                      u.value.kind === "Variable" &&
                        r.push({ name: u.value.name.value });
                    }),
                  a.selectionSet &&
                    Xu(a.selectionSet).forEach(function (u) {
                      o.push({ name: u.name.value });
                    }),
                  null
                );
            }
          },
        },
        FragmentSpread: {
          enter: function (a) {
            i[a.name.value] = !0;
          },
        },
        Directive: {
          enter: function (a) {
            if (Va(e)(a)) return null;
          },
        },
      }),
    );
  return (
    s &&
      Da(r, function (a) {
        return !n[a.name];
      }).length &&
      (s = Rv(r, s)),
    s &&
      Da(o, function (a) {
        return !i[a.name];
      }).length &&
      (s = Av(o, s)),
    s
  );
}
function zv(e) {
  return Qt(Nr(e), {
    SelectionSet: {
      enter: function (t, n, r) {
        if (!(r && r.kind === "OperationDefinition")) {
          var i = t.selections;
          if (i) {
            var o = i.some(function (a) {
              return (
                Mn(a) &&
                (a.name.value === "__typename" ||
                  a.name.value.lastIndexOf("__", 0) === 0)
              );
            });
            if (!o) {
              var s = r;
              if (
                !(
                  Mn(s) &&
                  s.directives &&
                  s.directives.some(function (a) {
                    return a.name.value === "export";
                  })
                )
              )
                return R(R({}, t), { selections: hs(i, [Pv]) });
            }
          }
        }
      },
    },
  });
}
var Iv = {
  test: function (e) {
    var t = e.name.value === "connection";
    return (
      t &&
        (!e.arguments ||
          e.arguments.some(function (n) {
            return n.name.value === "key";
          })),
      t
    );
  },
};
function Lv(e) {
  return Gu([Iv], Nr(e));
}
function Hv(e) {
  return function (n) {
    return e.some(function (r) {
      return (
        n.value &&
        n.value.kind === "Variable" &&
        n.value.name &&
        (r.name === n.value.name.value || (r.test && r.test(n)))
      );
    });
  };
}
function Rv(e, t) {
  var n = Hv(e);
  return ws(
    Qt(t, {
      OperationDefinition: {
        enter: function (r) {
          return R(R({}, r), {
            variableDefinitions: r.variableDefinitions.filter(function (i) {
              return !e.some(function (o) {
                return o.name === i.variable.name.value;
              });
            }),
          });
        },
      },
      Field: {
        enter: function (r) {
          var i = e.some(function (s) {
            return s.remove;
          });
          if (i) {
            var o = 0;
            if (
              (r.arguments.forEach(function (s) {
                n(s) && (o += 1);
              }),
              o === 1)
            )
              return null;
          }
        },
      },
      Argument: {
        enter: function (r) {
          if (n(r)) return null;
        },
      },
    }),
  );
}
function Av(e, t) {
  function n(r) {
    if (
      e.some(function (i) {
        return i.name === r.name.value;
      })
    )
      return null;
  }
  return ws(
    Qt(t, { FragmentSpread: { enter: n }, FragmentDefinition: { enter: n } }),
  );
}
function Xu(e) {
  var t = [];
  return (
    e.selections.forEach(function (n) {
      (Mn(n) || Ii(n)) && n.selectionSet
        ? Xu(n.selectionSet).forEach(function (r) {
            return t.push(r);
          })
        : n.kind === "FragmentSpread" && t.push(n);
    }),
    t
  );
}
function qv(e) {
  var t = ys(e),
    n = t.operation;
  if (n === "query") return e;
  var r = Qt(e, {
    OperationDefinition: {
      enter: function (i) {
        return R(R({}, i), { operation: "query" });
      },
    },
  });
  return r;
}
function Qv(e) {
  Nr(e);
  var t = Gu(
    [
      {
        test: function (n) {
          return n.name.value === "client";
        },
        remove: !0,
      },
    ],
    e,
  );
  return (
    t &&
      (t = Qt(t, {
        FragmentDefinition: {
          enter: function (n) {
            if (n.selectionSet) {
              var r = n.selectionSet.selections.every(function (i) {
                return Mn(i) && i.name.value === "__typename";
              });
              if (r) return null;
            }
          },
        },
      })),
    t
  );
}
var ks =
    typeof WeakMap == "function" &&
    !(typeof navigator == "object" && navigator.product === "ReactNative"),
  jv = Object.prototype.toString;
function Bv(e) {
  return Vo(e, new Map());
}
function Vo(e, t) {
  switch (jv.call(e)) {
    case "[object Array]": {
      if (t.has(e)) return t.get(e);
      var n = e.slice(0);
      return (
        t.set(e, n),
        n.forEach(function (i, o) {
          n[o] = Vo(i, t);
        }),
        n
      );
    }
    case "[object Object]": {
      if (t.has(e)) return t.get(e);
      var r = Object.create(Object.getPrototypeOf(e));
      return (
        t.set(e, r),
        Object.keys(e).forEach(function (i) {
          r[i] = Vo(e[i], t);
        }),
        r
      );
    }
    default:
      return e;
  }
}
function No(e) {
  try {
    return e();
  } catch (t) {
    console.error && console.error(t);
  }
}
function yn(e) {
  return e.errors && e.errors.length;
}
var Wv = Object.prototype.hasOwnProperty;
function Na() {
  for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
  return Ss(e);
}
function Ss(e) {
  var t = e[0] || {},
    n = e.length;
  if (n > 1) {
    var r = [];
    t = Fo(t, r);
    for (var i = 1; i < n; ++i) t = Ju(t, e[i], r);
  }
  return t;
}
function Fa(e) {
  return e !== null && typeof e == "object";
}
function Ju(e, t, n) {
  return Fa(t) && Fa(e)
    ? (Object.isExtensible && !Object.isExtensible(e) && (e = Fo(e, n)),
      Object.keys(t).forEach(function (r) {
        var i = t[r];
        if (Wv.call(e, r)) {
          var o = e[r];
          i !== o && (e[r] = Ju(Fo(o, n), i, n));
        } else e[r] = i;
      }),
      e)
    : t;
}
function Fo(e, t) {
  return (
    e !== null &&
      typeof e == "object" &&
      t.indexOf(e) < 0 &&
      (Array.isArray(e)
        ? (e = e.slice(0))
        : (e = R({ __proto__: Object.getPrototypeOf(e) }, e)),
      t.push(e)),
    e
  );
}
var tr = {},
  $a;
function Uv() {
  if ($a) return tr;
  (($a = 1),
    Object.defineProperty(tr, "__esModule", { value: !0 }),
    (tr.Observable = void 0));
  function e(g, E) {
    if (!(g instanceof E))
      throw new TypeError("Cannot call a class as a function");
  }
  function t(g, E) {
    for (var k = 0; k < E.length; k++) {
      var S = E[k];
      ((S.enumerable = S.enumerable || !1),
        (S.configurable = !0),
        "value" in S && (S.writable = !0),
        Object.defineProperty(g, S.key, S));
    }
  }
  function n(g, E, k) {
    return (E && t(g.prototype, E), k && t(g, k), g);
  }
  var r = function () {
      return typeof Symbol == "function";
    },
    i = function (g) {
      return r() && !!Symbol[g];
    },
    o = function (g) {
      return i(g) ? Symbol[g] : "@@" + g;
    };
  r() && !i("observable") && (Symbol.observable = Symbol("observable"));
  var s = o("iterator"),
    a = o("observable"),
    l = o("species");
  function u(g, E) {
    var k = g[E];
    if (k != null) {
      if (typeof k != "function") throw new TypeError(k + " is not a function");
      return k;
    }
  }
  function c(g) {
    var E = g.constructor;
    return (
      E !== void 0 && ((E = E[l]), E === null && (E = void 0)),
      E !== void 0 ? E : $
    );
  }
  function f(g) {
    return g instanceof $;
  }
  function d(g) {
    d.log
      ? d.log(g)
      : setTimeout(function () {
          throw g;
        });
  }
  function v(g) {
    Promise.resolve().then(function () {
      try {
        g();
      } catch (E) {
        d(E);
      }
    });
  }
  function y(g) {
    var E = g._cleanup;
    if (E !== void 0 && ((g._cleanup = void 0), !!E))
      try {
        if (typeof E == "function") E();
        else {
          var k = u(E, "unsubscribe");
          k && k.call(E);
        }
      } catch (S) {
        d(S);
      }
  }
  function m(g) {
    ((g._observer = void 0), (g._queue = void 0), (g._state = "closed"));
  }
  function x(g) {
    var E = g._queue;
    if (E) {
      ((g._queue = void 0), (g._state = "ready"));
      for (
        var k = 0;
        k < E.length && (T(g, E[k].type, E[k].value), g._state !== "closed");
        ++k
      );
    }
  }
  function T(g, E, k) {
    g._state = "running";
    var S = g._observer;
    try {
      var V = u(S, E);
      switch (E) {
        case "next":
          V && V.call(S, k);
          break;
        case "error":
          if ((m(g), V)) V.call(S, k);
          else throw k;
          break;
        case "complete":
          (m(g), V && V.call(S));
          break;
      }
    } catch (w) {
      d(w);
    }
    g._state === "closed"
      ? y(g)
      : g._state === "running" && (g._state = "ready");
  }
  function D(g, E, k) {
    if (g._state !== "closed") {
      if (g._state === "buffering") {
        g._queue.push({ type: E, value: k });
        return;
      }
      if (g._state !== "ready") {
        ((g._state = "buffering"),
          (g._queue = [{ type: E, value: k }]),
          v(function () {
            return x(g);
          }));
        return;
      }
      T(g, E, k);
    }
  }
  var N = (function () {
      function g(E, k) {
        (e(this, g),
          (this._cleanup = void 0),
          (this._observer = E),
          (this._queue = void 0),
          (this._state = "initializing"));
        var S = new C(this);
        try {
          this._cleanup = k.call(void 0, S);
        } catch (V) {
          S.error(V);
        }
        this._state === "initializing" && (this._state = "ready");
      }
      return (
        n(g, [
          {
            key: "unsubscribe",
            value: function () {
              this._state !== "closed" && (m(this), y(this));
            },
          },
          {
            key: "closed",
            get: function () {
              return this._state === "closed";
            },
          },
        ]),
        g
      );
    })(),
    C = (function () {
      function g(E) {
        (e(this, g), (this._subscription = E));
      }
      return (
        n(g, [
          {
            key: "next",
            value: function (k) {
              D(this._subscription, "next", k);
            },
          },
          {
            key: "error",
            value: function (k) {
              D(this._subscription, "error", k);
            },
          },
          {
            key: "complete",
            value: function () {
              D(this._subscription, "complete");
            },
          },
          {
            key: "closed",
            get: function () {
              return this._subscription._state === "closed";
            },
          },
        ]),
        g
      );
    })(),
    $ = (function () {
      function g(E) {
        if ((e(this, g), !(this instanceof g)))
          throw new TypeError("Observable cannot be called as a function");
        if (typeof E != "function")
          throw new TypeError("Observable initializer must be a function");
        this._subscriber = E;
      }
      return (
        n(
          g,
          [
            {
              key: "subscribe",
              value: function (k) {
                return (
                  (typeof k != "object" || k === null) &&
                    (k = {
                      next: k,
                      error: arguments[1],
                      complete: arguments[2],
                    }),
                  new N(k, this._subscriber)
                );
              },
            },
            {
              key: "forEach",
              value: function (k) {
                var S = this;
                return new Promise(function (V, w) {
                  if (typeof k != "function") {
                    w(new TypeError(k + " is not a function"));
                    return;
                  }
                  function b() {
                    (O.unsubscribe(), V());
                  }
                  var O = S.subscribe({
                    next: function (Y) {
                      try {
                        k(Y, b);
                      } catch (B) {
                        (w(B), O.unsubscribe());
                      }
                    },
                    error: w,
                    complete: V,
                  });
                });
              },
            },
            {
              key: "map",
              value: function (k) {
                var S = this;
                if (typeof k != "function")
                  throw new TypeError(k + " is not a function");
                var V = c(this);
                return new V(function (w) {
                  return S.subscribe({
                    next: function (b) {
                      try {
                        b = k(b);
                      } catch (O) {
                        return w.error(O);
                      }
                      w.next(b);
                    },
                    error: function (b) {
                      w.error(b);
                    },
                    complete: function () {
                      w.complete();
                    },
                  });
                });
              },
            },
            {
              key: "filter",
              value: function (k) {
                var S = this;
                if (typeof k != "function")
                  throw new TypeError(k + " is not a function");
                var V = c(this);
                return new V(function (w) {
                  return S.subscribe({
                    next: function (b) {
                      try {
                        if (!k(b)) return;
                      } catch (O) {
                        return w.error(O);
                      }
                      w.next(b);
                    },
                    error: function (b) {
                      w.error(b);
                    },
                    complete: function () {
                      w.complete();
                    },
                  });
                });
              },
            },
            {
              key: "reduce",
              value: function (k) {
                var S = this;
                if (typeof k != "function")
                  throw new TypeError(k + " is not a function");
                var V = c(this),
                  w = arguments.length > 1,
                  b = !1,
                  O = arguments[1],
                  Y = O;
                return new V(function (B) {
                  return S.subscribe({
                    next: function (W) {
                      var G = !b;
                      if (((b = !0), !G || w))
                        try {
                          Y = k(Y, W);
                        } catch (ae) {
                          return B.error(ae);
                        }
                      else Y = W;
                    },
                    error: function (W) {
                      B.error(W);
                    },
                    complete: function () {
                      if (!b && !w)
                        return B.error(
                          new TypeError("Cannot reduce an empty sequence"),
                        );
                      (B.next(Y), B.complete());
                    },
                  });
                });
              },
            },
            {
              key: "concat",
              value: function () {
                for (
                  var k = this, S = arguments.length, V = new Array(S), w = 0;
                  w < S;
                  w++
                )
                  V[w] = arguments[w];
                var b = c(this);
                return new b(function (O) {
                  var Y,
                    B = 0;
                  function W(G) {
                    Y = G.subscribe({
                      next: function (ae) {
                        O.next(ae);
                      },
                      error: function (ae) {
                        O.error(ae);
                      },
                      complete: function () {
                        B === V.length
                          ? ((Y = void 0), O.complete())
                          : W(b.from(V[B++]));
                      },
                    });
                  }
                  return (
                    W(k),
                    function () {
                      Y && (Y.unsubscribe(), (Y = void 0));
                    }
                  );
                });
              },
            },
            {
              key: "flatMap",
              value: function (k) {
                var S = this;
                if (typeof k != "function")
                  throw new TypeError(k + " is not a function");
                var V = c(this);
                return new V(function (w) {
                  var b = [],
                    O = S.subscribe({
                      next: function (B) {
                        if (k)
                          try {
                            B = k(B);
                          } catch (G) {
                            return w.error(G);
                          }
                        var W = V.from(B).subscribe({
                          next: function (G) {
                            w.next(G);
                          },
                          error: function (G) {
                            w.error(G);
                          },
                          complete: function () {
                            var G = b.indexOf(W);
                            (G >= 0 && b.splice(G, 1), Y());
                          },
                        });
                        b.push(W);
                      },
                      error: function (B) {
                        w.error(B);
                      },
                      complete: function () {
                        Y();
                      },
                    });
                  function Y() {
                    O.closed && b.length === 0 && w.complete();
                  }
                  return function () {
                    (b.forEach(function (B) {
                      return B.unsubscribe();
                    }),
                      O.unsubscribe());
                  };
                });
              },
            },
            {
              key: a,
              value: function () {
                return this;
              },
            },
          ],
          [
            {
              key: "from",
              value: function (k) {
                var S = typeof this == "function" ? this : g;
                if (k == null) throw new TypeError(k + " is not an object");
                var V = u(k, a);
                if (V) {
                  var w = V.call(k);
                  if (Object(w) !== w)
                    throw new TypeError(w + " is not an object");
                  return f(w) && w.constructor === S
                    ? w
                    : new S(function (b) {
                        return w.subscribe(b);
                      });
                }
                if (i("iterator") && ((V = u(k, s)), V))
                  return new S(function (b) {
                    v(function () {
                      if (!b.closed) {
                        var O = !0,
                          Y = !1,
                          B = void 0;
                        try {
                          for (
                            var W = V.call(k)[Symbol.iterator](), G;
                            !(O = (G = W.next()).done);
                            O = !0
                          ) {
                            var ae = G.value;
                            if ((b.next(ae), b.closed)) return;
                          }
                        } catch (Ie) {
                          ((Y = !0), (B = Ie));
                        } finally {
                          try {
                            !O && W.return != null && W.return();
                          } finally {
                            if (Y) throw B;
                          }
                        }
                        b.complete();
                      }
                    });
                  });
                if (Array.isArray(k))
                  return new S(function (b) {
                    v(function () {
                      if (!b.closed) {
                        for (var O = 0; O < k.length; ++O)
                          if ((b.next(k[O]), b.closed)) return;
                        b.complete();
                      }
                    });
                  });
                throw new TypeError(k + " is not observable");
              },
            },
            {
              key: "of",
              value: function () {
                for (
                  var k = arguments.length, S = new Array(k), V = 0;
                  V < k;
                  V++
                )
                  S[V] = arguments[V];
                var w = typeof this == "function" ? this : g;
                return new w(function (b) {
                  v(function () {
                    if (!b.closed) {
                      for (var O = 0; O < S.length; ++O)
                        if ((b.next(S[O]), b.closed)) return;
                      b.complete();
                    }
                  });
                });
              },
            },
            {
              key: l,
              get: function () {
                return this;
              },
            },
          ],
        ),
        g
      );
    })();
  return (
    (tr.Observable = $),
    r() &&
      Object.defineProperty($, Symbol("extensions"), {
        value: { symbol: a, hostReportError: d },
        configurable: !0,
      }),
    tr
  );
}
var ro, Pa;
function Yv() {
  return (Pa || ((Pa = 1), (ro = Uv().Observable)), ro);
}
var Kv = Yv();
const Gv = Wu(Kv);
var Ae = Gv;
function Xv(e) {
  for (
    var t = ["query", "operationName", "variables", "extensions", "context"],
      n = 0,
      r = Object.keys(e);
    n < r.length;
    n++
  ) {
    var i = r[n];
    if (t.indexOf(i) < 0) throw new ze(2);
  }
  return e;
}
(function (e) {
  yt(t, e);
  function t(n, r) {
    var i = e.call(this, n) || this;
    return ((i.link = r), i);
  }
  return t;
})(Error);
function vi(e) {
  return e.request.length <= 1;
}
function za(e) {
  return new Ae(function (t) {
    t.error(e);
  });
}
function Jv(e) {
  var t = {
    variables: e.variables || {},
    extensions: e.extensions || {},
    operationName: e.operationName,
    query: e.query,
  };
  return (
    t.operationName ||
      (t.operationName = typeof t.query != "string" ? gs(t.query) : ""),
    t
  );
}
function Zv(e, t) {
  var n = R({}, e),
    r = function (o) {
      typeof o == "function" ? (n = R({}, n, o(n))) : (n = R({}, n, o));
    },
    i = function () {
      return R({}, n);
    };
  return (
    Object.defineProperty(t, "setContext", { enumerable: !1, value: r }),
    Object.defineProperty(t, "getContext", { enumerable: !1, value: i }),
    Object.defineProperty(t, "toKey", {
      enumerable: !1,
      value: function () {
        return ep(t);
      },
    }),
    t
  );
}
function ep(e) {
  var t = e.query,
    n = e.variables,
    r = e.operationName;
  return JSON.stringify([r, t, n]);
}
function Zu(e, t) {
  return t ? t(e) : Ae.of();
}
function _r(e) {
  return typeof e == "function" ? new Ge(e) : e;
}
function ec() {
  return new Ge(function () {
    return Ae.of();
  });
}
function tp(e) {
  return e.length === 0
    ? ec()
    : e.map(_r).reduce(function (t, n) {
        return t.concat(n);
      });
}
function Ia(e, t, n) {
  var r = _r(t),
    i = _r(n || new Ge(Zu));
  return vi(r) && vi(i)
    ? new Ge(function (o) {
        return e(o) ? r.request(o) || Ae.of() : i.request(o) || Ae.of();
      })
    : new Ge(function (o, s) {
        return e(o) ? r.request(o, s) || Ae.of() : i.request(o, s) || Ae.of();
      });
}
var np = function (e, t) {
    var n = _r(e);
    if (vi(n)) return n;
    var r = _r(t);
    return vi(r)
      ? new Ge(function (i) {
          return (
            n.request(i, function (o) {
              return r.request(o) || Ae.of();
            }) || Ae.of()
          );
        })
      : new Ge(function (i, o) {
          return (
            n.request(i, function (s) {
              return r.request(s, o) || Ae.of();
            }) || Ae.of()
          );
        });
  },
  Ge = (function () {
    function e(t) {
      t && (this.request = t);
    }
    return (
      (e.prototype.split = function (t, n, r) {
        return this.concat(Ia(t, n, r || new e(Zu)));
      }),
      (e.prototype.concat = function (t) {
        return np(this, t);
      }),
      (e.prototype.request = function (t, n) {
        throw new ze(1);
      }),
      (e.empty = ec),
      (e.from = tp),
      (e.split = Ia),
      (e.execute = pi),
      e
    );
  })();
function pi(e, t) {
  return e.request(Zv(t.context, Jv(Xv(t)))) || Ae.of();
}
function rp(e) {
  var t,
    n = e.Symbol;
  return (
    typeof n == "function"
      ? n.observable
        ? (t = n.observable)
        : ((t = n("observable")), (n.observable = t))
      : (t = "@@observable"),
    t
  );
}
var Pn;
typeof self < "u"
  ? (Pn = self)
  : typeof window < "u"
    ? (Pn = window)
    : typeof global < "u"
      ? (Pn = global)
      : typeof module < "u"
        ? (Pn = module)
        : (Pn = Function("return this")());
var ip = rp(Pn),
  Oe;
(function (e) {
  ((e[(e.loading = 1)] = "loading"),
    (e[(e.setVariables = 2)] = "setVariables"),
    (e[(e.fetchMore = 3)] = "fetchMore"),
    (e[(e.refetch = 4)] = "refetch"),
    (e[(e.poll = 6)] = "poll"),
    (e[(e.ready = 7)] = "ready"),
    (e[(e.error = 8)] = "error"));
})(Oe || (Oe = {}));
function tc(e) {
  return e < 7;
}
var xr = (function (e) {
  yt(t, e);
  function t() {
    return (e !== null && e.apply(this, arguments)) || this;
  }
  return (
    (t.prototype[ip] = function () {
      return this;
    }),
    (t.prototype["@@observable"] = function () {
      return this;
    }),
    t
  );
})(Ae);
function Qn(e) {
  return Array.isArray(e) && e.length > 0;
}
function op(e) {
  return e.hasOwnProperty("graphQLErrors");
}
var sp = function (e) {
    var t = "";
    return (
      Qn(e.graphQLErrors) &&
        e.graphQLErrors.forEach(function (n) {
          var r = n ? n.message : "Error message not found.";
          t +=
            "GraphQL error: " +
            r +
            `
`;
        }),
      e.networkError &&
        (t +=
          "Network error: " +
          e.networkError.message +
          `
`),
      (t = t.replace(/\n$/, "")),
      t
    );
  },
  Yt = (function (e) {
    yt(t, e);
    function t(n) {
      var r = n.graphQLErrors,
        i = n.networkError,
        o = n.errorMessage,
        s = n.extraInfo,
        a = e.call(this, o) || this;
      return (
        (a.graphQLErrors = r || []),
        (a.networkError = i || null),
        o ? (a.message = o) : (a.message = sp(a)),
        (a.extraInfo = s),
        (a.__proto__ = t.prototype),
        a
      );
    }
    return t;
  })(Error),
  Sn;
(function (e) {
  ((e[(e.normal = 1)] = "normal"),
    (e[(e.refetch = 2)] = "refetch"),
    (e[(e.poll = 3)] = "poll"));
})(Sn || (Sn = {}));
var ap = function (e, t) {
    return (
      t === void 0 && (t = "none"),
      e && (e.networkError || (t === "none" && Qn(e.graphQLErrors)))
    );
  },
  lp = (function (e) {
    yt(t, e);
    function t(n) {
      var r = n.queryManager,
        i = n.options,
        o = n.shouldSubscribe,
        s = o === void 0 ? !0 : o,
        a =
          e.call(this, function (u) {
            return a.onSubscribe(u);
          }) || this;
      ((a.observers = new Set()),
        (a.subscriptions = new Set()),
        (a.isTornDown = !1),
        (a.options = i),
        (a.variables = i.variables || {}),
        (a.queryId = r.generateQueryId()),
        (a.shouldSubscribe = s));
      var l = Fr(i.query);
      return (
        (a.queryName = l && l.name && l.name.value),
        (a.queryManager = r),
        a
      );
    }
    return (
      (t.prototype.result = function () {
        var n = this;
        return new Promise(function (r, i) {
          var o = {
              next: function (a) {
                (r(a),
                  n.observers.delete(o),
                  n.observers.size || n.queryManager.removeQuery(n.queryId),
                  setTimeout(function () {
                    s.unsubscribe();
                  }, 0));
              },
              error: i,
            },
            s = n.subscribe(o);
        });
      }),
      (t.prototype.currentResult = function () {
        var n = this.getCurrentResult();
        return (n.data === void 0 && (n.data = {}), n);
      }),
      (t.prototype.getCurrentResult = function () {
        if (this.isTornDown) {
          var n = this.lastResult;
          return {
            data: (!this.lastError && n && n.data) || void 0,
            error: this.lastError,
            loading: !1,
            networkStatus: Oe.error,
          };
        }
        var r = this.queryManager.getCurrentQueryResult(this),
          i = r.data,
          o = r.partial,
          s = this.queryManager.queryStore.get(this.queryId),
          a,
          l = this.options.fetchPolicy,
          u = l === "network-only" || l === "no-cache";
        if (s) {
          var c = s.networkStatus;
          if (ap(s, this.options.errorPolicy))
            return {
              data: void 0,
              loading: !1,
              networkStatus: c,
              error: new Yt({
                graphQLErrors: s.graphQLErrors,
                networkError: s.networkError,
              }),
            };
          (s.variables &&
            ((this.options.variables = R(
              R({}, this.options.variables),
              s.variables,
            )),
            (this.variables = this.options.variables)),
            (a = { data: i, loading: tc(c), networkStatus: c }),
            s.graphQLErrors &&
              this.options.errorPolicy === "all" &&
              (a.errors = s.graphQLErrors));
        } else {
          var f = u || (o && l !== "cache-only");
          a = { data: i, loading: f, networkStatus: f ? Oe.loading : Oe.ready };
        }
        return (
          o || this.updateLastResult(R(R({}, a), { stale: !1 })),
          R(R({}, a), { partial: o })
        );
      }),
      (t.prototype.isDifferentFromLastResult = function (n) {
        var r = this.lastResultSnapshot;
        return !(
          r &&
          n &&
          r.networkStatus === n.networkStatus &&
          r.stale === n.stale &&
          dt(r.data, n.data)
        );
      }),
      (t.prototype.getLastResult = function () {
        return this.lastResult;
      }),
      (t.prototype.getLastError = function () {
        return this.lastError;
      }),
      (t.prototype.resetLastResults = function () {
        (delete this.lastResult,
          delete this.lastResultSnapshot,
          delete this.lastError,
          (this.isTornDown = !1));
      }),
      (t.prototype.resetQueryStoreErrors = function () {
        var n = this.queryManager.queryStore.get(this.queryId);
        n && ((n.networkError = null), (n.graphQLErrors = []));
      }),
      (t.prototype.refetch = function (n) {
        var r = this.options.fetchPolicy;
        return r === "cache-only"
          ? Promise.reject(new ze(1))
          : (r !== "no-cache" &&
              r !== "cache-and-network" &&
              (r = "network-only"),
            dt(this.variables, n) ||
              (this.variables = R(R({}, this.variables), n)),
            dt(this.options.variables, this.variables) ||
              (this.options.variables = R(
                R({}, this.options.variables),
                this.variables,
              )),
            this.queryManager.fetchQuery(
              this.queryId,
              R(R({}, this.options), { fetchPolicy: r }),
              Sn.refetch,
            ));
      }),
      (t.prototype.fetchMore = function (n) {
        var r = this;
        ve(n.updateQuery, 2);
        var i = R(
            R(
              {},
              n.query
                ? n
                : R(R(R({}, this.options), n), {
                    variables: R(R({}, this.variables), n.variables),
                  }),
            ),
            { fetchPolicy: "network-only" },
          ),
          o = this.queryManager.generateQueryId();
        return this.queryManager.fetchQuery(o, i, Sn.normal, this.queryId).then(
          function (s) {
            return (
              r.updateQuery(function (a) {
                return n.updateQuery(a, {
                  fetchMoreResult: s.data,
                  variables: i.variables,
                });
              }),
              r.queryManager.stopQuery(o),
              s
            );
          },
          function (s) {
            throw (r.queryManager.stopQuery(o), s);
          },
        );
      }),
      (t.prototype.subscribeToMore = function (n) {
        var r = this,
          i = this.queryManager
            .startGraphQLSubscription({
              query: n.document,
              variables: n.variables,
            })
            .subscribe({
              next: function (o) {
                var s = n.updateQuery;
                s &&
                  r.updateQuery(function (a, l) {
                    var u = l.variables;
                    return s(a, { subscriptionData: o, variables: u });
                  });
              },
              error: function (o) {
                if (n.onError) {
                  n.onError(o);
                  return;
                }
              },
            });
        return (
          this.subscriptions.add(i),
          function () {
            r.subscriptions.delete(i) && i.unsubscribe();
          }
        );
      }),
      (t.prototype.setOptions = function (n) {
        var r = this.options.fetchPolicy;
        ((this.options = R(R({}, this.options), n)),
          n.pollInterval
            ? this.startPolling(n.pollInterval)
            : n.pollInterval === 0 && this.stopPolling());
        var i = n.fetchPolicy;
        return this.setVariables(
          this.options.variables,
          r !== i &&
            (r === "cache-only" || r === "standby" || i === "network-only"),
          n.fetchResults,
        );
      }),
      (t.prototype.setVariables = function (n, r, i) {
        return (
          r === void 0 && (r = !1),
          i === void 0 && (i = !0),
          (this.isTornDown = !1),
          (n = n || this.variables),
          !r && dt(n, this.variables)
            ? this.observers.size && i
              ? this.result()
              : Promise.resolve()
            : ((this.variables = this.options.variables = n),
              this.observers.size
                ? this.queryManager.fetchQuery(this.queryId, this.options)
                : Promise.resolve())
        );
      }),
      (t.prototype.updateQuery = function (n) {
        var r = this.queryManager,
          i = r.getQueryWithPreviousResult(this.queryId),
          o = i.previousResult,
          s = i.variables,
          a = i.document,
          l = No(function () {
            return n(o, { variables: s });
          });
        l && (r.dataStore.markUpdateQueryResult(a, s, l), r.broadcastQueries());
      }),
      (t.prototype.stopPolling = function () {
        (this.queryManager.stopPollingQuery(this.queryId),
          (this.options.pollInterval = void 0));
      }),
      (t.prototype.startPolling = function (n) {
        (La(this),
          (this.options.pollInterval = n),
          this.queryManager.startPollingQuery(this.options, this.queryId));
      }),
      (t.prototype.updateLastResult = function (n) {
        var r = this.lastResult;
        return (
          (this.lastResult = n),
          (this.lastResultSnapshot = this.queryManager.assumeImmutableResults
            ? n
            : Bv(n)),
          r
        );
      }),
      (t.prototype.onSubscribe = function (n) {
        var r = this;
        try {
          var i = n._subscription._observer;
          i && !i.error && (i.error = up);
        } catch {}
        var o = !this.observers.size;
        return (
          this.observers.add(n),
          n.next && this.lastResult && n.next(this.lastResult),
          n.error && this.lastError && n.error(this.lastError),
          o && this.setUpQuery(),
          function () {
            r.observers.delete(n) && !r.observers.size && r.tearDownQuery();
          }
        );
      }),
      (t.prototype.setUpQuery = function () {
        var n = this,
          r = this,
          i = r.queryManager,
          o = r.queryId;
        (this.shouldSubscribe && i.addObservableQuery(o, this),
          this.options.pollInterval &&
            (La(this), i.startPollingQuery(this.options, o)));
        var s = function (a) {
          (n.updateLastResult(
            R(R({}, n.lastResult), {
              errors: a.graphQLErrors,
              networkStatus: Oe.error,
              loading: !1,
            }),
          ),
            io(n.observers, "error", (n.lastError = a)));
        };
        i.observeQuery(o, this.options, {
          next: function (a) {
            if (n.lastError || n.isDifferentFromLastResult(a)) {
              var l = n.updateLastResult(a),
                u = n.options,
                c = u.query,
                f = u.variables,
                d = u.fetchPolicy;
              i.transform(c).hasClientExports
                ? i
                    .getLocalState()
                    .addExportedVariables(c, f)
                    .then(function (v) {
                      var y = n.variables;
                      ((n.variables = n.options.variables = v),
                        !a.loading &&
                        l &&
                        d !== "cache-only" &&
                        i.transform(c).serverQuery &&
                        !dt(y, v)
                          ? n.refetch()
                          : io(n.observers, "next", a));
                    })
                : io(n.observers, "next", a);
            }
          },
          error: s,
        }).catch(s);
      }),
      (t.prototype.tearDownQuery = function () {
        var n = this.queryManager;
        ((this.isTornDown = !0),
          n.stopPollingQuery(this.queryId),
          this.subscriptions.forEach(function (r) {
            return r.unsubscribe();
          }),
          this.subscriptions.clear(),
          n.removeObservableQuery(this.queryId),
          n.stopQuery(this.queryId),
          this.observers.clear());
      }),
      t
    );
  })(xr);
function up(e) {}
function io(e, t, n) {
  var r = [];
  (e.forEach(function (i) {
    return i[t] && r.push(i);
  }),
    r.forEach(function (i) {
      return i[t](n);
    }));
}
function La(e) {
  var t = e.options.fetchPolicy;
  ve(t !== "cache-first" && t !== "cache-only", 3);
}
var cp = (function () {
    function e() {
      this.store = {};
    }
    return (
      (e.prototype.getStore = function () {
        return this.store;
      }),
      (e.prototype.get = function (t) {
        return this.store[t];
      }),
      (e.prototype.initMutation = function (t, n, r) {
        this.store[t] = {
          mutation: n,
          variables: r || {},
          loading: !0,
          error: null,
        };
      }),
      (e.prototype.markMutationError = function (t, n) {
        var r = this.store[t];
        r && ((r.loading = !1), (r.error = n));
      }),
      (e.prototype.markMutationResult = function (t) {
        var n = this.store[t];
        n && ((n.loading = !1), (n.error = null));
      }),
      (e.prototype.reset = function () {
        this.store = {};
      }),
      e
    );
  })(),
  fp = (function () {
    function e() {
      this.store = {};
    }
    return (
      (e.prototype.getStore = function () {
        return this.store;
      }),
      (e.prototype.get = function (t) {
        return this.store[t];
      }),
      (e.prototype.initQuery = function (t) {
        var n = this.store[t.queryId];
        ve(!n || n.document === t.document || dt(n.document, t.document), 19);
        var r = !1,
          i = null;
        t.storePreviousVariables &&
          n &&
          n.networkStatus !== Oe.loading &&
          (dt(n.variables, t.variables) || ((r = !0), (i = n.variables)));
        var o;
        r
          ? (o = Oe.setVariables)
          : t.isPoll
            ? (o = Oe.poll)
            : t.isRefetch
              ? (o = Oe.refetch)
              : (o = Oe.loading);
        var s = [];
        (n && n.graphQLErrors && (s = n.graphQLErrors),
          (this.store[t.queryId] = {
            document: t.document,
            variables: t.variables,
            previousVariables: i,
            networkError: null,
            graphQLErrors: s,
            networkStatus: o,
            metadata: t.metadata,
          }),
          typeof t.fetchMoreForQueryId == "string" &&
            this.store[t.fetchMoreForQueryId] &&
            (this.store[t.fetchMoreForQueryId].networkStatus = Oe.fetchMore));
      }),
      (e.prototype.markQueryResult = function (t, n, r) {
        !this.store ||
          !this.store[t] ||
          ((this.store[t].networkError = null),
          (this.store[t].graphQLErrors = Qn(n.errors) ? n.errors : []),
          (this.store[t].previousVariables = null),
          (this.store[t].networkStatus = Oe.ready),
          typeof r == "string" &&
            this.store[r] &&
            (this.store[r].networkStatus = Oe.ready));
      }),
      (e.prototype.markQueryError = function (t, n, r) {
        !this.store ||
          !this.store[t] ||
          ((this.store[t].networkError = n),
          (this.store[t].networkStatus = Oe.error),
          typeof r == "string" && this.markQueryResultClient(r, !0));
      }),
      (e.prototype.markQueryResultClient = function (t, n) {
        var r = this.store && this.store[t];
        r &&
          ((r.networkError = null),
          (r.previousVariables = null),
          n && (r.networkStatus = Oe.ready));
      }),
      (e.prototype.stopQuery = function (t) {
        delete this.store[t];
      }),
      (e.prototype.reset = function (t) {
        var n = this;
        Object.keys(this.store).forEach(function (r) {
          t.indexOf(r) < 0
            ? n.stopQuery(r)
            : (n.store[r].networkStatus = Oe.loading);
        });
      }),
      e
    );
  })();
function dp(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
var nc = (function () {
  function e(t) {
    var n = t.cache,
      r = t.client,
      i = t.resolvers,
      o = t.fragmentMatcher;
    ((this.cache = n),
      r && (this.client = r),
      i && this.addResolvers(i),
      o && this.setFragmentMatcher(o));
  }
  return (
    (e.prototype.addResolvers = function (t) {
      var n = this;
      ((this.resolvers = this.resolvers || {}),
        Array.isArray(t)
          ? t.forEach(function (r) {
              n.resolvers = Na(n.resolvers, r);
            })
          : (this.resolvers = Na(this.resolvers, t)));
    }),
    (e.prototype.setResolvers = function (t) {
      ((this.resolvers = {}), this.addResolvers(t));
    }),
    (e.prototype.getResolvers = function () {
      return this.resolvers || {};
    }),
    (e.prototype.runResolvers = function (t) {
      var n = t.document,
        r = t.remoteResult,
        i = t.context,
        o = t.variables,
        s = t.onlyRunForcedResolvers,
        a = s === void 0 ? !1 : s;
      return Xt(this, void 0, void 0, function () {
        return Jt(this, function (l) {
          return n
            ? [
                2,
                this.resolveDocument(
                  n,
                  r.data,
                  i,
                  o,
                  this.fragmentMatcher,
                  a,
                ).then(function (u) {
                  return R(R({}, r), { data: u.result });
                }),
              ]
            : [2, r];
        });
      });
    }),
    (e.prototype.setFragmentMatcher = function (t) {
      this.fragmentMatcher = t;
    }),
    (e.prototype.getFragmentMatcher = function () {
      return this.fragmentMatcher;
    }),
    (e.prototype.clientQuery = function (t) {
      return hi(["client"], t) && this.resolvers ? t : null;
    }),
    (e.prototype.serverQuery = function (t) {
      return this.resolvers ? Qv(t) : t;
    }),
    (e.prototype.prepareContext = function (t) {
      t === void 0 && (t = {});
      var n = this.cache,
        r = R(R({}, t), {
          cache: n,
          getCacheKey: function (i) {
            if (n.config) return n.config.dataIdFromObject(i);
            ve(!1, 6);
          },
        });
      return r;
    }),
    (e.prototype.addExportedVariables = function (t, n, r) {
      return (
        n === void 0 && (n = {}),
        r === void 0 && (r = {}),
        Xt(this, void 0, void 0, function () {
          return Jt(this, function (i) {
            return t
              ? [
                  2,
                  this.resolveDocument(
                    t,
                    this.buildRootValueFromCache(t, n) || {},
                    this.prepareContext(r),
                    n,
                  ).then(function (o) {
                    return R(R({}, n), o.exportedVariables);
                  }),
                ]
              : [2, R({}, n)];
          });
        })
      );
    }),
    (e.prototype.shouldForceResolvers = function (t) {
      var n = !1;
      return (
        Qt(t, {
          Directive: {
            enter: function (r) {
              if (
                r.name.value === "client" &&
                r.arguments &&
                ((n = r.arguments.some(function (i) {
                  return (
                    i.name.value === "always" &&
                    i.value.kind === "BooleanValue" &&
                    i.value.value === !0
                  );
                })),
                n)
              )
                return Bu;
            },
          },
        }),
        n
      );
    }),
    (e.prototype.buildRootValueFromCache = function (t, n) {
      return this.cache.diff({
        query: qv(t),
        variables: n,
        returnPartialData: !0,
        optimistic: !1,
      }).result;
    }),
    (e.prototype.resolveDocument = function (t, n, r, i, o, s) {
      return (
        r === void 0 && (r = {}),
        i === void 0 && (i = {}),
        o === void 0 &&
          (o = function () {
            return !0;
          }),
        s === void 0 && (s = !1),
        Xt(this, void 0, void 0, function () {
          var a, l, u, c, f, d, v, y, m;
          return Jt(this, function (x) {
            return (
              (a = ys(t)),
              (l = Li(t)),
              (u = Hi(l)),
              (c = a.operation),
              (f = c ? dp(c) : "Query"),
              (d = this),
              (v = d.cache),
              (y = d.client),
              (m = {
                fragmentMap: u,
                context: R(R({}, r), { cache: v, client: y }),
                variables: i,
                fragmentMatcher: o,
                defaultOperationType: f,
                exportedVariables: {},
                onlyRunForcedResolvers: s,
              }),
              [
                2,
                this.resolveSelectionSet(a.selectionSet, n, m).then(
                  function (T) {
                    return {
                      result: T,
                      exportedVariables: m.exportedVariables,
                    };
                  },
                ),
              ]
            );
          });
        })
      );
    }),
    (e.prototype.resolveSelectionSet = function (t, n, r) {
      return Xt(this, void 0, void 0, function () {
        var i,
          o,
          s,
          a,
          l,
          u = this;
        return Jt(this, function (c) {
          return (
            (i = r.fragmentMap),
            (o = r.context),
            (s = r.variables),
            (a = [n]),
            (l = function (f) {
              return Xt(u, void 0, void 0, function () {
                var d, v;
                return Jt(this, function (y) {
                  return ps(f, s)
                    ? Mn(f)
                      ? [
                          2,
                          this.resolveField(f, n, r).then(function (m) {
                            var x;
                            typeof m < "u" &&
                              a.push(((x = {}), (x[Sr(f)] = m), x));
                          }),
                        ]
                      : (Ii(f) ? (d = f) : ((d = i[f.name.value]), ve(d, 7)),
                        d &&
                        d.typeCondition &&
                        ((v = d.typeCondition.name.value),
                        r.fragmentMatcher(n, v, o))
                          ? [
                              2,
                              this.resolveSelectionSet(
                                d.selectionSet,
                                n,
                                r,
                              ).then(function (m) {
                                a.push(m);
                              }),
                            ]
                          : [2])
                    : [2];
                });
              });
            }),
            [
              2,
              Promise.all(t.selections.map(l)).then(function () {
                return Ss(a);
              }),
            ]
          );
        });
      });
    }),
    (e.prototype.resolveField = function (t, n, r) {
      return Xt(this, void 0, void 0, function () {
        var i,
          o,
          s,
          a,
          l,
          u,
          c,
          f,
          d,
          v = this;
        return Jt(this, function (y) {
          return (
            (i = r.variables),
            (o = t.name.value),
            (s = Sr(t)),
            (a = o !== s),
            (l = n[s] || n[o]),
            (u = Promise.resolve(l)),
            (!r.onlyRunForcedResolvers || this.shouldForceResolvers(t)) &&
              ((c = n.__typename || r.defaultOperationType),
              (f = this.resolvers && this.resolvers[c]),
              f &&
                ((d = f[a ? o : s]),
                d &&
                  (u = Promise.resolve(
                    d(n, vs(t, i), r.context, {
                      field: t,
                      fragmentMap: r.fragmentMap,
                    }),
                  )))),
            [
              2,
              u.then(function (m) {
                if (
                  (m === void 0 && (m = l),
                  t.directives &&
                    t.directives.forEach(function (x) {
                      x.name.value === "export" &&
                        x.arguments &&
                        x.arguments.forEach(function (T) {
                          T.name.value === "as" &&
                            T.value.kind === "StringValue" &&
                            (r.exportedVariables[T.value.value] = m);
                        });
                    }),
                  !t.selectionSet || m == null)
                )
                  return m;
                if (Array.isArray(m)) return v.resolveSubSelectedArray(t, m, r);
                if (t.selectionSet)
                  return v.resolveSelectionSet(t.selectionSet, m, r);
              }),
            ]
          );
        });
      });
    }),
    (e.prototype.resolveSubSelectedArray = function (t, n, r) {
      var i = this;
      return Promise.all(
        n.map(function (o) {
          if (o === null) return null;
          if (Array.isArray(o)) return i.resolveSubSelectedArray(t, o, r);
          if (t.selectionSet)
            return i.resolveSelectionSet(t.selectionSet, o, r);
        }),
      );
    }),
    e
  );
})();
function Ha(e) {
  var t = new Set(),
    n = null;
  return new xr(function (r) {
    return (
      t.add(r),
      (n =
        n ||
        e.subscribe({
          next: function (i) {
            t.forEach(function (o) {
              return o.next && o.next(i);
            });
          },
          error: function (i) {
            t.forEach(function (o) {
              return o.error && o.error(i);
            });
          },
          complete: function () {
            t.forEach(function (i) {
              return i.complete && i.complete();
            });
          },
        })),
      function () {
        t.delete(r) && !t.size && n && (n.unsubscribe(), (n = null));
      }
    );
  });
}
function hp(e, t) {
  return new xr(function (n) {
    var r = n.next,
      i = n.error,
      o = n.complete,
      s = 0,
      a = !1,
      l = {
        next: function (c) {
          (++s,
            new Promise(function (f) {
              f(t(c));
            }).then(
              function (f) {
                (--s, r && r.call(n, f), a && l.complete());
              },
              function (f) {
                (--s, i && i.call(n, f));
              },
            ));
        },
        error: function (c) {
          i && i.call(n, c);
        },
        complete: function () {
          ((a = !0), s || (o && o.call(n)));
        },
      },
      u = e.subscribe(l);
    return function () {
      return u.unsubscribe();
    };
  });
}
var vp = Object.prototype.hasOwnProperty,
  pp = (function () {
    function e(t) {
      var n = t.link,
        r = t.queryDeduplication,
        i = r === void 0 ? !1 : r,
        o = t.store,
        s = t.onBroadcast,
        a = s === void 0 ? function () {} : s,
        l = t.ssrMode,
        u = l === void 0 ? !1 : l,
        c = t.clientAwareness,
        f = c === void 0 ? {} : c,
        d = t.localState,
        v = t.assumeImmutableResults;
      ((this.mutationStore = new cp()),
        (this.queryStore = new fp()),
        (this.clientAwareness = {}),
        (this.idCounter = 1),
        (this.queries = new Map()),
        (this.fetchQueryRejectFns = new Map()),
        (this.transformCache = new (ks ? WeakMap : Map)()),
        (this.inFlightLinkObservables = new Map()),
        (this.pollingInfoByQueryId = new Map()),
        (this.link = n),
        (this.queryDeduplication = i),
        (this.dataStore = o),
        (this.onBroadcast = a),
        (this.clientAwareness = f),
        (this.localState = d || new nc({ cache: o.getCache() })),
        (this.ssrMode = u),
        (this.assumeImmutableResults = !!v));
    }
    return (
      (e.prototype.stop = function () {
        var t = this;
        (this.queries.forEach(function (n, r) {
          t.stopQueryNoBroadcast(r);
        }),
          this.fetchQueryRejectFns.forEach(function (n) {
            n(new ze(8));
          }));
      }),
      (e.prototype.mutate = function (t) {
        var n = t.mutation,
          r = t.variables,
          i = t.optimisticResponse,
          o = t.updateQueries,
          s = t.refetchQueries,
          a = s === void 0 ? [] : s,
          l = t.awaitRefetchQueries,
          u = l === void 0 ? !1 : l,
          c = t.update,
          f = t.errorPolicy,
          d = f === void 0 ? "none" : f,
          v = t.fetchPolicy,
          y = t.context,
          m = y === void 0 ? {} : y;
        return Xt(this, void 0, void 0, function () {
          var x,
            T,
            D,
            N = this;
          return Jt(this, function (C) {
            switch (C.label) {
              case 0:
                return (
                  ve(n, 9),
                  ve(!v || v === "no-cache", 10),
                  (x = this.generateQueryId()),
                  (n = this.transform(n).document),
                  this.setQuery(x, function () {
                    return { document: n };
                  }),
                  (r = this.getVariables(n, r)),
                  this.transform(n).hasClientExports
                    ? [4, this.localState.addExportedVariables(n, r, m)]
                    : [3, 2]
                );
              case 1:
                ((r = C.sent()), (C.label = 2));
              case 2:
                return (
                  (T = function () {
                    var $ = {};
                    return (
                      o &&
                        N.queries.forEach(function (g, E) {
                          var k = g.observableQuery;
                          if (k) {
                            var S = k.queryName;
                            S &&
                              vp.call(o, S) &&
                              ($[E] = {
                                updater: o[S],
                                query: N.queryStore.get(E),
                              });
                          }
                        }),
                      $
                    );
                  }),
                  this.mutationStore.initMutation(x, n, r),
                  this.dataStore.markMutationInit({
                    mutationId: x,
                    document: n,
                    variables: r,
                    updateQueries: T(),
                    update: c,
                    optimisticResponse: i,
                  }),
                  this.broadcastQueries(),
                  (D = this),
                  [
                    2,
                    new Promise(function ($, g) {
                      var E, k;
                      D.getObservableFromLink(
                        n,
                        R(R({}, m), { optimisticResponse: i }),
                        r,
                        !1,
                      ).subscribe({
                        next: function (S) {
                          if (yn(S) && d === "none") {
                            k = new Yt({ graphQLErrors: S.errors });
                            return;
                          }
                          (D.mutationStore.markMutationResult(x),
                            v !== "no-cache" &&
                              D.dataStore.markMutationResult({
                                mutationId: x,
                                result: S,
                                document: n,
                                variables: r,
                                updateQueries: T(),
                                update: c,
                              }),
                            (E = S));
                        },
                        error: function (S) {
                          (D.mutationStore.markMutationError(x, S),
                            D.dataStore.markMutationComplete({
                              mutationId: x,
                              optimisticResponse: i,
                            }),
                            D.broadcastQueries(),
                            D.setQuery(x, function () {
                              return { document: null };
                            }),
                            g(new Yt({ networkError: S })));
                        },
                        complete: function () {
                          if (
                            (k && D.mutationStore.markMutationError(x, k),
                            D.dataStore.markMutationComplete({
                              mutationId: x,
                              optimisticResponse: i,
                            }),
                            D.broadcastQueries(),
                            k)
                          ) {
                            g(k);
                            return;
                          }
                          typeof a == "function" && (a = a(E));
                          var S = [];
                          (Qn(a) &&
                            a.forEach(function (V) {
                              if (typeof V == "string")
                                D.queries.forEach(function (b) {
                                  var O = b.observableQuery;
                                  O && O.queryName === V && S.push(O.refetch());
                                });
                              else {
                                var w = {
                                  query: V.query,
                                  variables: V.variables,
                                  fetchPolicy: "network-only",
                                };
                                (V.context && (w.context = V.context),
                                  S.push(D.query(w)));
                              }
                            }),
                            Promise.all(u ? S : []).then(function () {
                              (D.setQuery(x, function () {
                                return { document: null };
                              }),
                                d === "ignore" && E && yn(E) && delete E.errors,
                                $(E));
                            }));
                        },
                      });
                    }),
                  ]
                );
            }
          });
        });
      }),
      (e.prototype.fetchQuery = function (t, n, r, i) {
        return Xt(this, void 0, void 0, function () {
          var o,
            s,
            a,
            l,
            u,
            c,
            f,
            d,
            v,
            y,
            m,
            x,
            T,
            D,
            N,
            C,
            $,
            g,
            E = this;
          return Jt(this, function (k) {
            switch (k.label) {
              case 0:
                return (
                  (o = n.metadata),
                  (s = o === void 0 ? null : o),
                  (a = n.fetchPolicy),
                  (l = a === void 0 ? "cache-first" : a),
                  (u = n.context),
                  (c = u === void 0 ? {} : u),
                  (f = this.transform(n.query).document),
                  (d = this.getVariables(f, n.variables)),
                  this.transform(f).hasClientExports
                    ? [4, this.localState.addExportedVariables(f, d, c)]
                    : [3, 2]
                );
              case 1:
                ((d = k.sent()), (k.label = 2));
              case 2:
                if (
                  ((n = R(R({}, n), { variables: d })),
                  (y = l === "network-only" || l === "no-cache"),
                  (m = y),
                  y ||
                    ((x = this.dataStore
                      .getCache()
                      .diff({
                        query: f,
                        variables: d,
                        returnPartialData: !0,
                        optimistic: !1,
                      })),
                    (T = x.complete),
                    (D = x.result),
                    (m = !T || l === "cache-and-network"),
                    (v = D)),
                  (N = m && l !== "cache-only" && l !== "standby"),
                  hi(["live"], f) && (N = !0),
                  (C = this.idCounter++),
                  ($ =
                    l !== "no-cache" ? this.updateQueryWatch(t, f, n) : void 0),
                  this.setQuery(t, function () {
                    return {
                      document: f,
                      lastRequestId: C,
                      invalidated: !0,
                      cancel: $,
                    };
                  }),
                  this.invalidate(i),
                  this.queryStore.initQuery({
                    queryId: t,
                    document: f,
                    storePreviousVariables: N,
                    variables: d,
                    isPoll: r === Sn.poll,
                    isRefetch: r === Sn.refetch,
                    metadata: s,
                    fetchMoreForQueryId: i,
                  }),
                  this.broadcastQueries(),
                  N)
                ) {
                  if (
                    ((g = this.fetchRequest({
                      requestId: C,
                      queryId: t,
                      document: f,
                      options: n,
                      fetchMoreForQueryId: i,
                    }).catch(function (S) {
                      throw op(S)
                        ? S
                        : (C >= E.getQuery(t).lastRequestId &&
                            (E.queryStore.markQueryError(t, S, i),
                            E.invalidate(t),
                            E.invalidate(i),
                            E.broadcastQueries()),
                          new Yt({ networkError: S }));
                    })),
                    l !== "cache-and-network")
                  )
                    return [2, g];
                  g.catch(function () {});
                }
                return (
                  this.queryStore.markQueryResultClient(t, !N),
                  this.invalidate(t),
                  this.invalidate(i),
                  this.transform(f).hasForcedResolvers
                    ? [
                        2,
                        this.localState
                          .runResolvers({
                            document: f,
                            remoteResult: { data: v },
                            context: c,
                            variables: d,
                            onlyRunForcedResolvers: !0,
                          })
                          .then(function (S) {
                            return (
                              E.markQueryResult(t, S, n, i),
                              E.broadcastQueries(),
                              S
                            );
                          }),
                      ]
                    : (this.broadcastQueries(), [2, { data: v }])
                );
            }
          });
        });
      }),
      (e.prototype.markQueryResult = function (t, n, r, i) {
        var o = r.fetchPolicy,
          s = r.variables,
          a = r.errorPolicy;
        o === "no-cache"
          ? this.setQuery(t, function () {
              return { newData: { result: n.data, complete: !0 } };
            })
          : this.dataStore.markQueryResult(
              n,
              this.getQuery(t).document,
              s,
              i,
              a === "ignore" || a === "all",
            );
      }),
      (e.prototype.queryListenerForObserver = function (t, n, r) {
        var i = this;
        function o(s, a) {
          if (r[s])
            try {
              r[s](a);
            } catch {}
        }
        return function (s, a) {
          if ((i.invalidate(t, !1), !!s)) {
            var l = i.getQuery(t),
              u = l.observableQuery,
              c = l.document,
              f = u ? u.options.fetchPolicy : n.fetchPolicy;
            if (f !== "standby") {
              var d = tc(s.networkStatus),
                v = u && u.getLastResult(),
                y = !!(v && v.networkStatus !== s.networkStatus),
                m =
                  n.returnPartialData ||
                  (!a && s.previousVariables) ||
                  (y && n.notifyOnNetworkStatusChange) ||
                  f === "cache-only" ||
                  f === "cache-and-network";
              if (!(d && !m)) {
                var x = Qn(s.graphQLErrors),
                  T = (u && u.options.errorPolicy) || n.errorPolicy || "none";
                if ((T === "none" && x) || s.networkError)
                  return o(
                    "error",
                    new Yt({
                      graphQLErrors: s.graphQLErrors,
                      networkError: s.networkError,
                    }),
                  );
                try {
                  var D = void 0,
                    N = void 0;
                  if (a)
                    (f !== "no-cache" &&
                      f !== "network-only" &&
                      i.setQuery(t, function () {
                        return { newData: null };
                      }),
                      (D = a.result),
                      (N = !a.complete));
                  else {
                    var C = u && u.getLastError(),
                      $ =
                        T !== "none" &&
                        (C && C.graphQLErrors) !== s.graphQLErrors;
                    if (v && v.data && !$) ((D = v.data), (N = !1));
                    else {
                      var g = i.dataStore
                        .getCache()
                        .diff({
                          query: c,
                          variables: s.previousVariables || s.variables,
                          returnPartialData: !0,
                          optimistic: !0,
                        });
                      ((D = g.result), (N = !g.complete));
                    }
                  }
                  var E = N && !(n.returnPartialData || f === "cache-only"),
                    k = {
                      data: E ? v && v.data : D,
                      loading: d,
                      networkStatus: s.networkStatus,
                      stale: E,
                    };
                  (T === "all" && x && (k.errors = s.graphQLErrors),
                    o("next", k));
                } catch (S) {
                  o("error", new Yt({ networkError: S }));
                }
              }
            }
          }
        };
      }),
      (e.prototype.transform = function (t) {
        var n = this.transformCache;
        if (!n.has(t)) {
          var r = this.dataStore.getCache(),
            i = r.transformDocument(t),
            o = Lv(r.transformForLink(i)),
            s = this.localState.clientQuery(i),
            a = this.localState.serverQuery(o),
            l = {
              document: i,
              hasClientExports: Dv(i),
              hasForcedResolvers: this.localState.shouldForceResolvers(i),
              clientQuery: s,
              serverQuery: a,
              defaultVars: bs(Fr(i)),
            },
            u = function (c) {
              c && !n.has(c) && n.set(c, l);
            };
          (u(t), u(i), u(s), u(a));
        }
        return n.get(t);
      }),
      (e.prototype.getVariables = function (t, n) {
        return R(R({}, this.transform(t).defaultVars), n);
      }),
      (e.prototype.watchQuery = function (t, n) {
        (n === void 0 && (n = !0),
          ve(t.fetchPolicy !== "standby", 11),
          (t.variables = this.getVariables(t.query, t.variables)),
          typeof t.notifyOnNetworkStatusChange > "u" &&
            (t.notifyOnNetworkStatusChange = !1));
        var r = R({}, t);
        return new lp({ queryManager: this, options: r, shouldSubscribe: n });
      }),
      (e.prototype.query = function (t) {
        var n = this;
        return (
          ve(t.query, 12),
          ve(t.query.kind === "Document", 13),
          ve(!t.returnPartialData, 14),
          ve(!t.pollInterval, 15),
          new Promise(function (r, i) {
            var o = n.watchQuery(t, !1);
            (n.fetchQueryRejectFns.set("query:" + o.queryId, i),
              o
                .result()
                .then(r, i)
                .then(function () {
                  return n.fetchQueryRejectFns.delete("query:" + o.queryId);
                }));
          })
        );
      }),
      (e.prototype.generateQueryId = function () {
        return String(this.idCounter++);
      }),
      (e.prototype.stopQueryInStore = function (t) {
        (this.stopQueryInStoreNoBroadcast(t), this.broadcastQueries());
      }),
      (e.prototype.stopQueryInStoreNoBroadcast = function (t) {
        (this.stopPollingQuery(t),
          this.queryStore.stopQuery(t),
          this.invalidate(t));
      }),
      (e.prototype.addQueryListener = function (t, n) {
        this.setQuery(t, function (r) {
          var i = r.listeners;
          return (i.add(n), { invalidated: !1 });
        });
      }),
      (e.prototype.updateQueryWatch = function (t, n, r) {
        var i = this,
          o = this.getQuery(t).cancel;
        o && o();
        var s = function () {
          var a = null,
            l = i.getQuery(t).observableQuery;
          if (l) {
            var u = l.getLastResult();
            u && (a = u.data);
          }
          return a;
        };
        return this.dataStore.getCache().watch({
          query: n,
          variables: r.variables,
          optimistic: !0,
          previousResult: s,
          callback: function (a) {
            i.setQuery(t, function () {
              return { invalidated: !0, newData: a };
            });
          },
        });
      }),
      (e.prototype.addObservableQuery = function (t, n) {
        this.setQuery(t, function () {
          return { observableQuery: n };
        });
      }),
      (e.prototype.removeObservableQuery = function (t) {
        var n = this.getQuery(t).cancel;
        (this.setQuery(t, function () {
          return { observableQuery: null };
        }),
          n && n());
      }),
      (e.prototype.clearStore = function () {
        this.fetchQueryRejectFns.forEach(function (n) {
          n(new ze(16));
        });
        var t = [];
        return (
          this.queries.forEach(function (n, r) {
            var i = n.observableQuery;
            i && t.push(r);
          }),
          this.queryStore.reset(t),
          this.mutationStore.reset(),
          this.dataStore.reset()
        );
      }),
      (e.prototype.resetStore = function () {
        var t = this;
        return this.clearStore().then(function () {
          return t.reFetchObservableQueries();
        });
      }),
      (e.prototype.reFetchObservableQueries = function (t) {
        var n = this;
        t === void 0 && (t = !1);
        var r = [];
        return (
          this.queries.forEach(function (i, o) {
            var s = i.observableQuery;
            if (s) {
              var a = s.options.fetchPolicy;
              (s.resetLastResults(),
                a !== "cache-only" &&
                  (t || a !== "standby") &&
                  r.push(s.refetch()),
                n.setQuery(o, function () {
                  return { newData: null };
                }),
                n.invalidate(o));
            }
          }),
          this.broadcastQueries(),
          Promise.all(r)
        );
      }),
      (e.prototype.observeQuery = function (t, n, r) {
        return (
          this.addQueryListener(t, this.queryListenerForObserver(t, n, r)),
          this.fetchQuery(t, n)
        );
      }),
      (e.prototype.startQuery = function (t, n, r) {
        return (
          this.addQueryListener(t, r),
          this.fetchQuery(t, n).catch(function () {}),
          t
        );
      }),
      (e.prototype.startGraphQLSubscription = function (t) {
        var n = this,
          r = t.query,
          i = t.fetchPolicy,
          o = t.variables;
        ((r = this.transform(r).document), (o = this.getVariables(r, o)));
        var s = function (l) {
          return n.getObservableFromLink(r, {}, l, !1).map(function (u) {
            if (
              ((!i || i !== "no-cache") &&
                (n.dataStore.markSubscriptionResult(u, r, l),
                n.broadcastQueries()),
              yn(u))
            )
              throw new Yt({ graphQLErrors: u.errors });
            return u;
          });
        };
        if (this.transform(r).hasClientExports) {
          var a = this.localState.addExportedVariables(r, o).then(s);
          return new xr(function (l) {
            var u = null;
            return (
              a.then(function (c) {
                return (u = c.subscribe(l));
              }, l.error),
              function () {
                return u && u.unsubscribe();
              }
            );
          });
        }
        return s(o);
      }),
      (e.prototype.stopQuery = function (t) {
        (this.stopQueryNoBroadcast(t), this.broadcastQueries());
      }),
      (e.prototype.stopQueryNoBroadcast = function (t) {
        (this.stopQueryInStoreNoBroadcast(t), this.removeQuery(t));
      }),
      (e.prototype.removeQuery = function (t) {
        (this.fetchQueryRejectFns.delete("query:" + t),
          this.fetchQueryRejectFns.delete("fetchRequest:" + t),
          this.getQuery(t).subscriptions.forEach(function (n) {
            return n.unsubscribe();
          }),
          this.queries.delete(t));
      }),
      (e.prototype.getCurrentQueryResult = function (t, n) {
        n === void 0 && (n = !0);
        var r = t.options,
          i = r.variables,
          o = r.query,
          s = r.fetchPolicy,
          a = r.returnPartialData,
          l = t.getLastResult(),
          u = this.getQuery(t.queryId).newData;
        if (u && u.complete) return { data: u.result, partial: !1 };
        if (s === "no-cache" || s === "network-only")
          return { data: void 0, partial: !1 };
        var c = this.dataStore
            .getCache()
            .diff({
              query: o,
              variables: i,
              previousResult: l ? l.data : void 0,
              returnPartialData: !0,
              optimistic: n,
            }),
          f = c.result,
          d = c.complete;
        return { data: d || a ? f : void 0, partial: !d };
      }),
      (e.prototype.getQueryWithPreviousResult = function (t) {
        var n;
        if (typeof t == "string") {
          var r = this.getQuery(t).observableQuery;
          (ve(r, 17), (n = r));
        } else n = t;
        var i = n.options,
          o = i.variables,
          s = i.query;
        return {
          previousResult: this.getCurrentQueryResult(n, !1).data,
          variables: o,
          document: s,
        };
      }),
      (e.prototype.broadcastQueries = function () {
        var t = this;
        (this.onBroadcast(),
          this.queries.forEach(function (n, r) {
            n.invalidated &&
              n.listeners.forEach(function (i) {
                i && i(t.queryStore.get(r), n.newData);
              });
          }));
      }),
      (e.prototype.getLocalState = function () {
        return this.localState;
      }),
      (e.prototype.getObservableFromLink = function (t, n, r, i) {
        var o = this;
        i === void 0 && (i = this.queryDeduplication);
        var s,
          a = this.transform(t).serverQuery;
        if (a) {
          var l = this,
            u = l.inFlightLinkObservables,
            c = l.link,
            f = {
              query: a,
              variables: r,
              operationName: gs(a) || void 0,
              context: this.prepareContext(R(R({}, n), { forceFetch: !i })),
            };
          if (((n = f.context), i)) {
            var d = u.get(a) || new Map();
            u.set(a, d);
            var v = JSON.stringify(r);
            if (((s = d.get(v)), !s)) {
              d.set(v, (s = Ha(pi(c, f))));
              var y = function () {
                  (d.delete(v), d.size || u.delete(a), m.unsubscribe());
                },
                m = s.subscribe({ next: y, error: y, complete: y });
            }
          } else s = Ha(pi(c, f));
        } else ((s = xr.of({ data: {} })), (n = this.prepareContext(n)));
        var x = this.transform(t).clientQuery;
        return (
          x &&
            (s = hp(s, function (T) {
              return o.localState.runResolvers({
                document: x,
                remoteResult: T,
                context: n,
                variables: r,
              });
            })),
          s
        );
      }),
      (e.prototype.fetchRequest = function (t) {
        var n = this,
          r = t.requestId,
          i = t.queryId,
          o = t.document,
          s = t.options,
          a = t.fetchMoreForQueryId,
          l = s.variables,
          u = s.errorPolicy,
          c = u === void 0 ? "none" : u,
          f = s.fetchPolicy,
          d,
          v;
        return new Promise(function (y, m) {
          var x = n.getObservableFromLink(o, s.context, l),
            T = "fetchRequest:" + i;
          n.fetchQueryRejectFns.set(T, m);
          var D = function () {
              (n.fetchQueryRejectFns.delete(T),
                n.setQuery(i, function (C) {
                  var $ = C.subscriptions;
                  $.delete(N);
                }));
            },
            N = x
              .map(function (C) {
                if (
                  (r >= n.getQuery(i).lastRequestId &&
                    (n.markQueryResult(i, C, s, a),
                    n.queryStore.markQueryResult(i, C, a),
                    n.invalidate(i),
                    n.invalidate(a),
                    n.broadcastQueries()),
                  c === "none" && Qn(C.errors))
                )
                  return m(new Yt({ graphQLErrors: C.errors }));
                if ((c === "all" && (v = C.errors), a || f === "no-cache"))
                  d = C.data;
                else {
                  var $ = n.dataStore
                      .getCache()
                      .diff({
                        variables: l,
                        query: o,
                        optimistic: !1,
                        returnPartialData: !0,
                      }),
                    g = $.result,
                    E = $.complete;
                  (E || s.returnPartialData) && (d = g);
                }
              })
              .subscribe({
                error: function (C) {
                  (D(), m(C));
                },
                complete: function () {
                  (D(),
                    y({
                      data: d,
                      errors: v,
                      loading: !1,
                      networkStatus: Oe.ready,
                      stale: !1,
                    }));
                },
              });
          n.setQuery(i, function (C) {
            var $ = C.subscriptions;
            $.add(N);
          });
        });
      }),
      (e.prototype.getQuery = function (t) {
        return (
          this.queries.get(t) || {
            listeners: new Set(),
            invalidated: !1,
            document: null,
            newData: null,
            lastRequestId: 1,
            observableQuery: null,
            subscriptions: new Set(),
          }
        );
      }),
      (e.prototype.setQuery = function (t, n) {
        var r = this.getQuery(t),
          i = R(R({}, r), n(r));
        this.queries.set(t, i);
      }),
      (e.prototype.invalidate = function (t, n) {
        (n === void 0 && (n = !0),
          t &&
            this.setQuery(t, function () {
              return { invalidated: n };
            }));
      }),
      (e.prototype.prepareContext = function (t) {
        t === void 0 && (t = {});
        var n = this.localState.prepareContext(t);
        return R(R({}, n), { clientAwareness: this.clientAwareness });
      }),
      (e.prototype.checkInFlight = function (t) {
        var n = this.queryStore.get(t);
        return (
          n && n.networkStatus !== Oe.ready && n.networkStatus !== Oe.error
        );
      }),
      (e.prototype.startPollingQuery = function (t, n, r) {
        var i = this,
          o = t.pollInterval;
        if ((ve(o, 18), !this.ssrMode)) {
          var s = this.pollingInfoByQueryId.get(n);
          (s || this.pollingInfoByQueryId.set(n, (s = {})),
            (s.interval = o),
            (s.options = R(R({}, t), { fetchPolicy: "network-only" })));
          var a = function () {
              var u = i.pollingInfoByQueryId.get(n);
              u &&
                (i.checkInFlight(n)
                  ? l()
                  : i.fetchQuery(n, u.options, Sn.poll).then(l, l));
            },
            l = function () {
              var u = i.pollingInfoByQueryId.get(n);
              u &&
                (clearTimeout(u.timeout),
                (u.timeout = setTimeout(a, u.interval)));
            };
          (r && this.addQueryListener(n, r), l());
        }
        return n;
      }),
      (e.prototype.stopPollingQuery = function (t) {
        this.pollingInfoByQueryId.delete(t);
      }),
      e
    );
  })(),
  mp = (function () {
    function e(t) {
      this.cache = t;
    }
    return (
      (e.prototype.getCache = function () {
        return this.cache;
      }),
      (e.prototype.markQueryResult = function (t, n, r, i, o) {
        o === void 0 && (o = !1);
        var s = !yn(t);
        (o && yn(t) && t.data && (s = !0),
          !i &&
            s &&
            this.cache.write({
              result: t.data,
              dataId: "ROOT_QUERY",
              query: n,
              variables: r,
            }));
      }),
      (e.prototype.markSubscriptionResult = function (t, n, r) {
        yn(t) ||
          this.cache.write({
            result: t.data,
            dataId: "ROOT_SUBSCRIPTION",
            query: n,
            variables: r,
          });
      }),
      (e.prototype.markMutationInit = function (t) {
        var n = this;
        if (t.optimisticResponse) {
          var r;
          (typeof t.optimisticResponse == "function"
            ? (r = t.optimisticResponse(t.variables))
            : (r = t.optimisticResponse),
            this.cache.recordOptimisticTransaction(function (i) {
              var o = n.cache;
              n.cache = i;
              try {
                n.markMutationResult({
                  mutationId: t.mutationId,
                  result: { data: r },
                  document: t.document,
                  variables: t.variables,
                  updateQueries: t.updateQueries,
                  update: t.update,
                });
              } finally {
                n.cache = o;
              }
            }, t.mutationId));
        }
      }),
      (e.prototype.markMutationResult = function (t) {
        var n = this;
        if (!yn(t.result)) {
          var r = [
              {
                result: t.result.data,
                dataId: "ROOT_MUTATION",
                query: t.document,
                variables: t.variables,
              },
            ],
            i = t.updateQueries;
          (i &&
            Object.keys(i).forEach(function (o) {
              var s = i[o],
                a = s.query,
                l = s.updater,
                u = n.cache.diff({
                  query: a.document,
                  variables: a.variables,
                  returnPartialData: !0,
                  optimistic: !1,
                }),
                c = u.result,
                f = u.complete;
              if (f) {
                var d = No(function () {
                  return l(c, {
                    mutationResult: t.result,
                    queryName: gs(a.document) || void 0,
                    queryVariables: a.variables,
                  });
                });
                d &&
                  r.push({
                    result: d,
                    dataId: "ROOT_QUERY",
                    query: a.document,
                    variables: a.variables,
                  });
              }
            }),
            this.cache.performTransaction(function (o) {
              r.forEach(function (a) {
                return o.write(a);
              });
              var s = t.update;
              s &&
                No(function () {
                  return s(o, t.result);
                });
            }));
        }
      }),
      (e.prototype.markMutationComplete = function (t) {
        var n = t.mutationId,
          r = t.optimisticResponse;
        r && this.cache.removeOptimistic(n);
      }),
      (e.prototype.markUpdateQueryResult = function (t, n, r) {
        this.cache.write({
          result: r,
          dataId: "ROOT_QUERY",
          variables: n,
          query: t,
        });
      }),
      (e.prototype.reset = function () {
        return this.cache.reset();
      }),
      e
    );
  })(),
  gp = "2.6.10",
  yp = (function () {
    function e(t) {
      var n = this;
      ((this.defaultOptions = {}),
        (this.resetStoreCallbacks = []),
        (this.clearStoreCallbacks = []));
      var r = t.cache,
        i = t.ssrMode,
        o = i === void 0 ? !1 : i,
        s = t.ssrForceFetchDelay,
        a = s === void 0 ? 0 : s,
        l = t.connectToDevTools,
        u = t.queryDeduplication,
        c = u === void 0 ? !0 : u,
        f = t.defaultOptions,
        d = t.assumeImmutableResults,
        v = d === void 0 ? !1 : d,
        y = t.resolvers,
        m = t.typeDefs,
        x = t.fragmentMatcher,
        T = t.name,
        D = t.version,
        N = t.link;
      if ((!N && y && (N = Ge.empty()), !N || !r)) throw new ze(4);
      ((this.link = N),
        (this.cache = r),
        (this.store = new mp(r)),
        (this.disableNetworkFetches = o || a > 0),
        (this.queryDeduplication = c),
        (this.defaultOptions = f || {}),
        (this.typeDefs = m),
        a &&
          setTimeout(function () {
            return (n.disableNetworkFetches = !1);
          }, a),
        (this.watchQuery = this.watchQuery.bind(this)),
        (this.query = this.query.bind(this)),
        (this.mutate = this.mutate.bind(this)),
        (this.resetStore = this.resetStore.bind(this)),
        (this.reFetchObservableQueries =
          this.reFetchObservableQueries.bind(this)));
      var C = !1;
      ((typeof l > "u" ? C : l && typeof window < "u") &&
        (window.__APOLLO_CLIENT__ = this),
        (this.version = gp),
        (this.localState = new nc({
          cache: r,
          client: this,
          resolvers: y,
          fragmentMatcher: x,
        })),
        (this.queryManager = new pp({
          link: this.link,
          store: this.store,
          queryDeduplication: c,
          ssrMode: o,
          clientAwareness: { name: T, version: D },
          localState: this.localState,
          assumeImmutableResults: v,
          onBroadcast: function () {
            n.devToolsHookCb &&
              n.devToolsHookCb({
                action: {},
                state: {
                  queries: n.queryManager.queryStore.getStore(),
                  mutations: n.queryManager.mutationStore.getStore(),
                },
                dataWithOptimisticResults: n.cache.extract(!0),
              });
          },
        })));
    }
    return (
      (e.prototype.stop = function () {
        this.queryManager.stop();
      }),
      (e.prototype.watchQuery = function (t) {
        return (
          this.defaultOptions.watchQuery &&
            (t = R(R({}, this.defaultOptions.watchQuery), t)),
          this.disableNetworkFetches &&
            (t.fetchPolicy === "network-only" ||
              t.fetchPolicy === "cache-and-network") &&
            (t = R(R({}, t), { fetchPolicy: "cache-first" })),
          this.queryManager.watchQuery(t)
        );
      }),
      (e.prototype.query = function (t) {
        return (
          this.defaultOptions.query &&
            (t = R(R({}, this.defaultOptions.query), t)),
          ve(t.fetchPolicy !== "cache-and-network", 5),
          this.disableNetworkFetches &&
            t.fetchPolicy === "network-only" &&
            (t = R(R({}, t), { fetchPolicy: "cache-first" })),
          this.queryManager.query(t)
        );
      }),
      (e.prototype.mutate = function (t) {
        return (
          this.defaultOptions.mutate &&
            (t = R(R({}, this.defaultOptions.mutate), t)),
          this.queryManager.mutate(t)
        );
      }),
      (e.prototype.subscribe = function (t) {
        return this.queryManager.startGraphQLSubscription(t);
      }),
      (e.prototype.readQuery = function (t, n) {
        return (n === void 0 && (n = !1), this.cache.readQuery(t, n));
      }),
      (e.prototype.readFragment = function (t, n) {
        return (n === void 0 && (n = !1), this.cache.readFragment(t, n));
      }),
      (e.prototype.writeQuery = function (t) {
        var n = this.cache.writeQuery(t);
        return (this.queryManager.broadcastQueries(), n);
      }),
      (e.prototype.writeFragment = function (t) {
        var n = this.cache.writeFragment(t);
        return (this.queryManager.broadcastQueries(), n);
      }),
      (e.prototype.writeData = function (t) {
        var n = this.cache.writeData(t);
        return (this.queryManager.broadcastQueries(), n);
      }),
      (e.prototype.__actionHookForDevTools = function (t) {
        this.devToolsHookCb = t;
      }),
      (e.prototype.__requestRaw = function (t) {
        return pi(this.link, t);
      }),
      (e.prototype.initQueryManager = function () {
        return this.queryManager;
      }),
      (e.prototype.resetStore = function () {
        var t = this;
        return Promise.resolve()
          .then(function () {
            return t.queryManager.clearStore();
          })
          .then(function () {
            return Promise.all(
              t.resetStoreCallbacks.map(function (n) {
                return n();
              }),
            );
          })
          .then(function () {
            return t.reFetchObservableQueries();
          });
      }),
      (e.prototype.clearStore = function () {
        var t = this;
        return Promise.resolve()
          .then(function () {
            return t.queryManager.clearStore();
          })
          .then(function () {
            return Promise.all(
              t.clearStoreCallbacks.map(function (n) {
                return n();
              }),
            );
          });
      }),
      (e.prototype.onResetStore = function (t) {
        var n = this;
        return (
          this.resetStoreCallbacks.push(t),
          function () {
            n.resetStoreCallbacks = n.resetStoreCallbacks.filter(function (r) {
              return r !== t;
            });
          }
        );
      }),
      (e.prototype.onClearStore = function (t) {
        var n = this;
        return (
          this.clearStoreCallbacks.push(t),
          function () {
            n.clearStoreCallbacks = n.clearStoreCallbacks.filter(function (r) {
              return r !== t;
            });
          }
        );
      }),
      (e.prototype.reFetchObservableQueries = function (t) {
        return this.queryManager.reFetchObservableQueries(t);
      }),
      (e.prototype.extract = function (t) {
        return this.cache.extract(t);
      }),
      (e.prototype.restore = function (t) {
        return this.cache.restore(t);
      }),
      (e.prototype.addResolvers = function (t) {
        this.localState.addResolvers(t);
      }),
      (e.prototype.setResolvers = function (t) {
        this.localState.setResolvers(t);
      }),
      (e.prototype.getResolvers = function () {
        return this.localState.getResolvers();
      }),
      (e.prototype.setLocalStateFragmentMatcher = function (t) {
        this.localState.setFragmentMatcher(t);
      }),
      e
    );
  })();
function bp(e) {
  var t = {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GeneratedClientQuery" },
      selectionSet: mi(e),
    },
    n = { kind: "Document", definitions: [t] };
  return n;
}
function wp(e, t) {
  var n = {
      kind: "FragmentDefinition",
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: t || "__FakeType" },
      },
      name: { kind: "Name", value: "GeneratedClientQuery" },
      selectionSet: mi(e),
    },
    r = { kind: "Document", definitions: [n] };
  return r;
}
function mi(e) {
  if (
    typeof e == "number" ||
    typeof e == "boolean" ||
    typeof e == "string" ||
    typeof e > "u" ||
    e === null
  )
    return null;
  if (Array.isArray(e)) return mi(e[0]);
  var t = [];
  Object.keys(e).forEach(function (r) {
    var i = mi(e[r]),
      o = {
        kind: "Field",
        name: { kind: "Name", value: r },
        selectionSet: i || void 0,
      };
    t.push(o);
  });
  var n = { kind: "SelectionSet", selections: t };
  return n;
}
var kp = {
    kind: "Document",
    definitions: [
      {
        kind: "OperationDefinition",
        operation: "query",
        name: null,
        variableDefinitions: null,
        directives: [],
        selectionSet: {
          kind: "SelectionSet",
          selections: [
            {
              kind: "Field",
              alias: null,
              name: { kind: "Name", value: "__typename" },
              arguments: [],
              directives: [],
              selectionSet: null,
            },
          ],
        },
      },
    ],
  },
  Sp = (function () {
    function e() {}
    return (
      (e.prototype.transformDocument = function (t) {
        return t;
      }),
      (e.prototype.transformForLink = function (t) {
        return t;
      }),
      (e.prototype.readQuery = function (t, n) {
        return (
          n === void 0 && (n = !1),
          this.read({ query: t.query, variables: t.variables, optimistic: n })
        );
      }),
      (e.prototype.readFragment = function (t, n) {
        return (
          n === void 0 && (n = !1),
          this.read({
            query: Oa(t.fragment, t.fragmentName),
            variables: t.variables,
            rootId: t.id,
            optimistic: n,
          })
        );
      }),
      (e.prototype.writeQuery = function (t) {
        this.write({
          dataId: "ROOT_QUERY",
          result: t.data,
          query: t.query,
          variables: t.variables,
        });
      }),
      (e.prototype.writeFragment = function (t) {
        this.write({
          dataId: t.id,
          result: t.data,
          variables: t.variables,
          query: Oa(t.fragment, t.fragmentName),
        });
      }),
      (e.prototype.writeData = function (t) {
        var n = t.id,
          r = t.data;
        if (typeof n < "u") {
          var i = null;
          try {
            i = this.read({ rootId: n, optimistic: !1, query: kp });
          } catch {}
          var o = (i && i.__typename) || "__ClientData",
            s = Object.assign({ __typename: o }, r);
          this.writeFragment({ id: n, fragment: wp(s, o), data: s });
        } else this.writeQuery({ query: bp(r), data: r });
      }),
      e
    );
  })(),
  Ne = null,
  Ra = {},
  _p = 1,
  xp = function () {
    return (function () {
      function e() {
        this.id = [
          "slot",
          _p++,
          Date.now(),
          Math.random().toString(36).slice(2),
        ].join(":");
      }
      return (
        (e.prototype.hasValue = function () {
          for (var t = Ne; t; t = t.parent)
            if (this.id in t.slots) {
              var n = t.slots[this.id];
              if (n === Ra) break;
              return (t !== Ne && (Ne.slots[this.id] = n), !0);
            }
          return (Ne && (Ne.slots[this.id] = Ra), !1);
        }),
        (e.prototype.getValue = function () {
          if (this.hasValue()) return Ne.slots[this.id];
        }),
        (e.prototype.withValue = function (t, n, r, i) {
          var o,
            s = ((o = { __proto__: null }), (o[this.id] = t), o),
            a = Ne;
          Ne = { parent: a, slots: s };
          try {
            return n.apply(i, r);
          } finally {
            Ne = a;
          }
        }),
        (e.bind = function (t) {
          var n = Ne;
          return function () {
            var r = Ne;
            try {
              return ((Ne = n), t.apply(this, arguments));
            } finally {
              Ne = r;
            }
          };
        }),
        (e.noContext = function (t, n, r) {
          if (Ne) {
            var i = Ne;
            try {
              return ((Ne = null), t.apply(r, n));
            } finally {
              Ne = i;
            }
          } else return t.apply(r, n);
        }),
        e
      );
    })();
  },
  oo = "@wry/context:Slot",
  so = Array,
  _s =
    so[oo] ||
    (function () {
      var e = xp();
      try {
        Object.defineProperty(so, oo, {
          value: (so[oo] = e),
          enumerable: !1,
          writable: !1,
          configurable: !1,
        });
      } finally {
        return e;
      }
    })();
_s.bind;
_s.noContext;
function Mp() {}
var Cp = (function () {
    function e(t, n) {
      (t === void 0 && (t = 1 / 0),
        n === void 0 && (n = Mp),
        (this.max = t),
        (this.dispose = n),
        (this.map = new Map()),
        (this.newest = null),
        (this.oldest = null));
    }
    return (
      (e.prototype.has = function (t) {
        return this.map.has(t);
      }),
      (e.prototype.get = function (t) {
        var n = this.getEntry(t);
        return n && n.value;
      }),
      (e.prototype.getEntry = function (t) {
        var n = this.map.get(t);
        if (n && n !== this.newest) {
          var r = n.older,
            i = n.newer;
          (i && (i.older = r),
            r && (r.newer = i),
            (n.older = this.newest),
            (n.older.newer = n),
            (n.newer = null),
            (this.newest = n),
            n === this.oldest && (this.oldest = i));
        }
        return n;
      }),
      (e.prototype.set = function (t, n) {
        var r = this.getEntry(t);
        return r
          ? (r.value = n)
          : ((r = { key: t, value: n, newer: null, older: this.newest }),
            this.newest && (this.newest.newer = r),
            (this.newest = r),
            (this.oldest = this.oldest || r),
            this.map.set(t, r),
            r.value);
      }),
      (e.prototype.clean = function () {
        for (; this.oldest && this.map.size > this.max; )
          this.delete(this.oldest.key);
      }),
      (e.prototype.delete = function (t) {
        var n = this.map.get(t);
        return n
          ? (n === this.newest && (this.newest = n.older),
            n === this.oldest && (this.oldest = n.newer),
            n.newer && (n.newer.older = n.older),
            n.older && (n.older.newer = n.newer),
            this.map.delete(t),
            this.dispose(n.value, t),
            !0)
          : !1;
      }),
      e
    );
  })(),
  gi = new _s(),
  Ep = [],
  $o = [],
  Tp = 100;
function Gn(e, t) {
  if (!e) throw new Error(t || "assertion failure");
}
function Op(e, t) {
  var n = e.length;
  return n > 0 && n === t.length && e[n - 1] === t[n - 1];
}
function rc(e) {
  switch (e.length) {
    case 0:
      throw new Error("unknown value");
    case 1:
      return e[0];
    case 2:
      throw e[1];
  }
}
function Dp(e) {
  return e.slice(0);
}
var Vp = (function () {
  function e(t, n) {
    ((this.fn = t),
      (this.args = n),
      (this.parents = new Set()),
      (this.childValues = new Map()),
      (this.dirtyChildren = null),
      (this.dirty = !0),
      (this.recomputing = !1),
      (this.value = []),
      ++e.count);
  }
  return (
    (e.prototype.recompute = function () {
      if (
        (Gn(!this.recomputing, "already recomputing"), !(!Np(this) && Po(this)))
      )
        return Xn(this) ? Fp(this) : rc(this.value);
    }),
    (e.prototype.setDirty = function () {
      this.dirty ||
        ((this.dirty = !0), (this.value.length = 0), ic(this), zo(this));
    }),
    (e.prototype.dispose = function () {
      var t = this;
      (uc(this).forEach(Po),
        zo(this),
        this.parents.forEach(function (n) {
          (n.setDirty(), cc(n, t));
        }));
    }),
    (e.count = 0),
    e
  );
})();
function Np(e) {
  var t = gi.getValue();
  if (t)
    return (
      e.parents.add(t),
      t.childValues.has(e) || t.childValues.set(e, []),
      Xn(e) ? sc(t, e) : ac(t, e),
      t
    );
}
function Fp(e) {
  var t = uc(e);
  return (gi.withValue(e, $p, [e]), zp(e) && Pp(e), t.forEach(Po), rc(e.value));
}
function $p(e) {
  ((e.recomputing = !0), (e.value.length = 0));
  try {
    e.value[0] = e.fn.apply(null, e.args);
  } catch (t) {
    e.value[1] = t;
  }
  e.recomputing = !1;
}
function Xn(e) {
  return e.dirty || !!(e.dirtyChildren && e.dirtyChildren.size);
}
function Pp(e) {
  ((e.dirty = !1), !Xn(e) && oc(e));
}
function ic(e) {
  e.parents.forEach(function (t) {
    return sc(t, e);
  });
}
function oc(e) {
  e.parents.forEach(function (t) {
    return ac(t, e);
  });
}
function sc(e, t) {
  if ((Gn(e.childValues.has(t)), Gn(Xn(t)), !e.dirtyChildren))
    e.dirtyChildren = $o.pop() || new Set();
  else if (e.dirtyChildren.has(t)) return;
  (e.dirtyChildren.add(t), ic(e));
}
function ac(e, t) {
  (Gn(e.childValues.has(t)), Gn(!Xn(t)));
  var n = e.childValues.get(t);
  (n.length === 0
    ? e.childValues.set(t, Dp(t.value))
    : Op(n, t.value) || e.setDirty(),
    lc(e, t),
    !Xn(e) && oc(e));
}
function lc(e, t) {
  var n = e.dirtyChildren;
  n &&
    (n.delete(t),
    n.size === 0 && ($o.length < Tp && $o.push(n), (e.dirtyChildren = null)));
}
function Po(e) {
  return (
    e.parents.size === 0 &&
    typeof e.reportOrphan == "function" &&
    e.reportOrphan() === !0
  );
}
function uc(e) {
  var t = Ep;
  return (
    e.childValues.size > 0 &&
      ((t = []),
      e.childValues.forEach(function (n, r) {
        (cc(e, r), t.push(r));
      })),
    Gn(e.dirtyChildren === null),
    t
  );
}
function cc(e, t) {
  (t.parents.delete(e), e.childValues.delete(t), lc(e, t));
}
function zp(e) {
  if (typeof e.subscribe == "function")
    try {
      (zo(e), (e.unsubscribe = e.subscribe.apply(null, e.args)));
    } catch {
      return (e.setDirty(), !1);
    }
  return !0;
}
function zo(e) {
  var t = e.unsubscribe;
  typeof t == "function" && ((e.unsubscribe = void 0), t());
}
var xs = (function () {
  function e(t) {
    this.weakness = t;
  }
  return (
    (e.prototype.lookup = function () {
      for (var t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
      return this.lookupArray(t);
    }),
    (e.prototype.lookupArray = function (t) {
      var n = this;
      return (
        t.forEach(function (r) {
          return (n = n.getChildTrie(r));
        }),
        n.data || (n.data = Object.create(null))
      );
    }),
    (e.prototype.getChildTrie = function (t) {
      var n =
          this.weakness && Ip(t)
            ? this.weak || (this.weak = new WeakMap())
            : this.strong || (this.strong = new Map()),
        r = n.get(t);
      return (r || n.set(t, (r = new e(this.weakness))), r);
    }),
    e
  );
})();
function Ip(e) {
  switch (typeof e) {
    case "object":
      if (e === null) break;
    case "function":
      return !0;
  }
  return !1;
}
var Lp = new xs(typeof WeakMap == "function");
function Hp() {
  for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
  return Lp.lookupArray(e);
}
var ao = new Set();
function vr(e, t) {
  t === void 0 && (t = Object.create(null));
  var n = new Cp(t.max || Math.pow(2, 16), function (s) {
      return s.dispose();
    }),
    r = !!t.disposable,
    i = t.makeCacheKey || Hp;
  function o() {
    if (!(r && !gi.hasValue())) {
      var s = i.apply(null, arguments);
      if (s === void 0) return e.apply(null, arguments);
      var a = Array.prototype.slice.call(arguments),
        l = n.get(s);
      l
        ? (l.args = a)
        : ((l = new Vp(e, a)),
          n.set(s, l),
          (l.subscribe = t.subscribe),
          r &&
            (l.reportOrphan = function () {
              return n.delete(s);
            }));
      var u = l.recompute();
      return (
        n.set(s, l),
        ao.add(n),
        gi.hasValue() ||
          (ao.forEach(function (c) {
            return c.clean();
          }),
          ao.clear()),
        r ? void 0 : u
      );
    }
  }
  return (
    (o.dirty = function () {
      var s = i.apply(null, arguments),
        a = s !== void 0 && n.get(s);
      a && a.setDirty();
    }),
    o
  );
}
var Rp = (function () {
    function e() {}
    return (
      (e.prototype.ensureReady = function () {
        return Promise.resolve();
      }),
      (e.prototype.canBypassInit = function () {
        return !0;
      }),
      (e.prototype.match = function (t, n, r) {
        var i = r.store.get(t.id),
          o = t.id === "ROOT_QUERY";
        if (!i) return o;
        var s = i.__typename,
          a = s === void 0 ? o && "Query" : s;
        return a && a === n ? !0 : "heuristic";
      }),
      e
    );
  })(),
  Aa = Object.prototype.hasOwnProperty,
  jn = (function () {
    function e(t) {
      var n = this;
      (t === void 0 && (t = Object.create(null)),
        (this.data = t),
        (this.depend = vr(
          function (r) {
            return n.data[r];
          },
          {
            disposable: !0,
            makeCacheKey: function (r) {
              return r;
            },
          },
        )));
    }
    return (
      (e.prototype.toObject = function () {
        return this.data;
      }),
      (e.prototype.get = function (t) {
        return (this.depend(t), this.data[t]);
      }),
      (e.prototype.set = function (t, n) {
        var r = this.data[t];
        n !== r && ((this.data[t] = n), this.depend.dirty(t));
      }),
      (e.prototype.delete = function (t) {
        Aa.call(this.data, t) && (delete this.data[t], this.depend.dirty(t));
      }),
      (e.prototype.clear = function () {
        this.replace(null);
      }),
      (e.prototype.replace = function (t) {
        var n = this;
        t
          ? (Object.keys(t).forEach(function (r) {
              n.set(r, t[r]);
            }),
            Object.keys(this.data).forEach(function (r) {
              Aa.call(t, r) || n.delete(r);
            }))
          : Object.keys(this.data).forEach(function (r) {
              n.delete(r);
            });
      }),
      e
    );
  })();
function qa(e) {
  return new jn(e);
}
var Ap = (function () {
  function e(t) {
    var n = this,
      r = t === void 0 ? {} : t,
      i = r.cacheKeyRoot,
      o = i === void 0 ? new xs(ks) : i,
      s = r.freezeResults,
      a = s === void 0 ? !1 : s,
      l = this,
      u = l.executeStoreQuery,
      c = l.executeSelectionSet,
      f = l.executeSubSelectedArray;
    ((this.freezeResults = a),
      (this.executeStoreQuery = vr(
        function (d) {
          return u.call(n, d);
        },
        {
          makeCacheKey: function (d) {
            var v = d.query,
              y = d.rootValue,
              m = d.contextValue,
              x = d.variableValues,
              T = d.fragmentMatcher;
            if (m.store instanceof jn)
              return o.lookup(m.store, v, T, JSON.stringify(x), y.id);
          },
        },
      )),
      (this.executeSelectionSet = vr(
        function (d) {
          return c.call(n, d);
        },
        {
          makeCacheKey: function (d) {
            var v = d.selectionSet,
              y = d.rootValue,
              m = d.execContext;
            if (m.contextValue.store instanceof jn)
              return o.lookup(
                m.contextValue.store,
                v,
                m.fragmentMatcher,
                JSON.stringify(m.variableValues),
                y.id,
              );
          },
        },
      )),
      (this.executeSubSelectedArray = vr(
        function (d) {
          return f.call(n, d);
        },
        {
          makeCacheKey: function (d) {
            var v = d.field,
              y = d.array,
              m = d.execContext;
            if (m.contextValue.store instanceof jn)
              return o.lookup(
                m.contextValue.store,
                v,
                y,
                JSON.stringify(m.variableValues),
              );
          },
        },
      )));
  }
  return (
    (e.prototype.readQueryFromStore = function (t) {
      return this.diffQueryAgainstStore(R(R({}, t), { returnPartialData: !1 }))
        .result;
    }),
    (e.prototype.diffQueryAgainstStore = function (t) {
      var n = t.store,
        r = t.query,
        i = t.variables,
        o = t.previousResult,
        s = t.returnPartialData,
        a = s === void 0 ? !0 : s,
        l = t.rootId,
        u = l === void 0 ? "ROOT_QUERY" : l,
        c = t.fragmentMatcherFunction,
        f = t.config,
        d = Fv(r);
      i = ms({}, bs(d), i);
      var v = {
          store: n,
          dataIdFromObject: f && f.dataIdFromObject,
          cacheRedirects: (f && f.cacheRedirects) || {},
        },
        y = this.executeStoreQuery({
          query: r,
          rootValue: { type: "id", id: u, generated: !0, typename: "Query" },
          contextValue: v,
          variableValues: i,
          fragmentMatcher: c,
        }),
        m = y.missing && y.missing.length > 0;
      return (
        m &&
          !a &&
          y.missing.forEach(function (x) {
            if (!x.tolerable) throw new ze(8);
          }),
        o && dt(o, y.result) && (y.result = o),
        { result: y.result, complete: !m }
      );
    }),
    (e.prototype.executeStoreQuery = function (t) {
      var n = t.query,
        r = t.rootValue,
        i = t.contextValue,
        o = t.variableValues,
        s = t.fragmentMatcher,
        a = s === void 0 ? qp : s,
        l = ys(n),
        u = Li(n),
        c = Hi(u),
        f = {
          query: n,
          fragmentMap: c,
          contextValue: i,
          variableValues: o,
          fragmentMatcher: a,
        };
      return this.executeSelectionSet({
        selectionSet: l.selectionSet,
        rootValue: r,
        execContext: f,
      });
    }),
    (e.prototype.executeSelectionSet = function (t) {
      var n = this,
        r = t.selectionSet,
        i = t.rootValue,
        o = t.execContext,
        s = o.fragmentMap,
        a = o.contextValue,
        l = o.variableValues,
        u = { result: null },
        c = [],
        f = a.store.get(i.id),
        d = (f && f.__typename) || (i.id === "ROOT_QUERY" && "Query") || void 0;
      function v(y) {
        var m;
        return (
          y.missing &&
            ((u.missing = u.missing || []),
            (m = u.missing).push.apply(m, y.missing)),
          y.result
        );
      }
      return (
        r.selections.forEach(function (y) {
          var m;
          if (ps(y, l))
            if (Mn(y)) {
              var x = v(n.executeField(f, d, y, o));
              typeof x < "u" && c.push(((m = {}), (m[Sr(y)] = x), m));
            } else {
              var T = void 0;
              if (Ii(y)) T = y;
              else if (((T = s[y.name.value]), !T)) throw new ze(9);
              var D = T.typeCondition && T.typeCondition.name.value,
                N = !D || o.fragmentMatcher(i, D, a);
              if (N) {
                var C = n.executeSelectionSet({
                  selectionSet: T.selectionSet,
                  rootValue: i,
                  execContext: o,
                });
                (N === "heuristic" &&
                  C.missing &&
                  (C = R(R({}, C), {
                    missing: C.missing.map(function ($) {
                      return R(R({}, $), { tolerable: !0 });
                    }),
                  })),
                  c.push(v(C)));
              }
            }
        }),
        (u.result = Ss(c)),
        this.freezeResults,
        u
      );
    }),
    (e.prototype.executeField = function (t, n, r, i) {
      var o = i.variableValues,
        s = i.contextValue,
        a = r.name.value,
        l = vs(r, o),
        u = { resultKey: Sr(r), directives: Tv(r, o) },
        c = Qp(t, n, a, l, s, u);
      return Array.isArray(c.result)
        ? this.combineExecResults(
            c,
            this.executeSubSelectedArray({
              field: r,
              array: c.result,
              execContext: i,
            }),
          )
        : r.selectionSet
          ? c.result == null
            ? c
            : this.combineExecResults(
                c,
                this.executeSelectionSet({
                  selectionSet: r.selectionSet,
                  rootValue: c.result,
                  execContext: i,
                }),
              )
          : (Qa(r, c.result), this.freezeResults, c);
    }),
    (e.prototype.combineExecResults = function () {
      for (var t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
      var r;
      return (
        t.forEach(function (i) {
          i.missing && ((r = r || []), r.push.apply(r, i.missing));
        }),
        { result: t.pop().result, missing: r }
      );
    }),
    (e.prototype.executeSubSelectedArray = function (t) {
      var n = this,
        r = t.field,
        i = t.array,
        o = t.execContext,
        s;
      function a(l) {
        return (
          l.missing && ((s = s || []), s.push.apply(s, l.missing)),
          l.result
        );
      }
      return (
        (i = i.map(function (l) {
          return l === null
            ? null
            : Array.isArray(l)
              ? a(
                  n.executeSubSelectedArray({
                    field: r,
                    array: l,
                    execContext: o,
                  }),
                )
              : r.selectionSet
                ? a(
                    n.executeSelectionSet({
                      selectionSet: r.selectionSet,
                      rootValue: l,
                      execContext: o,
                    }),
                  )
                : (Qa(r, l), l);
        })),
        this.freezeResults,
        { result: i, missing: s }
      );
    }),
    e
  );
})();
function Qa(e, t) {
  if (!e.selectionSet && di(t)) throw new ze(10);
}
function qp() {
  return !0;
}
function Qp(e, t, n, r, i, o) {
  var s = o.directives,
    a = n;
  (r || s) && (a = Yu(a, r, s));
  var l = void 0;
  if (
    e &&
    ((l = e[a]), typeof l > "u" && i.cacheRedirects && typeof t == "string")
  ) {
    var u = i.cacheRedirects[t];
    if (u) {
      var c = u[n];
      c &&
        (l = c(e, r, {
          getCacheKey: function (f) {
            var d = i.dataIdFromObject(f);
            return d && Gr({ id: d, typename: f.__typename });
          },
        }));
    }
  }
  return typeof l > "u"
    ? { result: l, missing: [{ object: e, fieldName: a, tolerable: !1 }] }
    : (Ev(l) && (l = l.json), { result: l });
}
var Ms = (function () {
    function e(t) {
      (t === void 0 && (t = Object.create(null)), (this.data = t));
    }
    return (
      (e.prototype.toObject = function () {
        return this.data;
      }),
      (e.prototype.get = function (t) {
        return this.data[t];
      }),
      (e.prototype.set = function (t, n) {
        this.data[t] = n;
      }),
      (e.prototype.delete = function (t) {
        this.data[t] = void 0;
      }),
      (e.prototype.clear = function () {
        this.data = Object.create(null);
      }),
      (e.prototype.replace = function (t) {
        this.data = t || Object.create(null);
      }),
      e
    );
  })(),
  jp = (function (e) {
    yt(t, e);
    function t() {
      var n = (e !== null && e.apply(this, arguments)) || this;
      return ((n.type = "WriteError"), n);
    }
    return t;
  })(Error);
function Bp(e, t) {
  var n = new jp(
    `Error writing result to store for query:
 ` + JSON.stringify(t),
  );
  return (
    (n.message +=
      `
` + e.message),
    (n.stack = e.stack),
    n
  );
}
var Wp = (function () {
  function e() {}
  return (
    (e.prototype.writeQueryToStore = function (t) {
      var n = t.query,
        r = t.result,
        i = t.store,
        o = i === void 0 ? qa() : i,
        s = t.variables,
        a = t.dataIdFromObject,
        l = t.fragmentMatcherFunction;
      return this.writeResultToStore({
        dataId: "ROOT_QUERY",
        result: r,
        document: n,
        store: o,
        variables: s,
        dataIdFromObject: a,
        fragmentMatcherFunction: l,
      });
    }),
    (e.prototype.writeResultToStore = function (t) {
      var n = t.dataId,
        r = t.result,
        i = t.document,
        o = t.store,
        s = o === void 0 ? qa() : o,
        a = t.variables,
        l = t.dataIdFromObject,
        u = t.fragmentMatcherFunction,
        c = Fr(i);
      try {
        return this.writeSelectionSetToStore({
          result: r,
          dataId: n,
          selectionSet: c.selectionSet,
          context: {
            store: s,
            processedData: {},
            variables: ms({}, bs(c), a),
            dataIdFromObject: l,
            fragmentMap: Hi(Li(i)),
            fragmentMatcherFunction: u,
          },
        });
      } catch (f) {
        throw Bp(f, i);
      }
    }),
    (e.prototype.writeSelectionSetToStore = function (t) {
      var n = this,
        r = t.result,
        i = t.dataId,
        o = t.selectionSet,
        s = t.context,
        a = s.variables,
        l = s.store,
        u = s.fragmentMap;
      return (
        o.selections.forEach(function (c) {
          var f;
          if (ps(c, a))
            if (Mn(c)) {
              var d = Sr(c),
                v = r[d];
              if (typeof v < "u")
                n.writeFieldToStore({
                  dataId: i,
                  value: v,
                  field: c,
                  context: s,
                });
              else {
                var y = !1,
                  m = !1;
                (c.directives &&
                  c.directives.length &&
                  ((y = c.directives.some(function (g) {
                    return g.name && g.name.value === "defer";
                  })),
                  (m = c.directives.some(function (g) {
                    return g.name && g.name.value === "client";
                  }))),
                  !y && !m && s.fragmentMatcherFunction);
              }
            } else {
              var x = void 0;
              Ii(c) ? (x = c) : ((x = (u || {})[c.name.value]), ve(x, 3));
              var T = !0;
              if (s.fragmentMatcherFunction && x.typeCondition) {
                var D = i || "self",
                  N = Gr({ id: D, typename: void 0 }),
                  C = {
                    store: new Ms(((f = {}), (f[D] = r), f)),
                    cacheRedirects: {},
                  },
                  $ = s.fragmentMatcherFunction(
                    N,
                    x.typeCondition.name.value,
                    C,
                  );
                T = !!$;
              }
              T &&
                n.writeSelectionSetToStore({
                  result: r,
                  selectionSet: x.selectionSet,
                  dataId: i,
                  context: s,
                });
            }
        }),
        l
      );
    }),
    (e.prototype.writeFieldToStore = function (t) {
      var n,
        r = t.field,
        i = t.value,
        o = t.dataId,
        s = t.context,
        a = s.variables,
        l = s.dataIdFromObject,
        u = s.store,
        c,
        f,
        d = Mv(r, a);
      if (!r.selectionSet || i === null)
        c = i != null && typeof i == "object" ? { type: "json", json: i } : i;
      else if (Array.isArray(i)) {
        var v = o + "." + d;
        c = this.processArrayValue(i, v, r.selectionSet, s);
      } else {
        var y = o + "." + d,
          m = !0;
        if ((Io(y) || (y = "$" + y), l)) {
          var x = l(i);
          (ve(!x || !Io(x), 4),
            (x || (typeof x == "number" && x === 0)) && ((y = x), (m = !1)));
        }
        ja(y, r, s.processedData) ||
          this.writeSelectionSetToStore({
            dataId: y,
            result: i,
            selectionSet: r.selectionSet,
            context: s,
          });
        var T = i.__typename;
        ((c = Gr({ id: y, typename: T }, m)), (f = u.get(o)));
        var D = f && f[d];
        if (D !== c && di(D)) {
          var N = D.typename !== void 0,
            C = T !== void 0,
            $ = N && C && D.typename !== T;
          (ve(!m || D.generated || $, 5),
            ve(!N || C, 6),
            D.generated && ($ ? m || u.delete(D.id) : fc(D.id, c.id, u)));
        }
      }
      ((f = u.get(o)),
        (!f || !dt(c, f[d])) &&
          u.set(o, R(R({}, f), ((n = {}), (n[d] = c), n))));
    }),
    (e.prototype.processArrayValue = function (t, n, r, i) {
      var o = this;
      return t.map(function (s, a) {
        if (s === null) return null;
        var l = n + "." + a;
        if (Array.isArray(s)) return o.processArrayValue(s, l, r, i);
        var u = !0;
        if (i.dataIdFromObject) {
          var c = i.dataIdFromObject(s);
          c && ((l = c), (u = !1));
        }
        return (
          ja(l, r, i.processedData) ||
            o.writeSelectionSetToStore({
              dataId: l,
              result: s,
              selectionSet: r,
              context: i,
            }),
          Gr({ id: l, typename: s.__typename }, u)
        );
      });
    }),
    e
  );
})();
function Io(e) {
  return e[0] === "$";
}
function fc(e, t, n) {
  if (e === t) return !1;
  var r = n.get(e),
    i = n.get(t),
    o = !1;
  (Object.keys(r).forEach(function (a) {
    var l = r[a],
      u = i[a];
    di(l) && Io(l.id) && di(u) && !dt(l, u) && fc(l.id, u.id, n) && (o = !0);
  }),
    n.delete(e));
  var s = R(R({}, r), i);
  return dt(s, i) ? o : (n.set(t, s), !0);
}
function ja(e, t, n) {
  if (!n) return !1;
  if (n[e]) {
    if (n[e].indexOf(t) >= 0) return !0;
    n[e].push(t);
  } else n[e] = [t];
  return !1;
}
var Up = {
  fragmentMatcher: new Rp(),
  dataIdFromObject: Yp,
  addTypename: !0,
  resultCaching: !0,
  freezeResults: !1,
};
function Yp(e) {
  if (e.__typename) {
    if (e.id !== void 0) return e.__typename + ":" + e.id;
    if (e._id !== void 0) return e.__typename + ":" + e._id;
  }
  return null;
}
var Kp = Object.prototype.hasOwnProperty,
  Ba = (function (e) {
    yt(t, e);
    function t(n, r, i) {
      var o = e.call(this, Object.create(null)) || this;
      return ((o.optimisticId = n), (o.parent = r), (o.transaction = i), o);
    }
    return (
      (t.prototype.toObject = function () {
        return R(R({}, this.parent.toObject()), this.data);
      }),
      (t.prototype.get = function (n) {
        return Kp.call(this.data, n) ? this.data[n] : this.parent.get(n);
      }),
      t
    );
  })(Ms),
  Wa = (function (e) {
    yt(t, e);
    function t(n) {
      n === void 0 && (n = {});
      var r = e.call(this) || this;
      ((r.watches = new Set()),
        (r.typenameDocumentCache = new Map()),
        (r.cacheKeyRoot = new xs(ks)),
        (r.silenceBroadcast = !1),
        (r.config = R(R({}, Up), n)),
        r.config.customResolvers &&
          (r.config.cacheRedirects = r.config.customResolvers),
        r.config.cacheResolvers &&
          (r.config.cacheRedirects = r.config.cacheResolvers),
        (r.addTypename = !!r.config.addTypename),
        (r.data = r.config.resultCaching ? new jn() : new Ms()),
        (r.optimisticData = r.data),
        (r.storeWriter = new Wp()),
        (r.storeReader = new Ap({
          cacheKeyRoot: r.cacheKeyRoot,
          freezeResults: n.freezeResults,
        })));
      var i = r,
        o = i.maybeBroadcastWatch;
      return (
        (r.maybeBroadcastWatch = vr(
          function (s) {
            return o.call(r, s);
          },
          {
            makeCacheKey: function (s) {
              if (!s.optimistic && !s.previousResult && i.data instanceof jn)
                return i.cacheKeyRoot.lookup(
                  s.query,
                  JSON.stringify(s.variables),
                );
            },
          },
        )),
        r
      );
    }
    return (
      (t.prototype.restore = function (n) {
        return (n && this.data.replace(n), this);
      }),
      (t.prototype.extract = function (n) {
        return (
          n === void 0 && (n = !1),
          (n ? this.optimisticData : this.data).toObject()
        );
      }),
      (t.prototype.read = function (n) {
        if (typeof n.rootId == "string" && typeof this.data.get(n.rootId) > "u")
          return null;
        var r = this.config.fragmentMatcher,
          i = r && r.match;
        return (
          this.storeReader.readQueryFromStore({
            store: n.optimistic ? this.optimisticData : this.data,
            query: this.transformDocument(n.query),
            variables: n.variables,
            rootId: n.rootId,
            fragmentMatcherFunction: i,
            previousResult: n.previousResult,
            config: this.config,
          }) || null
        );
      }),
      (t.prototype.write = function (n) {
        var r = this.config.fragmentMatcher,
          i = r && r.match;
        (this.storeWriter.writeResultToStore({
          dataId: n.dataId,
          result: n.result,
          variables: n.variables,
          document: this.transformDocument(n.query),
          store: this.data,
          dataIdFromObject: this.config.dataIdFromObject,
          fragmentMatcherFunction: i,
        }),
          this.broadcastWatches());
      }),
      (t.prototype.diff = function (n) {
        var r = this.config.fragmentMatcher,
          i = r && r.match;
        return this.storeReader.diffQueryAgainstStore({
          store: n.optimistic ? this.optimisticData : this.data,
          query: this.transformDocument(n.query),
          variables: n.variables,
          returnPartialData: n.returnPartialData,
          previousResult: n.previousResult,
          fragmentMatcherFunction: i,
          config: this.config,
        });
      }),
      (t.prototype.watch = function (n) {
        var r = this;
        return (
          this.watches.add(n),
          function () {
            r.watches.delete(n);
          }
        );
      }),
      (t.prototype.evict = function (n) {
        throw new ze(7);
      }),
      (t.prototype.reset = function () {
        return (this.data.clear(), this.broadcastWatches(), Promise.resolve());
      }),
      (t.prototype.removeOptimistic = function (n) {
        for (var r = [], i = 0, o = this.optimisticData; o instanceof Ba; )
          (o.optimisticId === n ? ++i : r.push(o), (o = o.parent));
        if (i > 0) {
          for (this.optimisticData = o; r.length > 0; ) {
            var s = r.pop();
            this.performTransaction(s.transaction, s.optimisticId);
          }
          this.broadcastWatches();
        }
      }),
      (t.prototype.performTransaction = function (n, r) {
        var i = this,
          o = i.data,
          s = i.silenceBroadcast;
        ((this.silenceBroadcast = !0),
          typeof r == "string" &&
            (this.data = this.optimisticData =
              new Ba(r, this.optimisticData, n)));
        try {
          n(this);
        } finally {
          ((this.silenceBroadcast = s), (this.data = o));
        }
        this.broadcastWatches();
      }),
      (t.prototype.recordOptimisticTransaction = function (n, r) {
        return this.performTransaction(n, r);
      }),
      (t.prototype.transformDocument = function (n) {
        if (this.addTypename) {
          var r = this.typenameDocumentCache.get(n);
          return (
            r ||
              ((r = zv(n)),
              this.typenameDocumentCache.set(n, r),
              this.typenameDocumentCache.set(r, r)),
            r
          );
        }
        return n;
      }),
      (t.prototype.broadcastWatches = function () {
        var n = this;
        this.silenceBroadcast ||
          this.watches.forEach(function (r) {
            return n.maybeBroadcastWatch(r);
          });
      }),
      (t.prototype.maybeBroadcastWatch = function (n) {
        n.callback(
          this.diff({
            query: n.query,
            variables: n.variables,
            previousResult: n.previousResult && n.previousResult(),
            optimistic: n.optimistic,
          }),
        );
      }),
      t
    );
  })(Sp);
function Gp(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "",
    n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1,
    r =
      e.indexOf(`
`) === -1,
    i = e[0] === " " || e[0] === "	",
    o = e[e.length - 1] === '"',
    s = e[e.length - 1] === "\\",
    a = !r || o || s || n,
    l = "";
  return (
    a &&
      !(r && i) &&
      (l +=
        `
` + t),
    (l += t
      ? e.replace(
          /\n/g,
          `
` + t,
        )
      : e),
    a &&
      (l += `
`),
    '"""' + l.replace(/"""/g, '\\"""') + '"""'
  );
}
function Xp(e) {
  return Qt(e, { leave: Zp });
}
var Jp = 80,
  Zp = {
    Name: function (t) {
      return t.value;
    },
    Variable: function (t) {
      return "$" + t.name;
    },
    Document: function (t) {
      return (
        K(
          t.definitions,
          `

`,
        ) +
        `
`
      );
    },
    OperationDefinition: function (t) {
      var n = t.operation,
        r = t.name,
        i = Me("(", K(t.variableDefinitions, ", "), ")"),
        o = K(t.directives, " "),
        s = t.selectionSet;
      return !r && !o && !i && n === "query" ? s : K([n, K([r, i]), o, s], " ");
    },
    VariableDefinition: function (t) {
      var n = t.variable,
        r = t.type,
        i = t.defaultValue,
        o = t.directives;
      return n + ": " + r + Me(" = ", i) + Me(" ", K(o, " "));
    },
    SelectionSet: function (t) {
      var n = t.selections;
      return ft(n);
    },
    Field: function (t) {
      var n = t.alias,
        r = t.name,
        i = t.arguments,
        o = t.directives,
        s = t.selectionSet,
        a = Me("", n, ": ") + r,
        l = a + Me("(", K(i, ", "), ")");
      return (
        l.length > Jp &&
          (l =
            a +
            Me(
              `(
`,
              Xr(
                K(
                  i,
                  `
`,
                ),
              ),
              `
)`,
            )),
        K([l, K(o, " "), s], " ")
      );
    },
    Argument: function (t) {
      var n = t.name,
        r = t.value;
      return n + ": " + r;
    },
    FragmentSpread: function (t) {
      var n = t.name,
        r = t.directives;
      return "..." + n + Me(" ", K(r, " "));
    },
    InlineFragment: function (t) {
      var n = t.typeCondition,
        r = t.directives,
        i = t.selectionSet;
      return K(["...", Me("on ", n), K(r, " "), i], " ");
    },
    FragmentDefinition: function (t) {
      var n = t.name,
        r = t.typeCondition,
        i = t.variableDefinitions,
        o = t.directives,
        s = t.selectionSet;
      return (
        "fragment ".concat(n).concat(Me("(", K(i, ", "), ")"), " ") +
        "on ".concat(r, " ").concat(Me("", K(o, " "), " ")) +
        s
      );
    },
    IntValue: function (t) {
      var n = t.value;
      return n;
    },
    FloatValue: function (t) {
      var n = t.value;
      return n;
    },
    StringValue: function (t, n) {
      var r = t.value,
        i = t.block;
      return i ? Gp(r, n === "description" ? "" : "  ") : JSON.stringify(r);
    },
    BooleanValue: function (t) {
      var n = t.value;
      return n ? "true" : "false";
    },
    NullValue: function () {
      return "null";
    },
    EnumValue: function (t) {
      var n = t.value;
      return n;
    },
    ListValue: function (t) {
      var n = t.values;
      return "[" + K(n, ", ") + "]";
    },
    ObjectValue: function (t) {
      var n = t.fields;
      return "{" + K(n, ", ") + "}";
    },
    ObjectField: function (t) {
      var n = t.name,
        r = t.value;
      return n + ": " + r;
    },
    Directive: function (t) {
      var n = t.name,
        r = t.arguments;
      return "@" + n + Me("(", K(r, ", "), ")");
    },
    NamedType: function (t) {
      var n = t.name;
      return n;
    },
    ListType: function (t) {
      var n = t.type;
      return "[" + n + "]";
    },
    NonNullType: function (t) {
      var n = t.type;
      return n + "!";
    },
    SchemaDefinition: ct(function (e) {
      var t = e.directives,
        n = e.operationTypes;
      return K(["schema", K(t, " "), ft(n)], " ");
    }),
    OperationTypeDefinition: function (t) {
      var n = t.operation,
        r = t.type;
      return n + ": " + r;
    },
    ScalarTypeDefinition: ct(function (e) {
      var t = e.name,
        n = e.directives;
      return K(["scalar", t, K(n, " ")], " ");
    }),
    ObjectTypeDefinition: ct(function (e) {
      var t = e.name,
        n = e.interfaces,
        r = e.directives,
        i = e.fields;
      return K(
        ["type", t, Me("implements ", K(n, " & ")), K(r, " "), ft(i)],
        " ",
      );
    }),
    FieldDefinition: ct(function (e) {
      var t = e.name,
        n = e.arguments,
        r = e.type,
        i = e.directives;
      return (
        t +
        (Ua(n)
          ? Me(
              `(
`,
              Xr(
                K(
                  n,
                  `
`,
                ),
              ),
              `
)`,
            )
          : Me("(", K(n, ", "), ")")) +
        ": " +
        r +
        Me(" ", K(i, " "))
      );
    }),
    InputValueDefinition: ct(function (e) {
      var t = e.name,
        n = e.type,
        r = e.defaultValue,
        i = e.directives;
      return K([t + ": " + n, Me("= ", r), K(i, " ")], " ");
    }),
    InterfaceTypeDefinition: ct(function (e) {
      var t = e.name,
        n = e.interfaces,
        r = e.directives,
        i = e.fields;
      return K(
        ["interface", t, Me("implements ", K(n, " & ")), K(r, " "), ft(i)],
        " ",
      );
    }),
    UnionTypeDefinition: ct(function (e) {
      var t = e.name,
        n = e.directives,
        r = e.types;
      return K(
        ["union", t, K(n, " "), r && r.length !== 0 ? "= " + K(r, " | ") : ""],
        " ",
      );
    }),
    EnumTypeDefinition: ct(function (e) {
      var t = e.name,
        n = e.directives,
        r = e.values;
      return K(["enum", t, K(n, " "), ft(r)], " ");
    }),
    EnumValueDefinition: ct(function (e) {
      var t = e.name,
        n = e.directives;
      return K([t, K(n, " ")], " ");
    }),
    InputObjectTypeDefinition: ct(function (e) {
      var t = e.name,
        n = e.directives,
        r = e.fields;
      return K(["input", t, K(n, " "), ft(r)], " ");
    }),
    DirectiveDefinition: ct(function (e) {
      var t = e.name,
        n = e.arguments,
        r = e.repeatable,
        i = e.locations;
      return (
        "directive @" +
        t +
        (Ua(n)
          ? Me(
              `(
`,
              Xr(
                K(
                  n,
                  `
`,
                ),
              ),
              `
)`,
            )
          : Me("(", K(n, ", "), ")")) +
        (r ? " repeatable" : "") +
        " on " +
        K(i, " | ")
      );
    }),
    SchemaExtension: function (t) {
      var n = t.directives,
        r = t.operationTypes;
      return K(["extend schema", K(n, " "), ft(r)], " ");
    },
    ScalarTypeExtension: function (t) {
      var n = t.name,
        r = t.directives;
      return K(["extend scalar", n, K(r, " ")], " ");
    },
    ObjectTypeExtension: function (t) {
      var n = t.name,
        r = t.interfaces,
        i = t.directives,
        o = t.fields;
      return K(
        ["extend type", n, Me("implements ", K(r, " & ")), K(i, " "), ft(o)],
        " ",
      );
    },
    InterfaceTypeExtension: function (t) {
      var n = t.name,
        r = t.interfaces,
        i = t.directives,
        o = t.fields;
      return K(
        [
          "extend interface",
          n,
          Me("implements ", K(r, " & ")),
          K(i, " "),
          ft(o),
        ],
        " ",
      );
    },
    UnionTypeExtension: function (t) {
      var n = t.name,
        r = t.directives,
        i = t.types;
      return K(
        [
          "extend union",
          n,
          K(r, " "),
          i && i.length !== 0 ? "= " + K(i, " | ") : "",
        ],
        " ",
      );
    },
    EnumTypeExtension: function (t) {
      var n = t.name,
        r = t.directives,
        i = t.values;
      return K(["extend enum", n, K(r, " "), ft(i)], " ");
    },
    InputObjectTypeExtension: function (t) {
      var n = t.name,
        r = t.directives,
        i = t.fields;
      return K(["extend input", n, K(r, " "), ft(i)], " ");
    },
  };
function ct(e) {
  return function (t) {
    return K(
      [t.description, e(t)],
      `
`,
    );
  };
}
function K(e) {
  var t,
    n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
  return (t = e
    ?.filter(function (r) {
      return r;
    })
    .join(n)) !== null && t !== void 0
    ? t
    : "";
}
function ft(e) {
  return Me(
    `{
`,
    Xr(
      K(
        e,
        `
`,
      ),
    ),
    `
}`,
  );
}
function Me(e, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "";
  return t != null && t !== "" ? e + t + n : "";
}
function Xr(e) {
  return Me(
    "  ",
    e.replace(
      /\n/g,
      `
  `,
    ),
  );
}
function em(e) {
  return (
    e.indexOf(`
`) !== -1
  );
}
function Ua(e) {
  return e != null && e.some(em);
}
var tm = { includeQuery: !0, includeExtensions: !1 },
  nm = { accept: "*/*", "content-type": "application/json" },
  rm = { method: "POST" },
  im = { http: tm, headers: nm, options: rm },
  Ya = function (e, t, n) {
    var r = new Error(n);
    throw (
      (r.name = "ServerError"),
      (r.response = e),
      (r.statusCode = e.status),
      (r.result = t),
      r
    );
  },
  om = function (e) {
    return function (t) {
      return t
        .text()
        .then(function (n) {
          try {
            return JSON.parse(n);
          } catch (i) {
            var r = i;
            return (
              (r.name = "ServerParseError"),
              (r.response = t),
              (r.statusCode = t.status),
              (r.bodyText = n),
              Promise.reject(r)
            );
          }
        })
        .then(function (n) {
          return (
            t.status >= 300 &&
              Ya(
                t,
                n,
                "Response not successful: Received status code " + t.status,
              ),
            !Array.isArray(n) &&
              !n.hasOwnProperty("data") &&
              !n.hasOwnProperty("errors") &&
              Ya(
                t,
                n,
                "Server response was missing for query '" +
                  (Array.isArray(e)
                    ? e.map(function (r) {
                        return r.operationName;
                      })
                    : e.operationName) +
                  "'.",
              ),
            n
          );
        });
    };
  },
  sm = function (e) {
    if (!e && typeof fetch > "u") throw new ze(1);
  },
  am = function () {
    if (typeof AbortController > "u") return { controller: !1, signal: !1 };
    var e = new AbortController(),
      t = e.signal;
    return { controller: e, signal: t };
  },
  lm = function (e, t) {
    for (var n = [], r = 2; r < arguments.length; r++) n[r - 2] = arguments[r];
    var i = R({}, t.options, {
        headers: t.headers,
        credentials: t.credentials,
      }),
      o = t.http;
    n.forEach(function (f) {
      ((i = R({}, i, f.options, { headers: R({}, i.headers, f.headers) })),
        f.credentials && (i.credentials = f.credentials),
        (o = R({}, o, f.http)));
    });
    var s = e.operationName,
      a = e.extensions,
      l = e.variables,
      u = e.query,
      c = { operationName: s, variables: l };
    return (
      o.includeExtensions && (c.extensions = a),
      o.includeQuery && (c.query = Xp(u)),
      { options: i, body: c }
    );
  },
  Lo = function (e, t) {
    var n;
    try {
      n = JSON.stringify(e);
    } catch (i) {
      var r = new ze(2);
      throw ((r.parseError = i), r);
    }
    return n;
  },
  um = function (e, t) {
    var n = e.getContext(),
      r = n.uri;
    return r || (typeof t == "function" ? t(e) : t || "/graphql");
  },
  cm = function (e) {
    e === void 0 && (e = {});
    var t = e.uri,
      n = t === void 0 ? "/graphql" : t,
      r = e.fetch,
      i = e.includeExtensions,
      o = e.useGETForQueries,
      s = Jh(e, ["uri", "fetch", "includeExtensions", "useGETForQueries"]);
    (sm(r), r || (r = fetch));
    var a = {
      http: { includeExtensions: i },
      options: s.fetchOptions,
      credentials: s.credentials,
      headers: s.headers,
    };
    return new Ge(function (l) {
      var u = um(l, n),
        c = l.getContext(),
        f = {};
      if (c.clientAwareness) {
        var d = c.clientAwareness,
          v = d.name,
          y = d.version;
        (v && (f["apollographql-client-name"] = v),
          y && (f["apollographql-client-version"] = y));
      }
      var m = R({}, f, c.headers),
        x = {
          http: c.http,
          options: c.fetchOptions,
          credentials: c.credentials,
          headers: m,
        },
        T = lm(l, im, a, x),
        D = T.options,
        N = T.body,
        C;
      if (!D.signal) {
        var $ = am(),
          g = $.controller,
          E = $.signal;
        ((C = g), C && (D.signal = E));
      }
      var k = function (b) {
        return b.kind === "OperationDefinition" && b.operation === "mutation";
      };
      if (
        (o && !l.query.definitions.some(k) && (D.method = "GET"),
        D.method === "GET")
      ) {
        var S = fm(u, N),
          V = S.newURI,
          w = S.parseError;
        if (w) return za(w);
        u = V;
      } else
        try {
          D.body = Lo(N, "Payload");
        } catch (b) {
          return za(b);
        }
      return new Ae(function (b) {
        return (
          r(u, D)
            .then(function (O) {
              return (l.setContext({ response: O }), O);
            })
            .then(om(l))
            .then(function (O) {
              return (b.next(O), b.complete(), O);
            })
            .catch(function (O) {
              O.name !== "AbortError" &&
                (O.result &&
                  O.result.errors &&
                  O.result.data &&
                  b.next(O.result),
                b.error(O));
            }),
          function () {
            C && C.abort();
          }
        );
      });
    });
  };
function fm(e, t) {
  var n = [],
    r = function (f, d) {
      n.push(f + "=" + encodeURIComponent(d));
    };
  if (
    ("query" in t && r("query", t.query),
    t.operationName && r("operationName", t.operationName),
    t.variables)
  ) {
    var i = void 0;
    try {
      i = Lo(t.variables, "Variables map");
    } catch (f) {
      return { parseError: f };
    }
    r("variables", i);
  }
  if (t.extensions) {
    var o = void 0;
    try {
      o = Lo(t.extensions, "Extensions map");
    } catch (f) {
      return { parseError: f };
    }
    r("extensions", o);
  }
  var s = "",
    a = e,
    l = e.indexOf("#");
  l !== -1 && ((s = e.substr(l)), (a = e.substr(0, l)));
  var u = a.indexOf("?") === -1 ? "?" : "&",
    c = a + u + n.join("&") + s;
  return { newURI: c };
}
var dm = (function (e) {
  yt(t, e);
  function t(n) {
    return e.call(this, cm(n).request) || this;
  }
  return t;
})(Ge);
function Ho(e) {
  return new Ge(function (t, n) {
    return new Ae(function (r) {
      var i, o, s;
      try {
        i = n(t).subscribe({
          next: function (a) {
            if (
              a.errors &&
              ((s = e({
                graphQLErrors: a.errors,
                response: a,
                operation: t,
                forward: n,
              })),
              s)
            ) {
              o = s.subscribe({
                next: r.next.bind(r),
                error: r.error.bind(r),
                complete: r.complete.bind(r),
              });
              return;
            }
            r.next(a);
          },
          error: function (a) {
            if (
              ((s = e({
                operation: t,
                networkError: a,
                graphQLErrors: a && a.result && a.result.errors,
                forward: n,
              })),
              s)
            ) {
              o = s.subscribe({
                next: r.next.bind(r),
                error: r.error.bind(r),
                complete: r.complete.bind(r),
              });
              return;
            }
            r.error(a);
          },
          complete: function () {
            s || r.complete.bind(r)();
          },
        });
      } catch (a) {
        (e({ networkError: a, operation: t, forward: n }), r.error(a));
      }
      return function () {
        (i && i.unsubscribe(), o && i.unsubscribe());
      };
    });
  });
}
(function (e) {
  yt(t, e);
  function t(n) {
    var r = e.call(this) || this;
    return ((r.link = Ho(n)), r);
  }
  return (
    (t.prototype.request = function (n, r) {
      return this.link.request(n, r);
    }),
    t
  );
})(Ge);
var Ro = function (e, t) {
  return (
    (Ro =
      Object.setPrototypeOf ||
      ({ __proto__: [] } instanceof Array &&
        function (n, r) {
          n.__proto__ = r;
        }) ||
      function (n, r) {
        for (var i in r)
          Object.prototype.hasOwnProperty.call(r, i) && (n[i] = r[i]);
      }),
    Ro(e, t)
  );
};
function dc(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError(
      "Class extends value " + String(t) + " is not a constructor or null",
    );
  Ro(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype =
    t === null ? Object.create(t) : ((n.prototype = t.prototype), new n());
}
function Bn(e, t, n) {
  if (n || arguments.length === 2)
    for (var r = 0, i = t.length, o; r < i; r++)
      (o || !(r in t)) &&
        (o || (o = Array.prototype.slice.call(t, 0, r)), (o[r] = t[r]));
  return e.concat(o || Array.prototype.slice.call(t));
}
var hm = [
    "request",
    "uri",
    "credentials",
    "headers",
    "fetch",
    "fetchOptions",
    "clientState",
    "onError",
    "cacheRedirects",
    "cache",
    "name",
    "version",
    "resolvers",
    "typeDefs",
    "fragmentMatcher",
  ],
  vm = (function (e) {
    yt(t, e);
    function t(n) {
      n === void 0 && (n = {});
      var r = this;
      if (n) {
        var i = Object.keys(n).filter(function (w) {
          return hm.indexOf(w) === -1;
        });
        i.length > 0;
      }
      var o = n.request,
        s = n.uri,
        a = n.credentials,
        l = n.headers,
        u = n.fetch,
        c = n.fetchOptions,
        f = n.clientState,
        d = n.cacheRedirects,
        v = n.onError,
        y = n.name,
        m = n.version,
        x = n.resolvers,
        T = n.typeDefs,
        D = n.fragmentMatcher,
        N = n.cache;
      (ve(!N || !d, 1),
        N || (N = d ? new Wa({ cacheRedirects: d }) : new Wa()));
      var C = Ho(
          v ||
            function (w) {
              var b = w.graphQLErrors;
              (w.networkError,
                b &&
                  b.forEach(function (O) {
                    return (O.message, O.locations, O.path, !0);
                  }));
            },
        ),
        $ = o
          ? new Ge(function (w, b) {
              return new Ae(function (O) {
                var Y;
                return (
                  Promise.resolve(w)
                    .then(function (B) {
                      return o(B);
                    })
                    .then(function () {
                      Y = b(w).subscribe({
                        next: O.next.bind(O),
                        error: O.error.bind(O),
                        complete: O.complete.bind(O),
                      });
                    })
                    .catch(O.error.bind(O)),
                  function () {
                    Y && Y.unsubscribe();
                  }
                );
              });
            })
          : !1,
        g = new dm({
          uri: s || "/graphql",
          fetch: u,
          fetchOptions: c || {},
          credentials: a || "same-origin",
          headers: l || {},
        }),
        E = Ge.from(
          [C, $, g].filter(function (w) {
            return !!w;
          }),
        ),
        k = x,
        S = T,
        V = D;
      return (
        f &&
          (f.defaults && N.writeData({ data: f.defaults }),
          (k = f.resolvers),
          (S = f.typeDefs),
          (V = f.fragmentMatcher)),
        (r =
          e.call(this, {
            cache: N,
            link: E,
            name: y,
            version: m,
            resolvers: k,
            typeDefs: S,
            fragmentMatcher: V,
          }) || this),
        r
      );
    }
    return t;
  })(yp);
const $r = new vm({
  uri: "https://shop.based.gg/api/2025-10/graphql.json",
  request: (e) => {
    e.setContext({
      headers: {
        "X-Shopify-Storefront-Access-Token": "c3d14a27d88085f1b55d9f0884870483",
      },
    });
  },
});
async function pm(e) {
  const n = (await $r.query({ query: Bh, variables: { handle: e } })).data
    .collectionByHandle?.products || { edges: [] };
  return xn(n).map((i) => ({
    id: i.id,
    title: i.title,
    handle: i.handle,
    type: i.productType,
    variants: xn(i.variants).map(qu),
    image: i.images.edges[0]?.node,
  }));
}
async function mm(e) {
  const n = (await $r.query({ query: Kh, variables: { input: e } })).data.cart;
  return n
    ? { id: n.id, checkoutUrl: n.checkoutUrl, lines: xn(n.lines) }
    : null;
}
async function gm(e, t) {
  const r = (
    await $r.mutate({
      mutation: Uh,
      variables: {
        input: {
          lines: e.map((i) => ({
            merchandiseId: i.variantId,
            quantity: i.quantity,
          })),
        },
      },
      context: { fetchOptions: { signal: t } },
    })
  ).data?.cartCreate.cart;
  if (!r) throw new Error("Could not create cart");
  return { id: r.id, checkoutUrl: r.checkoutUrl, lines: xn(r.lines) };
}
async function Rr(e, t, n) {
  const { addLines: r = [], removeLines: i = [], updateLines: o = [] } = t,
    a = (
      await $r.mutate({
        mutation: Xh,
        variables: { cartId: e, addLines: r, removeLines: i, updateLines: o },
        context: { fetchOptions: { signal: n } },
      })
    ).data?.cartLinesUpdate.cart;
  if (!a) throw new Error("Could not update cart");
  return { id: a.id, checkoutUrl: a.checkoutUrl, lines: xn(a.lines) };
}
function hc(e) {
  return `£${e.toFixed(2)}`;
}
function ym(e, t = !0) {
  const n = e.reduce((r, i) => r + i.quantity * i.price, 0);
  return t ? hc(n) : n;
}
function bm(e) {
  return e.reduce((t, n) => t + n.quantity, 0);
}
const Ka = (e) => (t, n) => {
  const r = t[e].toLowerCase(),
    i = n[e].toLowerCase();
  return r < i ? -1 : r > i ? 1 : 0;
};
function wm(e) {
  const { cart: t, products: n } = e;
  return t.lines
    ? n
      ? t.lines
          .flatMap((r) => {
            const i = n.find((s) => s.id === r.merchandise.product.id),
              o = i?.variants.find((s) => s.id === r.merchandise.id);
            return !i || !o ? [] : vc(i, o, r);
          })
          .sort(Ka("variantTitle"))
          .sort(Ka("productTitle"))
      : []
    : [];
}
function vc(e, t, n) {
  return {
    lineId: n.id,
    price: parseInt(t.priceV2.amount, 10),
    productHandle: e.handle,
    productId: e.id,
    productTitle: e.title,
    quantity: n.quantity,
    variantId: t.id,
    variantTitle: t.title,
  };
}
const pc = Symbol("s"),
  km = {
    backgrounds: { bounce: !1, space: !0 },
    busy: !1,
    cart: { id: "", checkoutUrl: "", lines: [] },
    effects: { mirror: !1, shake: !1 },
    initialized: !1,
    products: null,
    shopLayout: "grid",
    space: { speed: 1 },
    windows: [],
  };
function Sm() {
  const e = Xe(km),
    t = (i) => e.cart.lines?.find((o) => o.merchandise.id === i),
    n = {
      activateWindow(i) {
        e.windows.findIndex((s) => s.id === i.id) < 0 && e.windows.push(i);
      },
      async addItemToCart(i, o) {
        const s = t(o.id);
        if (s?.quantity && s.quantity > 10) return !1;
        let a = null,
          l = 1;
        try {
          if ((n.setBusy(!0), !e.cart.id))
            a = await gm([{ variantId: o.id, quantity: 1 }]);
          else {
            const u = s
              ? { updateLines: [{ id: s.id, quantity: s.quantity + 1 }] }
              : { addLines: [{ merchandiseId: o.id, quantity: 1 }] };
            ((l = s ? s.quantity + 1 : 1), (a = await Rr(e.cart.id, u)));
          }
        } finally {
          n.setBusy(!1);
        }
        if (a) {
          n.setCart(a);
          const u = vc(i, o, t(o.id));
          return u.quantity !== l ? !1 : (qh(u), !0);
        }
        return !1;
      },
      async clearCartItems() {
        try {
          n.setBusy(!0);
          const i = await Rr(e.cart.id, {
            removeLines: e.cart.lines?.map((o) => o.id) || [],
          });
          return i ? (n.setCart(i), !0) : !1;
        } finally {
          n.setBusy(!1);
        }
      },
      deactivateWindow(i) {
        const o = e.windows.findIndex((s) => s.id === i);
        o > -1 && e.windows.splice(o, 1);
      },
      initialize(i = !0) {
        e.initialized = i;
      },
      async removeItemFromCart(i) {
        try {
          n.setBusy(!0);
          const o = await Rr(e.cart.id, { removeLines: [i] });
          return o ? (n.setCart(o), !0) : !1;
        } finally {
          n.setBusy(!1);
        }
      },
      resetBackgrounds() {
        ((e.backgrounds.bounce = !1), (e.backgrounds.space = !0));
      },
      resetEffects() {
        const { effects: i } = e;
        Object.keys(i).forEach((s) => (i[s] = !1));
      },
      setBusy(i) {
        e.busy = i;
      },
      setCart(i) {
        ((e.cart.id = i?.id || ""),
          (e.cart.checkoutUrl = i?.checkoutUrl || ""),
          (e.cart.lines = i?.lines || []));
      },
      async setCartItemQuantity(i, o) {
        if (o > 10) return !1;
        try {
          n.setBusy(!0);
          const s = await Rr(e.cart.id, {
            updateLines: [{ id: i, quantity: o }],
          });
          return s ? (n.setCart(s), !0) : !1;
        } finally {
          n.setBusy(!1);
        }
      },
      setProducts(i) {
        e.products = i;
      },
      setShopLayout(i) {
        e.shopLayout = i;
      },
      setSpaceSpeed(i) {
        e.space.speed = i;
      },
      toggleBackground(i) {
        if (i in e.backgrounds) e.backgrounds[i] = !e.backgrounds[i];
        else throw Error("Background not found.");
      },
      toggleEffect(i) {
        if (i in e.effects) e.effects[i] = !e.effects[i];
        else throw Error("Effect not found.");
      },
    };
  return {
    state: e,
    commit: n,
    install(i) {
      const o = { state: e, commit: n };
      i.provide(pc, o);
    },
  };
}
function On() {
  return Tt(pc);
}
function mc(e, t = !0) {
  const n = an(),
    r = J(null),
    i = () => {
      r.value &&
        ((n.top.value += 1), (r.value.style.zIndex = n.top.value.toString()));
    },
    o = () => {
      n.active.value = e;
    },
    s = () => {
      (o(), i());
    };
  return (
    t &&
      Ue(
        () => n.active.value,
        (a) => {
          a === e && i();
        },
      ),
    { el: r, setActive: o, onWrapperMount: s }
  );
}
const _m = Se({
    name: "BasedWindowWrapper",
    props: { view: { type: Object, required: !0 } },
    setup(e) {
      const { el: t, setActive: n, onWrapperMount: r } = mc(e.view.id);
      return () =>
        ht(
          "div",
          { key: e.view.id, ref: t },
          ht(e.view.component, {
            view: e.view,
            onFocus: n,
            onMounted: r,
            ...e.view.props,
          }),
        );
    },
  }),
  xm = Se({
    name: "BasedView",
    props: { view: { type: Object, required: !0 } },
    setup(e) {
      const t = e.view.name + (e.view.param || ""),
        { el: n, setActive: r, onWrapperMount: i } = mc(t),
        o = an(),
        s = () => {
          const { name: a, param: l } = e.view;
          o.pull({ name: a, param: l });
        };
      return () =>
        ht(
          "div",
          { key: t, ref: n },
          ht(e.view.component, {
            view: e.view,
            onFocus: r,
            onMounted: i,
            onDismiss: s,
          }),
        );
    },
  }),
  gc = Symbol("vp"),
  Mm = Se({
    name: "BasedViewport",
    props: {
      windowDimensions: { type: Object, required: !0 },
      transitionName: { type: String, default: "" },
      transitionDuration: { type: Number, default: 500 },
    },
    setup(e, t) {
      const n = an(),
        r = On(),
        i = wc(),
        o = J(!1),
        s = J(null),
        a = Xe({ h: 0, w: 0 });
      hu(gc, a);
      const l = () => {
        s.value && ((a.h = s.value.offsetHeight), (a.w = s.value.offsetWidth));
      };
      (Ue(() => e.windowDimensions, l, { deep: !0 }),
        Ot(() => {
          (l(), (o.value = !0));
        }));
      const u =
          "absolute top-0 left-0 w-full h-full pointer-events-none will-change-transform",
        c = (d) => ht(_m, { class: u, key: d.id, view: d }),
        f = (d) => ht(xm, { class: u, key: d.name + (d.param || ""), view: d });
      return () => {
        const v = [
            ...(o.value && r.state.initialized ? n.getViews(i) : []).map(f),
            ...n.windows.value.map(c),
          ],
          y = e.transitionName
            ? ht(
                Lu,
                { name: e.transitionName, duration: e.transitionDuration },
                () => v,
              )
            : v;
        return ht("div", { ref: s }, [
          t.slots.default ? t.slots.default() : [],
          y,
        ]);
      };
    },
  });
function Ri() {
  return Tt(gc);
}
const yc = Symbol("r"),
  bc = Symbol("rl");
function Cm(e, t = []) {
  function n(w) {
    const { pathname: b, search: O } = w;
    if (b !== "/") {
      const Y = t
        .map((B) => {
          const W = B.matcher.exec(w.pathname);
          if (W) return { name: B.to, param: W[1] };
        })
        .find((B) => B);
      if (Y) {
        if (e.find((W) => W.name === Y.name)) {
          const W = [Y.name, Y.param].filter((G) => G).join("=");
          return (window.history.replaceState({}, "", `/?${W}`), W);
        }
      } else window.history.replaceState({}, "", "/");
    }
    return O;
  }
  const r = { views: [], meta: {} };
  let i;
  const o = J(r),
    { history: s, location: a } = window,
    l = J(0),
    u = J(""),
    c = J([]);
  function f(w) {
    try {
      return decodeURIComponent("" + w);
    } catch {}
    return "" + w;
  }
  function d(w) {
    let b = "/";
    if (w.views.length) {
      const O = w.views.reduce(
        (B, W) => (
          B[W.name]
            ? B[W.name].includes(W.param) || B[W.name].push(W.param)
            : (B[W.name] = [W.param]),
          B
        ),
        {},
      );
      b = `?${Object.entries(O)
        .map(([B, W]) =>
          [B, W.filter((G) => G).join(",")].filter((G) => G).join("="),
        )
        .join("&")}`;
    }
    return b;
  }
  function v(w) {
    const b = { views: [...o.value.views, w] };
    return `/${d(b)}`;
  }
  function y(w) {
    const b = {};
    return (
      w === "" ||
        w === "?" ||
        (w[0] === "?" ? w.slice(1) : w).split("&").forEach((Y) => {
          const [B, W] = Y.split("="),
            G = f(B),
            ae = W ? W.split(",") : [];
          G in b ? b[G]?.push(...ae) : (b[G] = [...ae]);
        }),
      b
    );
  }
  function m(w) {
    const b = n(w),
      O = y(b),
      Y = [];
    for (const B in O) {
      const W = O[B];
      W && W.length
        ? W.forEach((G) => Y.push({ name: B, param: G }))
        : Y.push({ name: B, param: void 0 });
    }
    return { views: Y, meta: {} };
  }
  const x = [];
  function T(w) {
    x.push(w);
  }
  function D(w) {
    x.forEach((b) => b(w));
  }
  function N(w, b = !0) {
    const O = d(w),
      Y = {};
    if (b)
      try {
        s.pushState(Y, "", O);
      } catch {
        a.assign(O);
      }
    o.value = w;
  }
  function C(w) {
    let b = !1;
    const O = { id: w.name + (w.param || ""), ...w },
      Y = o.value,
      B = Y.views.findIndex((G) => G.name === O.name && G.param === O.param),
      W = { ...Y };
    return (
      B < 0 && (W.views.push(O), (b = !0)),
      (u.value = O.id),
      D(O),
      N(W, b)
    );
  }
  function $(w) {
    const b = o.value,
      O = b.views.findIndex(
        (B) => !(B.name !== w.name || (w.param && B.param !== w.param)),
      ),
      Y = { ...b };
    return (O > -1 && Y.views.splice(O, 1), (u.value = ""), N(Y));
  }
  function g(w) {
    (c.value.findIndex((O) => O.id === w.id) < 0 && c.value.push(w),
      (u.value = w.id));
  }
  function E(w) {
    const b = c.value.findIndex((O) => O.id === w);
    (b > -1 && c.value.splice(b, 1), (u.value = ""));
  }
  function k(w) {
    const b = (B) => !!B;
    return (Array.isArray(w.views) ? w.views : [])
      .map((B) => {
        const W = e.find((G) => G.name === B.name);
        if (W) return { ...W, ...B };
      })
      .filter(b);
  }
  const S = () => {
    const w = m(a);
    o.value = w;
  };
  window.addEventListener("popstate", S);
  const V = {
    active: u,
    afterPush: T,
    top: l,
    routes: e,
    currentRoute: o,
    resolve: v,
    push: C,
    pull: $,
    pushWindow: g,
    pullWindow: E,
    windows: c,
    getViews: k,
    install(w) {
      if (
        (w.component("BasedLink", wh),
        w.component("BasedViewport", Mm),
        (w.config.globalProperties.$router = this),
        Object.defineProperty(w.config.globalProperties, "$route", {
          get: () => Wn(o),
        }),
        typeof window < "u" && !i)
      ) {
        i = !0;
        const Y = m(a);
        o.value = Y;
      }
      const O = {
        meta: le(() => o.value.meta),
        views: le(() => o.value.views),
      };
      (w.provide(yc, V), w.provide(bc, Xe(O)));
    },
  };
  return V;
}
function an() {
  return Tt(yc);
}
function wc() {
  return Tt(bc);
}
const Em = "modulepreload",
  Tm = function (e) {
    return "/" + e;
  },
  Ga = {},
  Ao = function (t, n, r) {
    let i = Promise.resolve();
    if (n && n.length > 0) {
      let l = function (u) {
        return Promise.all(
          u.map((c) =>
            Promise.resolve(c).then(
              (f) => ({ status: "fulfilled", value: f }),
              (f) => ({ status: "rejected", reason: f }),
            ),
          ),
        );
      };
      document.getElementsByTagName("link");
      const s = document.querySelector("meta[property=csp-nonce]"),
        a = s?.nonce || s?.getAttribute("nonce");
      i = l(
        n.map((u) => {
          if (((u = Tm(u)), u in Ga)) return;
          Ga[u] = !0;
          const c = u.endsWith(".css"),
            f = c ? '[rel="stylesheet"]' : "";
          if (document.querySelector(`link[href="${u}"]${f}`)) return;
          const d = document.createElement("link");
          if (
            ((d.rel = c ? "stylesheet" : Em),
            c || (d.as = "script"),
            (d.crossOrigin = ""),
            (d.href = u),
            a && d.setAttribute("nonce", a),
            document.head.appendChild(d),
            c)
          )
            return new Promise((v, y) => {
              (d.addEventListener("load", v),
                d.addEventListener("error", () =>
                  y(new Error(`Unable to preload CSS for ${u}`)),
                ));
            });
        }),
      );
    }
    function o(s) {
      const a = new Event("vite:preloadError", { cancelable: !0 });
      if (((a.payload = s), window.dispatchEvent(a), !a.defaultPrevented))
        throw s;
    }
    return i.then((s) => {
      for (const a of s || []) a.status === "rejected" && o(a.reason);
      return t().catch(o);
    });
  };
function kc(e, t, n) {
  var r = n || {},
    i = r.noTrailing,
    o = i === void 0 ? !1 : i,
    s = r.noLeading,
    a = s === void 0 ? !1 : s,
    l = r.debounceMode,
    u = l === void 0 ? void 0 : l,
    c,
    f = !1,
    d = 0;
  function v() {
    c && clearTimeout(c);
  }
  function y(x) {
    var T = x || {},
      D = T.upcomingOnly,
      N = D === void 0 ? !1 : D;
    (v(), (f = !N));
  }
  function m() {
    for (var x = arguments.length, T = new Array(x), D = 0; D < x; D++)
      T[D] = arguments[D];
    var N = this,
      C = Date.now() - d;
    if (f) return;
    function $() {
      ((d = Date.now()), t.apply(N, T));
    }
    function g() {
      c = void 0;
    }
    (!a && u && !c && $(),
      v(),
      u === void 0 && C > e
        ? a
          ? ((d = Date.now()), o || (c = setTimeout(u ? g : $, e)))
          : $()
        : o !== !0 && (c = setTimeout(u ? g : $, u === void 0 ? e - C : e)));
  }
  return ((m.cancel = y), m);
}
function Om(e, t, n) {
  var r = {},
    i = r.atBegin,
    o = i === void 0 ? !1 : i;
  return kc(e, t, { debounceMode: o !== !1 });
}
var lo = "Invariant Violation",
  Xa = Object.setPrototypeOf,
  Dm =
    Xa === void 0
      ? function (e, t) {
          return ((e.__proto__ = t), e);
        }
      : Xa,
  Vm = (function (e) {
    dc(t, e);
    function t(n) {
      n === void 0 && (n = lo);
      var r =
        e.call(
          this,
          typeof n == "number"
            ? lo +
                ": " +
                n +
                " (see https://github.com/apollographql/invariant-packages)"
            : n,
        ) || this;
      return ((r.framesToPop = 1), (r.name = lo), Dm(r, t.prototype), r);
    }
    return t;
  })(Error);
function gn(e, t) {
  if (!e) throw new Vm(t);
}
var Sc = ["debug", "log", "warn", "error", "silent"],
  Nm = Sc.indexOf("log");
function Ar(e) {
  return function () {
    if (Sc.indexOf(e) >= Nm) {
      var t = console[e] || console.log;
      return t.apply(console, arguments);
    }
  };
}
(function (e) {
  ((e.debug = Ar("debug")),
    (e.log = Ar("log")),
    (e.warn = Ar("warn")),
    (e.error = Ar("error")));
})(gn || (gn = {}));
var _c = "3.14.0";
function Nn(e) {
  try {
    return e();
  } catch {}
}
const Ja =
  Nn(function () {
    return globalThis;
  }) ||
  Nn(function () {
    return window;
  }) ||
  Nn(function () {
    return self;
  }) ||
  Nn(function () {
    return global;
  }) ||
  Nn(function () {
    return Nn.constructor("return this")();
  });
var Za = new Map();
function Fm(e) {
  var t = Za.get(e) || 1;
  return (
    Za.set(e, t + 1),
    "".concat(e, ":").concat(t, ":").concat(Math.random().toString(36).slice(2))
  );
}
function $m(e, t) {
  var n = Fm("stringifyForDisplay");
  return JSON.stringify(
    e,
    function (r, i) {
      return i === void 0 ? n : i;
    },
    t,
  )
    .split(JSON.stringify(n))
    .join("<undefined>");
}
function qr(e) {
  return function (t) {
    for (var n = [], r = 1; r < arguments.length; r++) n[r - 1] = arguments[r];
    if (typeof t == "number") {
      var i = t;
      ((t = Mc(i)), t || ((t = Cc(i, n)), (n = [])));
    }
    e.apply(void 0, [t].concat(n));
  };
}
Object.assign(
  function (t, n) {
    for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
    t || gn(t, Mc(n, r) || Cc(n, r));
  },
  {
    debug: qr(gn.debug),
    log: qr(gn.log),
    warn: qr(gn.warn),
    error: qr(gn.error),
  },
);
var el = Symbol.for("ApolloErrorMessageHandler_" + _c);
function xc(e) {
  if (typeof e == "string") return e;
  try {
    return $m(e, 2).slice(0, 1e3);
  } catch {
    return "<non-serializable>";
  }
}
function Mc(e, t) {
  if ((t === void 0 && (t = []), !!e)) return Ja[el] && Ja[el](e, t.map(xc));
}
function Cc(e, t) {
  if ((t === void 0 && (t = []), !!e))
    return "An error occurred! For more details, see the full error text at https://go.apollo.dev/c/err#".concat(
      encodeURIComponent(
        JSON.stringify({ version: _c, message: e, args: t.map(xc) }),
      ),
    );
}
function Pm(e) {
  return e !== null && typeof e == "object";
}
function zm(e) {
  return e.hasOwnProperty("graphQLErrors");
}
var Im = function (e) {
    var t = Bn(
      Bn(Bn([], e.graphQLErrors, !0), e.clientErrors, !0),
      e.protocolErrors,
      !0,
    );
    return (
      e.networkError && t.push(e.networkError),
      t.map(function (n) {
        return (Pm(n) && n.message) || "Error message not found.";
      }).join(`
`)
    );
  },
  qo = (function (e) {
    dc(t, e);
    function t(n) {
      var r = n.graphQLErrors,
        i = n.protocolErrors,
        o = n.clientErrors,
        s = n.networkError,
        a = n.errorMessage,
        l = n.extraInfo,
        u = e.call(this, a) || this;
      return (
        (u.name = "ApolloError"),
        (u.graphQLErrors = r || []),
        (u.protocolErrors = i || []),
        (u.clientErrors = o || []),
        (u.networkError = s || null),
        (u.message = a || Im(u)),
        (u.extraInfo = l),
        (u.cause =
          Bn(Bn(Bn([s], r || [], !0), i || [], !0), o || [], !0).find(
            function (c) {
              return !!c;
            },
          ) || null),
        (u.__proto__ = t.prototype),
        u
      );
    }
    return t;
  })(Error),
  Ec = Symbol("default-apollo-client"),
  Lm = Symbol("apollo-clients");
function uo(e, t) {
  return e ? e.default : (t ?? void 0);
}
function co(e, t) {
  return e?.[t];
}
function Hm(e) {
  let t;
  const n = Rm;
  if (!ed()) t = (i) => (i ? co(n, i) : uo(n, n.default));
  else {
    const i = Tt(Lm, null),
      o = Tt(Ec, null);
    t = (s) => {
      if (s) {
        const l = co(i, s);
        return l || co(n, s);
      }
      const a = uo(i, o);
      return a || uo(n, n.default);
    };
  }
  function r(i = e) {
    const o = t(i);
    if (!o)
      throw new Error(
        `Apollo client with id ${i ?? "default"} not found. Use an app.runWithContext() or provideApolloClient() if you are outside of a component setup.`,
      );
    return o;
  }
  return {
    resolveClient: r,
    get client() {
      return r();
    },
  };
}
var Rm = {},
  zt = typeof window > "u",
  zn = {
    queries: J(0),
    mutations: J(0),
    subscriptions: J(0),
    components: new Map(),
  };
function Am() {
  const e = Yo();
  if (!e) return {};
  let t;
  return zt
    ? ((t = { queries: J(0), mutations: J(0), subscriptions: J(0) }),
      { tracking: t })
    : (zn.components.has(e)
        ? (t = zn.components.get(e))
        : (zn.components.set(
            e,
            (t = { queries: J(0), mutations: J(0), subscriptions: J(0) }),
          ),
          Ko(() => {
            zn.components.delete(e);
          })),
      { tracking: t });
}
function qm(e, t) {
  if (zt) return;
  const { tracking: n } = Am();
  (Ue(
    e,
    (r, i) => {
      if (i != null && r !== i) {
        const o = r ? 1 : -1;
        (n && (n[t].value += o), (zn[t].value += o));
      }
    },
    { immediate: !0 },
  ),
    Ko(() => {
      e.value && (n && n[t].value--, zn[t].value--);
    }));
}
function Qm(e) {
  qm(e, "queries");
}
function jm(e) {
  return De(e) ? e : typeof e == "function" ? le(e) : e && Xe(e);
}
function fo(e) {
  return De(e) ? e : typeof e == "function" ? le(e) : J(e);
}
function Bm(e) {
  return e instanceof Error
    ? zm(e)
      ? e
      : new qo({ networkError: e, errorMessage: e.message })
    : new qo({
        networkError: Object.assign(new Error(e?.message), {
          originalError: e,
        }),
        errorMessage: String(e),
      });
}
function Wm(e) {
  return new qo({
    graphQLErrors: e,
    errorMessage: `GraphQL response contains errors: ${e.map((t) => t.message).join(" | ")}`,
  });
}
function tl() {
  const e = [];
  function t(o) {
    return (e.push(o), { off: () => n(o) });
  }
  function n(o) {
    const s = e.indexOf(o);
    s !== -1 && e.splice(s, 1);
  }
  function r(...o) {
    for (const s of e) s(...o);
  }
  function i() {
    return e.length;
  }
  return { on: t, off: n, trigger: r, getCount: i };
}
function Cs(e, t, n) {
  return Um(e, t, n);
}
function Um(e, t, n = {}, r = !1) {
  var i;
  const o = Yo(),
    s = Or(),
    a = J(),
    l = fo(e),
    u = fo(t),
    c = jm(n),
    f = Ui(),
    d = tl(),
    v = Ui(null),
    y = tl(),
    m = J(!1);
  o && Qm(m);
  const x = J();
  let T,
    D = !1,
    N,
    C;
  const $ = () => {
      ((D = !0), T && T());
    },
    g = (I) => {
      ((C = I), N && N(I));
    },
    E = () => {
      ((T = void 0), (N = void 0), (D = !1), (C = void 0));
    };
  s &&
    ((i = ru) == null ||
      i(() => {
        var I;
        if (
          !(
            !M.value ||
            (zt && ((I = a.value) == null ? void 0 : I.prefetch) === !1)
          )
        )
          return new Promise((X, ee) => {
            ((T = () => {
              (E(), X());
            }),
              (N = (me) => {
                (E(), ee(me));
              }),
              D ? T() : C && N(C));
          }).finally(wt);
      }));
  const { resolveClient: k } = Hm();
  function S() {
    var I;
    return k((I = a.value) == null ? void 0 : I.clientId);
  }
  const V = Ui();
  let w,
    b = !1,
    O = !1,
    Y = !0;
  function B() {
    var I, X, ee, me, Te;
    if (
      b ||
      !M.value ||
      (zt && ((I = a.value) == null ? void 0 : I.prefetch) === !1) ||
      !Dn
    ) {
      $();
      return;
    }
    (zt && (z(l.value), q(u.value), L(Wn(c))),
      (b = !0),
      (v.value = null),
      (m.value = !0));
    const Qe = S();
    if (
      ((V.value = Qe.watchQuery({
        query: Dn,
        variables: P ?? {},
        ...a.value,
        ...(zt &&
        ((X = a.value) == null ? void 0 : X.fetchPolicy) !== "no-cache"
          ? { fetchPolicy: "network-only" }
          : {}),
      })),
      W(),
      !zt &&
        (Y || !((ee = a.value) != null && ee.keepPreviousResult)) &&
        (((me = a.value) == null ? void 0 : me.fetchPolicy) !== "no-cache" ||
          a.value.notifyOnNetworkStatusChange))
    ) {
      const xe = V.value.getCurrentResult(!1);
      !xe.loading ||
      xe.partial ||
      ((Te = a.value) != null && Te.notifyOnNetworkStatusChange)
        ? (ae(xe), (O = !xe.loading))
        : xe.error && (bt(xe.error), (O = !0));
    }
    if (!zt) for (const xe of j) ie(xe);
    Y = !1;
  }
  function W() {
    (w && !w.closed) ||
      (V.value && ((O = !1), (w = V.value.subscribe({ next: ae, error: bt }))));
  }
  function G() {
    var I, X, ee, me;
    const Te = k((I = a.value) == null ? void 0 : I.clientId);
    return (
      ((X = a.value) == null ? void 0 : X.errorPolicy) ||
      ((me = (ee = Te.defaultOptions) == null ? void 0 : ee.watchQuery) == null
        ? void 0
        : me.errorPolicy)
    );
  }
  function ae(I) {
    var X;
    if (O) {
      O = !1;
      return;
    }
    ((v.value = null), Ie(I));
    const ee = G();
    (ee &&
      ee === "all" &&
      !I.error &&
      (X = I.errors) != null &&
      X.length &&
      Ze(Wm(I.errors)),
      $());
  }
  function Ie(I) {
    var X, ee;
    ((f.value =
      I.data && Object.keys(I.data).length === 0
        ? I.error &&
          !((X = a.value) != null && X.returnPartialData) &&
          ((ee = a.value) == null ? void 0 : ee.errorPolicy) === "none"
          ? void 0
          : f.value
        : I.data),
      (m.value = I.loading),
      (x.value = I.networkStatus),
      Zt(() => {
        d.trigger(I, { client: S() });
      }));
  }
  function bt(I) {
    if (O) {
      O = !1;
      return;
    }
    const X = Bm(I),
      ee = G();
    (ee && ee !== "none" && Ie(V.value.getCurrentResult()), Ze(X), g(X), Ke());
  }
  function Ze(I) {
    ((v.value = I),
      (m.value = !1),
      (x.value = 8),
      Zt(() => {
        y.trigger(I, { client: S() });
      }));
  }
  function Ke() {
    if (!V.value) return;
    const I = V.value.getLastError(),
      X = V.value.getLastResult();
    (V.value.resetLastResults(),
      W(),
      Object.assign(V.value, { lastError: I, lastResult: X }));
  }
  let Vt = [];
  function wt() {
    ($(),
      b &&
        ((b = !1),
        (m.value = !1),
        Vt.forEach((I) => I()),
        (Vt = []),
        V.value && (V.value.stopPolling(), (V.value = null)),
        w && (w.unsubscribe(), (w = void 0))));
  }
  let ut = !1;
  function rt() {
    !b ||
      ut ||
      ((ut = !0),
      Zt(() => {
        (b && (wt(), B()), (ut = !1));
      }));
  }
  let et,
    Nt = !1;
  function kt() {
    var I, X;
    a.value
      ? ((I = a.value) != null && I.throttle
          ? (et = kc(a.value.throttle, rt))
          : (X = a.value) != null && X.debounce
            ? (et = Om(a.value.debounce, rt))
            : (et = rt),
        (Nt = !0))
      : (et = rt);
  }
  function it() {
    !b || ut || (Nt || kt(), et());
  }
  let Dn = l.value;
  const h = J(r),
    p = le(() => !a.value || a.value.enabled == null || a.value.enabled),
    M = le(() => p.value && !h.value && !!l.value);
  Ue(() => Wn(c), L, { deep: !0, immediate: !0 });
  function L(I) {
    (a.value &&
      (a.value.throttle !== I.throttle || a.value.debounce !== I.debounce) &&
      kt(),
      (a.value = I),
      it());
  }
  Ue(l, z);
  function z(I) {
    ((Dn = I), it());
  }
  let P, Q;
  Ue(
    () => {
      if (M.value) return u.value;
    },
    q,
    { deep: !0, immediate: !0 },
  );
  function q(I) {
    const X = JSON.stringify([I, M.value]);
    (X !== Q && ((P = I), it()), (Q = X));
  }
  function A(I = void 0) {
    if (V.value)
      return (
        I && (P = I),
        (v.value = null),
        (m.value = !0),
        V.value.refetch(I).then((X) => {
          var ee;
          const me = (ee = V.value) == null ? void 0 : ee.getCurrentResult();
          return (me && Ie(me), X);
        })
      );
  }
  function H(I) {
    V.value && V.value.updateQuery(I);
  }
  function ne(I) {
    if (V.value)
      return (
        (v.value = null),
        (m.value = !0),
        V.value.fetchMore(I).then((X) => {
          var ee;
          const me = (ee = V.value) == null ? void 0 : ee.getCurrentResult();
          return (me && Ie(me), X);
        })
      );
  }
  const j = [];
  function Z(I) {
    if (zt) return;
    const X = fo(I);
    Ue(
      X,
      (ee, me, Te) => {
        const Qe = j.findIndex((Ft) => Ft.options === me);
        Qe !== -1 && j.splice(Qe, 1);
        const xe = { options: ee, unsubscribeFns: [] };
        (j.push(xe),
          ie(xe),
          Te(() => {
            (xe.unsubscribeFns.forEach((Ft) => Ft()), (xe.unsubscribeFns = []));
          }));
      },
      { immediate: !0 },
    );
  }
  function ie(I) {
    if (!b) return;
    if (!V.value) throw new Error("Query is not defined");
    const X = V.value.subscribeToMore(I.options);
    (Vt.push(X), I.unsubscribeFns.push(X));
  }
  return (
    Ue(M, (I) => {
      I
        ? Zt(() => {
            B();
          })
        : wt();
    }),
    M.value && B(),
    o
      ? Ko(() => {
          (wt(), (j.length = 0));
        })
      : console.warn(
          "[Vue apollo] useQuery() is called outside of an active effect scope and the query will not be automatically stopped.",
        ),
    {
      result: f,
      loading: m,
      networkStatus: x,
      error: v,
      start: B,
      stop: wt,
      restart: it,
      forceDisabled: h,
      document: l,
      variables: u,
      options: c,
      query: V,
      refetch: A,
      fetchMore: ne,
      subscribeToMore: Z,
      updateQuery: H,
      onResult: d.on,
      onError: y.on,
    }
  );
}
const Ym = `query Page($handle: String!) {
  pageByHandle(handle: $handle) {
    id
    title
    bodySummary
    body
  }
}
`,
  Tc = {
    kind: "Document",
    definitions: [
      {
        kind: "OperationDefinition",
        operation: "query",
        name: { kind: "Name", value: "Page" },
        variableDefinitions: [
          {
            kind: "VariableDefinition",
            variable: {
              kind: "Variable",
              name: { kind: "Name", value: "handle" },
            },
            type: {
              kind: "NonNullType",
              type: {
                kind: "NamedType",
                name: { kind: "Name", value: "String" },
              },
            },
            directives: [],
          },
        ],
        directives: [],
        selectionSet: {
          kind: "SelectionSet",
          selections: [
            {
              kind: "Field",
              name: { kind: "Name", value: "pageByHandle" },
              arguments: [
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "handle" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "handle" },
                  },
                },
              ],
              directives: [],
              selectionSet: {
                kind: "SelectionSet",
                selections: [
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "id" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "title" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "bodySummary" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "body" },
                    arguments: [],
                    directives: [],
                  },
                ],
              },
            },
          ],
        },
      },
    ],
    loc: {
      start: 0,
      end: 151,
      source: {
        name: "GraphQL request",
        locationOffset: { line: 1, column: 1 },
        body: Ym,
      },
    },
  },
  nl = (e) => typeof e == "number";
function sr(e) {
  const t =
      nl(e.clientX) && nl(e.clientY)
        ? { clientX: e.clientX, clientY: e.clientY }
        : e.touches[0] || e.changedTouches[0],
    n = t.clientX,
    r = t.clientY;
  return { x: n, y: r };
}
const Km = [
  "mounted",
  "focus",
  "dismiss",
  "resize-end",
  "resize-start",
  "move-end",
  "move-start",
];
function Gm({ startX: e, startY: t, startW: n, startH: r, emit: i }) {
  const o = Ri(),
    s = J(!1),
    a = J(!1);
  let l = null,
    u = 0,
    c = 0,
    f = 0,
    d = 0,
    v = 0,
    y = 0,
    m = 0,
    x = 0,
    T = e,
    D = t,
    N = 0,
    C = 0,
    $ = n,
    g = r,
    E = $,
    k = g,
    S = e,
    V = t;
  const w = J(null),
    b = J(null),
    O = J(null),
    Y = () => i("focus"),
    B = () => i("dismiss"),
    W = () => {
      (S + $ > o.w && (($ = o.w * 0.8), (S = o.w * 0.1)),
        V + g > o.h && ((g = o.h * 0.8), (V = o.h * 0.1)));
    },
    G = () => {
      w.value &&
        ((w.value.style.width = `${$}px`), (w.value.style.height = `${g}px`));
    },
    ae = () => {
      w.value && (w.value.style.transform = `translate(${S}px, ${V}px)`);
    },
    Ie = () => {
      !a.value &&
        w.value &&
        ((a.value = !0),
        (w.value.style.transition = "250ms ease all"),
        s.value === !0
          ? (W(), ae(), G(), (s.value = !1))
          : ((w.value.style.transform = "translate(0px, 0px)"),
            (w.value.style.width = "100%"),
            (w.value.style.height = "100%"),
            (s.value = !0)),
        setTimeout(() => {
          (w.value && (w.value.style.transition = ""), (a.value = !1));
        }, 250));
    };
  function bt(h, p) {
    (window.addEventListener("mousemove", h, { passive: !1 }),
      window.addEventListener("touchmove", h, { passive: !1 }),
      window.addEventListener("mouseup", p, { passive: !0 }),
      window.addEventListener("touchend", p, { passive: !0 }),
      window.addEventListener("touchcancel", p, { passive: !0 }));
  }
  function Ze(h, p) {
    (window.removeEventListener("mousemove", h),
      window.removeEventListener("touchmove", h),
      window.removeEventListener("mouseup", p),
      window.removeEventListener("touchend", p),
      window.removeEventListener("touchcancel", p));
  }
  function Ke() {
    ((S = Math.min(Math.max(u, 0), v)),
      (V = Math.min(Math.max(c, 0), y)),
      ae(),
      (l = null));
  }
  function Vt(h) {
    if ((h.preventDefault(), !l)) {
      const { x: p, y: M } = sr(h);
      ((u = T + p - N), (c = D + M - C), (l = requestAnimationFrame(Ke)));
    }
  }
  function wt() {
    ((T = S), (D = V), Ze(Vt, wt), i("move-end"));
  }
  function ut(h) {
    if ((h.preventDefault(), s.value || !w.value)) return;
    const { x: p, y: M } = sr(h);
    ((N = p),
      (C = M),
      (v = o.w - w.value.offsetWidth),
      (y = o.h - w.value.offsetHeight),
      bt(Vt, wt),
      i("move-start"));
  }
  function rt() {
    (($ = Math.min(Math.max(f, 320), m)),
      (g = Math.min(Math.max(d, 320), x)),
      G(),
      (l = null));
  }
  function et(h) {
    if (!l) {
      const { x: p, y: M } = sr(h);
      ((f = E + p - N), (d = k + M - C), (l = requestAnimationFrame(rt)));
    }
  }
  function Nt() {
    ((E = $), (k = g), Ze(et, Nt), i("resize-end"));
  }
  function kt(h) {
    if (s.value) return;
    const { x: p, y: M } = sr(h);
    ((N = p),
      (C = M),
      (m = o.w - S),
      (x = o.h - V),
      bt(et, Nt),
      i("resize-start"));
  }
  const it = () => {
      b.value &&
        (b.value.addEventListener("mousedown", ut, { passive: !1 }),
        b.value.addEventListener("touchstart", ut, { passive: !1 }));
    },
    Dn = () => {
      O.value &&
        (O.value.addEventListener("mousedown", kt, { passive: !1 }),
        O.value.addEventListener("touchstart", kt, { passive: !1 }));
    };
  return (
    Ot(() => {
      (G(), ae(), it(), Dn(), i("mounted"));
    }),
    on(() => {
      (b.value &&
        (b.value.removeEventListener("mousedown", ut),
        b.value.removeEventListener("touchstart", ut)),
        O.value &&
          (O.value.removeEventListener("mousedown", kt),
          O.value.removeEventListener("touchstart", kt)));
    }),
    { el: w, barEl: b, resizerEl: O, maximize: Ie, dismiss: B, focus: Y }
  );
}
const ue = (e, t) => {
    const n = e.__vccOpts || e;
    for (const [r, i] of t) n[r] = i;
    return n;
  },
  Xm = {},
  Jm = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24" };
function Zm(e, t) {
  return (
    F(),
    U("svg", Jm, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<g fill="currentColor"><rect x="5" y="5" width="2" height="2"></rect><rect x="5" y="17" width="2" height="2"></rect><rect x="7" y="7" width="2" height="2"></rect><rect x="7" y="15" width="2" height="2"></rect><rect x="9" y="9" width="2" height="2"></rect><rect x="9" y="13" width="2" height="2"></rect><rect x="11" y="11" width="2" height="2"></rect><rect x="13" y="9" width="2" height="2"></rect><rect x="13" y="13" width="2" height="2"></rect><rect x="15" y="7" width="2" height="2"></rect><rect x="15" y="15" width="2" height="2"></rect><rect x="17" y="5" width="2" height="2"></rect><rect x="17" y="17" width="2" height="2"></rect></g>',
            1,
          ),
        ])),
    ])
  );
}
const e5 = ue(Xm, [["render", Zm]]),
  t5 = {},
  n5 = {
    viewBox: "0 0 24 24",
    xmlns: "http://www.w3.org/2000/svg",
    "shape-rendering": "crispEdges",
  };
function r5(e, t) {
  return (
    F(),
    U("svg", n5, [
      ...(t[0] ||
        (t[0] = [
          _(
            "polygon",
            {
              points: "6,4 13,4 18,9 18,20 6,20",
              "stroke-width": "1",
              fill: "none",
              stroke: "currentColor",
            },
            null,
            -1,
          ),
          _(
            "polyline",
            {
              points: "13,4 13,9 18,9",
              "stroke-width": "1",
              fill: "none",
              "stroke-linejoin": "miter",
              "stroke-miterlimit": "2",
              stroke: "currentColor",
            },
            null,
            -1,
          ),
        ])),
    ])
  );
}
const i5 = ue(t5, [["render", r5]]),
  o5 = {},
  s5 = {
    viewBox: "0 0 24 24",
    xmlns: "http://www.w3.org/2000/svg",
    "shape-rendering": "crispEdges",
  };
function a5(e, t) {
  return (
    F(),
    U("svg", s5, [
      ...(t[0] ||
        (t[0] = [
          _(
            "rect",
            {
              x: "4",
              y: "5",
              width: "16",
              height: "14",
              "stroke-width": "1",
              fill: "none",
              class: "stroke-current",
            },
            null,
            -1,
          ),
          _(
            "line",
            {
              x1: "4",
              x2: "20",
              y1: "9",
              y2: "9",
              "stroke-width": "1",
              class: "stroke-current",
            },
            null,
            -1,
          ),
        ])),
    ])
  );
}
const l5 = ue(o5, [["render", a5]]),
  u5 = Se({
    components: { IconPxCross: e5, IconDocument: i5, IconPxPlus: l5 },
    props: {
      allowResize: { type: Boolean, default: !0 },
      allowMaximize: { type: Boolean, default: !0 },
      scrollY: { type: Boolean, default: !0 },
      containerClass: { type: String, default: "p-2" },
      contentClass: { type: String, default: "bg-white" },
      headerBackground: {
        type: [String, Array, Object],
        default: "pattern-lines",
      },
      showBorders: { type: Boolean, default: !0 },
      loading: { type: Boolean, default: !1 },
      title: { type: String, required: !0 },
      theme: { type: String, default: "basic" },
      x: { type: Number, required: !0 },
      y: { type: Number, required: !0 },
      width: { type: Number, required: !0 },
      height: { type: Number, required: !0 },
    },
    emits: Km,
    setup(e, { emit: t }) {
      const {
        el: n,
        barEl: r,
        resizerEl: i,
        dismiss: o,
        focus: s,
        maximize: a,
      } = Gm({
        startX: e.x,
        startY: e.y,
        startW: e.width,
        startH: e.height,
        emit: t,
      });
      return {
        el: n,
        barEl: r,
        resizerEl: i,
        dismiss: o,
        focus: s,
        maximize: a,
      };
    },
  }),
  c5 = ["data-theme"],
  f5 = {
    class:
      "h-full flex flex-col w-full p-[2px] rounded-sm shadow-sm border border-black bg-gray-300 theme-solid:bg-gray-300/90 theme-solid:text-black content",
  },
  d5 = {
    key: 0,
    ref: "resizerEl",
    class:
      "absolute z-20 w-3 h-3 bottom-0 right-0 select-none cursor-nwse-resize",
    style: { "touch-action": "none" },
  },
  h5 = {
    class:
      "relative z-10 flex justify-between shrink-0 border-l border-r border-t border-black theme-basic:bg-white",
  },
  v5 = { class: "shrink-0 flex items-center" },
  p5 = { class: "px-2 uppercase theme-basic:bg-white theme-basic:text-black" },
  m5 = { key: 0, class: "shrink-0 flex items-center border-r border-gray-600" },
  g5 = { class: "shrink-0 flex items-center border-r border-black" },
  y5 = {
    key: 1,
    class:
      "flex justify-center items-center w-full h-full bg-white border border-black",
  },
  b5 = { key: 0, class: "relative z-10" },
  w5 = {
    key: 1,
    class:
      "relative z-10 flex flex-wrap justify-center items-center theme-basic:border-l theme-basic:border-r theme-basic:border-b theme-basic:border-black theme-basic:bg-white",
  };
function k5(e, t, n, r, i, o) {
  const s = re("IconDocument"),
    a = re("IconPxPlus"),
    l = re("IconPxCross");
  return (
    F(),
    U(
      "div",
      {
        ref: "el",
        "data-theme": e.theme,
        class: "pointer-events-auto flex group",
        onMousedown: t[2] || (t[2] = (...u) => e.focus && e.focus(...u)),
      },
      [
        _("div", f5, [
          e.allowResize ? (F(), U("div", d5, null, 512)) : Ce("", !0),
          _("div", h5, [
            _("div", v5, [
              en(e.$slots, "icon", {}, () => [oe(s, { class: "w-6" })]),
            ]),
            _(
              "div",
              {
                ref: "barEl",
                class: qe([
                  e.headerBackground,
                  "grow flex justify-center cursor-move select-none theme-basic:border-r theme-basic:border-l theme-basic:border-black",
                ]),
                style: { "touch-action": "none" },
              },
              [_("div", p5, fe(e.loading ? "Loading..." : e.title), 1)],
              2,
            ),
            e.allowMaximize
              ? (F(),
                U("div", m5, [
                  _(
                    "button",
                    {
                      onClick:
                        t[0] ||
                        (t[0] = (...u) => e.maximize && e.maximize(...u)),
                      class:
                        "outline-hidden hover:bg-black hover:text-white theme-solid:hover:bg-black theme-solid:hover:text-white",
                    },
                    [oe(a, { class: "w-6" })],
                  ),
                ]))
              : Ce("", !0),
            _("div", g5, [
              _(
                "button",
                {
                  onClick:
                    t[1] || (t[1] = (...u) => e.dismiss && e.dismiss(...u)),
                  class:
                    "outline-hidden theme-basic:text-black theme-basic:hover:bg-black theme-basic:hover:text-white theme-solid:hover:text-blue-600 theme-solid:focus:text-blue-600",
                },
                [oe(l, { class: "w-6" })],
              ),
            ]),
          ]),
          e.loading
            ? (F(), U("div", y5, " Loading... "))
            : (F(),
              U(
                pe,
                { key: 2 },
                [
                  e.$slots.actions
                    ? (F(), U("div", b5, [en(e.$slots, "actions")]))
                    : Ce("", !0),
                  _(
                    "div",
                    {
                      class: qe([
                        "relative z-10 grow overflow-hidden h-full theme-basic:border theme-basic:border-black theme-solid:border-l theme-solid:border-r theme-solid:border-b theme-solid:border-black",
                        e.contentClass,
                      ]),
                    },
                    [
                      _(
                        "div",
                        {
                          class: qe([
                            "h-full scrollbar",
                            [
                              e.containerClass,
                              { "overflow-y-scroll": e.scrollY },
                            ],
                          ]),
                        },
                        [en(e.$slots, "default")],
                        2,
                      ),
                    ],
                    2,
                  ),
                  e.$slots.status
                    ? (F(), U("div", w5, [en(e.$slots, "status")]))
                    : Ce("", !0),
                ],
                64,
              )),
        ]),
      ],
      40,
      c5,
    )
  );
}
const S5 = ue(u5, [["render", k5]]),
  rl = (e, t) => Math.floor(Math.random() * e * t) + 1,
  il = (e, t) => Math.floor(Math.random() * (e - t + 1)),
  jt = { BaseWindow: S5 },
  ln = { view: { type: Object, required: !0 } },
  un = ["dismiss"];
function Jn([e, t] = [0.6, 0.6], [n, r] = [0.9, 0.9]) {
  const i = Ri(),
    o = i.h / i.w,
    s = o > 1 ? n : e,
    a = o > 1 ? r : t,
    l = rl(i.w, 1 - s),
    u = rl(i.h, 1 - a),
    c = i.w * s,
    f = i.h * a;
  return { x: l, y: u, height: f, width: c };
}
function Oc(e = 300, t = 300) {
  const n = Ri(),
    r = il(n.w, e),
    i = il(n.h, t);
  return { x: r, y: i, height: t, width: e };
}
const _5 = Se({
    components: jt,
    props: ln,
    emits: un,
    setup(e, { emit: t }) {
      const n = () => t("dismiss"),
        { result: r, loading: i } = Cs(Tc, { handle: "about" }),
        o = le(() => r.value?.pageByHandle.title ?? ""),
        s = le(() => r.value?.pageByHandle.body);
      return {
        title: o,
        body: s,
        loading: i,
        onDismiss: n,
        sizes: Jn([0.4, 0.8]),
      };
    },
  }),
  x5 = { class: "p-2" },
  M5 = ["innerHTML"];
function C5(e, t, n, r, i, o) {
  const s = re("BaseWindow");
  return (
    F(),
    de(
      s,
      gt({ title: e.title, loading: e.loading }, e.sizes, {
        onDismiss: e.onDismiss,
      }),
      {
        default: ce(() => [
          _("div", x5, [
            _(
              "div",
              { class: "text-content text-content-long", innerHTML: e.body },
              null,
              8,
              M5,
            ),
          ]),
        ]),
        _: 1,
      },
      16,
      ["title", "loading", "onDismiss"],
    )
  );
}
const E5 = ue(_5, [["render", C5]]),
  T5 = {
    props: {
      title: { type: String, default: "Based" },
      component: { type: String, default: "div" },
    },
  },
  O5 = { class: "bg-gray-400 text-ms px-1" };
function D5(e, t, n, r, i, o) {
  return (
    F(),
    de(
      su(n.component),
      {
        class:
          "flex flex-col w-full h-full justify-center items-center bg-ms text-white text-lg leading-tight p-4",
      },
      {
        default: ce(() => [
          _("h3", O5, fe(n.title), 1),
          en(e.$slots, "default", {}, () => [
            t[0] ||
              (t[0] = _(
                "p",
                { class: "max-w-lg text-left mt-4" },
                " UnknownException: the current application is badly coded. ",
                -1,
              )),
            t[1] ||
              (t[1] = _(
                "p",
                { class: "max-w-lg mt-4" },
                "Maybe try again later",
                -1,
              )),
          ]),
        ]),
        _: 3,
      },
    )
  );
}
const Dc = ue(T5, [["render", D5]]),
  V5 = Se({
    props: { items: { type: Array, required: !0 } },
    emits: ["update:quantity", "remove"],
    setup(e, { emit: t }) {
      return {
        updateQuantity: (i, o) => {
          const s = i.target;
          t("update:quantity", { lineId: o, quantity: parseInt(s.value, 10) });
        },
        removeItem: (i) => {
          t("remove", i);
        },
      };
    },
  }),
  N5 = { class: "table-auto w-full" },
  F5 = {
    class:
      "leading-none text-left px-2 py-1 border-b border-dotted border-gray-500",
  },
  $5 = { class: "text-xs" },
  P5 = {
    class:
      "leading-none text-left px-2 py-1 border-b border-dotted border-gray-500",
  },
  z5 = ["value", "onChange"],
  I5 = ["value"],
  L5 = {
    class:
      "hidden lg:table-cell leading-none text-left px-2 py-1 border-b border-dotted border-gray-500",
  },
  H5 = {
    class: "leading-none text-left p-0 border-b border-dotted border-gray-500",
  };
function R5(e, t, n, r, i, o) {
  const s = re("BasedLink");
  return (
    F(),
    U("table", N5, [
      t[1] ||
        (t[1] = _(
          "thead",
          null,
          [
            _("tr", null, [
              _(
                "th",
                {
                  class:
                    "leading-none text-left px-2 py-1 font-normal border-b border-r border-black bg-gray-200 whitespace-nowrap",
                },
                " Item ",
              ),
              _(
                "th",
                {
                  class:
                    "w-1/12 leading-none text-left px-2 py-1 font-normal border-b border-r border-black bg-gray-200 whitespace-nowrap",
                },
                " Qty ",
              ),
              _(
                "th",
                {
                  class:
                    "hidden lg:table-cell w-3/12 sm:w-2/12 lg:w-1/12 leading-none text-left px-2 py-1 font-normal border-b border-r border-black bg-gray-200 whitespace-nowrap",
                },
                " Price ",
              ),
              _(
                "th",
                {
                  class:
                    "w-3/12 sm:w-2/12 lg:w-1/12 leading-none text-left px-2 py-1 font-normal border-b bg-gray-200 whitespace-nowrap",
                },
                " Total ",
              ),
            ]),
          ],
          -1,
        )),
      _("tbody", null, [
        (F(!0),
        U(
          pe,
          null,
          Je(
            e.items,
            (a) => (
              F(),
              U("tr", { key: a.lineId }, [
                _("td", F5, [
                  oe(
                    s,
                    {
                      to: { name: "product", param: a.productHandle },
                      class: "hover:underline focus:underline",
                    },
                    { default: ce(() => [be(fe(a.productTitle), 1)]), _: 2 },
                    1032,
                    ["to"],
                  ),
                  t[0] || (t[0] = _("br", null, null, -1)),
                  _("span", $5, fe(a.variantTitle), 1),
                ]),
                _("td", P5, [
                  _(
                    "select",
                    {
                      value: a.quantity,
                      onChange: (l) => e.updateQuantity(l, a.lineId),
                    },
                    [
                      (F(),
                      U(
                        pe,
                        null,
                        Je(11, (l) =>
                          _(
                            "option",
                            { key: l - 1, value: l - 1 },
                            fe(l - 1),
                            9,
                            I5,
                          ),
                        ),
                        64,
                      )),
                    ],
                    40,
                    z5,
                  ),
                ]),
                _("td", L5, " £" + fe(a.price.toFixed(2)), 1),
                _("td", H5, " £" + fe((a.price * a.quantity).toFixed(2)), 1),
              ])
            ),
          ),
          128,
        )),
      ]),
    ])
  );
}
const A5 = ue(V5, [["render", R5]]),
  q5 = Se({
    components: { ...jt, BaseException: Dc, CartTable: A5 },
    props: ln,
    emits: un,
    setup(e, { emit: t }) {
      const n = On(),
        r = () => t("dismiss"),
        i = le(() => wm(n.state)),
        o = n.commit.removeItemFromCart,
        s = le(() => ym(i.value, !1)),
        a = (c) => {
          c.quantity <= 0
            ? n.commit.removeItemFromCart(c.lineId)
            : n.commit.setCartItemQuantity(c.lineId, c.quantity);
        },
        l = le(() => n.state.cart.checkoutUrl);
      return {
        busy: le(() => n.state.busy),
        items: i,
        checkoutUrl: l,
        onDismiss: r,
        removeItem: o,
        updateItemQuantity: a,
        total: s,
        sizes: Jn(),
      };
    },
  }),
  Q5 = {
    key: 0,
    class:
      "absolute bg-white/75 w-full h-full flex items-center justify-center",
  },
  j5 = { class: "bg-white p-2 w-full" },
  B5 = ["href"],
  W5 = { key: 1, class: "btn w-full" };
function U5(e, t, n, r, i, o) {
  const s = re("CartTable"),
    a = re("BaseException"),
    l = re("BaseWindow");
  return (
    F(),
    de(
      l,
      gt({ title: "Cart", "container-class": "" }, e.sizes, {
        onDismiss: e.onDismiss,
      }),
      lu(
        {
          default: ce(() => [
            e.busy ? (F(), U("div", Q5, " Updating cart... ")) : Ce("", !0),
            e.items.length
              ? (F(),
                de(
                  s,
                  {
                    key: 1,
                    items: e.items,
                    onRemove: e.removeItem,
                    "onUpdate:quantity": e.updateItemQuantity,
                  },
                  null,
                  8,
                  ["items", "onRemove", "onUpdate:quantity"],
                ))
              : (F(),
                de(
                  a,
                  { key: 2, component: "BasedLink", to: { name: "shop" } },
                  {
                    default: ce(() => [
                      ...(t[0] ||
                        (t[0] = [
                          _(
                            "p",
                            { class: "max-w-lg text-left mt-4" },
                            " EmptyCartException: The cart is completely empty. The current customer should be terminated. ",
                            -1,
                          ),
                          _(
                            "p",
                            { class: "max-w-lg mt-4" },
                            "Click here to buy gear",
                            -1,
                          ),
                        ])),
                    ]),
                    _: 1,
                  },
                )),
          ]),
          _: 2,
        },
        [
          e.items.length
            ? {
                name: "status",
                fn: ce(() => [
                  _("div", j5, [
                    e.checkoutUrl && !e.busy
                      ? (F(),
                        U(
                          "a",
                          { key: 0, href: e.checkoutUrl, class: "btn w-full" },
                          "Checkout (£" + fe(e.total.toFixed(2)) + ")",
                          9,
                          B5,
                        ))
                      : (F(), U("span", W5, "Calculating... ")),
                  ]),
                ]),
                key: "0",
              }
            : void 0,
        ],
      ),
      1040,
      ["onDismiss"],
    )
  );
}
const Y5 = ue(q5, [["render", U5]]),
  K5 = Se({
    props: {
      to: { type: [Object, String], required: !0 },
      size: { type: String, default: "" },
      image: { type: Object, default: null },
      text: { type: String, required: !0 },
    },
    setup(e) {
      const t = J(null),
        n = J(!1),
        r = typeof navigator < "u" && /Mobi/i.test(navigator.userAgent),
        i = le(() =>
          e.size
            ? e.size === "lg"
              ? "w-32 sm:w-48"
              : e.size === "xl"
                ? "w-48 sm:w-56"
                : e.size
            : "w-12 sm:w-16",
        );
      function o() {
        n.value = !1;
      }
      function s(f) {
        const d = t.value?.$el || t.value;
        d &&
          d.contains &&
          !d.contains(f.target) &&
          (document.removeEventListener("click", s), o());
      }
      function a() {
        ((n.value = !0), document.addEventListener("click", s));
      }
      function l() {
        n.value || r ? o() : a();
      }
      const u = le(() => ({
          src: e.image ? e.image.thumbnailLarge : "",
          alt: e.image?.altText,
        })),
        c = le(() => !(r || n.value));
      return (
        on(() => {
          document.removeEventListener("click", s);
        }),
        {
          icon: u,
          root: t,
          onClick: l,
          highlighted: n,
          containerWidth: i,
          preventNavigation: c,
        }
      );
    },
  }),
  G5 = {
    class:
      "w-full m-auto transition-transform duration-100 group-focus:scale-110",
  },
  X5 = ["src", "alt"],
  J5 = {
    class:
      "mt-1 px-1 uppercase border border-dashed border-transparent leading-none relative group-focus:bg-gray-200 group-focus:text-based group-focus:border-based",
  };
function Z5(e, t, n, r, i, o) {
  const s = re("BasedLink");
  return (
    F(),
    de(
      s,
      {
        ref: "root",
        class: qe([
          "flex flex-col items-center text-center select-none group focus:outline-hidden",
          e.containerWidth,
        ]),
        to: e.to,
        "prevent-navigation": e.preventNavigation,
        onClick: e.onClick,
      },
      {
        default: ce(() => [
          _("div", G5, [
            en(e.$slots, "default", {}, () => [
              _(
                "img",
                { class: "w-full", src: e.icon.src, alt: e.icon.alt },
                null,
                8,
                X5,
              ),
            ]),
          ]),
          _("div", J5, [en(e.$slots, "text", {}, () => [be(fe(e.text), 1)])]),
        ]),
        _: 3,
      },
      8,
      ["class", "to", "prevent-navigation", "onClick"],
    )
  );
}
const Es = ue(K5, [["render", Z5]]),
  eg = {},
  tg = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 225.887 225.887" };
function ng(e, t) {
  return (
    F(),
    U("svg", tg, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<g fill="#02A69C"><path d="M128.003 7.529h-7.53V0H105.414v7.529h-7.53v7.53h-7.529v7.53H135.533v-7.53h-7.53zM30.118 75.295H15.059v7.53H7.53v7.529H0v7.53H15.059v7.53h7.529v7.529h7.53v7.531h7.53V67.766h-7.53zM218.358 90.354v-7.529h-7.53v-7.53H195.769v-7.529h-7.53V120.474h7.53v-7.531h7.529v-7.529h7.53v-7.53H225.887v-7.53z"></path></g><g fill="#2B3990"><path d="M135.533 45.177H90.355v7.53H143.062v-7.53zM143.062 52.707h7.529v7.529h-7.529zM82.825 52.707h7.53v7.529h-7.53zM75.296 67.766h-7.53V82.825h7.53V67.766h7.529v-7.53h-7.529zM158.121 75.295V60.236h-7.53v15.06h7.53V105.414h7.529V75.295zM60.237 90.354v22.589h7.529V82.825h-7.529zM150.592 105.414h7.53v7.529h-7.53zM135.533 112.943V75.296h7.529v-7.53H97.884v7.53h-7.529v7.53h-7.53V105.415h7.53v7.529h7.529v7.53h22.589v-7.53h7.53v7.53h22.588v-7.53h-15.058zm-22.589-7.529v7.529h-7.53v-7.529h-7.53v-7.53h-7.529v-7.53h7.529V75.296h30.119v22.588h-7.53v7.53h-7.529z"></path><path d="M67.766 120.474v7.529h7.53v7.529H90.355v7.53h37.648v-7.53h7.53v-7.529h-7.53v7.529H90.355v-7.529h-7.53v-7.53h-7.529v-7.53h-7.53v7.53z"></path></g><path fill="#E6E7E8" d="M180.71 22.588H37.648v97.883h7.529V128h7.53v7.529h7.53v7.529h7.529v7.529h90.355v-7.529h7.529v-7.529h7.53V128h7.53v-7.529h7.529V22.588h-7.529zm-15.06 60.237V105.414h-7.529v7.529h-7.53v7.529h-22.588v-7.529h-7.53v7.529H97.884v-7.529h-7.529v-7.529h-7.53V82.825h7.53v-7.529h7.529v15.058h-7.529v7.53h7.529v7.53h7.53v7.529h7.53v-7.529h7.529v-7.53h7.53V75.295H97.884v-7.529h45.178v7.529h-7.529v37.648h15.058v-7.529h7.53V75.296h7.529v7.529zM75.296 60.236h7.529v-7.529h7.53v-7.53H143.062v7.53h7.529v7.529h7.53v15.058h-7.53V60.236h-7.529v-7.529H90.355v7.529h-7.53v7.529h-7.529v-7.529zm-7.53 67.767V112.944h-7.529V82.826h7.529V67.768h7.53v15.058h-7.53V112.944h7.53v7.53h7.529v7.529h7.53v7.529H75.296v-7.529h-7.53zm60.237 0h7.53v7.529h-7.53v-7.529zm-7.53 15.059H90.355v-7.529h37.648v7.529h-7.53z"></path><g fill="#77CABC"><path d="M60.237 135.532h-7.53v-7.529h-7.53v-7.53H30.118v-7.53h-7.53v-7.529h-7.529v-7.53H0v120.473h7.53v-7.529h7.529v-7.53h7.529v-7.529h7.53v-7.53h7.53v-7.53h7.529v-7.529h7.53v-7.53h7.53v-7.529h7.529V143.062h-7.529zM218.358 97.884h-7.53v7.53h-7.53v7.529h-7.529v7.53H180.71v7.53h-7.53v7.529h-7.53v7.53h-7.529V158.121h7.529v7.529h7.53v7.53h7.53v7.529h7.529v7.53h7.53v7.53h7.529v7.529h7.53v7.53h7.53v7.529h7.529V97.884z"></path></g><path fill="#91D1BC" d="M218.358 218.357v-7.529h-7.53v-7.53h-7.53v-7.529h-7.529v-7.53h-7.53v-7.53h-7.529v-7.529h-7.53v-7.53h-7.53v-7.529h-7.529v-7.53H67.766v7.53h-7.529v7.529h-7.53v7.53h-7.53v7.529h-7.529v7.53h-7.53v7.53h-7.53v7.529h-7.529v7.53H7.53v7.529H0v7.53H225.887v-7.53z"></path>',
            5,
          ),
        ])),
    ])
  );
}
const rg = ue(eg, [["render", ng]]),
  ig = {},
  og = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 180.711 180.71" };
function sg(e, t) {
  return (
    F(),
    U("svg", og, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<g fill="#087C7F"><path d="M90.355.001L82.826 0l-7.53.001H52.708L45.179 0l-7.531.001H15.06V7.53H7.53v7.53H0l.001 7.529L0 22.59V67.767l.001 7.529H0v22.589h7.53v-7.529l7.53-.001v-7.529h7.53l-.001-7.529.001-.001-.001-7.529h.001l-.001-7.529.001-.001-.001-7.529.001-.001V37.648h7.529v-7.529h7.529V22.59h7.53v-7.53H90.355V7.53h7.53V.001z"></path><path d="M52.708 30.119h-7.529l-.001 7.529-7.53.001v22.588h7.53v-7.529h7.53l-.001-7.529h7.53v-7.531h7.53v-7.529h-7.53z"></path></g><g fill="#02A69C"><path d="M90.355 15.06H135.533v7.53h7.53v7.529h7.529l.001-7.529h7.529v-7.53h7.529V.001h-7.529L150.593 0l-7.53.001h-30.119V0l-7.529.001h-7.53V7.53h-7.53zM135.533 30.119H67.767v7.529h-7.529v7.529h-7.53v7.53l-7.529-.001v7.53H37.65v75.295h7.529v-7.53l7.529.001v-7.53h7.53v-15.06h-7.53V75.295h7.53v-7.53h7.529v-7.529h7.529v-7.53h7.53l7.529.001H105.414v7.529H120.473v-7.529l-7.529-.001v.001h-.001v-7.529h7.53v-7.531h7.529v7.53h7.53v-7.53l.001-7.528z"></path><path d="M90.355 82.826h7.53v-7.529l7.53-.001v-7.529H75.296v7.53l-7.529-.001V105.415h7.529v-7.529l7.53-.001v-7.529h7.529zM15.06 82.826h7.53v7.529h-7.53zM30.119 143.062v-7.529H22.59l-.001-7.529v-7.53l.001-7.53v-7.53h-.001V90.355H7.53v7.529H.001v67.764h15.058v-7.529l7.53-.001-.001-7.529h7.53l.001-7.527z"></path></g><g fill="#77CABC"><path d="M158.122 22.589l-7.529.001-.001 7.529v7.53l7.53-.001v52.708h7.529v-7.53h7.53v-7.53h7.53l-.001-7.529V15.06h-7.53l.001-7.53h-7.53v7.53h-7.529zM112.945 97.885l-.001-7.529.001-7.53v-7.53h-15.06v7.53h-7.53v7.529h-7.529v7.53l-7.53.001V112.945l7.53-.001H105.415v-7.528l7.53-.001z"></path><path d="M128.003 120.474h7.53v-7.53h7.53V45.178h-.001l.001-7.53h-7.53v7.531-.001 7.529l-7.53.001v7.529h-7.529l-7.53.001v7.529l7.53.001v7.528h7.529v30.118l-7.529.001v7.529l-7.53.001v7.529h-7.529v7.529l-7.53.001h-7.53l-7.529-.001-7.53.001v-7.53h-7.529v-7.53h-7.529l-.001 7.53h-7.529v7.53l-7.53-.001v15.06h67.766v-7.53h7.53v-7.529h7.529zM90.355 158.122h-7.53l-7.529-.001H60.237l-7.529.001-7.53-.001v-7.529h-7.529l-.001-7.529-7.529-.001v7.53h-7.53l.001 7.529h-7.53v7.53l-7.53.001v7.529h7.53v7.529h22.588v.001l7.53-.001H60.237l7.53.001h7.529v-7.53h7.53v-7.53h7.529z"></path></g><g fill="#A7D8BC"><path d="M112.944 143.063H135.533l-.001-7.53h7.531V112.944h-7.53v7.53h-7.53v7.53h-7.529v7.529h-7.529z"></path><path d="M173.181 165.651h7.529v-7.53l.001-7.529-.001-7.529V82.826l.001-7.53h-7.53v7.53h-7.53v7.529h-7.529v45.178h-7.53l.001 7.53h-.001l-7.529-.001v7.53h-7.531l.001 7.529H112.944l-7.529.001h-15.06v7.529h-7.529v7.53h-7.53v7.53l7.53-.001H112.944v.001l7.53-.001H143.063l7.529.001 7.53-.001h7.529v-7.529h7.53z"></path></g>',
            4,
          ),
        ])),
    ])
  );
}
const ag = ue(ig, [["render", sg]]),
  lg = Se({
    components: { ...jt, DesktopIcon: Es, IconEmail: rg, IconInstagram: ag },
    props: ln,
    emits: un,
    setup(e, { emit: t }) {
      return { onDismiss: () => t("dismiss"), sizes: Oc(280, 500) };
    },
  }),
  ug = {
    class:
      "min-h-full flex flex-col items-center justify-center text-center leading-none",
  };
function cg(e, t, n, r, i, o) {
  const s = re("IconEmail"),
    a = re("DesktopIcon"),
    l = re("IconInstagram"),
    u = re("BaseWindow");
  return (
    F(),
    de(
      u,
      gt({ title: "Contact" }, e.sizes, {
        "container-class": "",
        "allow-resize": !1,
        "allow-maximize": !1,
        "scroll-y": !1,
        onDismiss: e.onDismiss,
      }),
      {
        default: ce(() => [
          _("div", ug, [
            oe(
              a,
              {
                text: "Email BASED",
                to: "mailto:basedcool3@gmail.com",
                size: "max-w-48 p-6",
              },
              { default: ce(() => [oe(s, { class: "w-full" })]), _: 1 },
            ),
            oe(
              a,
              {
                text: "BASED on Instagram",
                to: "https://www.instagram.com/king.coogi/",
                size: "max-w-48 p-6",
              },
              { default: ce(() => [oe(l, { class: "w-full" })]), _: 1 },
            ),
          ]),
        ]),
        _: 1,
      },
      16,
      ["onDismiss"],
    )
  );
}
const fg = ue(lg, [["render", cg]]);
function yi(e) {
  "@babel/helpers - typeof";
  return (
    (yi =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    yi(e)
  );
}
function Cn(e) {
  if (e === null || e === !0 || e === !1) return NaN;
  var t = Number(e);
  return isNaN(t) ? t : t < 0 ? Math.ceil(t) : Math.floor(t);
}
function Ye(e, t) {
  if (t.length < e)
    throw new TypeError(
      e +
        " argument" +
        (e > 1 ? "s" : "") +
        " required, but only " +
        t.length +
        " present",
    );
}
function Dt(e) {
  Ye(1, arguments);
  var t = Object.prototype.toString.call(e);
  return e instanceof Date || (yi(e) === "object" && t === "[object Date]")
    ? new Date(e.getTime())
    : typeof e == "number" || t === "[object Number]"
      ? new Date(e)
      : ((typeof e == "string" || t === "[object String]") &&
          typeof console < "u" &&
          (console.warn(
            "Starting with v2.0.0-beta.1 date-fns doesn't accept strings as date arguments. Please use `parseISO` to parse strings. See: https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#string-arguments",
          ),
          console.warn(new Error().stack)),
        new Date(NaN));
}
function dg(e, t) {
  Ye(2, arguments);
  var n = Dt(e).getTime(),
    r = Cn(t);
  return new Date(n + r);
}
var hg = {};
function Ai() {
  return hg;
}
function vg(e) {
  var t = new Date(
    Date.UTC(
      e.getFullYear(),
      e.getMonth(),
      e.getDate(),
      e.getHours(),
      e.getMinutes(),
      e.getSeconds(),
      e.getMilliseconds(),
    ),
  );
  return (t.setUTCFullYear(e.getFullYear()), e.getTime() - t.getTime());
}
function pg(e) {
  return (
    Ye(1, arguments),
    e instanceof Date ||
      (yi(e) === "object" &&
        Object.prototype.toString.call(e) === "[object Date]")
  );
}
function mg(e) {
  if ((Ye(1, arguments), !pg(e) && typeof e != "number")) return !1;
  var t = Dt(e);
  return !isNaN(Number(t));
}
function gg(e, t) {
  Ye(2, arguments);
  var n = Cn(t);
  return dg(e, -n);
}
var yg = 864e5;
function bg(e) {
  Ye(1, arguments);
  var t = Dt(e),
    n = t.getTime();
  (t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0));
  var r = t.getTime(),
    i = n - r;
  return Math.floor(i / yg) + 1;
}
function bi(e) {
  Ye(1, arguments);
  var t = 1,
    n = Dt(e),
    r = n.getUTCDay(),
    i = (r < t ? 7 : 0) + r - t;
  return (n.setUTCDate(n.getUTCDate() - i), n.setUTCHours(0, 0, 0, 0), n);
}
function Vc(e) {
  Ye(1, arguments);
  var t = Dt(e),
    n = t.getUTCFullYear(),
    r = new Date(0);
  (r.setUTCFullYear(n + 1, 0, 4), r.setUTCHours(0, 0, 0, 0));
  var i = bi(r),
    o = new Date(0);
  (o.setUTCFullYear(n, 0, 4), o.setUTCHours(0, 0, 0, 0));
  var s = bi(o);
  return t.getTime() >= i.getTime()
    ? n + 1
    : t.getTime() >= s.getTime()
      ? n
      : n - 1;
}
function wg(e) {
  Ye(1, arguments);
  var t = Vc(e),
    n = new Date(0);
  (n.setUTCFullYear(t, 0, 4), n.setUTCHours(0, 0, 0, 0));
  var r = bi(n);
  return r;
}
var kg = 6048e5;
function Sg(e) {
  Ye(1, arguments);
  var t = Dt(e),
    n = bi(t).getTime() - wg(t).getTime();
  return Math.round(n / kg) + 1;
}
function wi(e, t) {
  var n, r, i, o, s, a, l, u;
  Ye(1, arguments);
  var c = Ai(),
    f = Cn(
      (n =
        (r =
          (i =
            (o = t?.weekStartsOn) !== null && o !== void 0
              ? o
              : t == null ||
                  (s = t.locale) === null ||
                  s === void 0 ||
                  (a = s.options) === null ||
                  a === void 0
                ? void 0
                : a.weekStartsOn) !== null && i !== void 0
            ? i
            : c.weekStartsOn) !== null && r !== void 0
          ? r
          : (l = c.locale) === null ||
              l === void 0 ||
              (u = l.options) === null ||
              u === void 0
            ? void 0
            : u.weekStartsOn) !== null && n !== void 0
        ? n
        : 0,
    );
  if (!(f >= 0 && f <= 6))
    throw new RangeError("weekStartsOn must be between 0 and 6 inclusively");
  var d = Dt(e),
    v = d.getUTCDay(),
    y = (v < f ? 7 : 0) + v - f;
  return (d.setUTCDate(d.getUTCDate() - y), d.setUTCHours(0, 0, 0, 0), d);
}
function Nc(e, t) {
  var n, r, i, o, s, a, l, u;
  Ye(1, arguments);
  var c = Dt(e),
    f = c.getUTCFullYear(),
    d = Ai(),
    v = Cn(
      (n =
        (r =
          (i =
            (o = t?.firstWeekContainsDate) !== null && o !== void 0
              ? o
              : t == null ||
                  (s = t.locale) === null ||
                  s === void 0 ||
                  (a = s.options) === null ||
                  a === void 0
                ? void 0
                : a.firstWeekContainsDate) !== null && i !== void 0
            ? i
            : d.firstWeekContainsDate) !== null && r !== void 0
          ? r
          : (l = d.locale) === null ||
              l === void 0 ||
              (u = l.options) === null ||
              u === void 0
            ? void 0
            : u.firstWeekContainsDate) !== null && n !== void 0
        ? n
        : 1,
    );
  if (!(v >= 1 && v <= 7))
    throw new RangeError(
      "firstWeekContainsDate must be between 1 and 7 inclusively",
    );
  var y = new Date(0);
  (y.setUTCFullYear(f + 1, 0, v), y.setUTCHours(0, 0, 0, 0));
  var m = wi(y, t),
    x = new Date(0);
  (x.setUTCFullYear(f, 0, v), x.setUTCHours(0, 0, 0, 0));
  var T = wi(x, t);
  return c.getTime() >= m.getTime()
    ? f + 1
    : c.getTime() >= T.getTime()
      ? f
      : f - 1;
}
function _g(e, t) {
  var n, r, i, o, s, a, l, u;
  Ye(1, arguments);
  var c = Ai(),
    f = Cn(
      (n =
        (r =
          (i =
            (o = t?.firstWeekContainsDate) !== null && o !== void 0
              ? o
              : t == null ||
                  (s = t.locale) === null ||
                  s === void 0 ||
                  (a = s.options) === null ||
                  a === void 0
                ? void 0
                : a.firstWeekContainsDate) !== null && i !== void 0
            ? i
            : c.firstWeekContainsDate) !== null && r !== void 0
          ? r
          : (l = c.locale) === null ||
              l === void 0 ||
              (u = l.options) === null ||
              u === void 0
            ? void 0
            : u.firstWeekContainsDate) !== null && n !== void 0
        ? n
        : 1,
    ),
    d = Nc(e, t),
    v = new Date(0);
  (v.setUTCFullYear(d, 0, f), v.setUTCHours(0, 0, 0, 0));
  var y = wi(v, t);
  return y;
}
var xg = 6048e5;
function Mg(e, t) {
  Ye(1, arguments);
  var n = Dt(e),
    r = wi(n, t).getTime() - _g(n, t).getTime();
  return Math.round(r / xg) + 1;
}
function ye(e, t) {
  for (var n = e < 0 ? "-" : "", r = Math.abs(e).toString(); r.length < t; )
    r = "0" + r;
  return n + r;
}
var Wt = {
    y: function (t, n) {
      var r = t.getUTCFullYear(),
        i = r > 0 ? r : 1 - r;
      return ye(n === "yy" ? i % 100 : i, n.length);
    },
    M: function (t, n) {
      var r = t.getUTCMonth();
      return n === "M" ? String(r + 1) : ye(r + 1, 2);
    },
    d: function (t, n) {
      return ye(t.getUTCDate(), n.length);
    },
    a: function (t, n) {
      var r = t.getUTCHours() / 12 >= 1 ? "pm" : "am";
      switch (n) {
        case "a":
        case "aa":
          return r.toUpperCase();
        case "aaa":
          return r;
        case "aaaaa":
          return r[0];
        case "aaaa":
        default:
          return r === "am" ? "a.m." : "p.m.";
      }
    },
    h: function (t, n) {
      return ye(t.getUTCHours() % 12 || 12, n.length);
    },
    H: function (t, n) {
      return ye(t.getUTCHours(), n.length);
    },
    m: function (t, n) {
      return ye(t.getUTCMinutes(), n.length);
    },
    s: function (t, n) {
      return ye(t.getUTCSeconds(), n.length);
    },
    S: function (t, n) {
      var r = n.length,
        i = t.getUTCMilliseconds(),
        o = Math.floor(i * Math.pow(10, r - 3));
      return ye(o, n.length);
    },
  },
  Fn = {
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night",
  },
  Cg = {
    G: function (t, n, r) {
      var i = t.getUTCFullYear() > 0 ? 1 : 0;
      switch (n) {
        case "G":
        case "GG":
        case "GGG":
          return r.era(i, { width: "abbreviated" });
        case "GGGGG":
          return r.era(i, { width: "narrow" });
        case "GGGG":
        default:
          return r.era(i, { width: "wide" });
      }
    },
    y: function (t, n, r) {
      if (n === "yo") {
        var i = t.getUTCFullYear(),
          o = i > 0 ? i : 1 - i;
        return r.ordinalNumber(o, { unit: "year" });
      }
      return Wt.y(t, n);
    },
    Y: function (t, n, r, i) {
      var o = Nc(t, i),
        s = o > 0 ? o : 1 - o;
      if (n === "YY") {
        var a = s % 100;
        return ye(a, 2);
      }
      return n === "Yo"
        ? r.ordinalNumber(s, { unit: "year" })
        : ye(s, n.length);
    },
    R: function (t, n) {
      var r = Vc(t);
      return ye(r, n.length);
    },
    u: function (t, n) {
      var r = t.getUTCFullYear();
      return ye(r, n.length);
    },
    Q: function (t, n, r) {
      var i = Math.ceil((t.getUTCMonth() + 1) / 3);
      switch (n) {
        case "Q":
          return String(i);
        case "QQ":
          return ye(i, 2);
        case "Qo":
          return r.ordinalNumber(i, { unit: "quarter" });
        case "QQQ":
          return r.quarter(i, { width: "abbreviated", context: "formatting" });
        case "QQQQQ":
          return r.quarter(i, { width: "narrow", context: "formatting" });
        case "QQQQ":
        default:
          return r.quarter(i, { width: "wide", context: "formatting" });
      }
    },
    q: function (t, n, r) {
      var i = Math.ceil((t.getUTCMonth() + 1) / 3);
      switch (n) {
        case "q":
          return String(i);
        case "qq":
          return ye(i, 2);
        case "qo":
          return r.ordinalNumber(i, { unit: "quarter" });
        case "qqq":
          return r.quarter(i, { width: "abbreviated", context: "standalone" });
        case "qqqqq":
          return r.quarter(i, { width: "narrow", context: "standalone" });
        case "qqqq":
        default:
          return r.quarter(i, { width: "wide", context: "standalone" });
      }
    },
    M: function (t, n, r) {
      var i = t.getUTCMonth();
      switch (n) {
        case "M":
        case "MM":
          return Wt.M(t, n);
        case "Mo":
          return r.ordinalNumber(i + 1, { unit: "month" });
        case "MMM":
          return r.month(i, { width: "abbreviated", context: "formatting" });
        case "MMMMM":
          return r.month(i, { width: "narrow", context: "formatting" });
        case "MMMM":
        default:
          return r.month(i, { width: "wide", context: "formatting" });
      }
    },
    L: function (t, n, r) {
      var i = t.getUTCMonth();
      switch (n) {
        case "L":
          return String(i + 1);
        case "LL":
          return ye(i + 1, 2);
        case "Lo":
          return r.ordinalNumber(i + 1, { unit: "month" });
        case "LLL":
          return r.month(i, { width: "abbreviated", context: "standalone" });
        case "LLLLL":
          return r.month(i, { width: "narrow", context: "standalone" });
        case "LLLL":
        default:
          return r.month(i, { width: "wide", context: "standalone" });
      }
    },
    w: function (t, n, r, i) {
      var o = Mg(t, i);
      return n === "wo"
        ? r.ordinalNumber(o, { unit: "week" })
        : ye(o, n.length);
    },
    I: function (t, n, r) {
      var i = Sg(t);
      return n === "Io"
        ? r.ordinalNumber(i, { unit: "week" })
        : ye(i, n.length);
    },
    d: function (t, n, r) {
      return n === "do"
        ? r.ordinalNumber(t.getUTCDate(), { unit: "date" })
        : Wt.d(t, n);
    },
    D: function (t, n, r) {
      var i = bg(t);
      return n === "Do"
        ? r.ordinalNumber(i, { unit: "dayOfYear" })
        : ye(i, n.length);
    },
    E: function (t, n, r) {
      var i = t.getUTCDay();
      switch (n) {
        case "E":
        case "EE":
        case "EEE":
          return r.day(i, { width: "abbreviated", context: "formatting" });
        case "EEEEE":
          return r.day(i, { width: "narrow", context: "formatting" });
        case "EEEEEE":
          return r.day(i, { width: "short", context: "formatting" });
        case "EEEE":
        default:
          return r.day(i, { width: "wide", context: "formatting" });
      }
    },
    e: function (t, n, r, i) {
      var o = t.getUTCDay(),
        s = (o - i.weekStartsOn + 8) % 7 || 7;
      switch (n) {
        case "e":
          return String(s);
        case "ee":
          return ye(s, 2);
        case "eo":
          return r.ordinalNumber(s, { unit: "day" });
        case "eee":
          return r.day(o, { width: "abbreviated", context: "formatting" });
        case "eeeee":
          return r.day(o, { width: "narrow", context: "formatting" });
        case "eeeeee":
          return r.day(o, { width: "short", context: "formatting" });
        case "eeee":
        default:
          return r.day(o, { width: "wide", context: "formatting" });
      }
    },
    c: function (t, n, r, i) {
      var o = t.getUTCDay(),
        s = (o - i.weekStartsOn + 8) % 7 || 7;
      switch (n) {
        case "c":
          return String(s);
        case "cc":
          return ye(s, n.length);
        case "co":
          return r.ordinalNumber(s, { unit: "day" });
        case "ccc":
          return r.day(o, { width: "abbreviated", context: "standalone" });
        case "ccccc":
          return r.day(o, { width: "narrow", context: "standalone" });
        case "cccccc":
          return r.day(o, { width: "short", context: "standalone" });
        case "cccc":
        default:
          return r.day(o, { width: "wide", context: "standalone" });
      }
    },
    i: function (t, n, r) {
      var i = t.getUTCDay(),
        o = i === 0 ? 7 : i;
      switch (n) {
        case "i":
          return String(o);
        case "ii":
          return ye(o, n.length);
        case "io":
          return r.ordinalNumber(o, { unit: "day" });
        case "iii":
          return r.day(i, { width: "abbreviated", context: "formatting" });
        case "iiiii":
          return r.day(i, { width: "narrow", context: "formatting" });
        case "iiiiii":
          return r.day(i, { width: "short", context: "formatting" });
        case "iiii":
        default:
          return r.day(i, { width: "wide", context: "formatting" });
      }
    },
    a: function (t, n, r) {
      var i = t.getUTCHours(),
        o = i / 12 >= 1 ? "pm" : "am";
      switch (n) {
        case "a":
        case "aa":
          return r.dayPeriod(o, {
            width: "abbreviated",
            context: "formatting",
          });
        case "aaa":
          return r
            .dayPeriod(o, { width: "abbreviated", context: "formatting" })
            .toLowerCase();
        case "aaaaa":
          return r.dayPeriod(o, { width: "narrow", context: "formatting" });
        case "aaaa":
        default:
          return r.dayPeriod(o, { width: "wide", context: "formatting" });
      }
    },
    b: function (t, n, r) {
      var i = t.getUTCHours(),
        o;
      switch (
        (i === 12
          ? (o = Fn.noon)
          : i === 0
            ? (o = Fn.midnight)
            : (o = i / 12 >= 1 ? "pm" : "am"),
        n)
      ) {
        case "b":
        case "bb":
          return r.dayPeriod(o, {
            width: "abbreviated",
            context: "formatting",
          });
        case "bbb":
          return r
            .dayPeriod(o, { width: "abbreviated", context: "formatting" })
            .toLowerCase();
        case "bbbbb":
          return r.dayPeriod(o, { width: "narrow", context: "formatting" });
        case "bbbb":
        default:
          return r.dayPeriod(o, { width: "wide", context: "formatting" });
      }
    },
    B: function (t, n, r) {
      var i = t.getUTCHours(),
        o;
      switch (
        (i >= 17
          ? (o = Fn.evening)
          : i >= 12
            ? (o = Fn.afternoon)
            : i >= 4
              ? (o = Fn.morning)
              : (o = Fn.night),
        n)
      ) {
        case "B":
        case "BB":
        case "BBB":
          return r.dayPeriod(o, {
            width: "abbreviated",
            context: "formatting",
          });
        case "BBBBB":
          return r.dayPeriod(o, { width: "narrow", context: "formatting" });
        case "BBBB":
        default:
          return r.dayPeriod(o, { width: "wide", context: "formatting" });
      }
    },
    h: function (t, n, r) {
      if (n === "ho") {
        var i = t.getUTCHours() % 12;
        return (i === 0 && (i = 12), r.ordinalNumber(i, { unit: "hour" }));
      }
      return Wt.h(t, n);
    },
    H: function (t, n, r) {
      return n === "Ho"
        ? r.ordinalNumber(t.getUTCHours(), { unit: "hour" })
        : Wt.H(t, n);
    },
    K: function (t, n, r) {
      var i = t.getUTCHours() % 12;
      return n === "Ko"
        ? r.ordinalNumber(i, { unit: "hour" })
        : ye(i, n.length);
    },
    k: function (t, n, r) {
      var i = t.getUTCHours();
      return (
        i === 0 && (i = 24),
        n === "ko" ? r.ordinalNumber(i, { unit: "hour" }) : ye(i, n.length)
      );
    },
    m: function (t, n, r) {
      return n === "mo"
        ? r.ordinalNumber(t.getUTCMinutes(), { unit: "minute" })
        : Wt.m(t, n);
    },
    s: function (t, n, r) {
      return n === "so"
        ? r.ordinalNumber(t.getUTCSeconds(), { unit: "second" })
        : Wt.s(t, n);
    },
    S: function (t, n) {
      return Wt.S(t, n);
    },
    X: function (t, n, r, i) {
      var o = i._originalDate || t,
        s = o.getTimezoneOffset();
      if (s === 0) return "Z";
      switch (n) {
        case "X":
          return sl(s);
        case "XXXX":
        case "XX":
          return vn(s);
        case "XXXXX":
        case "XXX":
        default:
          return vn(s, ":");
      }
    },
    x: function (t, n, r, i) {
      var o = i._originalDate || t,
        s = o.getTimezoneOffset();
      switch (n) {
        case "x":
          return sl(s);
        case "xxxx":
        case "xx":
          return vn(s);
        case "xxxxx":
        case "xxx":
        default:
          return vn(s, ":");
      }
    },
    O: function (t, n, r, i) {
      var o = i._originalDate || t,
        s = o.getTimezoneOffset();
      switch (n) {
        case "O":
        case "OO":
        case "OOO":
          return "GMT" + ol(s, ":");
        case "OOOO":
        default:
          return "GMT" + vn(s, ":");
      }
    },
    z: function (t, n, r, i) {
      var o = i._originalDate || t,
        s = o.getTimezoneOffset();
      switch (n) {
        case "z":
        case "zz":
        case "zzz":
          return "GMT" + ol(s, ":");
        case "zzzz":
        default:
          return "GMT" + vn(s, ":");
      }
    },
    t: function (t, n, r, i) {
      var o = i._originalDate || t,
        s = Math.floor(o.getTime() / 1e3);
      return ye(s, n.length);
    },
    T: function (t, n, r, i) {
      var o = i._originalDate || t,
        s = o.getTime();
      return ye(s, n.length);
    },
  };
function ol(e, t) {
  var n = e > 0 ? "-" : "+",
    r = Math.abs(e),
    i = Math.floor(r / 60),
    o = r % 60;
  if (o === 0) return n + String(i);
  var s = t;
  return n + String(i) + s + ye(o, 2);
}
function sl(e, t) {
  if (e % 60 === 0) {
    var n = e > 0 ? "-" : "+";
    return n + ye(Math.abs(e) / 60, 2);
  }
  return vn(e, t);
}
function vn(e, t) {
  var n = t || "",
    r = e > 0 ? "-" : "+",
    i = Math.abs(e),
    o = ye(Math.floor(i / 60), 2),
    s = ye(i % 60, 2);
  return r + o + n + s;
}
var al = function (t, n) {
    switch (t) {
      case "P":
        return n.date({ width: "short" });
      case "PP":
        return n.date({ width: "medium" });
      case "PPP":
        return n.date({ width: "long" });
      case "PPPP":
      default:
        return n.date({ width: "full" });
    }
  },
  Fc = function (t, n) {
    switch (t) {
      case "p":
        return n.time({ width: "short" });
      case "pp":
        return n.time({ width: "medium" });
      case "ppp":
        return n.time({ width: "long" });
      case "pppp":
      default:
        return n.time({ width: "full" });
    }
  },
  Eg = function (t, n) {
    var r = t.match(/(P+)(p+)?/) || [],
      i = r[1],
      o = r[2];
    if (!o) return al(t, n);
    var s;
    switch (i) {
      case "P":
        s = n.dateTime({ width: "short" });
        break;
      case "PP":
        s = n.dateTime({ width: "medium" });
        break;
      case "PPP":
        s = n.dateTime({ width: "long" });
        break;
      case "PPPP":
      default:
        s = n.dateTime({ width: "full" });
        break;
    }
    return s.replace("{{date}}", al(i, n)).replace("{{time}}", Fc(o, n));
  },
  Tg = { p: Fc, P: Eg },
  Og = ["D", "DD"],
  Dg = ["YY", "YYYY"];
function Vg(e) {
  return Og.indexOf(e) !== -1;
}
function Ng(e) {
  return Dg.indexOf(e) !== -1;
}
function ll(e, t, n) {
  if (e === "YYYY")
    throw new RangeError(
      "Use `yyyy` instead of `YYYY` (in `"
        .concat(t, "`) for formatting years to the input `")
        .concat(
          n,
          "`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md",
        ),
    );
  if (e === "YY")
    throw new RangeError(
      "Use `yy` instead of `YY` (in `"
        .concat(t, "`) for formatting years to the input `")
        .concat(
          n,
          "`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md",
        ),
    );
  if (e === "D")
    throw new RangeError(
      "Use `d` instead of `D` (in `"
        .concat(t, "`) for formatting days of the month to the input `")
        .concat(
          n,
          "`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md",
        ),
    );
  if (e === "DD")
    throw new RangeError(
      "Use `dd` instead of `DD` (in `"
        .concat(t, "`) for formatting days of the month to the input `")
        .concat(
          n,
          "`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md",
        ),
    );
}
var Fg = {
    lessThanXSeconds: {
      one: "less than a second",
      other: "less than {{count}} seconds",
    },
    xSeconds: { one: "1 second", other: "{{count}} seconds" },
    halfAMinute: "half a minute",
    lessThanXMinutes: {
      one: "less than a minute",
      other: "less than {{count}} minutes",
    },
    xMinutes: { one: "1 minute", other: "{{count}} minutes" },
    aboutXHours: { one: "about 1 hour", other: "about {{count}} hours" },
    xHours: { one: "1 hour", other: "{{count}} hours" },
    xDays: { one: "1 day", other: "{{count}} days" },
    aboutXWeeks: { one: "about 1 week", other: "about {{count}} weeks" },
    xWeeks: { one: "1 week", other: "{{count}} weeks" },
    aboutXMonths: { one: "about 1 month", other: "about {{count}} months" },
    xMonths: { one: "1 month", other: "{{count}} months" },
    aboutXYears: { one: "about 1 year", other: "about {{count}} years" },
    xYears: { one: "1 year", other: "{{count}} years" },
    overXYears: { one: "over 1 year", other: "over {{count}} years" },
    almostXYears: { one: "almost 1 year", other: "almost {{count}} years" },
  },
  $g = function (t, n, r) {
    var i,
      o = Fg[t];
    return (
      typeof o == "string"
        ? (i = o)
        : n === 1
          ? (i = o.one)
          : (i = o.other.replace("{{count}}", n.toString())),
      r != null && r.addSuffix
        ? r.comparison && r.comparison > 0
          ? "in " + i
          : i + " ago"
        : i
    );
  };
function ho(e) {
  return function () {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
      n = t.width ? String(t.width) : e.defaultWidth,
      r = e.formats[n] || e.formats[e.defaultWidth];
    return r;
  };
}
var Pg = {
    full: "EEEE, MMMM do, y",
    long: "MMMM do, y",
    medium: "MMM d, y",
    short: "MM/dd/yyyy",
  },
  zg = {
    full: "h:mm:ss a zzzz",
    long: "h:mm:ss a z",
    medium: "h:mm:ss a",
    short: "h:mm a",
  },
  Ig = {
    full: "{{date}} 'at' {{time}}",
    long: "{{date}} 'at' {{time}}",
    medium: "{{date}}, {{time}}",
    short: "{{date}}, {{time}}",
  },
  Lg = {
    date: ho({ formats: Pg, defaultWidth: "full" }),
    time: ho({ formats: zg, defaultWidth: "full" }),
    dateTime: ho({ formats: Ig, defaultWidth: "full" }),
  },
  Hg = {
    lastWeek: "'last' eeee 'at' p",
    yesterday: "'yesterday at' p",
    today: "'today at' p",
    tomorrow: "'tomorrow at' p",
    nextWeek: "eeee 'at' p",
    other: "P",
  },
  Rg = function (t, n, r, i) {
    return Hg[t];
  };
function nr(e) {
  return function (t, n) {
    var r = n != null && n.context ? String(n.context) : "standalone",
      i;
    if (r === "formatting" && e.formattingValues) {
      var o = e.defaultFormattingWidth || e.defaultWidth,
        s = n != null && n.width ? String(n.width) : o;
      i = e.formattingValues[s] || e.formattingValues[o];
    } else {
      var a = e.defaultWidth,
        l = n != null && n.width ? String(n.width) : e.defaultWidth;
      i = e.values[l] || e.values[a];
    }
    var u = e.argumentCallback ? e.argumentCallback(t) : t;
    return i[u];
  };
}
var Ag = {
    narrow: ["B", "A"],
    abbreviated: ["BC", "AD"],
    wide: ["Before Christ", "Anno Domini"],
  },
  qg = {
    narrow: ["1", "2", "3", "4"],
    abbreviated: ["Q1", "Q2", "Q3", "Q4"],
    wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"],
  },
  Qg = {
    narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
    abbreviated: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    wide: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
  },
  jg = {
    narrow: ["S", "M", "T", "W", "T", "F", "S"],
    short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    wide: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
  },
  Bg = {
    narrow: {
      am: "a",
      pm: "p",
      midnight: "mi",
      noon: "n",
      morning: "morning",
      afternoon: "afternoon",
      evening: "evening",
      night: "night",
    },
    abbreviated: {
      am: "AM",
      pm: "PM",
      midnight: "midnight",
      noon: "noon",
      morning: "morning",
      afternoon: "afternoon",
      evening: "evening",
      night: "night",
    },
    wide: {
      am: "a.m.",
      pm: "p.m.",
      midnight: "midnight",
      noon: "noon",
      morning: "morning",
      afternoon: "afternoon",
      evening: "evening",
      night: "night",
    },
  },
  Wg = {
    narrow: {
      am: "a",
      pm: "p",
      midnight: "mi",
      noon: "n",
      morning: "in the morning",
      afternoon: "in the afternoon",
      evening: "in the evening",
      night: "at night",
    },
    abbreviated: {
      am: "AM",
      pm: "PM",
      midnight: "midnight",
      noon: "noon",
      morning: "in the morning",
      afternoon: "in the afternoon",
      evening: "in the evening",
      night: "at night",
    },
    wide: {
      am: "a.m.",
      pm: "p.m.",
      midnight: "midnight",
      noon: "noon",
      morning: "in the morning",
      afternoon: "in the afternoon",
      evening: "in the evening",
      night: "at night",
    },
  },
  Ug = function (t, n) {
    var r = Number(t),
      i = r % 100;
    if (i > 20 || i < 10)
      switch (i % 10) {
        case 1:
          return r + "st";
        case 2:
          return r + "nd";
        case 3:
          return r + "rd";
      }
    return r + "th";
  },
  Yg = {
    ordinalNumber: Ug,
    era: nr({ values: Ag, defaultWidth: "wide" }),
    quarter: nr({
      values: qg,
      defaultWidth: "wide",
      argumentCallback: function (t) {
        return t - 1;
      },
    }),
    month: nr({ values: Qg, defaultWidth: "wide" }),
    day: nr({ values: jg, defaultWidth: "wide" }),
    dayPeriod: nr({
      values: Bg,
      defaultWidth: "wide",
      formattingValues: Wg,
      defaultFormattingWidth: "wide",
    }),
  };
function rr(e) {
  return function (t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      r = n.width,
      i = (r && e.matchPatterns[r]) || e.matchPatterns[e.defaultMatchWidth],
      o = t.match(i);
    if (!o) return null;
    var s = o[0],
      a = (r && e.parsePatterns[r]) || e.parsePatterns[e.defaultParseWidth],
      l = Array.isArray(a)
        ? Gg(a, function (f) {
            return f.test(s);
          })
        : Kg(a, function (f) {
            return f.test(s);
          }),
      u;
    ((u = e.valueCallback ? e.valueCallback(l) : l),
      (u = n.valueCallback ? n.valueCallback(u) : u));
    var c = t.slice(s.length);
    return { value: u, rest: c };
  };
}
function Kg(e, t) {
  for (var n in e) if (e.hasOwnProperty(n) && t(e[n])) return n;
}
function Gg(e, t) {
  for (var n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function Xg(e) {
  return function (t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      r = t.match(e.matchPattern);
    if (!r) return null;
    var i = r[0],
      o = t.match(e.parsePattern);
    if (!o) return null;
    var s = e.valueCallback ? e.valueCallback(o[0]) : o[0];
    s = n.valueCallback ? n.valueCallback(s) : s;
    var a = t.slice(i.length);
    return { value: s, rest: a };
  };
}
var Jg = /^(\d+)(th|st|nd|rd)?/i,
  Zg = /\d+/i,
  e7 = {
    narrow: /^(b|a)/i,
    abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
    wide: /^(before christ|before common era|anno domini|common era)/i,
  },
  t7 = { any: [/^b/i, /^(a|c)/i] },
  n7 = {
    narrow: /^[1234]/i,
    abbreviated: /^q[1234]/i,
    wide: /^[1234](th|st|nd|rd)? quarter/i,
  },
  r7 = { any: [/1/i, /2/i, /3/i, /4/i] },
  i7 = {
    narrow: /^[jfmasond]/i,
    abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
    wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i,
  },
  o7 = {
    narrow: [
      /^j/i,
      /^f/i,
      /^m/i,
      /^a/i,
      /^m/i,
      /^j/i,
      /^j/i,
      /^a/i,
      /^s/i,
      /^o/i,
      /^n/i,
      /^d/i,
    ],
    any: [
      /^ja/i,
      /^f/i,
      /^mar/i,
      /^ap/i,
      /^may/i,
      /^jun/i,
      /^jul/i,
      /^au/i,
      /^s/i,
      /^o/i,
      /^n/i,
      /^d/i,
    ],
  },
  s7 = {
    narrow: /^[smtwf]/i,
    short: /^(su|mo|tu|we|th|fr|sa)/i,
    abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
    wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i,
  },
  a7 = {
    narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
    any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i],
  },
  l7 = {
    narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
    any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i,
  },
  u7 = {
    any: {
      am: /^a/i,
      pm: /^p/i,
      midnight: /^mi/i,
      noon: /^no/i,
      morning: /morning/i,
      afternoon: /afternoon/i,
      evening: /evening/i,
      night: /night/i,
    },
  },
  c7 = {
    ordinalNumber: Xg({
      matchPattern: Jg,
      parsePattern: Zg,
      valueCallback: function (t) {
        return parseInt(t, 10);
      },
    }),
    era: rr({
      matchPatterns: e7,
      defaultMatchWidth: "wide",
      parsePatterns: t7,
      defaultParseWidth: "any",
    }),
    quarter: rr({
      matchPatterns: n7,
      defaultMatchWidth: "wide",
      parsePatterns: r7,
      defaultParseWidth: "any",
      valueCallback: function (t) {
        return t + 1;
      },
    }),
    month: rr({
      matchPatterns: i7,
      defaultMatchWidth: "wide",
      parsePatterns: o7,
      defaultParseWidth: "any",
    }),
    day: rr({
      matchPatterns: s7,
      defaultMatchWidth: "wide",
      parsePatterns: a7,
      defaultParseWidth: "any",
    }),
    dayPeriod: rr({
      matchPatterns: l7,
      defaultMatchWidth: "any",
      parsePatterns: u7,
      defaultParseWidth: "any",
    }),
  },
  f7 = {
    code: "en-US",
    formatDistance: $g,
    formatLong: Lg,
    formatRelative: Rg,
    localize: Yg,
    match: c7,
    options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
  },
  d7 = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
  h7 = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
  v7 = /^'([^]*?)'?$/,
  p7 = /''/g,
  m7 = /[a-zA-Z]/;
function ki(e, t, n) {
  var r, i, o, s, a, l, u, c, f, d, v, y, m, x;
  Ye(2, arguments);
  var T = String(t),
    D = Ai(),
    N =
      (r = (i = void 0) !== null && i !== void 0 ? i : D.locale) !== null &&
      r !== void 0
        ? r
        : f7,
    C = Cn(
      (o =
        (s =
          (a = (l = void 0) !== null && l !== void 0 ? l : void 0) !== null &&
          a !== void 0
            ? a
            : D.firstWeekContainsDate) !== null && s !== void 0
          ? s
          : (u = D.locale) === null ||
              u === void 0 ||
              (c = u.options) === null ||
              c === void 0
            ? void 0
            : c.firstWeekContainsDate) !== null && o !== void 0
        ? o
        : 1,
    );
  if (!(C >= 1 && C <= 7))
    throw new RangeError(
      "firstWeekContainsDate must be between 1 and 7 inclusively",
    );
  var $ = Cn(
    (f =
      (d =
        (v = (y = void 0) !== null && y !== void 0 ? y : void 0) !== null &&
        v !== void 0
          ? v
          : D.weekStartsOn) !== null && d !== void 0
        ? d
        : (m = D.locale) === null ||
            m === void 0 ||
            (x = m.options) === null ||
            x === void 0
          ? void 0
          : x.weekStartsOn) !== null && f !== void 0
      ? f
      : 0,
  );
  if (!($ >= 0 && $ <= 6))
    throw new RangeError("weekStartsOn must be between 0 and 6 inclusively");
  if (!N.localize)
    throw new RangeError("locale must contain localize property");
  if (!N.formatLong)
    throw new RangeError("locale must contain formatLong property");
  var g = Dt(e);
  if (!mg(g)) throw new RangeError("Invalid time value");
  var E = vg(g),
    k = gg(g, E),
    S = {
      firstWeekContainsDate: C,
      weekStartsOn: $,
      locale: N,
      _originalDate: g,
    },
    V = T.match(h7)
      .map(function (w) {
        var b = w[0];
        if (b === "p" || b === "P") {
          var O = Tg[b];
          return O(w, N.formatLong);
        }
        return w;
      })
      .join("")
      .match(d7)
      .map(function (w) {
        if (w === "''") return "'";
        var b = w[0];
        if (b === "'") return g7(w);
        var O = Cg[b];
        if (O)
          return (
            Ng(w) && ll(w, t, String(e)),
            Vg(w) && ll(w, t, String(e)),
            O(k, w, N.localize, S)
          );
        if (b.match(m7))
          throw new RangeError(
            "Format string contains an unescaped latin alphabet character `" +
              b +
              "`",
          );
        return w;
      })
      .join("");
  return V;
}
function g7(e) {
  var t = e.match(v7);
  return t ? t[1].replace(p7, "'") : e;
}
const y7 = Se({
    components: jt,
    props: ln,
    emits: un,
    setup(e, { emit: t }) {
      let n = "";
      const r = () => t("dismiss"),
        i = J(0),
        o = J(0),
        s = J(0),
        a = (u) => {
          const c = [];
          return (
            c.push(new window.Intl.DateTimeFormat().resolvedOptions().timeZone),
            c.push(ki(u, "zzzz")),
            c.filter((f) => f).join(" ")
          );
        };
      return (
        (() => {
          const u = new Date();
          n = a(u);
          const c = u.getSeconds(),
            f = u.getMinutes(),
            d = u.getHours();
          ((s.value = c * 6), (o.value = f * 6), (i.value = d * 30 + f / 2));
        })(),
        setInterval(() => {
          ((s.value += 6), s.value % 360 === 0 && (o.value += 6));
        }, 1e3),
        {
          sizes: Oc(300, 400),
          onDismiss: r,
          seconds: s,
          minutes: o,
          hours: i,
          timezoneStr: n,
        }
      );
    },
  }),
  b7 = { class: "flex flex-col h-full justify-between items-center" },
  w7 = { class: "clock relative" },
  k7 = {
    version: "1.0",
    xmlns: "http://www.w3.org/2000/svg",
    x: "0px",
    y: "0px",
    width: "100%",
    height: "100%",
    viewBox: "0 0 100 100",
    class: "text-gray-800",
  },
  S7 = ["stroke-width", "transform", "y1"],
  _7 = { class: "hours-container absolute inset-0" },
  x7 = { class: "leading-none text-center" };
function M7(e, t, n, r, i, o) {
  const s = re("BaseWindow");
  return (
    F(),
    de(
      s,
      gt(
        {
          title: "TickTock",
          "scroll-y": !1,
          theme: "solid",
          "header-background": "",
          "content-class": "",
        },
        e.sizes,
        { "allow-resize": !1, "allow-maximize": !1, onDismiss: e.onDismiss },
      ),
      {
        default: ce(() => [
          _("div", b7, [
            _("div", w7, [
              (F(),
              U("svg", k7, [
                (F(),
                U(
                  pe,
                  null,
                  Je(60, (a) =>
                    _(
                      "line",
                      {
                        key: a,
                        "stroke-width": a % 5 ? 1 : 2,
                        stroke: "currentColor",
                        transform: `rotate(${a * 6}, 50, 50)`,
                        x1: "50",
                        y1: a % 5 ? 4 : 8,
                        x2: "50",
                        y2: "0",
                      },
                      null,
                      8,
                      S7,
                    ),
                  ),
                  64,
                )),
              ])),
              _("div", _7, [
                _(
                  "div",
                  {
                    class: "hours absolute bg-based",
                    style: bn({ transform: `rotateZ(${e.hours}deg)` }),
                  },
                  null,
                  4,
                ),
              ]),
              _(
                "div",
                {
                  class: "minutes-container absolute inset-0",
                  style: bn({ transform: `rotateZ(${e.minutes}deg)` }),
                },
                [
                  ...(t[0] ||
                    (t[0] = [
                      _(
                        "div",
                        { class: "minutes absolute bg-based" },
                        null,
                        -1,
                      ),
                    ])),
                ],
                4,
              ),
              _(
                "div",
                {
                  class: "seconds-container absolute inset-0",
                  style: bn({ transform: `rotateZ(${e.seconds}deg)` }),
                },
                [
                  ...(t[1] ||
                    (t[1] = [
                      _(
                        "div",
                        { class: "seconds absolute bg-black" },
                        null,
                        -1,
                      ),
                    ])),
                ],
                4,
              ),
            ]),
            _("div", x7, fe(e.timezoneStr), 1),
          ]),
        ]),
        _: 1,
      },
      16,
      ["onDismiss"],
    )
  );
}
const C7 = ue(y7, [
    ["render", M7],
    ["__scopeId", "data-v-7607cc0a"],
  ]),
  E7 = Se({
    components: jt,
    props: ln,
    emits: un,
    setup(e, { emit: t }) {
      const n = Ri(),
        r = 300,
        i = 300,
        o = n.w / 2 - r / 2,
        s = n.h / 2 - i / 2;
      return {
        sizes: { x: o, y: s, width: r, height: i },
        onDismiss: () => t("dismiss"),
      };
    },
  });
function T7(e, t, n, r, i, o) {
  const s = re("BaseWindow");
  return (
    F(),
    de(
      s,
      gt(
        {
          title: "Credits",
          "scroll-y": !1,
          theme: "solid",
          "header-background": "",
          "content-class": "",
          class: "credits",
        },
        e.sizes,
        { "allow-resize": !1, "allow-maximize": !1, onDismiss: e.onDismiss },
      ),
      {
        default: ce(() => [
          ...(t[0] ||
            (t[0] = [
              _(
                "div",
                { class: "text-content text-sm" },
                [
                  _("h3", { class: "uppercase" }, "Webmaster"),
                  _("p", null, [
                    _(
                      "a",
                      { href: "https://rupertdunk.com", target: "_blank" },
                      "R. Dunk",
                    ),
                    be("."),
                  ]),
                  _("h3", { class: "uppercase" }, "Font"),
                  _("p", null, [
                    _(
                      "a",
                      {
                        href: "https://int10h.org/oldschool-pc-fonts/fontlist/#subs-ibm-g2-vga",
                        target: "_blank",
                      },
                      "IBM VGA by VileR",
                    ),
                    be(" (modified). "),
                  ]),
                  _("h3", { class: "uppercase" }, "Terminal"),
                  _("p", null, [
                    _(
                      "a",
                      { href: "https://xtermjs.org/", target: "_blank" },
                      "Xterm.js",
                    ),
                    be(" with "),
                    _(
                      "a",
                      {
                        href: "https://github.com/wavesoft/local-echo",
                        target: "_blank",
                      },
                      "local-echo",
                    ),
                    be(". "),
                  ]),
                  _("h3", { class: "uppercase" }, "RIP"),
                  _("p", null, [
                    _(
                      "a",
                      {
                        href: "https://www.youtube.com/watch?v=7Pm1266IFqQ",
                        target: "_blank",
                      },
                      "The GamesMaster",
                    ),
                    be(". "),
                    _("br"),
                    _(
                      "a",
                      {
                        href: "https://en.wikipedia.org/wiki/Patrick_Moore",
                        target: "_blank",
                      },
                      "Sir Patrick Moore",
                    ),
                    be(". "),
                  ]),
                ],
                -1,
              ),
            ])),
        ]),
        _: 1,
      },
      16,
      ["onDismiss"],
    )
  );
}
const O7 = ue(E7, [
    ["render", T7],
    ["__scopeId", "data-v-cec2973f"],
  ]),
  D7 = Se({
    components: jt,
    props: ln,
    emits: un,
    setup(e, { emit: t }) {
      const n = J(null),
        r = [...Array(10).keys()].map((c) => ({
          src: {
            jpg: `lookbook/jpg/basedt01-lb${c + 1}.jpg`,
            webp: `lookbook/webp/basedt01-lb${c + 1}.webp`,
          },
          alt: `Lookbook Tier 1 Image ${c + 1}`,
          class: "tierOne",
          awake: !1,
        })),
        i = [...Array(11).keys()].map((c) => ({
          src: {
            jpg: `lookbook/jpg/basedt02-lb${c + 1}.jpg`,
            webp: `lookbook/webp/basedt02-lb${c + 1}.webp`,
          },
          class: "tierTwo",
          alt: `Lookbook Tier 2 Image ${c + 1}`,
          awake: !1,
        })),
        o = J([...i, ...r]),
        s = () => t("dismiss");
      let a = [];
      const l = (c) => {
        c instanceof HTMLElement && a.push(c);
      };
      let u = null;
      return (
        Ot(() => {
          n.value &&
            ((u = new IntersectionObserver(
              (c) => {
                c.forEach((f) => {
                  if (f.isIntersecting) {
                    u.unobserve(f.target);
                    const d = a.findIndex((v) => v === f.target);
                    o.value[d].awake = !0;
                  }
                });
              },
              { root: n.value.$el },
            )),
            a.forEach((c) => u.observe(c)));
        }),
        tu(() => {
          (a.forEach((c) => u?.unobserve(c)), (a = []));
        }),
        on(() => u?.disconnect()),
        {
          root: n,
          images: o,
          onDismiss: s,
          setItemRef: l,
          sizes: Jn([0.4, 0.8]),
        }
      );
    },
  }),
  V7 = { key: 0, class: "absolute inset-0 w-full h-full" },
  N7 = ["srcset"],
  F7 = ["srcset"],
  $7 = ["src", "alt"];
function P7(e, t, n, r, i, o) {
  const s = re("BaseWindow");
  return (
    F(),
    de(
      s,
      gt({ title: "Lookbook" }, e.sizes, {
        "container-class": "",
        ref: "root",
        onDismiss: e.onDismiss,
      }),
      {
        default: ce(() => [
          (F(!0),
          U(
            pe,
            null,
            Je(
              e.images,
              (a) => (
                F(),
                U(
                  "div",
                  {
                    key: a.src.jpg,
                    ref_for: !0,
                    ref: e.setItemRef,
                    class: qe([
                      "relative w-full bg-[url('/lookbook/bg.png')] bg-repeat [background-size:100%]",
                      a.class === "tierOne" ? "pt-[135%]" : "pt-[125%]",
                    ]),
                  },
                  [
                    oe(
                      fs,
                      { name: "icon-fade" },
                      {
                        default: ce(() => [
                          a.awake
                            ? (F(),
                              U("picture", V7, [
                                _(
                                  "source",
                                  { srcset: a.src.webp, type: "image/webp" },
                                  null,
                                  8,
                                  N7,
                                ),
                                _(
                                  "source",
                                  { srcset: a.src.jpg, type: "image/jpeg" },
                                  null,
                                  8,
                                  F7,
                                ),
                                _(
                                  "img",
                                  {
                                    src: a.src.jpg,
                                    alt: a.alt,
                                    class: "w-full h-full object-cover",
                                  },
                                  null,
                                  8,
                                  $7,
                                ),
                              ]))
                            : Ce("", !0),
                        ]),
                        _: 2,
                      },
                      1024,
                    ),
                  ],
                  2,
                )
              ),
            ),
            128,
          )),
        ]),
        _: 1,
      },
      16,
      ["onDismiss"],
    )
  );
}
const z7 = ue(D7, [["render", P7]]),
  I7 = `query Product($handle: String!) {
  productByHandle(handle: $handle) {
    id
    title
    handle
    descriptionHtml
    tags
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    images(first: 10) {
      edges {
        node {
          id
          altText
          transformedSrc(maxWidth: 1200)
        }
      }
    }
    variants(first: 10) {
      edges {
        node {
          id
          title
          availableForSale
          priceV2 {
            amount
            currencyCode
          }
        }
      }
    }
  }
}
`,
  L7 = {
    kind: "Document",
    definitions: [
      {
        kind: "OperationDefinition",
        operation: "query",
        name: { kind: "Name", value: "Product" },
        variableDefinitions: [
          {
            kind: "VariableDefinition",
            variable: {
              kind: "Variable",
              name: { kind: "Name", value: "handle" },
            },
            type: {
              kind: "NonNullType",
              type: {
                kind: "NamedType",
                name: { kind: "Name", value: "String" },
              },
            },
            directives: [],
          },
        ],
        directives: [],
        selectionSet: {
          kind: "SelectionSet",
          selections: [
            {
              kind: "Field",
              name: { kind: "Name", value: "productByHandle" },
              arguments: [
                {
                  kind: "Argument",
                  name: { kind: "Name", value: "handle" },
                  value: {
                    kind: "Variable",
                    name: { kind: "Name", value: "handle" },
                  },
                },
              ],
              directives: [],
              selectionSet: {
                kind: "SelectionSet",
                selections: [
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "id" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "title" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "handle" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "descriptionHtml" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "tags" },
                    arguments: [],
                    directives: [],
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "priceRange" },
                    arguments: [],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "minVariantPrice" },
                          arguments: [],
                          directives: [],
                          selectionSet: {
                            kind: "SelectionSet",
                            selections: [
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "amount" },
                                arguments: [],
                                directives: [],
                              },
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "currencyCode" },
                                arguments: [],
                                directives: [],
                              },
                            ],
                          },
                        },
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "maxVariantPrice" },
                          arguments: [],
                          directives: [],
                          selectionSet: {
                            kind: "SelectionSet",
                            selections: [
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "amount" },
                                arguments: [],
                                directives: [],
                              },
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "currencyCode" },
                                arguments: [],
                                directives: [],
                              },
                            ],
                          },
                        },
                      ],
                    },
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "images" },
                    arguments: [
                      {
                        kind: "Argument",
                        name: { kind: "Name", value: "first" },
                        value: { kind: "IntValue", value: "10" },
                      },
                    ],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "edges" },
                          arguments: [],
                          directives: [],
                          selectionSet: {
                            kind: "SelectionSet",
                            selections: [
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "node" },
                                arguments: [],
                                directives: [],
                                selectionSet: {
                                  kind: "SelectionSet",
                                  selections: [
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "id" },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "altText" },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: {
                                        kind: "Name",
                                        value: "transformedSrc",
                                      },
                                      arguments: [
                                        {
                                          kind: "Argument",
                                          name: {
                                            kind: "Name",
                                            value: "maxWidth",
                                          },
                                          value: {
                                            kind: "IntValue",
                                            value: "1200",
                                          },
                                        },
                                      ],
                                      directives: [],
                                    },
                                  ],
                                },
                              },
                            ],
                          },
                        },
                      ],
                    },
                  },
                  {
                    kind: "Field",
                    name: { kind: "Name", value: "variants" },
                    arguments: [
                      {
                        kind: "Argument",
                        name: { kind: "Name", value: "first" },
                        value: { kind: "IntValue", value: "10" },
                      },
                    ],
                    directives: [],
                    selectionSet: {
                      kind: "SelectionSet",
                      selections: [
                        {
                          kind: "Field",
                          name: { kind: "Name", value: "edges" },
                          arguments: [],
                          directives: [],
                          selectionSet: {
                            kind: "SelectionSet",
                            selections: [
                              {
                                kind: "Field",
                                name: { kind: "Name", value: "node" },
                                arguments: [],
                                directives: [],
                                selectionSet: {
                                  kind: "SelectionSet",
                                  selections: [
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "id" },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "title" },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: {
                                        kind: "Name",
                                        value: "availableForSale",
                                      },
                                      arguments: [],
                                      directives: [],
                                    },
                                    {
                                      kind: "Field",
                                      name: { kind: "Name", value: "priceV2" },
                                      arguments: [],
                                      directives: [],
                                      selectionSet: {
                                        kind: "SelectionSet",
                                        selections: [
                                          {
                                            kind: "Field",
                                            name: {
                                              kind: "Name",
                                              value: "amount",
                                            },
                                            arguments: [],
                                            directives: [],
                                          },
                                          {
                                            kind: "Field",
                                            name: {
                                              kind: "Name",
                                              value: "currencyCode",
                                            },
                                            arguments: [],
                                            directives: [],
                                          },
                                        ],
                                      },
                                    },
                                  ],
                                },
                              },
                            ],
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    ],
    loc: {
      start: 0,
      end: 691,
      source: {
        name: "GraphQL request",
        locationOffset: { line: 1, column: 1 },
        body: I7,
      },
    },
  },
  H7 = Se({
    components: { ...jt },
    props: {
      id: { type: String, required: !0 },
      src: { type: String, required: !0 },
      alt: { type: String, default: "" },
    },
    setup(e) {
      const t = an();
      return {
        onDismiss: () => {
          t.pullWindow(e.id);
        },
        sizes: Jn([0.3, 0.5], [0.8, 0.8]),
      };
    },
  }),
  R7 = ["src", "alt"];
function A7(e, t, n, r, i, o) {
  const s = re("BaseWindow");
  return (
    F(),
    de(
      s,
      gt({ title: "Image", "container-class": "" }, e.sizes, {
        onDismiss: e.onDismiss,
      }),
      {
        default: ce(() => [
          _(
            "img",
            {
              class: "w-full cursor-pointer max-w-full",
              src: e.src,
              alt: e.alt,
              onClick:
                t[0] || (t[0] = (...a) => e.onDismiss && e.onDismiss(...a)),
            },
            null,
            8,
            R7,
          ),
        ]),
        _: 1,
      },
      16,
      ["onDismiss"],
    )
  );
}
const q7 = ue(H7, [["render", A7]]),
  Q7 = [
    {
      title: "Short Sleeve T-Shirt",
      name: "sizing:tshirtss",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["Chest", "51", "53", "55", "57", "60", "63"],
        ["Length", "66", "68", "71", "73", "76", "79"],
        ["Sleeve", "20.5", "22.5", "24.5", "25.5", "26.5", "27.5"],
      ],
    },
    {
      title: "Long Sleeve T-Shirt",
      name: "sizing:tshirtls",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["Chest", "51", "53", "55", "57", "60", "63"],
        ["Length", "66", "68", "71", "73", "76", "79"],
        ["Sleeve", "63", "64", "65", "66", "68", "70"],
      ],
    },
    {
      title: "Hoodie",
      name: "sizing:hoodie",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["Chest", "53", "56", "59", "62", "65", "67"],
        ["Length", "66", "68", "70", "72", "74", "76"],
        ["Sleeve", "60", "61", "62", "63", "64", "65"],
      ],
    },
    {
      title: "Pullover",
      name: "sizing:pullover",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["Chest", "55", "58", "61", "64", "67", "70"],
        ["Length", "72", "74", "76", "78", "80", "82"],
        ["Sleeve", "63", "64", "65", "66", "67", "68"],
      ],
    },
    {
      title: "Grid Runners",
      name: "sizing:gridrunners",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["Waist", "66", "70", "74", "78", "82", "86"],
        ["Outside Length", "97", "99", "99", "102", "102", "102"],
      ],
    },
    {
      title: "Schema Shorts",
      name: "sizing:schemashorts",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["1/2 Waistband Width", "35", "37", "39", "41", "43", "45"],
        ["Length", "45.5", "47", "48.5", "50", "51.5", "53"],
        ["Hem", "27", "28.5", "30", "31.5", "33", "34.5"],
      ],
    },
    {
      title: "Grid Runner Top",
      name: "sizing:gridrunnertop",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["Chest", "58", "61", "64", "67", "70", "73"],
        ["Length", "68", "70", "72", "74", "76", "78"],
        ["Sleeve", "66", "67", "68", "69", "70", "71"],
      ],
    },
    {
      title: "Hoodie Tier 2",
      name: "sizing:hoodiestier2",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["Chest", "56", "59", "62", "65", "68", "71"],
        ["Length", "66", "68", "70", "72", "74", "76"],
        ["Sleeve", "58", "59", "60", "61", "62", "63"],
      ],
    },
    {
      title: "R34CH Jacket",
      name: "sizing:reachjacket",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["Chest", "57", "60", "63", "66", "69", "72"],
        ["Length", "68", "70", "72", "74", "76", "78"],
        ["Sleeve", "64", "65", "66", "67", "68", "69"],
      ],
    },
    {
      title: "Grid Runner Pants",
      name: "sizing:gridrunnerpants",
      rows: [
        ["Size", "XS", "S", "M", "L", "XL", "XXL"],
        ["1/2 Waistband Width", "33", "35", "37", "39", "41", "43"],
        ["Length", "105", "107", "109", "111", "113", "115"],
        ["1/2 Knee", "25.5", "26.5", "27.5", "28.5", "29.5", "30.5"],
      ],
    },
  ],
  j7 = Se({
    props: { tags: { type: Array, default: () => [] } },
    setup(e) {
      const t = Q7.find((i) => e.tags.includes(i.name)),
        n = J(!1);
      return {
        chart: t,
        isVisible: n,
        toggle: () => {
          n.value = !n.value;
        },
      };
    },
  }),
  B7 = { key: 0 },
  W7 = { class: "mt-2 p-2 bg-black text-white" },
  U7 = { class: "table-auto w-full" };
function Y7(e, t, n, r, i, o) {
  return e.chart
    ? (F(),
      U("div", B7, [
        _(
          "button",
          {
            class:
              "underline text-gray-600 hover:text-based focus:text-based focus:outline-none",
            onClick: t[0] || (t[0] = (...s) => e.toggle && e.toggle(...s)),
          },
          fe(e.isVisible ? "Hide Size Chart" : "View Size Chart"),
          1,
        ),
        e.isVisible
          ? (F(),
            U(
              pe,
              { key: 0 },
              [
                _("div", W7, [
                  _("table", U7, [
                    _("tbody", null, [
                      (F(!0),
                      U(
                        pe,
                        null,
                        Je(
                          e.chart.rows,
                          (s, a) => (
                            F(),
                            U("tr", { key: a }, [
                              (F(!0),
                              U(
                                pe,
                                null,
                                Je(
                                  s,
                                  (l, u) => (
                                    F(),
                                    U(
                                      "td",
                                      {
                                        key: u,
                                        class: "border border-white p-1",
                                      },
                                      fe(l),
                                      1,
                                    )
                                  ),
                                ),
                                128,
                              )),
                            ])
                          ),
                        ),
                        128,
                      )),
                    ]),
                  ]),
                ]),
                t[1] ||
                  (t[1] = _(
                    "div",
                    { class: "mt-1" },
                    " All sizes are given in centimetres and taken from the front of the garment. ",
                    -1,
                  )),
              ],
              64,
            ))
          : Ce("", !0),
      ]))
    : Ce("", !0);
}
const K7 = ue(j7, [["render", Y7]]),
  G7 = Se({
    props: {
      text: { type: String, default: "" },
      background: { type: String, default: "bg-ms" },
    },
    emits: ["dismiss"],
    setup(e, { emit: t }) {
      on(() => {
        t("dismiss");
      });
    },
  }),
  X7 = "/face-xs.png",
  J7 = {
    class:
      "absolute w-full h-full inset-0 flex justify-center items-center p-4",
  },
  Z7 = { class: "leading-tight text-lg" };
function e3(e, t, n, r, i, o) {
  return (
    F(),
    U("div", J7, [
      _(
        "div",
        {
          class: qe([
            e.background,
            "content flex items-center border-4 rounded border-double border-white text-white shadow p-4 max-w-lg",
          ]),
          style: { "z-index": "9999999" },
        },
        [
          t[0] ||
            (t[0] = _(
              "img",
              { class: "shrink-0 w-16 sm:w-20 mr-4", src: X7 },
              null,
              -1,
            )),
          _("div", Z7, [
            en(e.$slots, "default", {}, () => [be(fe(e.text), 1)]),
          ]),
        ],
        2,
      ),
    ])
  );
}
const t3 = ue(G7, [["render", e3]]),
  n3 = Se({
    props: {
      modelValue: { type: String, required: !0 },
      defaultOption: { type: String, default: "Choose size" },
      options: { type: Array, required: !0 },
      optionTitleKey: { type: String, default: "title" },
      optionKeyKey: { type: String, default: "id" },
      optionValueKey: { type: String, default: "id" },
      optionDisabledKey: { type: String, default: "disabled" },
    },
    emits: ["update:modelValue"],
    setup(e, { emit: t }) {
      return {
        selected: le({
          get() {
            return e.modelValue;
          },
          set(r) {
            t("update:modelValue", r);
          },
        }),
      };
    },
  }),
  r3 = { disabled: "", value: "" },
  i3 = ["value", "disabled"];
function o3(e, t, n, r, i, o) {
  return jl(
    (F(),
    U(
      "select",
      {
        "onUpdate:modelValue": t[0] || (t[0] = (s) => (e.selected = s)),
        class: "select",
      },
      [
        _("option", r3, fe(e.defaultOption), 1),
        (F(!0),
        U(
          pe,
          null,
          Je(
            e.options,
            (s) => (
              F(),
              U(
                "option",
                {
                  key: s[e.optionKeyKey],
                  value: s[e.optionValueKey],
                  disabled: s[e.optionDisabledKey],
                },
                fe(s[e.optionTitleKey]),
                9,
                i3,
              )
            ),
          ),
          128,
        )),
      ],
      512,
    )),
    [[ch, e.selected]],
  );
}
const s3 = ue(n3, [["render", o3]]);
function a3() {
  const e = J(!1);
  function t() {
    e.value = !1;
  }
  function n() {
    (window.addEventListener("click", t), window.addEventListener("keyup", t));
  }
  function r() {
    (window.removeEventListener("click", t),
      window.removeEventListener("keyup", t));
  }
  return {
    notification: e,
    notificationDismiss: t,
    notificationAddListeners: n,
    notificationRemoveListeners: r,
  };
}
const l3 = Se({
    components: {
      BaseException: Dc,
      BaseNotification: t3,
      InputSelect: s3,
      SizeChart: K7,
      ...jt,
    },
    props: ln,
    emits: un,
    setup(e, { emit: t }) {
      const n = an(),
        r = On(),
        {
          result: i,
          loading: o,
          onResult: s,
        } = Cs(L7, { handle: e.view?.param });
      s((g) => {
        const E = g.data?.productByHandle;
        E && Ah({ item_id: E.id, item_name: E.title });
      });
      const {
          notification: a,
          notificationAddListeners: l,
          notificationRemoveListeners: u,
        } = a3(),
        c = le(() => i.value?.productByHandle.title ?? "Not Found"),
        f = le(() => i.value?.productByHandle ?? null),
        d = le(() =>
          i.value?.productByHandle.variants
            ? xn(i.value?.productByHandle.variants).map((g) => ({
                ...qu(g),
                disabled: !g.availableForSale,
              }))
            : [],
        ),
        v = le(() => d.value.every((g) => !g.availableForSale)),
        y = le(() => {
          if (!i.value?.productByHandle.priceRange) return "";
          const { minVariantPrice: g, maxVariantPrice: E } =
            i.value.productByHandle.priceRange;
          return [g, E]
            .map((S) => parseFloat(S.amount))
            .filter((S, V, w) => w.indexOf(S) === V)
            .map(hc)
            .join(" – ");
        }),
        m = le(() =>
          i.value?.productByHandle.images
            ? xn(i.value.productByHandle.images)
            : [],
        ),
        x = J(""),
        T = le(() => d.value.find((g) => g.id === x.value)),
        D = async () => {
          const g = f.value,
            E = T.value;
          if (g && E?.availableForSale) {
            const k = await r.commit.addItemToCart(g, E);
            ((a.value = !1),
              Zt(() => {
                (new Audio("alert-quiet.mp3").play(),
                  (a.value = k ? !0 : "error"));
              }));
          }
        },
        N = () => t("dismiss"),
        C = (g) => {
          n.pushWindow({
            id: g.id,
            component: zl(q7),
            props: { id: g.id, src: g.transformedSrc, alt: g.altText },
          });
        };
      return {
        busy: le(() => r.state.busy),
        title: c,
        product: f,
        variants: d,
        images: m,
        price: y,
        result: i,
        isSoldOut: v,
        loading: o,
        onDismiss: N,
        onClickImage: C,
        addToCart: D,
        selectedVariantId: x,
        selectedVariant: T,
        notification: a,
        notificationAddListeners: l,
        notificationRemoveListeners: u,
        sizes: Jn(),
      };
    },
  }),
  u3 = { class: "w-full px-1 py-2 flex" },
  c3 = ["disabled"],
  f3 = { key: 0, class: "flex flex-wrap -mx-2" },
  d3 = { class: "w-full sm:w-1/2 px-2 sm:order-2" },
  h3 = { class: "sticky top-0 leading-none mb-4" },
  v3 = { class: "text-2xl sm:text-3xl" },
  p3 = { class: "mt-2 text-lg sm:text-xl" },
  m3 = ["innerHTML"],
  g3 = { class: "w-full sm:w-1/2 px-2 sm:order-1" },
  y3 = ["href", "onClick"],
  b3 = ["src", "alt"];
function w3(e, t, n, r, i, o) {
  const s = re("InputSelect"),
    a = re("SizeChart"),
    l = re("BaseException"),
    u = re("BasedLink"),
    c = re("BaseNotification"),
    f = re("BaseWindow");
  return (
    F(),
    de(
      f,
      gt(
        {
          title: e.title,
          loading: e.loading,
          "container-class": e.product ? "p-2 lg:p-4" : "",
        },
        e.sizes,
        { onDismiss: e.onDismiss },
      ),
      lu(
        {
          default: ce(() => [
            e.product
              ? (F(),
                U("div", f3, [
                  _("div", d3, [
                    _("div", h3, [
                      _("div", v3, fe(e.product.title), 1),
                      _("div", p3, fe(e.price), 1),
                      _(
                        "div",
                        {
                          class: "mt-4 text-content",
                          innerHTML: e.product.descriptionHtml,
                        },
                        null,
                        8,
                        m3,
                      ),
                      oe(
                        a,
                        {
                          class: "mt-4 text-sm max-w-lg",
                          tags: e.product.tags,
                        },
                        null,
                        8,
                        ["tags"],
                      ),
                    ]),
                  ]),
                  _("div", g3, [
                    (F(!0),
                    U(
                      pe,
                      null,
                      Je(
                        e.images,
                        (d, v) => (
                          F(),
                          U(
                            "a",
                            {
                              key: d.id,
                              href: `#img-${v + 1}`,
                              onClick: Yr(
                                (y) => e.onClickImage(d),
                                ["prevent"],
                              ),
                            },
                            [
                              _(
                                "img",
                                {
                                  src: d.transformedSrc,
                                  class: qe(
                                    v === e.images.length - 1
                                      ? ""
                                      : "mb-2 lg:mb-4",
                                  ),
                                  alt: d.altText,
                                },
                                null,
                                10,
                                b3,
                              ),
                            ],
                            8,
                            y3,
                          )
                        ),
                      ),
                      128,
                    )),
                  ]),
                ]))
              : (F(),
                de(
                  l,
                  {
                    key: 1,
                    component: "button",
                    onClick: Yr(e.onDismiss, ["prevent"]),
                  },
                  {
                    default: ce(() => [
                      ...(t[2] ||
                        (t[2] = [
                          _(
                            "p",
                            { class: "max-w-lg text-left mt-4" },
                            " NotFound: the product you requested could not be found. It may have been discontinued or maybe you can’t spell good. ",
                            -1,
                          ),
                          _(
                            "p",
                            { class: "max-w-lg mt-4" },
                            "Click here please",
                            -1,
                          ),
                        ])),
                    ]),
                    _: 1,
                  },
                  8,
                  ["onClick"],
                )),
            (F(),
            de(Pf, { to: "#based" }, [
              oe(
                fs,
                {
                  name: "flash",
                  duration: 250,
                  onAfterEnter: e.notificationAddListeners,
                },
                {
                  default: ce(() => [
                    e.notification
                      ? (F(),
                        de(
                          c,
                          {
                            key: 0,
                            background:
                              e.notification === "error"
                                ? "bg-danger"
                                : "bg-ms",
                            onDismiss: e.notificationRemoveListeners,
                          },
                          {
                            default: ce(() => [
                              e.notification === "error"
                                ? (F(),
                                  U(
                                    pe,
                                    { key: 0 },
                                    [
                                      t[4] ||
                                        (t[4] = be(
                                          " Gamesmaster: Max number of that item in ",
                                          -1,
                                        )),
                                      oe(
                                        u,
                                        {
                                          to: { name: "cart" },
                                          class: "uppercase underline",
                                        },
                                        {
                                          default: ce(() => [
                                            ...(t[3] ||
                                              (t[3] = [be("the cart", -1)])),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                      t[5] || (t[5] = be(" reached! ", -1)),
                                    ],
                                    64,
                                  ))
                                : e.product && e.selectedVariant
                                  ? (F(),
                                    U(
                                      pe,
                                      { key: 1 },
                                      [
                                        be(
                                          " Gamemaster: " +
                                            fe(e.product.title) +
                                            " (" +
                                            fe(e.selectedVariant.title) +
                                            ") has been added to ",
                                          1,
                                        ),
                                        oe(
                                          u,
                                          {
                                            to: { name: "cart" },
                                            class: "uppercase underline",
                                          },
                                          {
                                            default: ce(() => [
                                              ...(t[6] ||
                                                (t[6] = [be("the cart", -1)])),
                                            ]),
                                            _: 1,
                                          },
                                        ),
                                        t[7] || (t[7] = be("! ", -1)),
                                      ],
                                      64,
                                    ))
                                  : Ce("", !0),
                            ]),
                            _: 1,
                          },
                          8,
                          ["background", "onDismiss"],
                        ))
                      : Ce("", !0),
                  ]),
                  _: 1,
                },
                8,
                ["onAfterEnter"],
              ),
            ])),
          ]),
          _: 2,
        },
        [
          e.product
            ? {
                name: "status",
                fn: ce(() => [
                  _("div", u3, [
                    oe(
                      s,
                      {
                        modelValue: e.selectedVariantId,
                        "onUpdate:modelValue":
                          t[0] || (t[0] = (d) => (e.selectedVariantId = d)),
                        class: "mx-1 grow",
                        options: e.variants,
                      },
                      null,
                      8,
                      ["modelValue", "options"],
                    ),
                    _(
                      "button",
                      {
                        class: "btn mx-1",
                        disabled:
                          !e.selectedVariant?.availableForSale || e.busy,
                        onClick:
                          t[1] ||
                          (t[1] = Yr(
                            (...d) => e.addToCart && e.addToCart(...d),
                            ["prevent"],
                          )),
                      },
                      fe(e.isSoldOut ? "Sold Out" : "Add to Cart"),
                      9,
                      c3,
                    ),
                  ]),
                ]),
                key: "0",
              }
            : void 0,
        ],
      ),
      1040,
      ["title", "loading", "container-class", "onDismiss"],
    )
  );
}
const k3 = ue(l3, [["render", w3]]),
  S3 = {},
  _3 = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 16",
    fill: "none",
    "shape-rendering": "crispEdges",
  };
function x3(e, t) {
  return (
    F(),
    U("svg", _3, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<g fill="currentColor"><rect x="4" y="3" width="4" height="4"></rect><rect x="10" y="3" width="4" height="4"></rect><rect x="16" y="3" width="4" height="4"></rect><rect x="4" y="9" width="4" height="4"></rect><rect x="10" y="9" width="4" height="4"></rect><rect x="16" y="9" width="4" height="4"></rect></g>',
            1,
          ),
        ])),
    ])
  );
}
const M3 = ue(S3, [["render", x3]]),
  C3 = {},
  E3 = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 16",
    fill: "none",
    "shape-rendering": "crispEdges",
  };
function T3(e, t) {
  return (
    F(),
    U("svg", E3, [
      ...(t[0] ||
        (t[0] = [
          _(
            "g",
            { stroke: "currentColor", "stroke-width": "2" },
            [
              _("line", { x1: "4", x2: "20", y1: "4", y2: "4" }),
              _("line", { x1: "4", x2: "20", y1: "8", y2: "8" }),
              _("line", { x1: "4", x2: "20", y1: "12", y2: "12" }),
            ],
            -1,
          ),
        ])),
    ])
  );
}
const O3 = ue(C3, [["render", T3]]),
  D3 = Se({ props: { products: { type: Object, required: !0 } } }),
  V3 = { class: "table table-fixed min-w-full leading-none" },
  N3 = { class: "table-row-group" },
  F3 = {
    class:
      "table-cell py-1 px-2 align-middle border-b border-dotted border-gray-500",
  },
  $3 = { class: "flex items-center h-12" },
  P3 = ["src"],
  z3 = { class: "ml-2 uppercase" },
  I3 = {
    class:
      "table-cell py-1 px-2 align-middle border-b border-dotted border-gray-500 hidden lg:table-cell text-sm text-gray-600",
  },
  L3 = {
    class:
      "table-cell py-1 px-2 align-middle border-b border-dotted border-gray-500",
  };
function H3(e, t, n, r, i, o) {
  const s = re("BasedLink");
  return (
    F(),
    U("div", V3, [
      t[0] ||
        (t[0] = lt(
          '<div class="table-header-group bg-gray-300" data-v-ed0535cf><div class="table-row" data-v-ed0535cf><div class="table-cell py-1 px-2 border-b border-r border-black last:border-r-0 lg:w-10/12" data-v-ed0535cf> Product </div><div class="table-cell py-1 px-2 border-b border-r border-black last:border-r-0 hidden lg:table-cell lg:w-2/12" data-v-ed0535cf> Type </div><div class="table-cell py-1 px-2 border-b border-r border-black last:border-r-0 lg:w-2/12" data-v-ed0535cf> Variants </div></div></div>',
          1,
        )),
      _("div", N3, [
        (F(!0),
        U(
          pe,
          null,
          Je(
            e.products,
            (a) => (
              F(),
              de(
                s,
                {
                  key: a.id,
                  to: a.link,
                  class:
                    "table-row hover:bg-gray-200 focus:bg-gray-200 focus:outline-hidden",
                },
                {
                  default: ce(() => [
                    _("div", F3, [
                      _("div", $3, [
                        _(
                          "img",
                          { class: "h-full", src: a.image.thumbnailSmall },
                          null,
                          8,
                          P3,
                        ),
                        _("span", z3, fe(a.title), 1),
                      ]),
                    ]),
                    _("div", I3, fe(a.type), 1),
                    _("div", L3, [
                      (F(!0),
                      U(
                        pe,
                        null,
                        Je(
                          a.variants,
                          (l) => (
                            F(),
                            U(
                              "span",
                              {
                                key: l.id,
                                class: qe([
                                  "ml-1 text-sm",
                                  l.availableForSale
                                    ? "text-gray-600"
                                    : "text-gray-300",
                                ]),
                              },
                              fe(l.title),
                              3,
                            )
                          ),
                        ),
                        128,
                      )),
                    ]),
                  ]),
                  _: 2,
                },
                1032,
                ["to"],
              )
            ),
          ),
          128,
        )),
      ]),
    ])
  );
}
const R3 = ue(D3, [
    ["render", H3],
    ["__scopeId", "data-v-ed0535cf"],
  ]),
  A3 = Se({
    components: {
      ...jt,
      DesktopIcon: Es,
      IconPxGrid: M3,
      IconPxList: O3,
      ProductsList: R3,
    },
    props: ln,
    emits: un,
    setup(e, { emit: t }) {
      const n = On(),
        r = le(() => n.state.shopLayout),
        i = J(""),
        o = (l) => {
          n.commit.setShopLayout(l);
        },
        s = () => t("dismiss"),
        a = le(() => {
          const l = i.value.toLowerCase();
          return n.state.products
            ?.map((u) => ({
              id: u.id,
              image: u.image,
              title: u.title,
              type: u.type,
              link: { name: "product", param: u.handle },
              variants: u.variants,
              searchStr: u.title.toLowerCase(),
            }))
            .filter((u) => u.searchStr.includes(l));
        });
      return {
        layout: r,
        switchLayout: o,
        products: a,
        onDismiss: s,
        searchInput: i,
        sizes: Jn(),
      };
    },
  }),
  q3 = {
    class:
      "border-black border-t border-l border-r bg-gray-shop leading-none flex items-center",
  },
  Q3 = { class: "p-1 flex" },
  j3 = { class: "ml-auto pr-1" },
  B3 = { key: 0 },
  W3 = { key: 0, class: "p-4" },
  U3 = { key: 1, class: "flex flex-wrap justify-center sm:justify-start" };
function Y3(e, t, n, r, i, o) {
  const s = re("IconPxGrid"),
    a = re("IconPxList"),
    l = re("DesktopIcon"),
    u = re("ProductsList"),
    c = re("BaseWindow");
  return (
    F(),
    de(
      c,
      gt({ title: "Shop", loading: !e.products }, e.sizes, {
        "container-class": "",
        "content-class": "bg-gray-shop",
        onDismiss: e.onDismiss,
      }),
      {
        actions: ce(() => [
          _("div", q3, [
            _("div", Q3, [
              _(
                "button",
                {
                  class: qe([
                    "border rounded-sm mr-1 outline-hidden border-gray-400 text-gray-400",
                    e.layout === "grid" && "border-gray-800 text-gray-800",
                  ]),
                  onClick: t[0] || (t[0] = (f) => e.switchLayout("grid")),
                },
                [oe(s, { class: "w-6" })],
                2,
              ),
              _(
                "button",
                {
                  class: qe([
                    "border rounded-sm mr-1 outline-hidden border-gray-400 text-gray-400",
                    e.layout === "list" && "border-gray-800 text-gray-800",
                  ]),
                  onClick: t[1] || (t[1] = (f) => e.switchLayout("list")),
                },
                [oe(a, { class: "w-6" })],
                2,
              ),
            ]),
            _("div", j3, [
              jl(
                _(
                  "input",
                  {
                    type: "text",
                    class:
                      "text-sm text-gray-800 bg-white border border-gray-800 rounded-sm h-5 px-1",
                    "onUpdate:modelValue":
                      t[2] || (t[2] = (f) => (e.searchInput = f)),
                  },
                  null,
                  512,
                ),
                [[uh, e.searchInput]],
              ),
            ]),
          ]),
        ]),
        default: ce(() => [
          e.products
            ? (F(),
              U("div", B3, [
                e.searchInput !== "" && e.products.length === 0
                  ? (F(),
                    U("div", W3, [
                      be(
                        ' Nothing found matching "' + fe(e.searchInput) + '".',
                        1,
                      ),
                      t[4] || (t[4] = _("br", null, null, -1)),
                      _(
                        "button",
                        {
                          class: "text-based focus:underline hover:underline",
                          onClick: t[3] || (t[3] = (f) => (e.searchInput = "")),
                        },
                        " Click to clear your search. ",
                      ),
                    ]))
                  : e.layout === "grid"
                    ? (F(),
                      U("div", U3, [
                        (F(!0),
                        U(
                          pe,
                          null,
                          Je(
                            e.products,
                            (f) => (
                              F(),
                              de(
                                l,
                                {
                                  key: f.id,
                                  class: "m-2",
                                  image: f.image,
                                  size: "xl",
                                  text: f.title,
                                  to: f.link,
                                },
                                null,
                                8,
                                ["image", "text", "to"],
                              )
                            ),
                          ),
                          128,
                        )),
                      ]))
                    : e.layout === "list"
                      ? (F(),
                        de(u, { key: 2, products: e.products }, null, 8, [
                          "products",
                        ]))
                      : Ce("", !0),
              ]))
            : Ce("", !0),
        ]),
        _: 1,
      },
      16,
      ["loading", "onDismiss"],
    )
  );
}
const K3 = ue(A3, [["render", Y3]]),
  G3 = [
    { name: "shop", component: K3 },
    { name: "lookbook", component: z7 },
    { name: "about", component: E5 },
    { name: "contact", component: fg },
    { name: "product", component: k3 },
    { name: "cart", component: Y5 },
    { name: "credits", component: O7 },
    { name: "ticktock", component: C7 },
    {
      name: "baesh",
      component: bo(() =>
        Ao(() => import("./Terminal-BuO80Jf_.js"), __vite__mapDeps([0, 1])),
      ),
    },
  ],
  X3 = [
    { matcher: /^\/shop\/?$/, to: "shop" },
    { matcher: /^\/shop\/(\S+)$/, to: "product" },
    { matcher: /^\/lookbook\/?$/, to: "lookbook" },
    { matcher: /^\/contact\/?$/, to: "contact" },
    { matcher: /^\/about\/?$/, to: "about" },
    { matcher: /^\/cart\/?$/, to: "cart" },
  ];
var J3 =
    typeof global == "object" && global && global.Object === Object && global,
  Z3 = typeof self == "object" && self && self.Object === Object && self,
  $c = J3 || Z3 || Function("return this")(),
  Si = $c.Symbol,
  Pc = Object.prototype,
  e0 = Pc.hasOwnProperty,
  t0 = Pc.toString,
  ir = Si ? Si.toStringTag : void 0;
function n0(e) {
  var t = e0.call(e, ir),
    n = e[ir];
  try {
    e[ir] = void 0;
    var r = !0;
  } catch {}
  var i = t0.call(e);
  return (r && (t ? (e[ir] = n) : delete e[ir]), i);
}
var r0 = Object.prototype,
  i0 = r0.toString;
function o0(e) {
  return i0.call(e);
}
var s0 = "[object Null]",
  a0 = "[object Undefined]",
  ul = Si ? Si.toStringTag : void 0;
function l0(e) {
  return e == null
    ? e === void 0
      ? a0
      : s0
    : ul && ul in Object(e)
      ? n0(e)
      : o0(e);
}
function u0(e) {
  return e != null && typeof e == "object";
}
var c0 = "[object Symbol]";
function f0(e) {
  return typeof e == "symbol" || (u0(e) && l0(e) == c0);
}
var d0 = /\s/;
function h0(e) {
  for (var t = e.length; t-- && d0.test(e.charAt(t)); );
  return t;
}
var v0 = /^\s+/;
function p0(e) {
  return e && e.slice(0, h0(e) + 1).replace(v0, "");
}
function Qo(e) {
  var t = typeof e;
  return e != null && (t == "object" || t == "function");
}
var cl = NaN,
  m0 = /^[-+]0x[0-9a-f]+$/i,
  g0 = /^0b[01]+$/i,
  y0 = /^0o[0-7]+$/i,
  b0 = parseInt;
function fl(e) {
  if (typeof e == "number") return e;
  if (f0(e)) return cl;
  if (Qo(e)) {
    var t = typeof e.valueOf == "function" ? e.valueOf() : e;
    e = Qo(t) ? t + "" : t;
  }
  if (typeof e != "string") return e === 0 ? e : +e;
  e = p0(e);
  var n = g0.test(e);
  return n || y0.test(e) ? b0(e.slice(2), n ? 2 : 8) : m0.test(e) ? cl : +e;
}
var vo = function () {
    return $c.Date.now();
  },
  w0 = "Expected a function",
  k0 = Math.max,
  S0 = Math.min;
function _0(e, t, n) {
  var r,
    i,
    o,
    s,
    a,
    l,
    u = 0,
    c = !1,
    f = !1,
    d = !0;
  if (typeof e != "function") throw new TypeError(w0);
  ((t = fl(t) || 0),
    Qo(n) &&
      ((c = !!n.leading),
      (f = "maxWait" in n),
      (o = f ? k0(fl(n.maxWait) || 0, t) : o),
      (d = "trailing" in n ? !!n.trailing : d)));
  function v(g) {
    var E = r,
      k = i;
    return ((r = i = void 0), (u = g), (s = e.apply(k, E)), s);
  }
  function y(g) {
    return ((u = g), (a = setTimeout(T, t)), c ? v(g) : s);
  }
  function m(g) {
    var E = g - l,
      k = g - u,
      S = t - E;
    return f ? S0(S, o - k) : S;
  }
  function x(g) {
    var E = g - l,
      k = g - u;
    return l === void 0 || E >= t || E < 0 || (f && k >= o);
  }
  function T() {
    var g = vo();
    if (x(g)) return D(g);
    a = setTimeout(T, m(g));
  }
  function D(g) {
    return ((a = void 0), d && r ? v(g) : ((r = i = void 0), s));
  }
  function N() {
    (a !== void 0 && clearTimeout(a), (u = 0), (r = l = i = a = void 0));
  }
  function C() {
    return a === void 0 ? s : D(vo());
  }
  function $() {
    var g = vo(),
      E = x(g);
    if (((r = arguments), (i = this), (l = g), E)) {
      if (a === void 0) return y(l);
      if (f) return (clearTimeout(a), (a = setTimeout(T, t)), v(l));
    }
    return (a === void 0 && (a = setTimeout(T, t)), s);
  }
  return (($.cancel = N), ($.flush = C), $);
}
const x0 = Se({
    props: { groups: { type: Array, required: !0 } },
    emits: ["select", "dismiss"],
    setup(e, { emit: t }) {
      const n = J(null),
        r = (s) => {
          (t("select", s), t("dismiss"));
        },
        i = (s) => {
          const a = s.key || s.keyCode;
          (a === "Escape" || a === "Esc" || a === 27) && t("dismiss");
        },
        o = (s) => {
          n.value &&
            s.target instanceof HTMLElement &&
            !n.value.contains(s.target) &&
            t("dismiss");
        };
      return (
        Ot(() => {
          (window.addEventListener("click", o),
            window.addEventListener("keyup", i));
        }),
        ss(() => {
          (window.removeEventListener("click", o),
            window.removeEventListener("keyup", i));
        }),
        { root: n, onButtonClick: r }
      );
    },
  }),
  M0 = {
    ref: "root",
    class:
      "w-40 flex flex-col shadow text-sm border border-gray-700 rounded overflow-hidden",
  },
  C0 = ["onClick"],
  E0 = { class: "inline-block w-3 text-center" };
function T0(e, t, n, r, i, o) {
  return (
    F(),
    U(
      "div",
      M0,
      [
        (F(!0),
        U(
          pe,
          null,
          Je(
            e.groups,
            (s) => (
              F(),
              U(
                "div",
                {
                  key: s.key,
                  class: "w-full border-b border-gray-500 last:border-0",
                },
                [
                  (F(!0),
                  U(
                    pe,
                    null,
                    Je(
                      s.buttons,
                      (a) => (
                        F(),
                        U(
                          "button",
                          {
                            key: a.key,
                            class:
                              "w-full text-left p-1 text-black bg-gray-300 hover:bg-gray-400 focus:outline-hidden",
                            onClick: (l) => e.onButtonClick(a),
                          },
                          [
                            _("span", E0, fe(a.active ? "✓" : void 0), 1),
                            be(" " + fe(a.title), 1),
                          ],
                          8,
                          C0,
                        )
                      ),
                    ),
                    128,
                  )),
                ],
              )
            ),
          ),
          128,
        )),
      ],
      512,
    )
  );
}
const O0 = ue(x0, [["render", T0]]),
  D0 = Se({
    components: { ContextMenu: O0 },
    props: {
      x: { type: Number, required: !0 },
      y: { type: Number, required: !0 },
    },
    emits: ["dismiss", "shutdown"],
    setup(e, { emit: t }) {
      const n = On(),
        r = an(),
        i = Xe({ x: 0, y: 0 }),
        o = Xe({ x: 0, y: 0 }),
        s = J(null),
        a = J(!1),
        l = le(() => {
          let d = e.x,
            v = e.y;
          return (
            d >= o.x && (d -= i.x),
            v >= o.y && (v -= i.y),
            { left: `${d}px`, top: `${v}px` }
          );
        });
      Ot(() => {
        (s.value &&
          ((i.x = s.value.$el.offsetWidth), (i.y = s.value.$el.offsetHeight)),
          (o.x = window.innerWidth - i.x),
          (o.y = window.innerHeight - i.y));
      });
      const u = () => t("dismiss"),
        c = (d) => {
          d.key === "bg-show"
            ? (n.commit.toggleBackground("space"), u())
            : d.key === "credits"
              ? r.push({ name: "credits" })
              : d.key === "shutdown" && t("shutdown");
        },
        f = le(() => [
          {
            key: "bg",
            buttons: [
              {
                key: "bg-show",
                active: n.state.backgrounds.space,
                title: "Enable 3D",
              },
            ],
          },
          {
            key: "credits",
            buttons: [
              { key: "credits", active: !1, title: "Credits" },
              { key: "shutdown", active: !1, title: "Shutdown" },
            ],
          },
        ]);
      return {
        active: a,
        dismiss: u,
        groups: f,
        onSelect: c,
        root: s,
        style: l,
      };
    },
  });
function V0(e, t, n, r, i, o) {
  const s = re("ContextMenu");
  return (
    F(),
    de(
      s,
      {
        ref: "root",
        class: "fixed",
        style: bn(e.style),
        groups: e.groups,
        onSelect: e.onSelect,
        onDismiss: e.dismiss,
      },
      null,
      8,
      ["style", "groups", "onSelect", "onDismiss"],
    )
  );
}
const N0 = ue(D0, [["render", V0]]);
function dl(e, t) {
  return Math.floor(Math.random() * (t - e + 1) + e);
}
const F0 = Se({
    props: { loaded: { type: Boolean, default: !1 } },
    emits: ["load"],
    setup(e, { emit: t }) {
      const n = Xe({ version: "", platform: "" }),
        r = J(0),
        i = ["/", "—", "\\", "|"];
      setInterval(() => {
        r.value >= i.length - 1 ? (r.value = 0) : (r.value += 1);
      }, 100);
      const o = J(999999),
        s = J(9999);
      setInterval(() => {
        ((s.value = dl(1e3, 9999)), (o.value = dl(1e5, 999999)));
      }, 100);
      const a = new Date(),
        l = J("");
      l.value = ki(a, "yyyy");
      const u = J("");
      u.value = ki(a, "yyMMddHHmm zzzz");
      const c = le(() => (e.loaded ? " ... SUCCESS!" : i[r.value]));
      return (
        Ue(
          () => e.loaded,
          () => {
            t("load");
          },
        ),
        Ot(() => {
          ((n.version = navigator.appVersion),
            (n.platform = navigator.platform));
        }),
        { boot: c, data: n, year: l, datetime: u, memory: o, buildNumber: s }
      );
    },
  }),
  $0 = "/burning.gif",
  P0 = {
    class:
      "bg-black text-based flex flex-col justify-start items-center p-6 sm:p-10",
  },
  z0 = { class: "uppercase mt-auto lg:mt-0 sm:text-lg md:text-xl" };
function I0(e, t, n, r, i, o) {
  return (
    F(),
    U("div", P0, [
      t[10] ||
        (t[10] = _(
          "div",
          {
            class:
              "text-right ml-auto text-xs sm:text-sm lg:text-base leading-none",
          },
          [
            _("img", { class: "w-16 lg:w-24 mx-auto", src: $0, alt: "" }),
            _(
              "div",
              { class: "mt-2 text-[2.1em] text-[#feff00]" },
              "COOGIFEST 2026",
            ),
            _(
              "div",
              { class: "mt-1 pt-1 border-t text-[#0cdf00] border-[#0cdf00]" },
              " WELCOME TO THE CIRCUS ",
            ),
          ],
          -1,
        )),
      _("div", z0, [
        t[0] || (t[0] = be(" COOGIFEST 2026 ", -1)),
        t[1] || (t[1] = _("br", null, null, -1)),
        be(" Copyright (C) " + fe(e.year) + " Based.Cool Ltd ", 1),
        t[2] || (t[2] = _("br", null, null, -1)),
        t[3] || (t[3] = _("br", null, null, -1)),
        be(" Build " + fe(e.buildNumber) + " : " + fe(e.datetime) + " ", 1),
        t[4] || (t[4] = _("br", null, null, -1)),
        t[5] || (t[5] = _("br", null, null, -1)),
        t[6] || (t[6] = be("@eight52am ", -1)),
        t[7] || (t[7] = _("br", null, null, -1)),
        be(" Some Numbers : " + fe(e.memory) + "K ", 1),
        t[8] || (t[8] = _("br", null, null, -1)),
        t[9] || (t[9] = _("br", null, null, -1)),
        be(" Booting " + fe(e.boot), 1),
      ]),
    ])
  );
}
const L0 = ue(F0, [["render", I0]]),
  H0 = { props: { content: { type: String, required: !0 } } },
  R0 = {
    class:
      "block grow shrink min-w-0 overflow-x-hidden overflow-y-scroll whitespace-nowrap text-left",
  },
  A0 = {
    class:
      "inline-block align-top h-full overflow-hidden pl-[100%] leading-8 animate-[marquee_25s_linear_infinite]",
  };
function q0(e, t, n, r, i, o) {
  return (F(), U("div", R0, [_("div", A0, fe(n.content), 1)]));
}
const Q0 = ue(H0, [["render", q0]]),
  j0 = {},
  B0 = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    fill: "none",
  };
function W0(e, t) {
  return (
    F(),
    U("svg", B0, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<g fill="currentColor"><rect x="1" y="1" width="4" height="2"></rect><rect x="3" y="1" width="2" height="4"></rect><rect x="3" y="4" width="11" height="7"></rect><rect x="4" y="12" width="3" height="3"></rect><rect x="10" y="12" width="3" height="3"></rect></g>',
            1,
          ),
        ])),
    ])
  );
}
const U0 = ue(j0, [["render", W0]]),
  Y0 = {},
  K0 = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    fill: "none",
    "shape-rendering": "crispEdges",
  };
function G0(e, t) {
  return (
    F(),
    U("svg", K0, [
      ...(t[0] ||
        (t[0] = [
          _(
            "rect",
            {
              x: "2",
              y: "2",
              width: "12",
              height: "12",
              stroke: "currentColor",
              "stroke-width": "2",
            },
            null,
            -1,
          ),
          _(
            "line",
            {
              x1: "8",
              y1: "8",
              x2: "8",
              y2: "5",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "square",
            },
            null,
            -1,
          ),
          _(
            "line",
            {
              x1: "8",
              y1: "8",
              x2: "10",
              y2: "8",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "square",
            },
            null,
            -1,
          ),
        ])),
    ])
  );
}
const X0 = ue(Y0, [["render", G0]]),
  J0 = {},
  Z0 = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 240.95 240.95" };
function ey(e, t) {
  return (
    F(),
    U("svg", Z0, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<g fill="#fff"><path d="M120.47 67.77h15.06v-7.53h-30.12v7.53h15.06zM52.71 112.95h7.53V75.3H45.18v7.53H30.12v7.53h-7.53v7.53h-7.53v7.53H7.53v7.53h7.53v7.53h7.53v7.53h7.53v7.53h7.53v7.53h7.53v-15.06h7.53v-15.06z"></path><path d="M180.71 120.48v-7.53h-7.53V67.77h-7.53v-7.53h-15.06v7.53h-15.06v7.53h-30.12v-7.53H90.36v-7.53H75.3v7.53h-7.53v45.18h-7.53v15.06h-7.53v105.41h135.53V128.01h-7.53v-7.53z"></path><path d="M225.89 105.42v-7.53h-7.53v-7.53h-7.53v-7.53h-15.06V75.3h-15.06v37.65h7.53v15.06h7.53v15.06h7.53v-7.53h7.53v-7.53h7.53v-7.53h7.53v-7.53h7.53v-7.53h-7.53z"></path></g><path fill="#231f20" d="M188.24 143.07V233.42H52.71V128.01h-7.53v15.06h-7.53v7.53h7.53V240.95h150.59V128.01h-7.53v15.06zM60.24 120.48v-7.53h-7.53v15.06h7.53v-7.53zM67.77 105.42V67.77h7.53v-7.53H60.24v7.53H45.18v7.53h15.06v37.65h7.53v-7.53zM180.71 128.01h7.53v-15.06h-7.53v15.06zM97.89 67.77h7.52v-7.53h30.12v7.53h15.06v-7.53h-7.53v-7.53H97.89v7.53h-7.53v7.53h7.53zM90.36 60.24v-7.53H75.3v7.53h15.06zM120.47 67.77h-15.06v7.53h30.12v-7.53h-15.06zM22.59 82.83h7.53v7.53h-7.53zM210.83 82.83h7.53v7.53h-7.53zM203.3 75.3h-7.53v7.53h15.06V75.3h-7.53zM7.53 112.95h7.53v7.53H7.53zM225.89 112.95h7.53v7.53h-7.53zM22.59 128.01h7.53v7.53h-7.53zM37.65 75.3h-7.53v7.53h15.06V75.3h-7.53zM30.12 135.54h7.53v7.53h-7.53zM15.06 105.42v-7.53H7.53v7.53H0v7.53h7.53v-7.53h7.53zM233.42 105.42h7.53v7.53h-7.53zM188.24 67.77h-7.53v-7.53h-15.06v7.53h7.53v45.18h7.53V75.3h15.06v-7.53h-7.53zM15.06 90.36h7.53v7.53h-7.53zM218.36 90.36h7.53v7.53h-7.53zM225.89 97.89h7.53v7.53h-7.53zM15.06 120.48h7.53v7.53h-7.53zM218.36 120.48h7.53v7.53h-7.53zM210.83 128.01h7.53v7.53h-7.53zM203.3 135.54h7.53v7.53h-7.53zM195.77 143.07h7.53v7.53h-7.53zM165.65 60.24v-7.53h-15.06v7.53h15.06z"></path><path fill="#91d1bc" d="M120.47 0h-7.53v7.53H128V0h-7.53zM105.41 15.06v7.53h7.53V7.53h-7.53v7.53zM128 45.18v7.53h15.06v-7.53H128zM128 30.12h7.53V7.53H128v15.06h-7.53v15.06h-7.53v7.53H128V30.12zM90.36 52.71h7.53v7.53h-7.53zM143.06 52.71h7.53v7.53h-7.53zM97.89 45.18v7.53h15.05v-7.53H97.89z"></path><path fill="#231f20" d="M135.53 135.54h7.53v7.53h-7.53zM97.89 135.54h7.53v7.53h-7.53zM135.53 150.6h7.53v7.53h-7.53zM97.89 150.6h7.53v7.53h-7.53zM120.47 158.13h-15.06v7.53h30.12v-7.53h-15.06z"></path><path fill="#f8afa5" d="M150.59 120.48V113h-7.53v-7.53H97.89V113h-7.53v7.53h-7.54v45.18h7.54v7.52h7.53v7.53h45.17v-7.53h7.53v-7.52h7.53v-45.23zm-7.53 22.59h-7.53v-7.53h7.53zm0 15.05h-7.53v7.54h-30.12v-7.54h-7.52v-7.52h7.52v7.52h30.12v-7.52h7.53zm-37.65-15.05h-7.52v-7.53h7.52z"></path>',
            5,
          ),
        ])),
    ])
  );
}
const zc = ue(J0, [["render", ey]]),
  ty = {},
  ny = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 253.75 253.75" };
function ry(e, t) {
  return (
    F(),
    U("svg", ny, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<path fill="#fff" d="M104.14 45.18v-7.53H89.09v22.59H111.67V45.18h-7.53z"></path><path fill="#231f20" d="M134.26 45.18v-7.53h-7.53v-7.53h-22.59v15.06h7.53v15.06H89.09v7.53h7.52v7.53h7.53v7.53h22.59V75.3h7.53v-7.53h7.53V45.18h-7.53z"></path><path fill="#77cabc" d="M149.32 37.65v-7.53h-7.53v-7.53h-15.06v-7.53h-22.59v7.53h-15v7.53h-7.58v15.06H74V75.3h7.53v7.53h7.53v7.53h7.53v7.53h37.64v-7.53h15.06V75.3h7.53V37.65zm-60.23 0h15v-7.53h22.59v7.53h7.53v7.53h7.53v22.59h-7.53v7.53h-7.53v7.53h-22.54V75.3h-7.52v-7.53h-7.53V37.65z"></path><path fill="#fff" d="M194.5 52.71V30.12H187v-7.53h-7.53v-7.53h-7.53V7.53h-15.09V0H96.62v7.53H81.56v7.53H74v7.53h-7.5v7.53H59v22.59h-7.56v37.65H59V113h7.5v7.53H74V128h7.53v7.53h15.09v7.53h22.58v7.53h15.06v-7.53h22.59v-7.53h15.06V128h7.53v-7.53H187V113h7.53V90.36H202V52.71zm-120.5 0v-7.53h7.53V30.12h7.53v-7.53h15v-7.53h22.59v7.53h15.06v7.53h7.53v7.53h7.53V75.3h-7.53v15.06h-14.98v7.53H96.62v-7.53h-7.53v-7.53h-7.53V75.3H74V52.71z"></path><path fill="#0b0c0c" d="M51.44 82.83V75.3H36.38v7.53h15.06zM209.56 75.3h-7.53v7.53h15.06V75.3h-7.53zM51.44 97.89h7.53v-7.53H36.38v7.53h15.06zM202.03 90.36h-7.53v7.53h22.59v-7.53h-15.06zM51.44 112.95h7.53v-7.53H36.38v7.53h15.06zM202.03 105.42h-7.53v7.53h22.59v-7.53h-15.06zM51.44 128.01h22.59v-7.53H36.38v7.53h15.06zM202.03 120.48h-22.59v7.53h37.65v-7.53h-15.06zM89.09 135.54H36.38v7.52H96.61v-7.52h-7.52zM202.03 135.54h-37.65v7.52h52.71v-7.52h-15.06zM149.32 143.06v7.54h15.06v-7.54h-15.06zM96.61 143.06v7.54h15.06v-7.54H96.61zM126.73 158.13v45.17h7.53v-52.7h-7.53v7.53zM81.56 150.6H36.38v7.53H96.61v-7.53H81.56zM171.91 158.13h45.18v-7.53h-52.71v7.53h7.53zM149.32 158.13v7.53h15.06v-7.53h-15.06zM104.14 165.66h7.53v-7.53H96.61v7.53h7.53zM81.56 165.66H36.38v7.53H96.61v-7.53H81.56zM171.91 173.19h45.18v-7.53h-52.71v7.53h7.53zM149.32 173.19v7.53h15.06v-7.53h-15.06zM104.14 180.72h7.53v-7.53H96.61v7.53h7.53z"></path><path fill="#efdfcd" d="M224.62 60.24v-7.53h-22.59V75.3h15.06v7.53h-15.06v7.53h15.06v7.53H194.5v7.53h22.59v7.53h-30.12v7.53h30.12v7.53h-45.18v7.53h45.18v7.52h-52.71v7.54h52.71v7.53h-52.71v7.53h52.71v7.53h-52.71v7.53h-15.06v-7.53h15.06v-7.53h-15.06v-7.53h15.06v-7.53h-15.06v-7.54h-15.06V203.3h15.06v-7.53h30.12v-7.52h30.12v7.52h22.59V60.24h-7.53z"></path><path fill="#efdfcd" d="M156.85 135.54h7.53v7.53h-7.53zM119.2 143.06h-7.53v7.54H96.61v7.53h15.06v7.53H96.61v7.53h15.06v7.53H96.61v-7.53H36.38v-7.53H96.61v-7.53H36.38v-7.53H96.61v-7.54H36.38v-7.52h45.18v-7.53H36.38v-7.53H66.5v-7.53H36.38v-7.53h22.59v-7.53H36.38v-7.53h15.06v-7.53H36.38V75.3h15.06V52.71H28.85v7.53h-7.53v135.53h22.59v-7.52h30.12v7.52h30.11v7.53h22.59v-52.7h-7.53v-7.54z"></path><path fill="#03040" d="M239.68 67.77V52.71h-7.53v-7.53H194.5v7.53h30.12v7.53h7.53v135.53h-22.59v-7.52h-30.12v7.52h-30.12v7.53h-45.18v-7.53H74.03v-7.52H43.91v7.52H21.32V60.24h7.53v-7.53h30.12v-7.53H21.32v7.53h-7.53v15.06H6.26v150.59h105.41v7.53h30.12v-7.53h105.42V67.77h-7.53z"></path>',
            8,
          ),
        ])),
    ])
  );
}
const Ic = ue(ty, [["render", ry]]),
  iy = {},
  oy = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 240.95 240.95" };
function sy(e, t) {
  return (
    F(),
    U("svg", oy, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<path fill="#f8afa5" d="M188.24 120.48v7.53h-15.06v15.06h-7.53v7.53h-7.53v7.53h-22.59v-7.53H128v-15.06h-15.06v15.06h-7.53v7.53H82.83v-7.53H75.3v-7.53h-7.53v-15.06H52.71v-7.53h-7.53v15.06h7.53v15.06h7.53v22.59h7.53v15.06h7.53v7.52h15.06v7.53h15.05v7.54h30.12v-7.54h15.06v-7.53h15.06v-7.52h7.53v-15.06h7.53V150.6h7.53v-15.06h7.53v-15.06h-7.53z"></path><path fill="#3ebdac" d="M173.18 52.71V30.12h-7.53V15.06h-7.53V7.53H128v7.53h-15.06V7.53H82.83v7.53H75.3v15.06h-7.53v22.59h-7.53v30.12h37.65v7.53h45.17v-7.53h37.65V52.71h-7.53z"></path><path fill="#02a69c" d="M225.89 82.83V75.3h-15.06v-7.53h-22.59v15.06h-7.53v7.53h-37.65v7.53H97.89v-7.53H60.24v-7.53h-7.53V67.77H30.12v7.53H15.06v7.53H7.53v15.06h15.06v7.53h15.06v7.53h15.06v7.53h30.12v7.53h75.29v-7.53h30.12v-7.53h15.06v-7.53h15.06v-7.53h15.06V82.83h-7.53z"></path><path fill="#231f20" d="M180.71 120.48h-22.59v7.53H82.83v-7.53H52.71v7.53h15.06v15.06h7.53v7.53h7.53v7.53h22.58v-7.53h7.53v-15.06H128v15.06h7.53v7.53h22.59v-7.53h7.53v-7.53h7.53v-15.06h15.06v-7.53h-7.53z"></path><path fill="#fff" d="M143.06 188.24h7.53v7.53h-7.53zM135.53 188.24h7.53v7.53h-7.53zM143.06 195.77h7.53v7.53h-7.53zM150.59 195.77h7.53v7.53h-7.53zM150.59 203.3h7.53v7.53h-7.53z"></path><path fill="#231f20" d="M158.12 195.77h7.53v7.53h-7.53zM135.53 203.3v7.54h-30.12v-7.54H90.36v-7.53H75.3v7.53h7.53v7.54h15.06v7.52h15.05v7.53H128v-7.53h15.06v-7.52h7.53v-7.54h-15.06z"></path><path fill="#f15a29" d="M158.12 203.3h7.53v7.53h-7.53z"></path><path fill="#ed1c24" d="M158.12 210.84h7.53v7.53h-7.53z"></path><path fill="#231f20" d="M143.06 7.53h15.06V0H128v7.53h15.06zM97.89 7.53h15.05V0H82.83v7.53h15.06zM120.47 15.06H128V7.53h-15.06v7.53h7.53zM75.3 7.53h7.53v7.53H75.3zM158.12 7.53h7.53v7.53h-7.53zM75.3 22.59v-7.53h-7.53v15.06h7.53v-7.53zM165.65 30.12h7.53V15.06h-7.53v15.06zM173.18 45.18v7.53h7.53V30.12h-7.53v15.06zM67.77 45.18V30.12h-7.53v22.59h7.53v-7.53zM60.24 67.77V52.71h-7.53v7.53H30.12v7.53h22.59v15.06h7.53V67.77zM90.36 82.83H60.24v7.53h37.65v-7.53h-7.53zM165.65 82.83h-22.59v7.53h37.65v-7.53h-15.06zM128 90.36H97.89v7.53h45.17v-7.53H128zM203.3 60.24h-15.06v-7.53h-7.53v30.12h7.53V67.77h22.59v-7.53h-7.53zM15.06 67.77v7.53h15.06v-7.53H15.06zM218.36 67.77h-7.53v7.53h15.06v-7.53h-7.53zM7.53 75.3h7.53v7.53H7.53zM225.89 75.3h7.53v7.53h-7.53zM233.42 82.83v15.06h7.53V82.83h-7.53zM0 90.36v7.53h7.53V82.83H0v7.53zM15.06 105.42h7.53v-7.53H7.53v7.53h7.53zM218.36 97.89v7.53h15.06v-7.53h-15.06zM30.12 112.95h7.53v-7.53H22.59v7.53h7.53zM203.3 105.42v7.53h15.06v-7.53H203.3zM188.24 112.95v7.53h15.06v-7.53h-15.06zM45.18 120.48h7.53v-7.53H37.65v7.53h7.53zM22.59 120.48v7.53h15.06v-7.53H22.59zM210.83 128.01h7.53v-7.53H203.3v7.53h7.53zM15.06 128.01h7.53v7.53h-7.53zM218.36 128.01h7.53v7.53h-7.53zM7.53 135.54h7.53v7.53H7.53zM225.89 135.54h7.53v7.53h-7.53zM0 150.6h7.53v7.53h7.53v7.53h7.53v7.53h7.53v7.53h7.53v-7.53h-7.53v-7.54h-7.53v-7.52h-7.53v-7.53H7.53v-7.53H0v7.53zM225.89 150.6v7.53h-7.53v7.52h-7.53v7.54h-7.53v7.53h7.53v-7.53h7.53v-7.53h7.53v-7.53h7.53v-7.53h7.53v-7.53h-7.53v7.53h-7.53zM37.65 180.72h7.53v7.53h-7.53zM195.77 180.72h7.53v7.53h-7.53zM210.83 188.25h-7.53v15.05h7.53v-15.05zM37.65 195.77v-7.52h-7.53v15.05h7.53v-7.53zM210.83 210.84h-30.12v7.52h37.65V203.3h-7.53v7.54zM52.71 210.84H30.12v-7.54h-7.53V218.36h37.65v-7.52h-7.53zM75.3 218.36H60.24v7.53h22.59v-7.53H75.3zM97.89 225.89H82.83v7.53h22.59v-7.53h-7.53zM165.65 218.36h-7.53v7.53h-22.59v7.53H105.42v7.53h30.12v-7.52h7.52v-.01h15.06v-7.53h22.59v-7.53h-15.06z"></path><path fill="#087c7f" d="M225.89 143.07v-7.53h-7.53v-7.53H203.3v-7.53h-7.53v15.06h-7.53v15.06h-7.53v22.59h-7.53v15.06h-7.53v30.11h15.06v-7.52h30.12v-7.54h-7.53v-15.05h-7.53v-7.53h7.53v-7.53h7.53v-7.54h7.53v-7.52h7.53v-7.53h7.53v-7.53h-7.53zM143.06 210.84v7.52H128v7.53h-15.06v-7.53H97.89v-7.52H82.83v-7.54H75.3v-15.05h-7.53v-15.06h-7.53V150.6h-7.53v-15.06h-7.53v-15.06h-7.53v7.53H22.59v7.53h-7.53v7.53H7.53v7.53h7.53v7.53h7.53v7.52h7.53v7.54h7.53v7.53h7.53v7.53h-7.53v15.05h-7.53v7.54h30.12v7.52h22.59v7.53h22.58v7.54h30.12v-7.54h22.59v-15.05h-15.06z"></path>',
            10,
          ),
        ])),
    ])
  );
}
const Lc = ue(iy, [["render", sy]]),
  ay = {},
  ly = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 240.95 240.95" };
function uy(e, t) {
  return (
    F(),
    U("svg", ly, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<path fill="#91d1bc" d="M128 15.06h-15.06V7.53H97.89v7.53h-7.53v7.53h-7.53v7.53H75.3v7.53h7.53v7.53h15.06v-7.53h15.05v-7.53h22.59v-7.53H128v-7.53z"></path><path fill="#91d1bc" d="M90.36 52.71h-7.53v-7.53H75.3v-7.53h-7.53v-7.53H52.71v22.59H75.3v7.53h15.06v7.53h7.53v-7.53h7.52V45.18h-7.52v7.53h-7.53z"></path><path fill="#91d1bc" d="M75.3 67.77v-7.53H52.71v-7.53H37.65v15.06h7.53v7.53h22.59v7.53h22.59v7.53h7.53V75.3h-7.53v-7.53H75.3z"></path><path fill="#91d1bc" d="M75.3 90.36h-7.53v-7.53H45.18V75.3h-7.53v7.53h-7.53v7.53h7.53v7.53h15.06v7.53h37.65V90.36H75.3zM37.65 105.42v-7.53h-7.53v15.06h7.53v7.53h22.59v-7.53h-7.53v-7.53H37.65zM233.42 128.01h-7.53v-7.53h-30.12v7.53h-15.06v7.53h-7.53v7.53h-15.06v7.53h-15.06v7.53h22.59v7.53h15.06v7.53h7.53v7.53h15.06v7.52h7.53v7.53h15.06v7.54h7.53v7.52h7.53V128.01h-7.53z"></path><path fill="#231f20" d="M143.06 7.53V0H128v7.53h15.06zM112.94 7.53V0H97.89v7.53h15.05zM143.06 7.53h7.53v7.53h-7.53zM120.47 15.06H128V7.53h-15.06v7.53h7.53zM90.36 7.53h7.53v7.53h-7.53zM158.12 15.06h-7.53v7.53h-15.06v7.53h30.12v-7.53h-7.53v-7.53zM128 15.06h7.53v7.53H128zM82.83 15.06h7.53v7.53h-7.53zM173.18 15.06h-7.53v7.53h15.06v-7.53h-7.53zM67.77 30.12v7.53h7.53v-7.53h7.53v-7.53H52.71v7.53h15.06zM120.47 30.12h-7.53v7.53h22.59v-7.53h-15.06zM188.24 30.12v-7.53h-7.53v15.06h-7.53v7.53h15.06V30.12zM97.89 37.65v7.53h7.52v15.06h-7.52v7.53h-7.53v7.53h7.53v15.06h7.52V67.77h7.53V37.65H97.89zM75.3 37.65h7.53v7.53H75.3z"></path><path fill="#231f20" d="M90.36 52.71h7.53v-7.53H82.83v7.53h7.53zM52.71 52.71V30.12h-7.53v15.06h-7.53v7.53h15.06zM188.24 45.18h7.53v7.53h-7.53zM158.12 45.18v7.53h15.06v-7.53h-15.06zM143.06 52.71v7.53h15.06v-7.53h-15.06zM67.77 52.71H52.71v7.53H75.3v-7.53h-7.53zM37.65 52.71h-7.53v15.06h7.53V52.71zM82.83 60.24H75.3v7.53h15.06v-7.53h-7.53zM203.3 60.24v-7.53h-7.53v7.53h-7.53v7.53h7.53v7.53h7.53V60.24zM37.65 67.77h7.53v7.53h-7.53zM173.18 67.77v7.53h15.06v-7.53h-15.06zM52.71 82.83h15.06V75.3H45.18v7.53h7.53zM30.12 75.3h7.53v7.53h-7.53zM158.12 75.3v7.53h15.06V75.3h-15.06zM75.3 90.36h15.06v-7.53H67.77v7.53h7.53zM22.59 82.83h7.53v7.53h-7.53zM90.36 97.89v7.53H52.71v7.53h7.53v7.53H37.65v7.53h30.12v-15.06h30.12V90.36h-7.53v7.53zM30.12 90.36h7.53v7.53h-7.53zM45.18 97.89h-7.53v7.53h15.06v-7.53h-7.53zM173.18 97.89v7.53h15.06v-7.53h-15.06zM165.65 105.42h7.53v7.53h-7.53zM30.12 112.95V97.89h-7.53v15.06h-7.53v7.53h22.59v-7.53h-7.53zM218.36 112.95h-7.53V75.3h-7.53v15.06h-15.06v7.53h15.06v15.06h-7.53v7.53h30.12v-7.53h-7.53z"></path><path fill="#231f20" d="M180.71 120.48v7.53h15.06v-7.53h-15.06zM173.18 128.01h7.53v7.53h-7.53zM158.12 135.54v7.53h15.06v-7.53h-15.06zM143.06 143.07v7.53h15.06v-7.53h-15.06zM128 150.6H97.89v7.53h45.17v-7.53H128zM150.59 165.66h15.06v-7.53h-22.59v7.53h7.53zM90.36 158.13h7.53v7.53h-7.53zM82.83 165.66h7.53v7.53h-7.53zM173.18 173.19h7.53v-7.53h-15.06v7.53h7.53zM67.77 173.19v7.53h15.06v-7.53H67.77zM180.71 173.19h7.53v7.53h-7.53zM233.42 128.01h7.53v-7.53h-15.06v7.53h7.53zM0 120.48v7.53h15.06v-7.53H0zM60.24 180.71h7.53v7.53h-7.53zM195.77 188.24h7.53v-7.52h-15.06v7.52h7.53zM45.18 188.24v7.53h15.06v-7.53H45.18zM203.3 188.24h7.53v7.53h-7.53zM37.65 195.77h7.53v7.53h-7.53zM218.36 203.31h7.53v-7.54h-15.06v7.54h7.53zM22.59 203.31v7.52h15.06v-7.52H22.59zM0 218.36v7.53h15.06v-7.53H0z"></path><path fill="#231f20" d="M225.89 203.3h7.53v7.53h-7.53zM15.06 210.83h7.53v7.53h-7.53zM233.42 210.83h7.53v7.53h-7.53z"></path><path fill="#fcd3c6" d="M135.53 22.59h15.06v-7.53h-7.53V7.53H128v7.53h7.53v7.53zM195.77 75.3v-7.53h-7.53v7.53h-15.06v7.53h-15.06V75.3h15.06v-7.53h15.06v-7.53h7.53v-7.53h-7.53v-7.53h-15.06v7.53h-15.06v7.53h-15.06v-7.53h15.06v-7.53h15.06v-7.53h7.53V22.59h-15.06v7.53h-30.12v7.53h-22.59v30.12h-7.53v22.59h-7.52v22.59H67.77v15.06H37.65v-7.53H15.06v7.53H0V218.36h15.06v-7.53h7.53v-7.52h15.06v-7.54h7.53v-7.53h15.06v-7.52h7.53v-7.53h15.06v-7.53h7.53v-7.53h7.53v-7.53h45.17v-7.53h15.06v-7.53h15.06v-7.53h7.53v-7.53h15.06v-7.53h7.53V97.89h-15.06v7.53h-15.06v7.53h-7.53v-7.53h7.53v-7.53h15.06v-7.53h15.06V75.3h-7.53z"></path>',
            9,
          ),
        ])),
    ])
  );
}
const Hc = ue(ay, [["render", uy]]),
  cy = {},
  fy = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 907 907" };
function dy(e, t) {
  return (
    F(),
    U("svg", fy, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<path fill="#00A79D" d="M878.704 85.036H170.109v28.341H311.826v85.028H170.109v28.348H311.826v85.031H198.449v28.348h113.377v85.03h-85.032v28.341h85.032v56.688h28.344v-56.688h170.064v28.343h28.347v-28.343H850.36v-28.341h28.347V283.439H850.36v28.345h-85.03v-85.03H878.707v56.685h28.343V85.036h-28.346zm-311.78 28.341H736.985v85.028H538.58v-85.028h28.344zM340.17 170.066v-56.688h170.064v85.028H340.17v-28.34zm0 113.373v-56.685h170.064v85.03H340.17v-28.345zm141.718 141.722H340.17v-85.03h170.064v85.03h-28.346zm226.753 0H538.58v-85.03h198.404v85.03h-28.343zm85.036-85.03h56.681v56.686h-28.341v28.344h-56.689v-85.03h28.349zM736.983 255.1v56.684H538.58v-85.03h198.404V255.1zm141.721-113.382v56.688H765.327v-85.028H878.704v28.34z"></path><g fill="#77CABC"><path d="M453.544 113.374H340.17v28.347h141.718v56.685h28.346V113.374h-28.346zM255.139 113.374h-85.03v28.347h113.374v56.685h28.343V113.374h-28.343zM850.357 113.374h-85.029v28.347h85.029v56.685h28.347V113.374zM680.296 113.374H538.581v28.347h170.06v56.685h28.342V113.374h-28.342zM453.544 226.754H340.17V255.1h141.718v56.684h28.346v-85.03h-28.346zM255.139 226.754h-56.69V255.1H283.483v56.684h28.343v-85.03h-28.343zM822.017 226.754h-56.689V255.1h85.029v28.339h28.347v-56.685h-28.347zM680.296 226.754H538.581V255.1h170.06v56.684h28.342v-85.03h-28.342zM453.544 340.131H340.17v28.341h141.718v56.689h28.346v-85.03h-28.346zM255.139 340.131h-56.69v28.341H283.483v56.689h28.343v-85.03h-28.343zM793.677 340.131h-28.349v28.341h56.689v28.345h28.34v-56.686h-28.34zM680.296 340.131H538.581v28.341h170.06v56.689h28.342v-85.03h-28.342zM453.544 453.502H340.17v28.343h170.064v-28.343h-28.346zM255.139 453.502h-28.345v28.343h56.689v28.345h28.343v-56.688h-28.343zM651.951 453.502h-113.37v28.343h170.06v-28.343h-28.345z"></path></g><g fill="#BCBEC0"><path d="M793.677 510.19H623.61v28.344H368.515v28.345H623.61v-28.341h198.407V510.19zM311.826 566.879H198.449v28.343h170.066v-28.343H340.17z"></path></g><g fill="#BCBEC0"><path d="M113.416 141.718V56.689H28.387v28.347h56.689v85.03h28.34v-28.345zM141.761 283.439V170.066h-28.345V340.131h28.345v-28.347zM141.761 340.131v198.403h-28.345v28.345h28.345v-28.341h28.348V340.131zM85.076 595.222v56.686h28.34v-85.029h-28.34zM113.416 651.908h28.345v28.349h-28.345z"></path></g><path d="M822.017 453.502H708.641v28.343H481.888v28.345H226.794V396.817h-28.345V226.754h-28.34V28.345h-28.348V0H28.387v56.689h85.029v113.377h28.345V340.131h28.348v198.403h-28.348v28.345h-28.345v85.029h28.345v28.348H822.017v-56.692H396.855v28.344H170.109v-56.686h28.34v-28.343h170.066v-28.341H623.61V510.19h226.747v-56.688z"></path><path fill="#BCBEC0" d="M226.794 736.94h28.345v28.346h-28.345zM736.983 736.94h28.345v28.346h-28.345zM255.139 765.286h28.344v28.344h-28.344z"></path><path fill="#D1D3D4" d="M226.794 765.286h28.345v28.344h-28.345z"></path><path fill="#BCBEC0" d="M198.453 765.286h28.341v28.344h-28.341zM765.328 765.286h28.349v28.344h-28.349z"></path><path fill="#D1D3D4" d="M736.983 765.286h28.345v28.344h-28.345z"></path><path fill="#BCBEC0" d="M708.641 765.286h28.343v28.344h-28.343zM226.794 793.629h28.345v28.343h-28.345z"></path><path fill="#BCBEC0" d="M736.983 793.629h28.345v28.343h-28.345z"></path><path d="M283.483 736.94v-28.345h-85.03v28.345h-28.344v85.033h28.344v28.346h85.03v-28.346h28.343V736.94h-28.343zm0 56.689h-28.344v28.341h-28.345v-28.341h-28.341v-28.344h28.341V736.94h28.345v28.346h28.344v28.343zM793.677 736.94v-28.345H708.64v28.345h-28.345v85.033h28.345v28.346h85.037v-28.346h28.34V736.94h-28.34zm0 56.689h-28.349v28.341h-28.345v-28.341H708.64v-28.344h28.343V736.94h28.345v28.346h28.349v28.343z"></path><g fill="#F8AFA5"><path d="M680.296 708.595H623.61v28.345H566.924v28.346H623.61v28.343H566.924v28.341h-56.69v28.348H623.61v-28.346h28.341v28.346h28.345V821.97h-28.345v-28.341h28.345V736.94h28.345v-28.345zM510.234 736.94h28.347v28.346h-28.347z"></path></g><g fill="#F8AFA5"><path d="M170.109 765.286V736.94h28.344v-28.345h-85.037v28.345h-28.34v28.346h28.34v28.343H56.731v-28.343H.043v28.343h28.344v28.343h56.689v28.346h56.685v-28.346h28.348v28.346h28.344V821.97h-28.344v-28.341z"></path><path d="M56.731 708.595H28.387v28.345h56.689v-28.345z"></path></g>',
            14,
          ),
        ])),
    ])
  );
}
const Rc = ue(cy, [["render", dy]]),
  hy = {},
  vy = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 188.241 188.244" };
function py(e, t) {
  return (
    F(),
    U("svg", vy, [
      ...(t[0] ||
        (t[0] = [
          lt(
            '<path fill="#087C7F" d="M135.534 45.179H45.182v75.295H143.063V45.179h-7.529zM90.356 97.887h30.117v7.53H90.356v-7.53zM67.768 52.708v7.529h7.53v7.53h7.529v7.53h7.529v7.529h-7.529v7.529h-7.529v7.53h-7.53v7.53h-7.53v-7.53h7.53v-7.53h7.53v-7.529h7.529v-7.529h-7.529v-7.53h-7.53v-7.53h-7.53v-7.529h7.53z"></path><path fill="#008042" d="M135.534 158.126H120.475v7.529h22.588v-7.529z"></path><path fill="#5FBB47" d="M135.534 150.596H120.475v7.53h22.588v-7.53z"></path><g fill="#77CABC"><path d="M60.237 52.708h7.53v7.529h-7.53zM67.768 60.237h7.53v7.53h-7.53zM75.298 82.827h7.529v7.529h-7.529zM75.298 67.768h7.529v7.53h-7.529zM82.827 75.298h7.529v7.529h-7.529zM67.768 90.356h7.53v7.53h-7.53zM60.237 97.887h7.53v7.53h-7.53z"></path></g><path fill="#77CABC" d="M112.944 97.887H90.356v7.53h30.119v-7.53z"></path><path d="M143.063 37.648H37.652v90.355H150.592V37.648h-7.529zm0 15.06v67.766H45.182V45.179H143.063v7.529zM30.119 30.119h7.529v7.529h-7.529zM150.592 30.119h7.531v7.529h-7.531zM150.592 128.007h7.531v7.529h-7.531zM30.119 128.007h7.529v7.529h-7.529z"></path><g fill="#58595B"><path d="M37.648 37.648H150.592v-7.529h7.532V22.59H30.119v7.529h7.529zM150.592 128.007H37.648v7.529h-7.529v7.529h128.005v-7.529h-7.532z"></path><path d="M37.648 128.007V37.648h-7.529v-7.529H22.59v105.417h7.529v-7.529zM158.124 30.119v7.529h-7.532v90.359h7.532v7.529h7.529V30.119z"></path></g><path fill="#A7A9AC" d="M173.182 15.06V7.53H15.06v7.53H7.53v150.59h7.529v7.529h158.117v-7.529h7.529V15.06h-7.523zm-7.529 22.588v97.884h-7.529v7.529H30.124v-7.529H22.59V30.119h7.529V22.59H158.119v7.529h7.529v7.529zm-30.119 128.007H120.475V150.596h22.588V165.655h-7.529z"></path><g><path d="M30.119 7.529h143.063V0H15.06v7.529h7.53zM7.53 7.529h7.529v7.53H7.53zM173.182 7.529h7.529v7.53h-7.529zM180.711 15.06v150.595h7.53V15.06zM173.182 173.185h7.529v.001h7.53v-7.53h-7.53v-.001h-7.529z"></path><path d="M173.182 173.185H15.06v.001H7.53v7.529h7.53v7.529H173.182v-7.529h7.529v-7.529h-7.529zM7.53 165.655V15.06H.001v150.595H0v7.53h15.06v-7.53z"></path></g>',
            9,
          ),
        ])),
    ])
  );
}
const my = ue(hy, [["render", py]]),
  gy = Se({
    components: {
      IconShop: zc,
      IconLookbook: Ic,
      IconAbout: Lc,
      IconContact: Hc,
      IconCart: Rc,
      IconShell: my,
    },
    emits: ["dismiss", "shutdown"],
    setup(e, { emit: t }) {
      const n = J([
          { to: "shop", title: "Shop", component: "IconShop" },
          { to: "lookbook", title: "Lookbook", component: "IconLookbook" },
          { to: "about", title: "About", component: "IconAbout" },
          { to: "contact", title: "Contact", component: "IconContact" },
          { to: "cart", title: "Cart", component: "IconCart" },
          { to: "baesh", title: "Baesh", component: "IconShell" },
        ]),
        r = J(null),
        i = () => t("dismiss"),
        o = () => {
          (t("dismiss"), t("shutdown"));
        },
        s = (l) => {
          const u = l.key || l.keyCode;
          (u === "Escape" || u === "Esc" || u === 27) && i();
        },
        a = (l) => {
          r.value &&
            l.target instanceof HTMLElement &&
            !r.value.contains(l.target) &&
            i();
        };
      return (
        Ot(() => {
          setTimeout(() => {
            (window.addEventListener("click", a),
              window.addEventListener("keyup", s));
          }, 100);
        }),
        on(() => {
          (window.removeEventListener("click", a),
            window.removeEventListener("keyup", s));
        }),
        { links: n, root: r, dismiss: i, shutdown: o }
      );
    },
  }),
  yy = {
    ref: "root",
    class:
      "absolute flex bottom-[100%] bg-gray-300 border-t border-r border-gray-700",
  },
  by = { class: "leading-none py-1" };
function wy(e, t, n, r, i, o) {
  const s = re("BasedLink");
  return (
    F(),
    U(
      "div",
      yy,
      [
        t[4] ||
          (t[4] = _(
            "div",
            {
              class:
                "absolute bottom-0 left-0 pl-2 h-6 origin-bottom-left text-white uppercase tracking-wide whitespace-nowrap [transform:rotate(-90deg)_translateY(100%)] z-10 pointer-events-none",
            },
            [
              be(" Based "),
              _("span", { class: "text-xs" }, "Big Brain Edition"),
            ],
            -1,
          )),
        t[5] ||
          (t[5] = _(
            "div",
            {
              class:
                "w-6 bg-gray-500 [background:linear-gradient(#bdbdbd,_#48a39c)]",
            },
            null,
            -1,
          )),
        _("div", by, [
          (F(!0),
          U(
            pe,
            null,
            Je(
              e.links,
              (a) => (
                F(),
                de(
                  s,
                  {
                    key: a.title,
                    to: { name: a.to },
                    class:
                      "flex items-center px-2 py-1 hover:bg-based hover:text-white",
                    onClick: e.dismiss,
                  },
                  {
                    default: ce(() => [
                      (F(), de(su(a.component), { class: "w-8 mr-2" })),
                      be(" " + fe(a.title), 1),
                    ]),
                    _: 2,
                  },
                  1032,
                  ["to", "onClick"],
                )
              ),
            ),
            128,
          )),
          t[3] ||
            (t[3] = _(
              "div",
              { class: "bg-gray-500 w-full h-px my-1" },
              null,
              -1,
            )),
          oe(
            s,
            {
              to: { name: "credits" },
              class:
                "flex items-center px-2 py-1 text-sm hover:bg-based hover:text-white",
              onClick: e.dismiss,
            },
            {
              default: ce(() => [
                ...(t[1] ||
                  (t[1] = [
                    _("div", { class: "w-8 mr-2" }, null, -1),
                    be(" Credits ", -1),
                  ])),
              ]),
              _: 1,
            },
            8,
            ["onClick"],
          ),
          _(
            "button",
            {
              class:
                "flex items-center px-2 py-1 text-sm hover:bg-based hover:text-white",
              onClick:
                t[0] || (t[0] = (...a) => e.shutdown && e.shutdown(...a)),
            },
            [
              ...(t[2] ||
                (t[2] = [
                  _("div", { class: "w-8 mr-2" }, null, -1),
                  be(" Shut Down ", -1),
                ])),
            ],
          ),
        ]),
      ],
      512,
    )
  );
}
const ky = ue(gy, [["render", wy]]),
  Sy = Se({
    components: {
      BaseMarquee: Q0,
      IconPxCart: U0,
      IconPxClock: X0,
      TaskBarMenu: ky,
    },
    props: { cartCount: { type: Number, required: !0 } },
    emits: ["shutdown"],
    setup(e, { emit: t }) {
      const n = wc(),
        r = le(() => n.views),
        i = J(""),
        o = () => {
          const d = new Date();
          i.value = ki(d, "HH:mm:ss");
        };
      (o(), setInterval(o, 1e3));
      const { result: s } = Cs(Tc, { handle: "marquee" }),
        a = le(() => s.value?.pageByHandle.bodySummary || ""),
        l = J(!1);
      return {
        views: r,
        time: i,
        marqueeContent: a,
        menuVisible: l,
        menuShow: () => {
          l.value = !0;
        },
        menuHide: () => {
          l.value = !1;
        },
        onShutdown: () => {
          t("shutdown");
        },
      };
    },
  }),
  _y = { class: "w-full" },
  xy = {
    class: "w-full h-8 flex text-black border-t border-gray-700 bg-gray-bar",
  },
  My = { class: "hidden sm:flex" };
function Cy(e, t, n, r, i, o) {
  const s = re("TaskBarMenu"),
    a = re("BaseMarquee"),
    l = re("IconPxCart"),
    u = re("BasedLink"),
    c = re("IconPxClock");
  return (
    F(),
    U("div", _y, [
      e.menuVisible
        ? (F(),
          de(
            s,
            { key: 0, onDismiss: e.menuHide, onShutdown: e.onShutdown },
            null,
            8,
            ["onDismiss", "onShutdown"],
          ))
        : Ce("", !0),
      _("div", xy, [
        _(
          "button",
          {
            class:
              "uppercase flex h-full items-center px-2 border-r border-gray-500 hover:text-based hover:outline-hidden focus:text-based focus:outline-hidden",
            onClick: t[0] || (t[0] = (...f) => e.menuShow && e.menuShow(...f)),
          },
          " Menu ",
        ),
        oe(a, { content: e.marqueeContent }, null, 8, ["content"]),
        oe(
          u,
          {
            class:
              "flex h-full items-center px-2 border-l border-gray-500 hover:text-based hover:outline-hidden focus:text-based focus:outline-hidden",
            to: { name: "cart" },
          },
          {
            default: ce(() => [
              oe(l, { class: "h-4 mr-1" }),
              be(" " + fe(e.cartCount), 1),
            ]),
            _: 1,
          },
        ),
        oe(
          u,
          {
            class:
              "flex h-full items-center px-2 border-l border-gray-500 hover:text-based hover:outline-hidden focus:text-based focus:outline-hidden",
            to: { name: "ticktock" },
          },
          {
            default: ce(() => [
              oe(c, { class: "h-4 mr-1" }),
              _("span", My, fe(e.time), 1),
            ]),
            _: 1,
          },
        ),
      ]),
    ])
  );
}
const Ey = ue(Sy, [["render", Cy]]),
  Ty = Se({
    components: {
      DesktopIcon: Es,
      IconShop: zc,
      IconLookbook: Ic,
      IconAbout: Lc,
      IconContact: Hc,
      IconCart: Rc,
    },
    props: { cartCount: { type: Number, required: !0 } },
    emits: ["rightclick"],
    setup(e, { emit: t }) {
      const n = On(),
        r = an(),
        i = J(0);
      return (
        Ue(
          () => n.state.initialized,
          (l) => {
            l ? (i.value += 1) : (i.value = 0);
          },
        ),
        {
          afterEnter: () => {
            i.value += 1;
          },
          iconCount: i,
          onRightClick: (l) => {
            t("rightclick", sr(l));
          },
          openView: (l) => {
            r.push({ name: l });
          },
        }
      );
    },
  }),
  Oy = {
    key: 0,
    class:
      "absolute top-0 right-0 bg-danger text-white leading-none rounded-full w-5 h-5 text-xs flex justify-center items-center",
  };
function Dy(e, t, n, r, i, o) {
  const s = re("IconShop"),
    a = re("DesktopIcon"),
    l = re("IconLookbook"),
    u = re("IconAbout"),
    c = re("IconContact"),
    f = re("IconCart");
  return (
    F(),
    de(
      Lu,
      {
        name: "icon-fade",
        tag: "menu",
        class:
          "relative h-full w-full z-1 p-4 flex flex-col flex-wrap content-start m-0",
        onContextmenu: Yr(e.onRightClick, ["right", "self", "prevent"]),
        onAfterEnter: e.afterEnter,
      },
      {
        default: ce(() => [
          e.iconCount > 0
            ? (F(),
              de(
                a,
                { key: 0, class: "m-4", text: "Shop", to: { name: "shop" } },
                { default: ce(() => [oe(s, { class: "w-full" })]), _: 1 },
              ))
            : Ce("", !0),
          e.iconCount > 1
            ? (F(),
              de(
                a,
                {
                  key: 1,
                  class: "m-4",
                  text: "Lookbook",
                  to: { name: "lookbook" },
                },
                { default: ce(() => [oe(l, { class: "w-full" })]), _: 1 },
              ))
            : Ce("", !0),
          e.iconCount > 2
            ? (F(),
              de(
                a,
                { key: 2, class: "m-4", text: "About", to: { name: "about" } },
                { default: ce(() => [oe(u, { class: "w-full" })]), _: 1 },
              ))
            : Ce("", !0),
          e.iconCount > 3
            ? (F(),
              de(
                a,
                {
                  key: 3,
                  class: "m-4",
                  text: "Contact",
                  to: { name: "contact" },
                },
                { default: ce(() => [oe(c, { class: "w-full" })]), _: 1 },
              ))
            : Ce("", !0),
          e.iconCount > 4
            ? (F(),
              de(
                a,
                {
                  key: 4,
                  class: "m-4 relative",
                  text: "Cart",
                  to: { name: "cart" },
                },
                {
                  default: ce(() => [
                    oe(f, { class: "w-full" }),
                    e.cartCount
                      ? (F(), U("div", Oy, fe(e.cartCount), 1))
                      : Ce("", !0),
                  ]),
                  _: 1,
                },
              ))
            : Ce("", !0),
        ]),
        _: 1,
      },
      8,
      ["onContextmenu", "onAfterEnter"],
    )
  );
}
const Vy = ue(Ty, [["render", Dy]]),
  Ny = (e) => typeof e == "object" && e !== null && !Array.isArray(e);
function Fy(e, t) {
  return e.every((n) => n in t);
}
function $y(e) {
  const t = ["id"];
  return !(!Ny(e) || !Fy(t, e));
}
function Py() {
  try {
    const t = localStorage.getItem("cart") || "[]",
      n = JSON.parse(t);
    if (!$y(n)) throw "invalid";
    return n.id;
  } catch {
    return (localStorage.removeItem("cart"), "");
  }
}
function zy(e) {
  localStorage.setItem("cart", JSON.stringify({ id: e }));
}
const Iy = {
  components: {
    Bios: L0,
    DesktopMenu: N0,
    DesktopIcons: Vy,
    TaskBar: Ey,
    BounceImage: bo(() => Ao(() => import("./BounceImage-CGajJojP.js"), [])),
    ThreeSpace: bo(() => Ao(() => import("./ThreeSpace-gw9PDbBg.js"), [])),
  },
  setup() {
    const e = J(null),
      t = On(),
      n = Xe({ h: 0, w: 0 }),
      r = le(() => t.state.effects.shake),
      i = le(() => t.state.backgrounds.space),
      o = le(() => t.state.effects.mirror),
      s = le(() => t.state.backgrounds.bounce),
      a = le(() => bm(t.state.cart.lines)),
      l = () => {
        const { innerHeight: C, innerWidth: $ } = window,
          g = C * 0.01;
        ((n.h = C),
          (n.w = $),
          document.documentElement.style.setProperty("--vh", `${g}px`));
      },
      u = _0(l, 200);
    (Ot(async () => {
      (l(), window.addEventListener("resize", u));
      const C = await pm("all");
      t.commit.setProducts(C);
      const $ = Py();
      if ($) {
        const g = await mm($);
        t.commit.setCart(g);
      }
    }),
      Ue(() => t.state.cart.id, zy),
      on(() => {
        window.removeEventListener("resize", u);
      }));
    const c = J(!0),
      f = J(!1),
      d = le(() => !!t.state.products && f.value),
      v = async () => {
        (await Zt(), (c.value = !1));
      },
      y = () => t.commit.initialize();
    setTimeout(() => (f.value = !0), 2e3);
    const m = J(!1),
      x = J({ x: 0, y: 0 });
    return {
      backgroundBounce: s,
      biosShow: c,
      cartCount: a,
      effectMirror: o,
      effectShake: r,
      initialize: y,
      ready: d,
      menuActive: m,
      menuClose: () => (m.value = !1),
      menuProps: x,
      menuShow: (C) => {
        ((m.value = !0), (x.value = C));
      },
      shutdown: () => {
        t.commit.initialize(!1);
        const C = new Event("shutdown");
        window.dispatchEvent(C);
      },
      biosOnLoad: v,
      threeSpace: i,
      viewport: e,
      windowDimensions: n,
    };
  },
};
function Ly(e, t, n, r, i, o) {
  const s = re("Bios"),
    a = re("DesktopMenu"),
    l = re("ThreeSpace"),
    u = re("BounceImage"),
    c = re("DesktopIcons"),
    f = re("BasedViewport"),
    d = re("TaskBar");
  return (
    F(),
    U(
      pe,
      null,
      [
        oe(
          fs,
          { name: "fade", onAfterLeave: r.initialize },
          {
            default: ce(() => [
              r.biosShow
                ? (F(),
                  de(
                    s,
                    {
                      key: 0,
                      class: "fixed w-screen h-screen z-50",
                      loaded: r.ready,
                      onLoad: r.biosOnLoad,
                    },
                    null,
                    8,
                    ["loaded", "onLoad"],
                  ))
                : Ce("", !0),
            ]),
            _: 1,
          },
          8,
          ["onAfterLeave"],
        ),
        r.menuActive
          ? (F(),
            de(
              a,
              gt({ key: 0, class: "z-20" }, r.menuProps, {
                onDismiss: r.menuClose,
                onShutdown: r.shutdown,
              }),
              null,
              16,
              ["onDismiss", "onShutdown"],
            ))
          : Ce("", !0),
        _(
          "div",
          { class: qe(["h-full pb-8", { mirror: r.effectMirror }]) },
          [
            oe(
              f,
              {
                ref: "viewport",
                class: qe(["h-full relative z-10", { shake: r.effectShake }]),
                "transition-name": "zoom",
                "transition-duration": 250,
                "window-dimensions": r.windowDimensions,
              },
              {
                default: ce(() => [
                  r.threeSpace
                    ? (F(),
                      de(l, {
                        key: 0,
                        class: "absolute top-0 left-0 w-full h-full z-0",
                      }))
                    : Ce("", !0),
                  r.backgroundBounce
                    ? (F(),
                      de(u, {
                        key: 1,
                        class: "absolute top-0 left-0 w-full h-full z-0",
                      }))
                    : Ce("", !0),
                  oe(
                    c,
                    { "cart-count": r.cartCount, onRightclick: r.menuShow },
                    null,
                    8,
                    ["cart-count", "onRightclick"],
                  ),
                ]),
                _: 1,
              },
              8,
              ["class", "window-dimensions"],
            ),
          ],
          2,
        ),
        oe(
          d,
          {
            class: qe(["fixed bottom-0 z-40", { mirror: r.effectMirror }]),
            "cart-count": r.cartCount,
            onShutdown: r.shutdown,
          },
          null,
          8,
          ["class", "cart-count", "onShutdown"],
        ),
      ],
      64,
    )
  );
}
const Hy = ue(Iy, [
    ["render", Ly],
    ["__scopeId", "data-v-998020f6"],
  ]),
  Ry = () => {
    const e = Cm(G3, X3),
      t = Sm(),
      n = ph(Hy);
    return (
      n.use(e),
      n.use(t),
      n.provide(Ec, $r),
      n.use(Qh, { id: "G-MZN3RBDCBG", router: e, debug: !1 }),
      n.mount("#based"),
      n
    );
  };
let Jr = null;
const Ts = () => {
  ((document.body.className = ""),
    (Jr = Ry()),
    window.removeEventListener("click", Ts));
};
Ts();
window.addEventListener("shutdown", () => {
  ((document.body.className = "shutdown"),
    setTimeout(() => {
      Jr &&
        (Jr.unmount(),
        (Jr = null),
        (document.body.className = "sleeping"),
        window.addEventListener("click", Ts));
    }, 1e3));
});
export {
  ue as _,
  lt as a,
  ym as b,
  U as c,
  bm as d,
  Se as e,
  hc as f,
  wm as g,
  un as h,
  jt as i,
  Ot as j,
  re as k,
  de as l,
  _ as m,
  oe as n,
  F as o,
  ln as p,
  gt as q,
  J as r,
  Jn as s,
  Ri as t,
  On as u,
  le as v,
  ce as w,
  ss as x,
  Ue as y,
};
