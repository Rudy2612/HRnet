import Ce, { useState as Ae } from "react";
function je(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var ne = { exports: {} }, ee = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ve;
function ke() {
  if (ve) return ee;
  ve = 1;
  var t = Symbol.for("react.transitional.element"), S = Symbol.for("react.fragment");
  function h(d, y, s) {
    var T = null;
    if (s !== void 0 && (T = "" + s), y.key !== void 0 && (T = "" + y.key), "key" in y) {
      s = {};
      for (var f in y)
        f !== "key" && (s[f] = y[f]);
    } else s = y;
    return y = s.ref, {
      $$typeof: t,
      type: d,
      key: T,
      ref: y !== void 0 ? y : null,
      props: s
    };
  }
  return ee.Fragment = S, ee.jsx = h, ee.jsxs = h, ee;
}
var re = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ye;
function Ie() {
  return ye || (ye = 1, process.env.NODE_ENV !== "production" && (function() {
    function t(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === Q ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case x:
          return "Fragment";
        case M:
          return "Profiler";
        case k:
          return "StrictMode";
        case o:
          return "Suspense";
        case W:
          return "SuspenseList";
        case Z:
          return "Activity";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case $:
            return "Portal";
          case j:
            return (e.displayName || "Context") + ".Provider";
          case U:
            return (e._context.displayName || "Context") + ".Consumer";
          case A:
            var r = e.render;
            return e = e.displayName, e || (e = r.displayName || r.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case H:
            return r = e.displayName || null, r !== null ? r : t(e.type) || "Memo";
          case V:
            r = e._payload, e = e._init;
            try {
              return t(e(r));
            } catch {
            }
        }
      return null;
    }
    function S(e) {
      return "" + e;
    }
    function h(e) {
      try {
        S(e);
        var r = !1;
      } catch {
        r = !0;
      }
      if (r) {
        r = console;
        var a = r.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return a.call(
          r,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          i
        ), S(e);
      }
    }
    function d(e) {
      if (e === x) return "<>";
      if (typeof e == "object" && e !== null && e.$$typeof === V)
        return "<...>";
      try {
        var r = t(e);
        return r ? "<" + r + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function y() {
      var e = F.A;
      return e === null ? null : e.getOwner();
    }
    function s() {
      return Error("react-stack-top-frame");
    }
    function T(e) {
      if (J.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning) return !1;
      }
      return e.key !== void 0;
    }
    function f(e, r) {
      function a() {
        B || (B = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          r
        ));
      }
      a.isReactWarning = !0, Object.defineProperty(e, "key", {
        get: a,
        configurable: !0
      });
    }
    function P() {
      var e = t(this.type);
      return Y[e] || (Y[e] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), e = this.props.ref, e !== void 0 ? e : null;
    }
    function _(e, r, a, i, c, l, v, m) {
      return a = l.ref, e = {
        $$typeof: C,
        type: e,
        key: r,
        props: l,
        _owner: c
      }, (a !== void 0 ? a : null) !== null ? Object.defineProperty(e, "ref", {
        enumerable: !1,
        get: P
      }) : Object.defineProperty(e, "ref", { enumerable: !1, value: null }), e._store = {}, Object.defineProperty(e._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(e, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(e, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: v
      }), Object.defineProperty(e, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: m
      }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
    }
    function p(e, r, a, i, c, l, v, m) {
      var u = r.children;
      if (u !== void 0)
        if (i)
          if (K(u)) {
            for (i = 0; i < u.length; i++)
              R(u[i]);
            Object.freeze && Object.freeze(u);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else R(u);
      if (J.call(r, "key")) {
        u = t(e);
        var b = Object.keys(r).filter(function(I) {
          return I !== "key";
        });
        i = 0 < b.length ? "{key: someKey, " + b.join(": ..., ") + ": ...}" : "{key: someKey}", G[u + i] || (b = 0 < b.length ? "{" + b.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          i,
          u,
          b,
          u
        ), G[u + i] = !0);
      }
      if (u = null, a !== void 0 && (h(a), u = "" + a), T(r) && (h(r.key), u = "" + r.key), "key" in r) {
        a = {};
        for (var E in r)
          E !== "key" && (a[E] = r[E]);
      } else a = r;
      return u && f(
        a,
        typeof e == "function" ? e.displayName || e.name || "Unknown" : e
      ), _(
        e,
        u,
        l,
        c,
        y(),
        a,
        v,
        m
      );
    }
    function R(e) {
      typeof e == "object" && e !== null && e.$$typeof === C && e._store && (e._store.validated = 1);
    }
    var w = Ce, C = Symbol.for("react.transitional.element"), $ = Symbol.for("react.portal"), x = Symbol.for("react.fragment"), k = Symbol.for("react.strict_mode"), M = Symbol.for("react.profiler"), U = Symbol.for("react.consumer"), j = Symbol.for("react.context"), A = Symbol.for("react.forward_ref"), o = Symbol.for("react.suspense"), W = Symbol.for("react.suspense_list"), H = Symbol.for("react.memo"), V = Symbol.for("react.lazy"), Z = Symbol.for("react.activity"), Q = Symbol.for("react.client.reference"), F = w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, J = Object.prototype.hasOwnProperty, K = Array.isArray, N = console.createTask ? console.createTask : function() {
      return null;
    };
    w = {
      react_stack_bottom_frame: function(e) {
        return e();
      }
    };
    var B, Y = {}, q = w.react_stack_bottom_frame.bind(
      w,
      s
    )(), z = N(d(s)), G = {};
    re.Fragment = x, re.jsx = function(e, r, a, i, c) {
      var l = 1e4 > F.recentlyCreatedOwnerStacks++;
      return p(
        e,
        r,
        a,
        !1,
        i,
        c,
        l ? Error("react-stack-top-frame") : q,
        l ? N(d(e)) : z
      );
    }, re.jsxs = function(e, r, a, i, c) {
      var l = 1e4 > F.recentlyCreatedOwnerStacks++;
      return p(
        e,
        r,
        a,
        !0,
        i,
        c,
        l ? Error("react-stack-top-frame") : q,
        l ? N(d(e)) : z
      );
    };
  })()), re;
}
var me;
function $e() {
  return me || (me = 1, process.env.NODE_ENV === "production" ? ne.exports = ke() : ne.exports = Ie()), ne.exports;
}
var L = $e(), oe = { exports: {} }, ae = { exports: {} }, g = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var be;
function Me() {
  if (be) return g;
  be = 1;
  var t = typeof Symbol == "function" && Symbol.for, S = t ? Symbol.for("react.element") : 60103, h = t ? Symbol.for("react.portal") : 60106, d = t ? Symbol.for("react.fragment") : 60107, y = t ? Symbol.for("react.strict_mode") : 60108, s = t ? Symbol.for("react.profiler") : 60114, T = t ? Symbol.for("react.provider") : 60109, f = t ? Symbol.for("react.context") : 60110, P = t ? Symbol.for("react.async_mode") : 60111, _ = t ? Symbol.for("react.concurrent_mode") : 60111, p = t ? Symbol.for("react.forward_ref") : 60112, R = t ? Symbol.for("react.suspense") : 60113, w = t ? Symbol.for("react.suspense_list") : 60120, C = t ? Symbol.for("react.memo") : 60115, $ = t ? Symbol.for("react.lazy") : 60116, x = t ? Symbol.for("react.block") : 60121, k = t ? Symbol.for("react.fundamental") : 60117, M = t ? Symbol.for("react.responder") : 60118, U = t ? Symbol.for("react.scope") : 60119;
  function j(o) {
    if (typeof o == "object" && o !== null) {
      var W = o.$$typeof;
      switch (W) {
        case S:
          switch (o = o.type, o) {
            case P:
            case _:
            case d:
            case s:
            case y:
            case R:
              return o;
            default:
              switch (o = o && o.$$typeof, o) {
                case f:
                case p:
                case $:
                case C:
                case T:
                  return o;
                default:
                  return W;
              }
          }
        case h:
          return W;
      }
    }
  }
  function A(o) {
    return j(o) === _;
  }
  return g.AsyncMode = P, g.ConcurrentMode = _, g.ContextConsumer = f, g.ContextProvider = T, g.Element = S, g.ForwardRef = p, g.Fragment = d, g.Lazy = $, g.Memo = C, g.Portal = h, g.Profiler = s, g.StrictMode = y, g.Suspense = R, g.isAsyncMode = function(o) {
    return A(o) || j(o) === P;
  }, g.isConcurrentMode = A, g.isContextConsumer = function(o) {
    return j(o) === f;
  }, g.isContextProvider = function(o) {
    return j(o) === T;
  }, g.isElement = function(o) {
    return typeof o == "object" && o !== null && o.$$typeof === S;
  }, g.isForwardRef = function(o) {
    return j(o) === p;
  }, g.isFragment = function(o) {
    return j(o) === d;
  }, g.isLazy = function(o) {
    return j(o) === $;
  }, g.isMemo = function(o) {
    return j(o) === C;
  }, g.isPortal = function(o) {
    return j(o) === h;
  }, g.isProfiler = function(o) {
    return j(o) === s;
  }, g.isStrictMode = function(o) {
    return j(o) === y;
  }, g.isSuspense = function(o) {
    return j(o) === R;
  }, g.isValidElementType = function(o) {
    return typeof o == "string" || typeof o == "function" || o === d || o === _ || o === s || o === y || o === R || o === w || typeof o == "object" && o !== null && (o.$$typeof === $ || o.$$typeof === C || o.$$typeof === T || o.$$typeof === f || o.$$typeof === p || o.$$typeof === k || o.$$typeof === M || o.$$typeof === U || o.$$typeof === x);
  }, g.typeOf = j, g;
}
var O = {};
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ee;
function Ye() {
  return Ee || (Ee = 1, process.env.NODE_ENV !== "production" && (function() {
    var t = typeof Symbol == "function" && Symbol.for, S = t ? Symbol.for("react.element") : 60103, h = t ? Symbol.for("react.portal") : 60106, d = t ? Symbol.for("react.fragment") : 60107, y = t ? Symbol.for("react.strict_mode") : 60108, s = t ? Symbol.for("react.profiler") : 60114, T = t ? Symbol.for("react.provider") : 60109, f = t ? Symbol.for("react.context") : 60110, P = t ? Symbol.for("react.async_mode") : 60111, _ = t ? Symbol.for("react.concurrent_mode") : 60111, p = t ? Symbol.for("react.forward_ref") : 60112, R = t ? Symbol.for("react.suspense") : 60113, w = t ? Symbol.for("react.suspense_list") : 60120, C = t ? Symbol.for("react.memo") : 60115, $ = t ? Symbol.for("react.lazy") : 60116, x = t ? Symbol.for("react.block") : 60121, k = t ? Symbol.for("react.fundamental") : 60117, M = t ? Symbol.for("react.responder") : 60118, U = t ? Symbol.for("react.scope") : 60119;
    function j(n) {
      return typeof n == "string" || typeof n == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      n === d || n === _ || n === s || n === y || n === R || n === w || typeof n == "object" && n !== null && (n.$$typeof === $ || n.$$typeof === C || n.$$typeof === T || n.$$typeof === f || n.$$typeof === p || n.$$typeof === k || n.$$typeof === M || n.$$typeof === U || n.$$typeof === x);
    }
    function A(n) {
      if (typeof n == "object" && n !== null) {
        var D = n.$$typeof;
        switch (D) {
          case S:
            var te = n.type;
            switch (te) {
              case P:
              case _:
              case d:
              case s:
              case y:
              case R:
                return te;
              default:
                var pe = te && te.$$typeof;
                switch (pe) {
                  case f:
                  case p:
                  case $:
                  case C:
                  case T:
                    return pe;
                  default:
                    return D;
                }
            }
          case h:
            return D;
        }
      }
    }
    var o = P, W = _, H = f, V = T, Z = S, Q = p, F = d, J = $, K = C, N = h, B = s, Y = y, q = R, z = !1;
    function G(n) {
      return z || (z = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), e(n) || A(n) === P;
    }
    function e(n) {
      return A(n) === _;
    }
    function r(n) {
      return A(n) === f;
    }
    function a(n) {
      return A(n) === T;
    }
    function i(n) {
      return typeof n == "object" && n !== null && n.$$typeof === S;
    }
    function c(n) {
      return A(n) === p;
    }
    function l(n) {
      return A(n) === d;
    }
    function v(n) {
      return A(n) === $;
    }
    function m(n) {
      return A(n) === C;
    }
    function u(n) {
      return A(n) === h;
    }
    function b(n) {
      return A(n) === s;
    }
    function E(n) {
      return A(n) === y;
    }
    function I(n) {
      return A(n) === R;
    }
    O.AsyncMode = o, O.ConcurrentMode = W, O.ContextConsumer = H, O.ContextProvider = V, O.Element = Z, O.ForwardRef = Q, O.Fragment = F, O.Lazy = J, O.Memo = K, O.Portal = N, O.Profiler = B, O.StrictMode = Y, O.Suspense = q, O.isAsyncMode = G, O.isConcurrentMode = e, O.isContextConsumer = r, O.isContextProvider = a, O.isElement = i, O.isForwardRef = c, O.isFragment = l, O.isLazy = v, O.isMemo = m, O.isPortal = u, O.isProfiler = b, O.isStrictMode = E, O.isSuspense = I, O.isValidElementType = j, O.typeOf = A;
  })()), O;
}
var Te;
function xe() {
  return Te || (Te = 1, process.env.NODE_ENV === "production" ? ae.exports = Me() : ae.exports = Ye()), ae.exports;
}
/*
object-assign
(c) Sindre Sorhus
@license MIT
*/
var ie, he;
function Ne() {
  if (he) return ie;
  he = 1;
  var t = Object.getOwnPropertySymbols, S = Object.prototype.hasOwnProperty, h = Object.prototype.propertyIsEnumerable;
  function d(s) {
    if (s == null)
      throw new TypeError("Object.assign cannot be called with null or undefined");
    return Object(s);
  }
  function y() {
    try {
      if (!Object.assign)
        return !1;
      var s = new String("abc");
      if (s[5] = "de", Object.getOwnPropertyNames(s)[0] === "5")
        return !1;
      for (var T = {}, f = 0; f < 10; f++)
        T["_" + String.fromCharCode(f)] = f;
      var P = Object.getOwnPropertyNames(T).map(function(p) {
        return T[p];
      });
      if (P.join("") !== "0123456789")
        return !1;
      var _ = {};
      return "abcdefghijklmnopqrst".split("").forEach(function(p) {
        _[p] = p;
      }), Object.keys(Object.assign({}, _)).join("") === "abcdefghijklmnopqrst";
    } catch {
      return !1;
    }
  }
  return ie = y() ? Object.assign : function(s, T) {
    for (var f, P = d(s), _, p = 1; p < arguments.length; p++) {
      f = Object(arguments[p]);
      for (var R in f)
        S.call(f, R) && (P[R] = f[R]);
      if (t) {
        _ = t(f);
        for (var w = 0; w < _.length; w++)
          h.call(f, _[w]) && (P[_[w]] = f[_[w]]);
      }
    }
    return P;
  }, ie;
}
var se, _e;
function de() {
  if (_e) return se;
  _e = 1;
  var t = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return se = t, se;
}
var ce, Re;
function we() {
  return Re || (Re = 1, ce = Function.call.bind(Object.prototype.hasOwnProperty)), ce;
}
var ue, ge;
function qe() {
  if (ge) return ue;
  ge = 1;
  var t = function() {
  };
  if (process.env.NODE_ENV !== "production") {
    var S = /* @__PURE__ */ de(), h = {}, d = /* @__PURE__ */ we();
    t = function(s) {
      var T = "Warning: " + s;
      typeof console < "u" && console.error(T);
      try {
        throw new Error(T);
      } catch {
      }
    };
  }
  function y(s, T, f, P, _) {
    if (process.env.NODE_ENV !== "production") {
      for (var p in s)
        if (d(s, p)) {
          var R;
          try {
            if (typeof s[p] != "function") {
              var w = Error(
                (P || "React class") + ": " + f + " type `" + p + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof s[p] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`."
              );
              throw w.name = "Invariant Violation", w;
            }
            R = s[p](T, p, P, f, null, S);
          } catch ($) {
            R = $;
          }
          if (R && !(R instanceof Error) && t(
            (P || "React class") + ": type specification of " + f + " `" + p + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof R + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."
          ), R instanceof Error && !(R.message in h)) {
            h[R.message] = !0;
            var C = _ ? _() : "";
            t(
              "Failed " + f + " type: " + R.message + (C ?? "")
            );
          }
        }
    }
  }
  return y.resetWarningCache = function() {
    process.env.NODE_ENV !== "production" && (h = {});
  }, ue = y, ue;
}
var fe, Oe;
function De() {
  if (Oe) return fe;
  Oe = 1;
  var t = xe(), S = Ne(), h = /* @__PURE__ */ de(), d = /* @__PURE__ */ we(), y = /* @__PURE__ */ qe(), s = function() {
  };
  process.env.NODE_ENV !== "production" && (s = function(f) {
    var P = "Warning: " + f;
    typeof console < "u" && console.error(P);
    try {
      throw new Error(P);
    } catch {
    }
  });
  function T() {
    return null;
  }
  return fe = function(f, P) {
    var _ = typeof Symbol == "function" && Symbol.iterator, p = "@@iterator";
    function R(e) {
      var r = e && (_ && e[_] || e[p]);
      if (typeof r == "function")
        return r;
    }
    var w = "<<anonymous>>", C = {
      array: M("array"),
      bigint: M("bigint"),
      bool: M("boolean"),
      func: M("function"),
      number: M("number"),
      object: M("object"),
      string: M("string"),
      symbol: M("symbol"),
      any: U(),
      arrayOf: j,
      element: A(),
      elementType: o(),
      instanceOf: W,
      node: Q(),
      objectOf: V,
      oneOf: H,
      oneOfType: Z,
      shape: J,
      exact: K
    };
    function $(e, r) {
      return e === r ? e !== 0 || 1 / e === 1 / r : e !== e && r !== r;
    }
    function x(e, r) {
      this.message = e, this.data = r && typeof r == "object" ? r : {}, this.stack = "";
    }
    x.prototype = Error.prototype;
    function k(e) {
      if (process.env.NODE_ENV !== "production")
        var r = {}, a = 0;
      function i(l, v, m, u, b, E, I) {
        if (u = u || w, E = E || m, I !== h) {
          if (P) {
            var n = new Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types"
            );
            throw n.name = "Invariant Violation", n;
          } else if (process.env.NODE_ENV !== "production" && typeof console < "u") {
            var D = u + ":" + m;
            !r[D] && // Avoid spamming the console because they are often not actionable except for lib authors
            a < 3 && (s(
              "You are manually calling a React.PropTypes validation function for the `" + E + "` prop on `" + u + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."
            ), r[D] = !0, a++);
          }
        }
        return v[m] == null ? l ? v[m] === null ? new x("The " + b + " `" + E + "` is marked as required " + ("in `" + u + "`, but its value is `null`.")) : new x("The " + b + " `" + E + "` is marked as required in " + ("`" + u + "`, but its value is `undefined`.")) : null : e(v, m, u, b, E);
      }
      var c = i.bind(null, !1);
      return c.isRequired = i.bind(null, !0), c;
    }
    function M(e) {
      function r(a, i, c, l, v, m) {
        var u = a[i], b = Y(u);
        if (b !== e) {
          var E = q(u);
          return new x(
            "Invalid " + l + " `" + v + "` of type " + ("`" + E + "` supplied to `" + c + "`, expected ") + ("`" + e + "`."),
            { expectedType: e }
          );
        }
        return null;
      }
      return k(r);
    }
    function U() {
      return k(T);
    }
    function j(e) {
      function r(a, i, c, l, v) {
        if (typeof e != "function")
          return new x("Property `" + v + "` of component `" + c + "` has invalid PropType notation inside arrayOf.");
        var m = a[i];
        if (!Array.isArray(m)) {
          var u = Y(m);
          return new x("Invalid " + l + " `" + v + "` of type " + ("`" + u + "` supplied to `" + c + "`, expected an array."));
        }
        for (var b = 0; b < m.length; b++) {
          var E = e(m, b, c, l, v + "[" + b + "]", h);
          if (E instanceof Error)
            return E;
        }
        return null;
      }
      return k(r);
    }
    function A() {
      function e(r, a, i, c, l) {
        var v = r[a];
        if (!f(v)) {
          var m = Y(v);
          return new x("Invalid " + c + " `" + l + "` of type " + ("`" + m + "` supplied to `" + i + "`, expected a single ReactElement."));
        }
        return null;
      }
      return k(e);
    }
    function o() {
      function e(r, a, i, c, l) {
        var v = r[a];
        if (!t.isValidElementType(v)) {
          var m = Y(v);
          return new x("Invalid " + c + " `" + l + "` of type " + ("`" + m + "` supplied to `" + i + "`, expected a single ReactElement type."));
        }
        return null;
      }
      return k(e);
    }
    function W(e) {
      function r(a, i, c, l, v) {
        if (!(a[i] instanceof e)) {
          var m = e.name || w, u = G(a[i]);
          return new x("Invalid " + l + " `" + v + "` of type " + ("`" + u + "` supplied to `" + c + "`, expected ") + ("instance of `" + m + "`."));
        }
        return null;
      }
      return k(r);
    }
    function H(e) {
      if (!Array.isArray(e))
        return process.env.NODE_ENV !== "production" && (arguments.length > 1 ? s(
          "Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z])."
        ) : s("Invalid argument supplied to oneOf, expected an array.")), T;
      function r(a, i, c, l, v) {
        for (var m = a[i], u = 0; u < e.length; u++)
          if ($(m, e[u]))
            return null;
        var b = JSON.stringify(e, function(I, n) {
          var D = q(n);
          return D === "symbol" ? String(n) : n;
        });
        return new x("Invalid " + l + " `" + v + "` of value `" + String(m) + "` " + ("supplied to `" + c + "`, expected one of " + b + "."));
      }
      return k(r);
    }
    function V(e) {
      function r(a, i, c, l, v) {
        if (typeof e != "function")
          return new x("Property `" + v + "` of component `" + c + "` has invalid PropType notation inside objectOf.");
        var m = a[i], u = Y(m);
        if (u !== "object")
          return new x("Invalid " + l + " `" + v + "` of type " + ("`" + u + "` supplied to `" + c + "`, expected an object."));
        for (var b in m)
          if (d(m, b)) {
            var E = e(m, b, c, l, v + "." + b, h);
            if (E instanceof Error)
              return E;
          }
        return null;
      }
      return k(r);
    }
    function Z(e) {
      if (!Array.isArray(e))
        return process.env.NODE_ENV !== "production" && s("Invalid argument supplied to oneOfType, expected an instance of array."), T;
      for (var r = 0; r < e.length; r++) {
        var a = e[r];
        if (typeof a != "function")
          return s(
            "Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + z(a) + " at index " + r + "."
          ), T;
      }
      function i(c, l, v, m, u) {
        for (var b = [], E = 0; E < e.length; E++) {
          var I = e[E], n = I(c, l, v, m, u, h);
          if (n == null)
            return null;
          n.data && d(n.data, "expectedType") && b.push(n.data.expectedType);
        }
        var D = b.length > 0 ? ", expected one of type [" + b.join(", ") + "]" : "";
        return new x("Invalid " + m + " `" + u + "` supplied to " + ("`" + v + "`" + D + "."));
      }
      return k(i);
    }
    function Q() {
      function e(r, a, i, c, l) {
        return N(r[a]) ? null : new x("Invalid " + c + " `" + l + "` supplied to " + ("`" + i + "`, expected a ReactNode."));
      }
      return k(e);
    }
    function F(e, r, a, i, c) {
      return new x(
        (e || "React class") + ": " + r + " type `" + a + "." + i + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + c + "`."
      );
    }
    function J(e) {
      function r(a, i, c, l, v) {
        var m = a[i], u = Y(m);
        if (u !== "object")
          return new x("Invalid " + l + " `" + v + "` of type `" + u + "` " + ("supplied to `" + c + "`, expected `object`."));
        for (var b in e) {
          var E = e[b];
          if (typeof E != "function")
            return F(c, l, v, b, q(E));
          var I = E(m, b, c, l, v + "." + b, h);
          if (I)
            return I;
        }
        return null;
      }
      return k(r);
    }
    function K(e) {
      function r(a, i, c, l, v) {
        var m = a[i], u = Y(m);
        if (u !== "object")
          return new x("Invalid " + l + " `" + v + "` of type `" + u + "` " + ("supplied to `" + c + "`, expected `object`."));
        var b = S({}, a[i], e);
        for (var E in b) {
          var I = e[E];
          if (d(e, E) && typeof I != "function")
            return F(c, l, v, E, q(I));
          if (!I)
            return new x(
              "Invalid " + l + " `" + v + "` key `" + E + "` supplied to `" + c + "`.\nBad object: " + JSON.stringify(a[i], null, "  ") + `
Valid keys: ` + JSON.stringify(Object.keys(e), null, "  ")
            );
          var n = I(m, E, c, l, v + "." + E, h);
          if (n)
            return n;
        }
        return null;
      }
      return k(r);
    }
    function N(e) {
      switch (typeof e) {
        case "number":
        case "string":
        case "undefined":
          return !0;
        case "boolean":
          return !e;
        case "object":
          if (Array.isArray(e))
            return e.every(N);
          if (e === null || f(e))
            return !0;
          var r = R(e);
          if (r) {
            var a = r.call(e), i;
            if (r !== e.entries) {
              for (; !(i = a.next()).done; )
                if (!N(i.value))
                  return !1;
            } else
              for (; !(i = a.next()).done; ) {
                var c = i.value;
                if (c && !N(c[1]))
                  return !1;
              }
          } else
            return !1;
          return !0;
        default:
          return !1;
      }
    }
    function B(e, r) {
      return e === "symbol" ? !0 : r ? r["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && r instanceof Symbol : !1;
    }
    function Y(e) {
      var r = typeof e;
      return Array.isArray(e) ? "array" : e instanceof RegExp ? "object" : B(r, e) ? "symbol" : r;
    }
    function q(e) {
      if (typeof e > "u" || e === null)
        return "" + e;
      var r = Y(e);
      if (r === "object") {
        if (e instanceof Date)
          return "date";
        if (e instanceof RegExp)
          return "regexp";
      }
      return r;
    }
    function z(e) {
      var r = q(e);
      switch (r) {
        case "array":
        case "object":
          return "an " + r;
        case "boolean":
        case "date":
        case "regexp":
          return "a " + r;
        default:
          return r;
      }
    }
    function G(e) {
      return !e.constructor || !e.constructor.name ? w : e.constructor.name;
    }
    return C.checkPropTypes = y, C.resetWarningCache = y.resetWarningCache, C.PropTypes = C, C;
  }, fe;
}
var le, Se;
function We() {
  if (Se) return le;
  Se = 1;
  var t = /* @__PURE__ */ de();
  function S() {
  }
  function h() {
  }
  return h.resetWarningCache = S, le = function() {
    function d(T, f, P, _, p, R) {
      if (R !== t) {
        var w = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw w.name = "Invariant Violation", w;
      }
    }
    d.isRequired = d;
    function y() {
      return d;
    }
    var s = {
      array: d,
      bigint: d,
      bool: d,
      func: d,
      number: d,
      object: d,
      string: d,
      symbol: d,
      any: d,
      arrayOf: y,
      element: d,
      elementType: d,
      instanceOf: y,
      node: d,
      objectOf: y,
      oneOf: y,
      oneOfType: y,
      shape: y,
      exact: y,
      checkPropTypes: h,
      resetWarningCache: S
    };
    return s.PropTypes = s, s;
  }, le;
}
var Pe;
function Fe() {
  if (Pe) return oe.exports;
  if (Pe = 1, process.env.NODE_ENV !== "production") {
    var t = xe(), S = !0;
    oe.exports = /* @__PURE__ */ De()(t.isElement, S);
  } else
    oe.exports = /* @__PURE__ */ We()();
  return oe.exports;
}
var Le = /* @__PURE__ */ Fe();
const X = /* @__PURE__ */ je(Le);
function Ue({ label: t, id: S, value: h = "", onChange: d, options: y, fullWidth: s = !1 }) {
  let [T, f] = Ae(!1);
  const P = (p) => {
    d(S, p), f(!T);
  }, _ = y.find((p) => p.value === h);
  return /* @__PURE__ */ L.jsxs("div", { className: "select-wrap", children: [
    /* @__PURE__ */ L.jsx("label", { htmlFor: S, children: t }),
    /* @__PURE__ */ L.jsxs("div", { className: `select ${s && "select-full"}`, id: S, value: h, onClick: () => f(!T), children: [
      /* @__PURE__ */ L.jsx("span", { children: _ ? _.label : "" }),
      /* @__PURE__ */ L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", children: /* @__PURE__ */ L.jsx("path", { d: "M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" }) })
    ] }),
    T && /* @__PURE__ */ L.jsx("div", { className: "select-dropdown", children: y.map((p) => /* @__PURE__ */ L.jsx("div", { className: "select-option", onClick: () => P(p.value), children: p.label }, p.value)) })
  ] });
}
Ue.propTypes = {
  id: X.string,
  label: X.string,
  onChange: X.func,
  options: X.shape({
    map: X.func
  }),
  value: X.string
};
export {
  Ue as default
};
