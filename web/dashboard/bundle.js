var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// deno:https://esm.sh/react@18.3.1/denonext/react.mjs
var react_exports = {};
__export(react_exports, {
  Children: () => le,
  Component: () => ae,
  Fragment: () => pe,
  Profiler: () => ye,
  PureComponent: () => de,
  StrictMode: () => _e,
  Suspense: () => me,
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => he,
  act: () => ve,
  cloneElement: () => Se,
  createContext: () => Ee,
  createElement: () => Re,
  createFactory: () => Ce,
  createRef: () => ke,
  default: () => We,
  forwardRef: () => we,
  isValidElement: () => be,
  lazy: () => $e,
  memo: () => je,
  startTransition: () => xe,
  unstable_act: () => Oe,
  useCallback: () => Ie,
  useContext: () => ge,
  useDebugValue: () => Pe,
  useDeferredValue: () => Te,
  useEffect: () => De,
  useId: () => Ve,
  useImperativeHandle: () => Le,
  useInsertionEffect: () => Ne,
  useLayoutEffect: () => Fe,
  useMemo: () => Ue,
  useReducer: () => qe,
  useRef: () => Ae,
  useState: () => Me,
  useSyncExternalStore: () => ze,
  useTransition: () => Be,
  version: () => He
});
var U = Object.create;
var k = Object.defineProperty;
var q = Object.getOwnPropertyDescriptor;
var A = Object.getOwnPropertyNames;
var M = Object.getPrototypeOf;
var z = Object.prototype.hasOwnProperty;
var w = (e, t) => () => (t || e((t = {
  exports: {}
}).exports, t), t.exports);
var B = (e, t, n2, u2) => {
  if (t && typeof t == "object" || typeof t == "function") for (let o of A(t)) !z.call(e, o) && o !== n2 && k(e, o, {
    get: () => t[o],
    enumerable: !(u2 = q(t, o)) || u2.enumerable
  });
  return e;
};
var H = (e, t, n2) => (n2 = e != null ? U(M(e)) : {}, B(1 ? k(n2, "default", {
  value: e,
  enumerable: true
}) : n2, e));
var L = w((r) => {
  "use strict";
  var y2 = Symbol.for("react.element"), W = Symbol.for("react.portal"), Y = Symbol.for("react.fragment"), G = Symbol.for("react.strict_mode"), J = Symbol.for("react.profiler"), K2 = Symbol.for("react.provider"), Q = Symbol.for("react.context"), X2 = Symbol.for("react.forward_ref"), Z2 = Symbol.for("react.suspense"), ee2 = Symbol.for("react.memo"), te = Symbol.for("react.lazy"), b = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = b && e[b] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var x3 = {
    isMounted: function() {
      return false;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, O2 = Object.assign, I = {};
  function p(e, t, n2) {
    this.props = e, this.context = t, this.refs = I, this.updater = n2 || x3;
  }
  p.prototype.isReactComponent = {};
  p.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState");
  };
  p.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate");
  };
  function g2() {
  }
  g2.prototype = p.prototype;
  function S2(e, t, n2) {
    this.props = e, this.context = t, this.refs = I, this.updater = n2 || x3;
  }
  var E2 = S2.prototype = new g2();
  E2.constructor = S2;
  O2(E2, p.prototype);
  E2.isPureReactComponent = true;
  var $2 = Array.isArray, P = Object.prototype.hasOwnProperty, R2 = {
    current: null
  }, T = {
    key: true,
    ref: true,
    __self: true,
    __source: true
  };
  function D2(e, t, n2) {
    var u2, o = {}, s = null, f2 = null;
    if (t != null) for (u2 in t.ref !== void 0 && (f2 = t.ref), t.key !== void 0 && (s = "" + t.key), t) P.call(t, u2) && !T.hasOwnProperty(u2) && (o[u2] = t[u2]);
    var i = arguments.length - 2;
    if (i === 1) o.children = n2;
    else if (1 < i) {
      for (var c2 = Array(i), a = 0; a < i; a++) c2[a] = arguments[a + 2];
      o.children = c2;
    }
    if (e && e.defaultProps) for (u2 in i = e.defaultProps, i) o[u2] === void 0 && (o[u2] = i[u2]);
    return {
      $$typeof: y2,
      type: e,
      key: s,
      ref: f2,
      props: o,
      _owner: R2.current
    };
  }
  function ne2(e, t) {
    return {
      $$typeof: y2,
      type: e.type,
      key: t,
      ref: e.ref,
      props: e.props,
      _owner: e._owner
    };
  }
  function C(e) {
    return typeof e == "object" && e !== null && e.$$typeof === y2;
  }
  function oe2(e) {
    var t = {
      "=": "=0",
      ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n2) {
      return t[n2];
    });
  }
  var j = /\/+/g;
  function v(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? oe2("" + e.key) : t.toString(36);
  }
  function _2(e, t, n2, u2, o) {
    var s = typeof e;
    (s === "undefined" || s === "boolean") && (e = null);
    var f2 = false;
    if (e === null) f2 = true;
    else switch (s) {
      case "string":
      case "number":
        f2 = true;
        break;
      case "object":
        switch (e.$$typeof) {
          case y2:
          case W:
            f2 = true;
        }
    }
    if (f2) return f2 = e, o = o(f2), e = u2 === "" ? "." + v(f2, 0) : u2, $2(o) ? (n2 = "", e != null && (n2 = e.replace(j, "$&/") + "/"), _2(o, t, n2, "", function(a) {
      return a;
    })) : o != null && (C(o) && (o = ne2(o, n2 + (!o.key || f2 && f2.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + e)), t.push(o)), 1;
    if (f2 = 0, u2 = u2 === "" ? "." : u2 + ":", $2(e)) for (var i = 0; i < e.length; i++) {
      s = e[i];
      var c2 = u2 + v(s, i);
      f2 += _2(s, t, n2, c2, o);
    }
    else if (c2 = re(e), typeof c2 == "function") for (e = c2.call(e), i = 0; !(s = e.next()).done; ) s = s.value, c2 = u2 + v(s, i++), f2 += _2(s, t, n2, c2, o);
    else if (s === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return f2;
  }
  function d2(e, t, n2) {
    if (e == null) return e;
    var u2 = [], o = 0;
    return _2(e, u2, "", "", function(s) {
      return t.call(n2, s, o++);
    }), u2;
  }
  function ue2(e) {
    if (e._status === -1) {
      var t = e._result;
      t = t(), t.then(function(n2) {
        (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n2);
      }, function(n2) {
        (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n2);
      }), e._status === -1 && (e._status = 0, e._result = t);
    }
    if (e._status === 1) return e._result.default;
    throw e._result;
  }
  var l2 = {
    current: null
  }, m2 = {
    transition: null
  }, ce2 = {
    ReactCurrentDispatcher: l2,
    ReactCurrentBatchConfig: m2,
    ReactCurrentOwner: R2
  };
  function V2() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  r.Children = {
    map: d2,
    forEach: function(e, t, n2) {
      d2(e, function() {
        t.apply(this, arguments);
      }, n2);
    },
    count: function(e) {
      var t = 0;
      return d2(e, function() {
        t++;
      }), t;
    },
    toArray: function(e) {
      return d2(e, function(t) {
        return t;
      }) || [];
    },
    only: function(e) {
      if (!C(e)) throw Error("React.Children.only expected to receive a single React element child.");
      return e;
    }
  };
  r.Component = p;
  r.Fragment = Y;
  r.Profiler = J;
  r.PureComponent = S2;
  r.StrictMode = G;
  r.Suspense = Z2;
  r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ce2;
  r.act = V2;
  r.cloneElement = function(e, t, n2) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var u2 = O2({}, e.props), o = e.key, s = e.ref, f2 = e._owner;
    if (t != null) {
      if (t.ref !== void 0 && (s = t.ref, f2 = R2.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var i = e.type.defaultProps;
      for (c2 in t) P.call(t, c2) && !T.hasOwnProperty(c2) && (u2[c2] = t[c2] === void 0 && i !== void 0 ? i[c2] : t[c2]);
    }
    var c2 = arguments.length - 2;
    if (c2 === 1) u2.children = n2;
    else if (1 < c2) {
      i = Array(c2);
      for (var a = 0; a < c2; a++) i[a] = arguments[a + 2];
      u2.children = i;
    }
    return {
      $$typeof: y2,
      type: e.type,
      key: o,
      ref: s,
      props: u2,
      _owner: f2
    };
  };
  r.createContext = function(e) {
    return e = {
      $$typeof: Q,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null
    }, e.Provider = {
      $$typeof: K2,
      _context: e
    }, e.Consumer = e;
  };
  r.createElement = D2;
  r.createFactory = function(e) {
    var t = D2.bind(null, e);
    return t.type = e, t;
  };
  r.createRef = function() {
    return {
      current: null
    };
  };
  r.forwardRef = function(e) {
    return {
      $$typeof: X2,
      render: e
    };
  };
  r.isValidElement = C;
  r.lazy = function(e) {
    return {
      $$typeof: te,
      _payload: {
        _status: -1,
        _result: e
      },
      _init: ue2
    };
  };
  r.memo = function(e, t) {
    return {
      $$typeof: ee2,
      type: e,
      compare: t === void 0 ? null : t
    };
  };
  r.startTransition = function(e) {
    var t = m2.transition;
    m2.transition = {};
    try {
      e();
    } finally {
      m2.transition = t;
    }
  };
  r.unstable_act = V2;
  r.useCallback = function(e, t) {
    return l2.current.useCallback(e, t);
  };
  r.useContext = function(e) {
    return l2.current.useContext(e);
  };
  r.useDebugValue = function() {
  };
  r.useDeferredValue = function(e) {
    return l2.current.useDeferredValue(e);
  };
  r.useEffect = function(e, t) {
    return l2.current.useEffect(e, t);
  };
  r.useId = function() {
    return l2.current.useId();
  };
  r.useImperativeHandle = function(e, t, n2) {
    return l2.current.useImperativeHandle(e, t, n2);
  };
  r.useInsertionEffect = function(e, t) {
    return l2.current.useInsertionEffect(e, t);
  };
  r.useLayoutEffect = function(e, t) {
    return l2.current.useLayoutEffect(e, t);
  };
  r.useMemo = function(e, t) {
    return l2.current.useMemo(e, t);
  };
  r.useReducer = function(e, t, n2) {
    return l2.current.useReducer(e, t, n2);
  };
  r.useRef = function(e) {
    return l2.current.useRef(e);
  };
  r.useState = function(e) {
    return l2.current.useState(e);
  };
  r.useSyncExternalStore = function(e, t, n2) {
    return l2.current.useSyncExternalStore(e, t, n2);
  };
  r.useTransition = function() {
    return l2.current.useTransition();
  };
  r.version = "18.3.1";
});
var F = w((fe2, N) => {
  "use strict";
  N.exports = L();
});
var h = H(F());
var { Children: le, Component: ae, Fragment: pe, Profiler: ye, PureComponent: de, StrictMode: _e, Suspense: me, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: he, act: ve, cloneElement: Se, createContext: Ee, createElement: Re, createFactory: Ce, createRef: ke, forwardRef: we, isValidElement: be, lazy: $e, memo: je, startTransition: xe, unstable_act: Oe, useCallback: Ie, useContext: ge, useDebugValue: Pe, useDeferredValue: Te, useEffect: De, useId: Ve, useImperativeHandle: Le, useInsertionEffect: Ne, useLayoutEffect: Fe, useMemo: Ue, useReducer: qe, useRef: Ae, useState: Me, useSyncExternalStore: ze, useTransition: Be, version: He } = h;
var We = h.default ?? h;

// deno:https://esm.sh/react-dom@18.3.1/denonext/react-dom.mjs
var react_dom_exports = {};
__export(react_dom_exports, {
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => Pf,
  createPortal: () => Lf,
  createRoot: () => Tf,
  default: () => Af,
  findDOMNode: () => Mf,
  flushSync: () => Df,
  hydrate: () => Of,
  hydrateRoot: () => Rf,
  render: () => Ff,
  unmountComponentAtNode: () => If,
  unstable_batchedUpdates: () => jf,
  unstable_renderSubtreeIntoContainer: () => Uf,
  version: () => Vf
});

// deno:https://esm.sh/scheduler@0.23.2?target=denonext
var scheduler_0_23_exports = {};
__export(scheduler_0_23_exports, {
  default: () => Ie2,
  unstable_IdlePriority: () => ae2,
  unstable_ImmediatePriority: () => oe,
  unstable_LowPriority: () => se,
  unstable_NormalPriority: () => ce,
  unstable_Profiling: () => fe,
  unstable_UserBlockingPriority: () => be2,
  unstable_cancelCallback: () => _e2,
  unstable_continueExecution: () => pe2,
  unstable_forceFrameRate: () => ve2,
  unstable_getCurrentPriorityLevel: () => de2,
  unstable_getFirstCallbackNode: () => ye2,
  unstable_next: () => me2,
  unstable_now: () => ue,
  unstable_pauseExecution: () => ge2,
  unstable_requestPaint: () => he2,
  unstable_runWithPriority: () => ke2,
  unstable_scheduleCallback: () => Pe2,
  unstable_shouldYield: () => we2,
  unstable_wrapCallback: () => xe2
});

// deno:https://esm.sh/scheduler@0.23.2/denonext/scheduler.mjs
var __setImmediate$ = (cb, ...args) => ({
  $t: setTimeout(cb, 0, ...args),
  [Symbol.dispose]() {
    clearTimeout(this.t);
  }
});
var V = Object.create;
var B2 = Object.defineProperty;
var U2 = Object.getOwnPropertyDescriptor;
var X = Object.getOwnPropertyNames;
var Z = Object.getPrototypeOf;
var $ = Object.prototype.hasOwnProperty;
var D = (e, n2) => () => (n2 || e((n2 = {
  exports: {}
}).exports, n2), n2.exports);
var ee = (e, n2, t, l2) => {
  if (n2 && typeof n2 == "object" || typeof n2 == "function") for (let i of X(n2)) !$.call(e, i) && i !== t && B2(e, i, {
    get: () => n2[i],
    enumerable: !(l2 = U2(n2, i)) || l2.enumerable
  });
  return e;
};
var ne = (e, n2, t) => (t = e != null ? V(Z(e)) : {}, ee(n2 || !e || !e.__esModule ? B2(t, "default", {
  value: e,
  enumerable: true
}) : t, e));
var K = D((r) => {
  "use strict";
  function L2(e, n2) {
    var t = e.length;
    e.push(n2);
    e: for (; 0 < t; ) {
      var l2 = t - 1 >>> 1, i = e[l2];
      if (0 < g2(i, n2)) e[l2] = n2, e[t] = i, t = l2;
      else break e;
    }
  }
  function o(e) {
    return e.length === 0 ? null : e[0];
  }
  function k2(e) {
    if (e.length === 0) return null;
    var n2 = e[0], t = e.pop();
    if (t !== n2) {
      e[0] = t;
      e: for (var l2 = 0, i = e.length, y2 = i >>> 1; l2 < y2; ) {
        var f2 = 2 * (l2 + 1) - 1, I = e[f2], b = f2 + 1, m2 = e[b];
        if (0 > g2(I, t)) b < i && 0 > g2(m2, I) ? (e[l2] = m2, e[b] = t, l2 = b) : (e[l2] = I, e[f2] = t, l2 = f2);
        else if (b < i && 0 > g2(m2, t)) e[l2] = m2, e[b] = t, l2 = b;
        else break e;
      }
    }
    return n2;
  }
  function g2(e, n2) {
    var t = e.sortIndex - n2.sortIndex;
    return t !== 0 ? t : e.id - n2.id;
  }
  typeof performance == "object" && typeof performance.now == "function" ? (q2 = performance, r.unstable_now = function() {
    return q2.now();
  }) : (C = Date, O2 = C.now(), r.unstable_now = function() {
    return C.now() - O2;
  });
  var q2, C, O2, s = [], c2 = [], te = 1, a = null, u2 = 3, P = false, _2 = false, v = false, z2 = typeof setTimeout == "function" ? setTimeout : null, A2 = typeof clearTimeout == "function" ? clearTimeout : null, W = typeof __setImmediate$ < "u" ? __setImmediate$ : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function N(e) {
    for (var n2 = o(c2); n2 !== null; ) {
      if (n2.callback === null) k2(c2);
      else if (n2.startTime <= e) k2(c2), n2.sortIndex = n2.expirationTime, L2(s, n2);
      else break;
      n2 = o(c2);
    }
  }
  function j(e) {
    if (v = false, N(e), !_2) if (o(s) !== null) _2 = true, M2(F2);
    else {
      var n2 = o(c2);
      n2 !== null && R2(j, n2.startTime - e);
    }
  }
  function F2(e, n2) {
    _2 = false, v && (v = false, A2(d2), d2 = -1), P = true;
    var t = u2;
    try {
      for (N(n2), a = o(s); a !== null && (!(a.expirationTime > n2) || e && !J()); ) {
        var l2 = a.callback;
        if (typeof l2 == "function") {
          a.callback = null, u2 = a.priorityLevel;
          var i = l2(a.expirationTime <= n2);
          n2 = r.unstable_now(), typeof i == "function" ? a.callback = i : a === o(s) && k2(s), N(n2);
        } else k2(s);
        a = o(s);
      }
      if (a !== null) var y2 = true;
      else {
        var f2 = o(c2);
        f2 !== null && R2(j, f2.startTime - n2), y2 = false;
      }
      return y2;
    } finally {
      a = null, u2 = t, P = false;
    }
  }
  var w2 = false, h3 = null, d2 = -1, G = 5, H2 = -1;
  function J() {
    return !(r.unstable_now() - H2 < G);
  }
  function E2() {
    if (h3 !== null) {
      var e = r.unstable_now();
      H2 = e;
      var n2 = true;
      try {
        n2 = h3(true, e);
      } finally {
        n2 ? p() : (w2 = false, h3 = null);
      }
    } else w2 = false;
  }
  var p;
  typeof W == "function" ? p = function() {
    W(E2);
  } : typeof MessageChannel < "u" ? (T = new MessageChannel(), Y = T.port2, T.port1.onmessage = E2, p = function() {
    Y.postMessage(null);
  }) : p = function() {
    z2(E2, 0);
  };
  var T, Y;
  function M2(e) {
    h3 = e, w2 || (w2 = true, p());
  }
  function R2(e, n2) {
    d2 = z2(function() {
      e(r.unstable_now());
    }, n2);
  }
  r.unstable_IdlePriority = 5;
  r.unstable_ImmediatePriority = 1;
  r.unstable_LowPriority = 4;
  r.unstable_NormalPriority = 3;
  r.unstable_Profiling = null;
  r.unstable_UserBlockingPriority = 2;
  r.unstable_cancelCallback = function(e) {
    e.callback = null;
  };
  r.unstable_continueExecution = function() {
    _2 || P || (_2 = true, M2(F2));
  };
  r.unstable_forceFrameRate = function(e) {
    0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : G = 0 < e ? Math.floor(1e3 / e) : 5;
  };
  r.unstable_getCurrentPriorityLevel = function() {
    return u2;
  };
  r.unstable_getFirstCallbackNode = function() {
    return o(s);
  };
  r.unstable_next = function(e) {
    switch (u2) {
      case 1:
      case 2:
      case 3:
        var n2 = 3;
        break;
      default:
        n2 = u2;
    }
    var t = u2;
    u2 = n2;
    try {
      return e();
    } finally {
      u2 = t;
    }
  };
  r.unstable_pauseExecution = function() {
  };
  r.unstable_requestPaint = function() {
  };
  r.unstable_runWithPriority = function(e, n2) {
    switch (e) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e = 3;
    }
    var t = u2;
    u2 = e;
    try {
      return n2();
    } finally {
      u2 = t;
    }
  };
  r.unstable_scheduleCallback = function(e, n2, t) {
    var l2 = r.unstable_now();
    switch (typeof t == "object" && t !== null ? (t = t.delay, t = typeof t == "number" && 0 < t ? l2 + t : l2) : t = l2, e) {
      case 1:
        var i = -1;
        break;
      case 2:
        i = 250;
        break;
      case 5:
        i = 1073741823;
        break;
      case 4:
        i = 1e4;
        break;
      default:
        i = 5e3;
    }
    return i = t + i, e = {
      id: te++,
      callback: n2,
      priorityLevel: e,
      startTime: t,
      expirationTime: i,
      sortIndex: -1
    }, t > l2 ? (e.sortIndex = t, L2(c2, e), o(s) === null && e === o(c2) && (v ? (A2(d2), d2 = -1) : v = true, R2(j, t - l2))) : (e.sortIndex = i, L2(s, e), _2 || P || (_2 = true, M2(F2))), e;
  };
  r.unstable_shouldYield = J;
  r.unstable_wrapCallback = function(e) {
    var n2 = u2;
    return function() {
      var t = u2;
      u2 = n2;
      try {
        return e.apply(this, arguments);
      } finally {
        u2 = t;
      }
    };
  };
});
var S = D((ie, Q) => {
  "use strict";
  Q.exports = K();
});
var x = ne(S());
var { unstable_now: ue, unstable_IdlePriority: ae2, unstable_ImmediatePriority: oe, unstable_LowPriority: se, unstable_NormalPriority: ce, unstable_Profiling: fe, unstable_UserBlockingPriority: be2, unstable_cancelCallback: _e2, unstable_continueExecution: pe2, unstable_forceFrameRate: ve2, unstable_getCurrentPriorityLevel: de2, unstable_getFirstCallbackNode: ye2, unstable_next: me2, unstable_pauseExecution: ge2, unstable_requestPaint: he2, unstable_runWithPriority: ke2, unstable_scheduleCallback: Pe2, unstable_shouldYield: we2, unstable_wrapCallback: xe2 } = x;
var Ie2 = x.default ?? x;

// deno:https://esm.sh/react-dom@18.3.1/denonext/react-dom.mjs
var require2 = (n2) => {
  const e = (m2) => typeof m2.default < "u" ? m2.default : m2, c2 = (m2) => Object.assign({
    __esModule: true
  }, m2);
  switch (n2) {
    case "react":
      return e(react_exports);
    case "scheduler":
      return e(scheduler_0_23_exports);
    default:
      console.error('module "' + n2 + '" not found');
      return null;
  }
};
var va = Object.create;
var lu = Object.defineProperty;
var ya = Object.getOwnPropertyDescriptor;
var ga = Object.getOwnPropertyNames;
var wa = Object.getPrototypeOf;
var Sa = Object.prototype.hasOwnProperty;
var iu = ((e) => typeof require2 < "u" ? require2 : typeof Proxy < "u" ? new Proxy(e, {
  get: (n2, t) => (typeof require2 < "u" ? require2 : n2)[t]
}) : e)(function(e) {
  if (typeof require2 < "u") return require2.apply(this, arguments);
  throw Error('Dynamic require of "' + e + '" is not supported');
});
var uu = (e, n2) => () => (n2 || e((n2 = {
  exports: {}
}).exports, n2), n2.exports);
var ka = (e, n2, t, r) => {
  if (n2 && typeof n2 == "object" || typeof n2 == "function") for (let l2 of ga(n2)) !Sa.call(e, l2) && l2 !== t && lu(e, l2, {
    get: () => n2[l2],
    enumerable: !(r = ya(n2, l2)) || r.enumerable
  });
  return e;
};
var Ea = (e, n2, t) => (t = e != null ? va(wa(e)) : {}, ka(n2 || !e || !e.__esModule ? lu(t, "default", {
  value: e,
  enumerable: true
}) : t, e));
var fa = uu((fe2) => {
  "use strict";
  var Ca = iu("react"), ae3 = iu("scheduler");
  function v(e) {
    for (var n2 = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, t = 1; t < arguments.length; t++) n2 += "&args[]=" + encodeURIComponent(arguments[t]);
    return "Minified React error #" + e + "; visit " + n2 + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var mo = /* @__PURE__ */ new Set(), gt = {};
  function Sn(e, n2) {
    Hn(e, n2), Hn(e + "Capture", n2);
  }
  function Hn(e, n2) {
    for (gt[e] = n2, e = 0; e < n2.length; e++) mo.add(n2[e]);
  }
  var Fe2 = !(typeof globalThis > "u" || typeof globalThis.document > "u" || typeof globalThis.document.createElement > "u"), El = Object.prototype.hasOwnProperty, xa = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, ou = {}, su = {};
  function Na(e) {
    return El.call(su, e) ? true : El.call(ou, e) ? false : xa.test(e) ? su[e] = true : (ou[e] = true, false);
  }
  function _a(e, n2, t, r) {
    if (t !== null && t.type === 0) return false;
    switch (typeof n2) {
      case "function":
      case "symbol":
        return true;
      case "boolean":
        return r ? false : t !== null ? !t.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return false;
    }
  }
  function za(e, n2, t, r) {
    if (n2 === null || typeof n2 > "u" || _a(e, n2, t, r)) return true;
    if (r) return false;
    if (t !== null) switch (t.type) {
      case 3:
        return !n2;
      case 4:
        return n2 === false;
      case 5:
        return isNaN(n2);
      case 6:
        return isNaN(n2) || 1 > n2;
    }
    return false;
  }
  function ee2(e, n2, t, r, l2, i, u2) {
    this.acceptsBooleans = n2 === 2 || n2 === 3 || n2 === 4, this.attributeName = r, this.attributeNamespace = l2, this.mustUseProperty = t, this.propertyName = e, this.type = n2, this.sanitizeURL = i, this.removeEmptyString = u2;
  }
  var Y = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Y[e] = new ee2(e, 0, false, e, null, false, false);
  });
  [
    [
      "acceptCharset",
      "accept-charset"
    ],
    [
      "className",
      "class"
    ],
    [
      "htmlFor",
      "for"
    ],
    [
      "httpEquiv",
      "http-equiv"
    ]
  ].forEach(function(e) {
    var n2 = e[0];
    Y[n2] = new ee2(n2, 1, false, e[1], null, false, false);
  });
  [
    "contentEditable",
    "draggable",
    "spellCheck",
    "value"
  ].forEach(function(e) {
    Y[e] = new ee2(e, 2, false, e.toLowerCase(), null, false, false);
  });
  [
    "autoReverse",
    "externalResourcesRequired",
    "focusable",
    "preserveAlpha"
  ].forEach(function(e) {
    Y[e] = new ee2(e, 2, false, e, null, false, false);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Y[e] = new ee2(e, 3, false, e.toLowerCase(), null, false, false);
  });
  [
    "checked",
    "multiple",
    "muted",
    "selected"
  ].forEach(function(e) {
    Y[e] = new ee2(e, 3, true, e, null, false, false);
  });
  [
    "capture",
    "download"
  ].forEach(function(e) {
    Y[e] = new ee2(e, 4, false, e, null, false, false);
  });
  [
    "cols",
    "rows",
    "size",
    "span"
  ].forEach(function(e) {
    Y[e] = new ee2(e, 6, false, e, null, false, false);
  });
  [
    "rowSpan",
    "start"
  ].forEach(function(e) {
    Y[e] = new ee2(e, 5, false, e.toLowerCase(), null, false, false);
  });
  var mi = /[\-:]([a-z])/g;
  function hi(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var n2 = e.replace(mi, hi);
    Y[n2] = new ee2(n2, 1, false, e, null, false, false);
  });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var n2 = e.replace(mi, hi);
    Y[n2] = new ee2(n2, 1, false, e, "http://www.w3.org/1999/xlink", false, false);
  });
  [
    "xml:base",
    "xml:lang",
    "xml:space"
  ].forEach(function(e) {
    var n2 = e.replace(mi, hi);
    Y[n2] = new ee2(n2, 1, false, e, "http://www.w3.org/XML/1998/namespace", false, false);
  });
  [
    "tabIndex",
    "crossOrigin"
  ].forEach(function(e) {
    Y[e] = new ee2(e, 1, false, e.toLowerCase(), null, false, false);
  });
  Y.xlinkHref = new ee2("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
  [
    "src",
    "href",
    "action",
    "formAction"
  ].forEach(function(e) {
    Y[e] = new ee2(e, 1, false, e.toLowerCase(), null, true, true);
  });
  function vi(e, n2, t, r) {
    var l2 = Y.hasOwnProperty(n2) ? Y[n2] : null;
    (l2 !== null ? l2.type !== 0 : r || !(2 < n2.length) || n2[0] !== "o" && n2[0] !== "O" || n2[1] !== "n" && n2[1] !== "N") && (za(n2, t, l2, r) && (t = null), r || l2 === null ? Na(n2) && (t === null ? e.removeAttribute(n2) : e.setAttribute(n2, "" + t)) : l2.mustUseProperty ? e[l2.propertyName] = t === null ? l2.type === 3 ? false : "" : t : (n2 = l2.attributeName, r = l2.attributeNamespace, t === null ? e.removeAttribute(n2) : (l2 = l2.type, t = l2 === 3 || l2 === 4 && t === true ? "" : "" + t, r ? e.setAttributeNS(r, n2, t) : e.setAttribute(n2, t))));
  }
  var Ve2 = Ca.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Vt = Symbol.for("react.element"), xn = Symbol.for("react.portal"), Nn = Symbol.for("react.fragment"), yi = Symbol.for("react.strict_mode"), Cl = Symbol.for("react.profiler"), ho = Symbol.for("react.provider"), vo = Symbol.for("react.context"), gi = Symbol.for("react.forward_ref"), xl = Symbol.for("react.suspense"), Nl = Symbol.for("react.suspense_list"), wi = Symbol.for("react.memo"), He2 = Symbol.for("react.lazy");
  Symbol.for("react.scope");
  Symbol.for("react.debug_trace_mode");
  var yo = Symbol.for("react.offscreen");
  Symbol.for("react.legacy_hidden");
  Symbol.for("react.cache");
  Symbol.for("react.tracing_marker");
  var au = Symbol.iterator;
  function Jn(e) {
    return e === null || typeof e != "object" ? null : (e = au && e[au] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var F2 = Object.assign, el;
  function it(e) {
    if (el === void 0) try {
      throw Error();
    } catch (t) {
      var n2 = t.stack.trim().match(/\n( *(at )?)/);
      el = n2 && n2[1] || "";
    }
    return `
` + el + e;
  }
  var nl = false;
  function tl(e, n2) {
    if (!e || nl) return "";
    nl = true;
    var t = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (n2) if (n2 = function() {
        throw Error();
      }, Object.defineProperty(n2.prototype, "props", {
        set: function() {
          throw Error();
        }
      }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(n2, []);
        } catch (d2) {
          var r = d2;
        }
        Reflect.construct(e, [], n2);
      } else {
        try {
          n2.call();
        } catch (d2) {
          r = d2;
        }
        e.call(n2.prototype);
      }
      else {
        try {
          throw Error();
        } catch (d2) {
          r = d2;
        }
        e();
      }
    } catch (d2) {
      if (d2 && r && typeof d2.stack == "string") {
        for (var l2 = d2.stack.split(`
`), i = r.stack.split(`
`), u2 = l2.length - 1, o = i.length - 1; 1 <= u2 && 0 <= o && l2[u2] !== i[o]; ) o--;
        for (; 1 <= u2 && 0 <= o; u2--, o--) if (l2[u2] !== i[o]) {
          if (u2 !== 1 || o !== 1) do
            if (u2--, o--, 0 > o || l2[u2] !== i[o]) {
              var s = `
` + l2[u2].replace(" at new ", " at ");
              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
            }
          while (1 <= u2 && 0 <= o);
          break;
        }
      }
    } finally {
      nl = false, Error.prepareStackTrace = t;
    }
    return (e = e ? e.displayName || e.name : "") ? it(e) : "";
  }
  function Pa(e) {
    switch (e.tag) {
      case 5:
        return it(e.type);
      case 16:
        return it("Lazy");
      case 13:
        return it("Suspense");
      case 19:
        return it("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = tl(e.type, false), e;
      case 11:
        return e = tl(e.type.render, false), e;
      case 1:
        return e = tl(e.type, true), e;
      default:
        return "";
    }
  }
  function _l(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Nn:
        return "Fragment";
      case xn:
        return "Portal";
      case Cl:
        return "Profiler";
      case yi:
        return "StrictMode";
      case xl:
        return "Suspense";
      case Nl:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case vo:
        return (e.displayName || "Context") + ".Consumer";
      case ho:
        return (e._context.displayName || "Context") + ".Provider";
      case gi:
        var n2 = e.render;
        return e = e.displayName, e || (e = n2.displayName || n2.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case wi:
        return n2 = e.displayName || null, n2 !== null ? n2 : _l(e.type) || "Memo";
      case He2:
        n2 = e._payload, e = e._init;
        try {
          return _l(e(n2));
        } catch {
        }
    }
    return null;
  }
  function La(e) {
    var n2 = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (n2.displayName || "Context") + ".Consumer";
      case 10:
        return (n2._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = n2.render, e = e.displayName || e.name || "", n2.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return n2;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return _l(n2);
      case 8:
        return n2 === yi ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof n2 == "function") return n2.displayName || n2.name || null;
        if (typeof n2 == "string") return n2;
    }
    return null;
  }
  function tn(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function go(e) {
    var n2 = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n2 === "checkbox" || n2 === "radio");
  }
  function Ta(e) {
    var n2 = go(e) ? "checked" : "value", t = Object.getOwnPropertyDescriptor(e.constructor.prototype, n2), r = "" + e[n2];
    if (!e.hasOwnProperty(n2) && typeof t < "u" && typeof t.get == "function" && typeof t.set == "function") {
      var l2 = t.get, i = t.set;
      return Object.defineProperty(e, n2, {
        configurable: true,
        get: function() {
          return l2.call(this);
        },
        set: function(u2) {
          r = "" + u2, i.call(this, u2);
        }
      }), Object.defineProperty(e, n2, {
        enumerable: t.enumerable
      }), {
        getValue: function() {
          return r;
        },
        setValue: function(u2) {
          r = "" + u2;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[n2];
        }
      };
    }
  }
  function At(e) {
    e._valueTracker || (e._valueTracker = Ta(e));
  }
  function wo(e) {
    if (!e) return false;
    var n2 = e._valueTracker;
    if (!n2) return true;
    var t = n2.getValue(), r = "";
    return e && (r = go(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== t ? (n2.setValue(e), true) : false;
  }
  function mr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function zl(e, n2) {
    var t = n2.checked;
    return F2({}, n2, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: t ?? e._wrapperState.initialChecked
    });
  }
  function cu(e, n2) {
    var t = n2.defaultValue == null ? "" : n2.defaultValue, r = n2.checked != null ? n2.checked : n2.defaultChecked;
    t = tn(n2.value != null ? n2.value : t), e._wrapperState = {
      initialChecked: r,
      initialValue: t,
      controlled: n2.type === "checkbox" || n2.type === "radio" ? n2.checked != null : n2.value != null
    };
  }
  function So(e, n2) {
    n2 = n2.checked, n2 != null && vi(e, "checked", n2, false);
  }
  function Pl(e, n2) {
    So(e, n2);
    var t = tn(n2.value), r = n2.type;
    if (t != null) r === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + t) : e.value !== "" + t && (e.value = "" + t);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    n2.hasOwnProperty("value") ? Ll(e, n2.type, t) : n2.hasOwnProperty("defaultValue") && Ll(e, n2.type, tn(n2.defaultValue)), n2.checked == null && n2.defaultChecked != null && (e.defaultChecked = !!n2.defaultChecked);
  }
  function fu(e, n2, t) {
    if (n2.hasOwnProperty("value") || n2.hasOwnProperty("defaultValue")) {
      var r = n2.type;
      if (!(r !== "submit" && r !== "reset" || n2.value !== void 0 && n2.value !== null)) return;
      n2 = "" + e._wrapperState.initialValue, t || n2 === e.value || (e.value = n2), e.defaultValue = n2;
    }
    t = e.name, t !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, t !== "" && (e.name = t);
  }
  function Ll(e, n2, t) {
    (n2 !== "number" || mr(e.ownerDocument) !== e) && (t == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + t && (e.defaultValue = "" + t));
  }
  var ut = Array.isArray;
  function In(e, n2, t, r) {
    if (e = e.options, n2) {
      n2 = {};
      for (var l2 = 0; l2 < t.length; l2++) n2["$" + t[l2]] = true;
      for (t = 0; t < e.length; t++) l2 = n2.hasOwnProperty("$" + e[t].value), e[t].selected !== l2 && (e[t].selected = l2), l2 && r && (e[t].defaultSelected = true);
    } else {
      for (t = "" + tn(t), n2 = null, l2 = 0; l2 < e.length; l2++) {
        if (e[l2].value === t) {
          e[l2].selected = true, r && (e[l2].defaultSelected = true);
          return;
        }
        n2 !== null || e[l2].disabled || (n2 = e[l2]);
      }
      n2 !== null && (n2.selected = true);
    }
  }
  function Tl(e, n2) {
    if (n2.dangerouslySetInnerHTML != null) throw Error(v(91));
    return F2({}, n2, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue
    });
  }
  function du(e, n2) {
    var t = n2.value;
    if (t == null) {
      if (t = n2.children, n2 = n2.defaultValue, t != null) {
        if (n2 != null) throw Error(v(92));
        if (ut(t)) {
          if (1 < t.length) throw Error(v(93));
          t = t[0];
        }
        n2 = t;
      }
      n2 == null && (n2 = ""), t = n2;
    }
    e._wrapperState = {
      initialValue: tn(t)
    };
  }
  function ko(e, n2) {
    var t = tn(n2.value), r = tn(n2.defaultValue);
    t != null && (t = "" + t, t !== e.value && (e.value = t), n2.defaultValue == null && e.defaultValue !== t && (e.defaultValue = t)), r != null && (e.defaultValue = "" + r);
  }
  function pu(e) {
    var n2 = e.textContent;
    n2 === e._wrapperState.initialValue && n2 !== "" && n2 !== null && (e.value = n2);
  }
  function Eo(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ml(e, n2) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Eo(n2) : e === "http://www.w3.org/2000/svg" && n2 === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Bt, Co = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(n2, t, r, l2) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(n2, t, r, l2);
      });
    } : e;
  }(function(e, n2) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = n2;
    else {
      for (Bt = Bt || document.createElement("div"), Bt.innerHTML = "<svg>" + n2.valueOf().toString() + "</svg>", n2 = Bt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; n2.firstChild; ) e.appendChild(n2.firstChild);
    }
  });
  function wt(e, n2) {
    if (n2) {
      var t = e.firstChild;
      if (t && t === e.lastChild && t.nodeType === 3) {
        t.nodeValue = n2;
        return;
      }
    }
    e.textContent = n2;
  }
  var at = {
    animationIterationCount: true,
    aspectRatio: true,
    borderImageOutset: true,
    borderImageSlice: true,
    borderImageWidth: true,
    boxFlex: true,
    boxFlexGroup: true,
    boxOrdinalGroup: true,
    columnCount: true,
    columns: true,
    flex: true,
    flexGrow: true,
    flexPositive: true,
    flexShrink: true,
    flexNegative: true,
    flexOrder: true,
    gridArea: true,
    gridRow: true,
    gridRowEnd: true,
    gridRowSpan: true,
    gridRowStart: true,
    gridColumn: true,
    gridColumnEnd: true,
    gridColumnSpan: true,
    gridColumnStart: true,
    fontWeight: true,
    lineClamp: true,
    lineHeight: true,
    opacity: true,
    order: true,
    orphans: true,
    tabSize: true,
    widows: true,
    zIndex: true,
    zoom: true,
    fillOpacity: true,
    floodOpacity: true,
    stopOpacity: true,
    strokeDasharray: true,
    strokeDashoffset: true,
    strokeMiterlimit: true,
    strokeOpacity: true,
    strokeWidth: true
  }, Ma = [
    "Webkit",
    "ms",
    "Moz",
    "O"
  ];
  Object.keys(at).forEach(function(e) {
    Ma.forEach(function(n2) {
      n2 = n2 + e.charAt(0).toUpperCase() + e.substring(1), at[n2] = at[e];
    });
  });
  function xo(e, n2, t) {
    return n2 == null || typeof n2 == "boolean" || n2 === "" ? "" : t || typeof n2 != "number" || n2 === 0 || at.hasOwnProperty(e) && at[e] ? ("" + n2).trim() : n2 + "px";
  }
  function No(e, n2) {
    e = e.style;
    for (var t in n2) if (n2.hasOwnProperty(t)) {
      var r = t.indexOf("--") === 0, l2 = xo(t, n2[t], r);
      t === "float" && (t = "cssFloat"), r ? e.setProperty(t, l2) : e[t] = l2;
    }
  }
  var Da = F2({
    menuitem: true
  }, {
    area: true,
    base: true,
    br: true,
    col: true,
    embed: true,
    hr: true,
    img: true,
    input: true,
    keygen: true,
    link: true,
    meta: true,
    param: true,
    source: true,
    track: true,
    wbr: true
  });
  function Dl(e, n2) {
    if (n2) {
      if (Da[e] && (n2.children != null || n2.dangerouslySetInnerHTML != null)) throw Error(v(137, e));
      if (n2.dangerouslySetInnerHTML != null) {
        if (n2.children != null) throw Error(v(60));
        if (typeof n2.dangerouslySetInnerHTML != "object" || !("__html" in n2.dangerouslySetInnerHTML)) throw Error(v(61));
      }
      if (n2.style != null && typeof n2.style != "object") throw Error(v(62));
    }
  }
  function Ol(e, n2) {
    if (e.indexOf("-") === -1) return typeof n2.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var Rl = null;
  function Si(e) {
    return e = e.target || e.srcElement || globalThis, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Fl = null, jn = null, Un = null;
  function mu(e) {
    if (e = jt(e)) {
      if (typeof Fl != "function") throw Error(v(280));
      var n2 = e.stateNode;
      n2 && (n2 = Hr(n2), Fl(e.stateNode, e.type, n2));
    }
  }
  function _o(e) {
    jn ? Un ? Un.push(e) : Un = [
      e
    ] : jn = e;
  }
  function zo() {
    if (jn) {
      var e = jn, n2 = Un;
      if (Un = jn = null, mu(e), n2) for (e = 0; e < n2.length; e++) mu(n2[e]);
    }
  }
  function Po(e, n2) {
    return e(n2);
  }
  function Lo() {
  }
  var rl = false;
  function To(e, n2, t) {
    if (rl) return e(n2, t);
    rl = true;
    try {
      return Po(e, n2, t);
    } finally {
      rl = false, (jn !== null || Un !== null) && (Lo(), zo());
    }
  }
  function St(e, n2) {
    var t = e.stateNode;
    if (t === null) return null;
    var r = Hr(t);
    if (r === null) return null;
    t = r[n2];
    e: switch (n2) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = false;
    }
    if (e) return null;
    if (t && typeof t != "function") throw Error(v(231, n2, typeof t));
    return t;
  }
  var Il = false;
  if (Fe2) try {
    En = {}, Object.defineProperty(En, "passive", {
      get: function() {
        Il = true;
      }
    }), globalThis.addEventListener("test", En, En), globalThis.removeEventListener("test", En, En);
  } catch {
    Il = false;
  }
  var En;
  function Oa(e, n2, t, r, l2, i, u2, o, s) {
    var d2 = Array.prototype.slice.call(arguments, 3);
    try {
      n2.apply(t, d2);
    } catch (m2) {
      this.onError(m2);
    }
  }
  var ct = false, hr = null, vr = false, jl = null, Ra = {
    onError: function(e) {
      ct = true, hr = e;
    }
  };
  function Fa(e, n2, t, r, l2, i, u2, o, s) {
    ct = false, hr = null, Oa.apply(Ra, arguments);
  }
  function Ia(e, n2, t, r, l2, i, u2, o, s) {
    if (Fa.apply(this, arguments), ct) {
      if (ct) {
        var d2 = hr;
        ct = false, hr = null;
      } else throw Error(v(198));
      vr || (vr = true, jl = d2);
    }
  }
  function kn(e) {
    var n2 = e, t = e;
    if (e.alternate) for (; n2.return; ) n2 = n2.return;
    else {
      e = n2;
      do
        n2 = e, (n2.flags & 4098) !== 0 && (t = n2.return), e = n2.return;
      while (e);
    }
    return n2.tag === 3 ? t : null;
  }
  function Mo(e) {
    if (e.tag === 13) {
      var n2 = e.memoizedState;
      if (n2 === null && (e = e.alternate, e !== null && (n2 = e.memoizedState)), n2 !== null) return n2.dehydrated;
    }
    return null;
  }
  function hu(e) {
    if (kn(e) !== e) throw Error(v(188));
  }
  function ja(e) {
    var n2 = e.alternate;
    if (!n2) {
      if (n2 = kn(e), n2 === null) throw Error(v(188));
      return n2 !== e ? null : e;
    }
    for (var t = e, r = n2; ; ) {
      var l2 = t.return;
      if (l2 === null) break;
      var i = l2.alternate;
      if (i === null) {
        if (r = l2.return, r !== null) {
          t = r;
          continue;
        }
        break;
      }
      if (l2.child === i.child) {
        for (i = l2.child; i; ) {
          if (i === t) return hu(l2), e;
          if (i === r) return hu(l2), n2;
          i = i.sibling;
        }
        throw Error(v(188));
      }
      if (t.return !== r.return) t = l2, r = i;
      else {
        for (var u2 = false, o = l2.child; o; ) {
          if (o === t) {
            u2 = true, t = l2, r = i;
            break;
          }
          if (o === r) {
            u2 = true, r = l2, t = i;
            break;
          }
          o = o.sibling;
        }
        if (!u2) {
          for (o = i.child; o; ) {
            if (o === t) {
              u2 = true, t = i, r = l2;
              break;
            }
            if (o === r) {
              u2 = true, r = i, t = l2;
              break;
            }
            o = o.sibling;
          }
          if (!u2) throw Error(v(189));
        }
      }
      if (t.alternate !== r) throw Error(v(190));
    }
    if (t.tag !== 3) throw Error(v(188));
    return t.stateNode.current === t ? e : n2;
  }
  function Do(e) {
    return e = ja(e), e !== null ? Oo(e) : null;
  }
  function Oo(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var n2 = Oo(e);
      if (n2 !== null) return n2;
      e = e.sibling;
    }
    return null;
  }
  var Ro = ae3.unstable_scheduleCallback, vu = ae3.unstable_cancelCallback, Ua = ae3.unstable_shouldYield, Va = ae3.unstable_requestPaint, U3 = ae3.unstable_now, Aa = ae3.unstable_getCurrentPriorityLevel, ki = ae3.unstable_ImmediatePriority, Fo = ae3.unstable_UserBlockingPriority, yr = ae3.unstable_NormalPriority, Ba = ae3.unstable_LowPriority, Io = ae3.unstable_IdlePriority, Ur = null, Pe3 = null;
  function Ha(e) {
    if (Pe3 && typeof Pe3.onCommitFiberRoot == "function") try {
      Pe3.onCommitFiberRoot(Ur, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ee2 = Math.clz32 ? Math.clz32 : $a, Wa = Math.log, Qa = Math.LN2;
  function $a(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Wa(e) / Qa | 0) | 0;
  }
  var Ht = 64, Wt = 4194304;
  function ot(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function gr(e, n2) {
    var t = e.pendingLanes;
    if (t === 0) return 0;
    var r = 0, l2 = e.suspendedLanes, i = e.pingedLanes, u2 = t & 268435455;
    if (u2 !== 0) {
      var o = u2 & ~l2;
      o !== 0 ? r = ot(o) : (i &= u2, i !== 0 && (r = ot(i)));
    } else u2 = t & ~l2, u2 !== 0 ? r = ot(u2) : i !== 0 && (r = ot(i));
    if (r === 0) return 0;
    if (n2 !== 0 && n2 !== r && (n2 & l2) === 0 && (l2 = r & -r, i = n2 & -n2, l2 >= i || l2 === 16 && (i & 4194240) !== 0)) return n2;
    if ((r & 4) !== 0 && (r |= t & 16), n2 = e.entangledLanes, n2 !== 0) for (e = e.entanglements, n2 &= r; 0 < n2; ) t = 31 - Ee2(n2), l2 = 1 << t, r |= e[t], n2 &= ~l2;
    return r;
  }
  function Ka(e, n2) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return n2 + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n2 + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ya(e, n2) {
    for (var t = e.suspendedLanes, r = e.pingedLanes, l2 = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var u2 = 31 - Ee2(i), o = 1 << u2, s = l2[u2];
      s === -1 ? ((o & t) === 0 || (o & r) !== 0) && (l2[u2] = Ka(o, n2)) : s <= n2 && (e.expiredLanes |= o), i &= ~o;
    }
  }
  function Ul(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function jo() {
    var e = Ht;
    return Ht <<= 1, (Ht & 4194240) === 0 && (Ht = 64), e;
  }
  function ll(e) {
    for (var n2 = [], t = 0; 31 > t; t++) n2.push(e);
    return n2;
  }
  function Ft(e, n2, t) {
    e.pendingLanes |= n2, n2 !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, n2 = 31 - Ee2(n2), e[n2] = t;
  }
  function Xa(e, n2) {
    var t = e.pendingLanes & ~n2;
    e.pendingLanes = n2, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= n2, e.mutableReadLanes &= n2, e.entangledLanes &= n2, n2 = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < t; ) {
      var l2 = 31 - Ee2(t), i = 1 << l2;
      n2[l2] = 0, r[l2] = -1, e[l2] = -1, t &= ~i;
    }
  }
  function Ei(e, n2) {
    var t = e.entangledLanes |= n2;
    for (e = e.entanglements; t; ) {
      var r = 31 - Ee2(t), l2 = 1 << r;
      l2 & n2 | e[r] & n2 && (e[r] |= n2), t &= ~l2;
    }
  }
  var P = 0;
  function Uo(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Vo, Ci, Ao, Bo, Ho, Vl = false, Qt = [], Xe = null, Ge = null, Ze = null, kt = /* @__PURE__ */ new Map(), Et = /* @__PURE__ */ new Map(), Qe = [], Ga = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function yu(e, n2) {
    switch (e) {
      case "focusin":
      case "focusout":
        Xe = null;
        break;
      case "dragenter":
      case "dragleave":
        Ge = null;
        break;
      case "mouseover":
      case "mouseout":
        Ze = null;
        break;
      case "pointerover":
      case "pointerout":
        kt.delete(n2.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Et.delete(n2.pointerId);
    }
  }
  function qn(e, n2, t, r, l2, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: n2,
      domEventName: t,
      eventSystemFlags: r,
      nativeEvent: i,
      targetContainers: [
        l2
      ]
    }, n2 !== null && (n2 = jt(n2), n2 !== null && Ci(n2)), e) : (e.eventSystemFlags |= r, n2 = e.targetContainers, l2 !== null && n2.indexOf(l2) === -1 && n2.push(l2), e);
  }
  function Za(e, n2, t, r, l2) {
    switch (n2) {
      case "focusin":
        return Xe = qn(Xe, e, n2, t, r, l2), true;
      case "dragenter":
        return Ge = qn(Ge, e, n2, t, r, l2), true;
      case "mouseover":
        return Ze = qn(Ze, e, n2, t, r, l2), true;
      case "pointerover":
        var i = l2.pointerId;
        return kt.set(i, qn(kt.get(i) || null, e, n2, t, r, l2)), true;
      case "gotpointercapture":
        return i = l2.pointerId, Et.set(i, qn(Et.get(i) || null, e, n2, t, r, l2)), true;
    }
    return false;
  }
  function Wo(e) {
    var n2 = cn(e.target);
    if (n2 !== null) {
      var t = kn(n2);
      if (t !== null) {
        if (n2 = t.tag, n2 === 13) {
          if (n2 = Mo(t), n2 !== null) {
            e.blockedOn = n2, Ho(e.priority, function() {
              Ao(t);
            });
            return;
          }
        } else if (n2 === 3 && t.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function lr(e) {
    if (e.blockedOn !== null) return false;
    for (var n2 = e.targetContainers; 0 < n2.length; ) {
      var t = Al(e.domEventName, e.eventSystemFlags, n2[0], e.nativeEvent);
      if (t === null) {
        t = e.nativeEvent;
        var r = new t.constructor(t.type, t);
        Rl = r, t.target.dispatchEvent(r), Rl = null;
      } else return n2 = jt(t), n2 !== null && Ci(n2), e.blockedOn = t, false;
      n2.shift();
    }
    return true;
  }
  function gu(e, n2, t) {
    lr(e) && t.delete(n2);
  }
  function Ja() {
    Vl = false, Xe !== null && lr(Xe) && (Xe = null), Ge !== null && lr(Ge) && (Ge = null), Ze !== null && lr(Ze) && (Ze = null), kt.forEach(gu), Et.forEach(gu);
  }
  function bn(e, n2) {
    e.blockedOn === n2 && (e.blockedOn = null, Vl || (Vl = true, ae3.unstable_scheduleCallback(ae3.unstable_NormalPriority, Ja)));
  }
  function Ct(e) {
    function n2(l2) {
      return bn(l2, e);
    }
    if (0 < Qt.length) {
      bn(Qt[0], e);
      for (var t = 1; t < Qt.length; t++) {
        var r = Qt[t];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Xe !== null && bn(Xe, e), Ge !== null && bn(Ge, e), Ze !== null && bn(Ze, e), kt.forEach(n2), Et.forEach(n2), t = 0; t < Qe.length; t++) r = Qe[t], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Qe.length && (t = Qe[0], t.blockedOn === null); ) Wo(t), t.blockedOn === null && Qe.shift();
  }
  var Vn = Ve2.ReactCurrentBatchConfig, wr = true;
  function qa(e, n2, t, r) {
    var l2 = P, i = Vn.transition;
    Vn.transition = null;
    try {
      P = 1, xi(e, n2, t, r);
    } finally {
      P = l2, Vn.transition = i;
    }
  }
  function ba(e, n2, t, r) {
    var l2 = P, i = Vn.transition;
    Vn.transition = null;
    try {
      P = 4, xi(e, n2, t, r);
    } finally {
      P = l2, Vn.transition = i;
    }
  }
  function xi(e, n2, t, r) {
    if (wr) {
      var l2 = Al(e, n2, t, r);
      if (l2 === null) fl(e, n2, r, Sr, t), yu(e, r);
      else if (Za(l2, e, n2, t, r)) r.stopPropagation();
      else if (yu(e, r), n2 & 4 && -1 < Ga.indexOf(e)) {
        for (; l2 !== null; ) {
          var i = jt(l2);
          if (i !== null && Vo(i), i = Al(e, n2, t, r), i === null && fl(e, n2, r, Sr, t), i === l2) break;
          l2 = i;
        }
        l2 !== null && r.stopPropagation();
      } else fl(e, n2, r, null, t);
    }
  }
  var Sr = null;
  function Al(e, n2, t, r) {
    if (Sr = null, e = Si(r), e = cn(e), e !== null) if (n2 = kn(e), n2 === null) e = null;
    else if (t = n2.tag, t === 13) {
      if (e = Mo(n2), e !== null) return e;
      e = null;
    } else if (t === 3) {
      if (n2.stateNode.current.memoizedState.isDehydrated) return n2.tag === 3 ? n2.stateNode.containerInfo : null;
      e = null;
    } else n2 !== e && (e = null);
    return Sr = e, null;
  }
  function Qo(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Aa()) {
          case ki:
            return 1;
          case Fo:
            return 4;
          case yr:
          case Ba:
            return 16;
          case Io:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ke = null, Ni = null, ir = null;
  function $o() {
    if (ir) return ir;
    var e, n2 = Ni, t = n2.length, r, l2 = "value" in Ke ? Ke.value : Ke.textContent, i = l2.length;
    for (e = 0; e < t && n2[e] === l2[e]; e++) ;
    var u2 = t - e;
    for (r = 1; r <= u2 && n2[t - r] === l2[i - r]; r++) ;
    return ir = l2.slice(e, 1 < r ? 1 - r : void 0);
  }
  function ur(e) {
    var n2 = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n2 === 13 && (e = 13)) : e = n2, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function $t() {
    return true;
  }
  function wu() {
    return false;
  }
  function ce2(e) {
    function n2(t, r, l2, i, u2) {
      this._reactName = t, this._targetInst = l2, this.type = r, this.nativeEvent = i, this.target = u2, this.currentTarget = null;
      for (var o in e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === false) ? $t : wu, this.isPropagationStopped = wu, this;
    }
    return F2(n2.prototype, {
      preventDefault: function() {
        this.defaultPrevented = true;
        var t = this.nativeEvent;
        t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = false), this.isDefaultPrevented = $t);
      },
      stopPropagation: function() {
        var t = this.nativeEvent;
        t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = true), this.isPropagationStopped = $t);
      },
      persist: function() {
      },
      isPersistent: $t
    }), n2;
  }
  var Gn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, _i = ce2(Gn), It = F2({}, Gn, {
    view: 0,
    detail: 0
  }), ec = ce2(It), il, ul, et, Vr = F2({}, It, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: zi,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== et && (et && e.type === "mousemove" ? (il = e.screenX - et.screenX, ul = e.screenY - et.screenY) : ul = il = 0, et = e), il);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ul;
    }
  }), Su = ce2(Vr), nc = F2({}, Vr, {
    dataTransfer: 0
  }), tc = ce2(nc), rc = F2({}, It, {
    relatedTarget: 0
  }), ol = ce2(rc), lc = F2({}, Gn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ic = ce2(lc), uc = F2({}, Gn, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : globalThis.clipboardData;
    }
  }), oc = ce2(uc), sc = F2({}, Gn, {
    data: 0
  }), ku = ce2(sc), ac = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, cc = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, fc = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function dc(e) {
    var n2 = this.nativeEvent;
    return n2.getModifierState ? n2.getModifierState(e) : (e = fc[e]) ? !!n2[e] : false;
  }
  function zi() {
    return dc;
  }
  var pc = F2({}, It, {
    key: function(e) {
      if (e.key) {
        var n2 = ac[e.key] || e.key;
        if (n2 !== "Unidentified") return n2;
      }
      return e.type === "keypress" ? (e = ur(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? cc[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: zi,
    charCode: function(e) {
      return e.type === "keypress" ? ur(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ur(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), mc = ce2(pc), hc = F2({}, Vr, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Eu = ce2(hc), vc = F2({}, It, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zi
  }), yc = ce2(vc), gc = F2({}, Gn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), wc = ce2(gc), Sc = F2({}, Vr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), kc = ce2(Sc), Ec = [
    9,
    13,
    27,
    32
  ], Pi = Fe2 && "CompositionEvent" in globalThis, ft = null;
  Fe2 && "documentMode" in document && (ft = document.documentMode);
  var Cc = Fe2 && "TextEvent" in globalThis && !ft, Ko = Fe2 && (!Pi || ft && 8 < ft && 11 >= ft), Cu = " ", xu = false;
  function Yo(e, n2) {
    switch (e) {
      case "keyup":
        return Ec.indexOf(n2.keyCode) !== -1;
      case "keydown":
        return n2.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function Xo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var _n = false;
  function xc(e, n2) {
    switch (e) {
      case "compositionend":
        return Xo(n2);
      case "keypress":
        return n2.which !== 32 ? null : (xu = true, Cu);
      case "textInput":
        return e = n2.data, e === Cu && xu ? null : e;
      default:
        return null;
    }
  }
  function Nc(e, n2) {
    if (_n) return e === "compositionend" || !Pi && Yo(e, n2) ? (e = $o(), ir = Ni = Ke = null, _n = false, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n2.ctrlKey || n2.altKey || n2.metaKey) || n2.ctrlKey && n2.altKey) {
          if (n2.char && 1 < n2.char.length) return n2.char;
          if (n2.which) return String.fromCharCode(n2.which);
        }
        return null;
      case "compositionend":
        return Ko && n2.locale !== "ko" ? null : n2.data;
      default:
        return null;
    }
  }
  var _c = {
    color: true,
    date: true,
    datetime: true,
    "datetime-local": true,
    email: true,
    month: true,
    number: true,
    password: true,
    range: true,
    search: true,
    tel: true,
    text: true,
    time: true,
    url: true,
    week: true
  };
  function Nu(e) {
    var n2 = e && e.nodeName && e.nodeName.toLowerCase();
    return n2 === "input" ? !!_c[e.type] : n2 === "textarea";
  }
  function Go(e, n2, t, r) {
    _o(r), n2 = kr(n2, "onChange"), 0 < n2.length && (t = new _i("onChange", "change", null, t, r), e.push({
      event: t,
      listeners: n2
    }));
  }
  var dt = null, xt = null;
  function zc(e) {
    us(e, 0);
  }
  function Ar(e) {
    var n2 = Ln(e);
    if (wo(n2)) return e;
  }
  function Pc(e, n2) {
    if (e === "change") return n2;
  }
  var Zo = false;
  Fe2 && (Fe2 ? (Yt = "oninput" in document, Yt || (sl = document.createElement("div"), sl.setAttribute("oninput", "return;"), Yt = typeof sl.oninput == "function"), Kt = Yt) : Kt = false, Zo = Kt && (!document.documentMode || 9 < document.documentMode));
  var Kt, Yt, sl;
  function _u() {
    dt && (dt.detachEvent("onpropertychange", Jo), xt = dt = null);
  }
  function Jo(e) {
    if (e.propertyName === "value" && Ar(xt)) {
      var n2 = [];
      Go(n2, xt, e, Si(e)), To(zc, n2);
    }
  }
  function Lc(e, n2, t) {
    e === "focusin" ? (_u(), dt = n2, xt = t, dt.attachEvent("onpropertychange", Jo)) : e === "focusout" && _u();
  }
  function Tc(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ar(xt);
  }
  function Mc(e, n2) {
    if (e === "click") return Ar(n2);
  }
  function Dc(e, n2) {
    if (e === "input" || e === "change") return Ar(n2);
  }
  function Oc(e, n2) {
    return e === n2 && (e !== 0 || 1 / e === 1 / n2) || e !== e && n2 !== n2;
  }
  var xe3 = typeof Object.is == "function" ? Object.is : Oc;
  function Nt(e, n2) {
    if (xe3(e, n2)) return true;
    if (typeof e != "object" || e === null || typeof n2 != "object" || n2 === null) return false;
    var t = Object.keys(e), r = Object.keys(n2);
    if (t.length !== r.length) return false;
    for (r = 0; r < t.length; r++) {
      var l2 = t[r];
      if (!El.call(n2, l2) || !xe3(e[l2], n2[l2])) return false;
    }
    return true;
  }
  function zu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Pu(e, n2) {
    var t = zu(e);
    e = 0;
    for (var r; t; ) {
      if (t.nodeType === 3) {
        if (r = e + t.textContent.length, e <= n2 && r >= n2) return {
          node: t,
          offset: n2 - e
        };
        e = r;
      }
      e: {
        for (; t; ) {
          if (t.nextSibling) {
            t = t.nextSibling;
            break e;
          }
          t = t.parentNode;
        }
        t = void 0;
      }
      t = zu(t);
    }
  }
  function qo(e, n2) {
    return e && n2 ? e === n2 ? true : e && e.nodeType === 3 ? false : n2 && n2.nodeType === 3 ? qo(e, n2.parentNode) : "contains" in e ? e.contains(n2) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n2) & 16) : false : false;
  }
  function bo() {
    for (var e = globalThis, n2 = mr(); n2 instanceof e.HTMLIFrameElement; ) {
      try {
        var t = typeof n2.contentWindow.location.href == "string";
      } catch {
        t = false;
      }
      if (t) e = n2.contentWindow;
      else break;
      n2 = mr(e.document);
    }
    return n2;
  }
  function Li(e) {
    var n2 = e && e.nodeName && e.nodeName.toLowerCase();
    return n2 && (n2 === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n2 === "textarea" || e.contentEditable === "true");
  }
  function Rc(e) {
    var n2 = bo(), t = e.focusedElem, r = e.selectionRange;
    if (n2 !== t && t && t.ownerDocument && qo(t.ownerDocument.documentElement, t)) {
      if (r !== null && Li(t)) {
        if (n2 = r.start, e = r.end, e === void 0 && (e = n2), "selectionStart" in t) t.selectionStart = n2, t.selectionEnd = Math.min(e, t.value.length);
        else if (e = (n2 = t.ownerDocument || document) && n2.defaultView || globalThis, e.getSelection) {
          e = e.getSelection();
          var l2 = t.textContent.length, i = Math.min(r.start, l2);
          r = r.end === void 0 ? i : Math.min(r.end, l2), !e.extend && i > r && (l2 = r, r = i, i = l2), l2 = Pu(t, i);
          var u2 = Pu(t, r);
          l2 && u2 && (e.rangeCount !== 1 || e.anchorNode !== l2.node || e.anchorOffset !== l2.offset || e.focusNode !== u2.node || e.focusOffset !== u2.offset) && (n2 = n2.createRange(), n2.setStart(l2.node, l2.offset), e.removeAllRanges(), i > r ? (e.addRange(n2), e.extend(u2.node, u2.offset)) : (n2.setEnd(u2.node, u2.offset), e.addRange(n2)));
        }
      }
      for (n2 = [], e = t; e = e.parentNode; ) e.nodeType === 1 && n2.push({
        element: e,
        left: e.scrollLeft,
        top: e.scrollTop
      });
      for (typeof t.focus == "function" && t.focus(), t = 0; t < n2.length; t++) e = n2[t], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Fc = Fe2 && "documentMode" in document && 11 >= document.documentMode, zn = null, Bl = null, pt = null, Hl = false;
  function Lu(e, n2, t) {
    var r = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
    Hl || zn == null || zn !== mr(r) || (r = zn, "selectionStart" in r && Li(r) ? r = {
      start: r.selectionStart,
      end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || globalThis).getSelection(), r = {
      anchorNode: r.anchorNode,
      anchorOffset: r.anchorOffset,
      focusNode: r.focusNode,
      focusOffset: r.focusOffset
    }), pt && Nt(pt, r) || (pt = r, r = kr(Bl, "onSelect"), 0 < r.length && (n2 = new _i("onSelect", "select", null, n2, t), e.push({
      event: n2,
      listeners: r
    }), n2.target = zn)));
  }
  function Xt(e, n2) {
    var t = {};
    return t[e.toLowerCase()] = n2.toLowerCase(), t["Webkit" + e] = "webkit" + n2, t["Moz" + e] = "moz" + n2, t;
  }
  var Pn = {
    animationend: Xt("Animation", "AnimationEnd"),
    animationiteration: Xt("Animation", "AnimationIteration"),
    animationstart: Xt("Animation", "AnimationStart"),
    transitionend: Xt("Transition", "TransitionEnd")
  }, al = {}, es = {};
  Fe2 && (es = document.createElement("div").style, "AnimationEvent" in globalThis || (delete Pn.animationend.animation, delete Pn.animationiteration.animation, delete Pn.animationstart.animation), "TransitionEvent" in globalThis || delete Pn.transitionend.transition);
  function Br(e) {
    if (al[e]) return al[e];
    if (!Pn[e]) return e;
    var n2 = Pn[e], t;
    for (t in n2) if (n2.hasOwnProperty(t) && t in es) return al[e] = n2[t];
    return e;
  }
  var ns = Br("animationend"), ts = Br("animationiteration"), rs = Br("animationstart"), ls = Br("transitionend"), is = /* @__PURE__ */ new Map(), Tu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function ln(e, n2) {
    is.set(e, n2), Sn(n2, [
      e
    ]);
  }
  for (Gt = 0; Gt < Tu.length; Gt++) Zt = Tu[Gt], Mu = Zt.toLowerCase(), Du = Zt[0].toUpperCase() + Zt.slice(1), ln(Mu, "on" + Du);
  var Zt, Mu, Du, Gt;
  ln(ns, "onAnimationEnd");
  ln(ts, "onAnimationIteration");
  ln(rs, "onAnimationStart");
  ln("dblclick", "onDoubleClick");
  ln("focusin", "onFocus");
  ln("focusout", "onBlur");
  ln(ls, "onTransitionEnd");
  Hn("onMouseEnter", [
    "mouseout",
    "mouseover"
  ]);
  Hn("onMouseLeave", [
    "mouseout",
    "mouseover"
  ]);
  Hn("onPointerEnter", [
    "pointerout",
    "pointerover"
  ]);
  Hn("onPointerLeave", [
    "pointerout",
    "pointerover"
  ]);
  Sn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
  Sn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
  Sn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]);
  Sn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
  Sn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
  Sn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var st = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Ic = new Set("cancel close invalid load scroll toggle".split(" ").concat(st));
  function Ou(e, n2, t) {
    var r = e.type || "unknown-event";
    e.currentTarget = t, Ia(r, n2, void 0, e), e.currentTarget = null;
  }
  function us(e, n2) {
    n2 = (n2 & 4) !== 0;
    for (var t = 0; t < e.length; t++) {
      var r = e[t], l2 = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (n2) for (var u2 = r.length - 1; 0 <= u2; u2--) {
          var o = r[u2], s = o.instance, d2 = o.currentTarget;
          if (o = o.listener, s !== i && l2.isPropagationStopped()) break e;
          Ou(l2, o, d2), i = s;
        }
        else for (u2 = 0; u2 < r.length; u2++) {
          if (o = r[u2], s = o.instance, d2 = o.currentTarget, o = o.listener, s !== i && l2.isPropagationStopped()) break e;
          Ou(l2, o, d2), i = s;
        }
      }
    }
    if (vr) throw e = jl, vr = false, jl = null, e;
  }
  function T(e, n2) {
    var t = n2[Yl];
    t === void 0 && (t = n2[Yl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    t.has(r) || (os(n2, e, 2, false), t.add(r));
  }
  function cl(e, n2, t) {
    var r = 0;
    n2 && (r |= 4), os(t, e, r, n2);
  }
  var Jt = "_reactListening" + Math.random().toString(36).slice(2);
  function _t(e) {
    if (!e[Jt]) {
      e[Jt] = true, mo.forEach(function(t) {
        t !== "selectionchange" && (Ic.has(t) || cl(t, false, e), cl(t, true, e));
      });
      var n2 = e.nodeType === 9 ? e : e.ownerDocument;
      n2 === null || n2[Jt] || (n2[Jt] = true, cl("selectionchange", false, n2));
    }
  }
  function os(e, n2, t, r) {
    switch (Qo(n2)) {
      case 1:
        var l2 = qa;
        break;
      case 4:
        l2 = ba;
        break;
      default:
        l2 = xi;
    }
    t = l2.bind(null, n2, t, e), l2 = void 0, !Il || n2 !== "touchstart" && n2 !== "touchmove" && n2 !== "wheel" || (l2 = true), r ? l2 !== void 0 ? e.addEventListener(n2, t, {
      capture: true,
      passive: l2
    }) : e.addEventListener(n2, t, true) : l2 !== void 0 ? e.addEventListener(n2, t, {
      passive: l2
    }) : e.addEventListener(n2, t, false);
  }
  function fl(e, n2, t, r, l2) {
    var i = r;
    if ((n2 & 1) === 0 && (n2 & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u2 = r.tag;
      if (u2 === 3 || u2 === 4) {
        var o = r.stateNode.containerInfo;
        if (o === l2 || o.nodeType === 8 && o.parentNode === l2) break;
        if (u2 === 4) for (u2 = r.return; u2 !== null; ) {
          var s = u2.tag;
          if ((s === 3 || s === 4) && (s = u2.stateNode.containerInfo, s === l2 || s.nodeType === 8 && s.parentNode === l2)) return;
          u2 = u2.return;
        }
        for (; o !== null; ) {
          if (u2 = cn(o), u2 === null) return;
          if (s = u2.tag, s === 5 || s === 6) {
            r = i = u2;
            continue e;
          }
          o = o.parentNode;
        }
      }
      r = r.return;
    }
    To(function() {
      var d2 = i, m2 = Si(t), h3 = [];
      e: {
        var p = is.get(e);
        if (p !== void 0) {
          var g2 = _i, S2 = e;
          switch (e) {
            case "keypress":
              if (ur(t) === 0) break e;
            case "keydown":
            case "keyup":
              g2 = mc;
              break;
            case "focusin":
              S2 = "focus", g2 = ol;
              break;
            case "focusout":
              S2 = "blur", g2 = ol;
              break;
            case "beforeblur":
            case "afterblur":
              g2 = ol;
              break;
            case "click":
              if (t.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g2 = Su;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g2 = tc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g2 = yc;
              break;
            case ns:
            case ts:
            case rs:
              g2 = ic;
              break;
            case ls:
              g2 = wc;
              break;
            case "scroll":
              g2 = ec;
              break;
            case "wheel":
              g2 = kc;
              break;
            case "copy":
            case "cut":
            case "paste":
              g2 = oc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g2 = Eu;
          }
          var k2 = (n2 & 4) !== 0, j = !k2 && e === "scroll", c2 = k2 ? p !== null ? p + "Capture" : null : p;
          k2 = [];
          for (var a = d2, f2; a !== null; ) {
            f2 = a;
            var y2 = f2.stateNode;
            if (f2.tag === 5 && y2 !== null && (f2 = y2, c2 !== null && (y2 = St(a, c2), y2 != null && k2.push(zt(a, y2, f2)))), j) break;
            a = a.return;
          }
          0 < k2.length && (p = new g2(p, S2, null, t, m2), h3.push({
            event: p,
            listeners: k2
          }));
        }
      }
      if ((n2 & 7) === 0) {
        e: {
          if (p = e === "mouseover" || e === "pointerover", g2 = e === "mouseout" || e === "pointerout", p && t !== Rl && (S2 = t.relatedTarget || t.fromElement) && (cn(S2) || S2[Ie3])) break e;
          if ((g2 || p) && (p = m2.window === m2 ? m2 : (p = m2.ownerDocument) ? p.defaultView || p.parentWindow : globalThis, g2 ? (S2 = t.relatedTarget || t.toElement, g2 = d2, S2 = S2 ? cn(S2) : null, S2 !== null && (j = kn(S2), S2 !== j || S2.tag !== 5 && S2.tag !== 6) && (S2 = null)) : (g2 = null, S2 = d2), g2 !== S2)) {
            if (k2 = Su, y2 = "onMouseLeave", c2 = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (k2 = Eu, y2 = "onPointerLeave", c2 = "onPointerEnter", a = "pointer"), j = g2 == null ? p : Ln(g2), f2 = S2 == null ? p : Ln(S2), p = new k2(y2, a + "leave", g2, t, m2), p.target = j, p.relatedTarget = f2, y2 = null, cn(m2) === d2 && (k2 = new k2(c2, a + "enter", S2, t, m2), k2.target = f2, k2.relatedTarget = j, y2 = k2), j = y2, g2 && S2) n: {
              for (k2 = g2, c2 = S2, a = 0, f2 = k2; f2; f2 = Cn(f2)) a++;
              for (f2 = 0, y2 = c2; y2; y2 = Cn(y2)) f2++;
              for (; 0 < a - f2; ) k2 = Cn(k2), a--;
              for (; 0 < f2 - a; ) c2 = Cn(c2), f2--;
              for (; a--; ) {
                if (k2 === c2 || c2 !== null && k2 === c2.alternate) break n;
                k2 = Cn(k2), c2 = Cn(c2);
              }
              k2 = null;
            }
            else k2 = null;
            g2 !== null && Ru(h3, p, g2, k2, false), S2 !== null && j !== null && Ru(h3, j, S2, k2, true);
          }
        }
        e: {
          if (p = d2 ? Ln(d2) : globalThis, g2 = p.nodeName && p.nodeName.toLowerCase(), g2 === "select" || g2 === "input" && p.type === "file") var E2 = Pc;
          else if (Nu(p)) if (Zo) E2 = Dc;
          else {
            E2 = Tc;
            var C = Lc;
          }
          else (g2 = p.nodeName) && g2.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (E2 = Mc);
          if (E2 && (E2 = E2(e, d2))) {
            Go(h3, E2, t, m2);
            break e;
          }
          C && C(e, p, d2), e === "focusout" && (C = p._wrapperState) && C.controlled && p.type === "number" && Ll(p, "number", p.value);
        }
        switch (C = d2 ? Ln(d2) : globalThis, e) {
          case "focusin":
            (Nu(C) || C.contentEditable === "true") && (zn = C, Bl = d2, pt = null);
            break;
          case "focusout":
            pt = Bl = zn = null;
            break;
          case "mousedown":
            Hl = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Hl = false, Lu(h3, t, m2);
            break;
          case "selectionchange":
            if (Fc) break;
          case "keydown":
          case "keyup":
            Lu(h3, t, m2);
        }
        var x3;
        if (Pi) e: {
          switch (e) {
            case "compositionstart":
              var N = "onCompositionStart";
              break e;
            case "compositionend":
              N = "onCompositionEnd";
              break e;
            case "compositionupdate":
              N = "onCompositionUpdate";
              break e;
          }
          N = void 0;
        }
        else _n ? Yo(e, t) && (N = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (N = "onCompositionStart");
        N && (Ko && t.locale !== "ko" && (_n || N !== "onCompositionStart" ? N === "onCompositionEnd" && _n && (x3 = $o()) : (Ke = m2, Ni = "value" in Ke ? Ke.value : Ke.textContent, _n = true)), C = kr(d2, N), 0 < C.length && (N = new ku(N, e, null, t, m2), h3.push({
          event: N,
          listeners: C
        }), x3 ? N.data = x3 : (x3 = Xo(t), x3 !== null && (N.data = x3)))), (x3 = Cc ? xc(e, t) : Nc(e, t)) && (d2 = kr(d2, "onBeforeInput"), 0 < d2.length && (m2 = new ku("onBeforeInput", "beforeinput", null, t, m2), h3.push({
          event: m2,
          listeners: d2
        }), m2.data = x3));
      }
      us(h3, n2);
    });
  }
  function zt(e, n2, t) {
    return {
      instance: e,
      listener: n2,
      currentTarget: t
    };
  }
  function kr(e, n2) {
    for (var t = n2 + "Capture", r = []; e !== null; ) {
      var l2 = e, i = l2.stateNode;
      l2.tag === 5 && i !== null && (l2 = i, i = St(e, t), i != null && r.unshift(zt(e, i, l2)), i = St(e, n2), i != null && r.push(zt(e, i, l2))), e = e.return;
    }
    return r;
  }
  function Cn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ru(e, n2, t, r, l2) {
    for (var i = n2._reactName, u2 = []; t !== null && t !== r; ) {
      var o = t, s = o.alternate, d2 = o.stateNode;
      if (s !== null && s === r) break;
      o.tag === 5 && d2 !== null && (o = d2, l2 ? (s = St(t, i), s != null && u2.unshift(zt(t, s, o))) : l2 || (s = St(t, i), s != null && u2.push(zt(t, s, o)))), t = t.return;
    }
    u2.length !== 0 && e.push({
      event: n2,
      listeners: u2
    });
  }
  var jc = /\r\n?/g, Uc = /\u0000|\uFFFD/g;
  function Fu(e) {
    return (typeof e == "string" ? e : "" + e).replace(jc, `
`).replace(Uc, "");
  }
  function qt(e, n2, t) {
    if (n2 = Fu(n2), Fu(e) !== n2 && t) throw Error(v(425));
  }
  function Er() {
  }
  var Wl = null, Ql = null;
  function $l(e, n2) {
    return e === "textarea" || e === "noscript" || typeof n2.children == "string" || typeof n2.children == "number" || typeof n2.dangerouslySetInnerHTML == "object" && n2.dangerouslySetInnerHTML !== null && n2.dangerouslySetInnerHTML.__html != null;
  }
  var Kl = typeof setTimeout == "function" ? setTimeout : void 0, Vc = typeof clearTimeout == "function" ? clearTimeout : void 0, Iu = typeof Promise == "function" ? Promise : void 0, Ac = typeof queueMicrotask == "function" ? queueMicrotask : typeof Iu < "u" ? function(e) {
    return Iu.resolve(null).then(e).catch(Bc);
  } : Kl;
  function Bc(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function dl(e, n2) {
    var t = n2, r = 0;
    do {
      var l2 = t.nextSibling;
      if (e.removeChild(t), l2 && l2.nodeType === 8) if (t = l2.data, t === "/$") {
        if (r === 0) {
          e.removeChild(l2), Ct(n2);
          return;
        }
        r--;
      } else t !== "$" && t !== "$?" && t !== "$!" || r++;
      t = l2;
    } while (t);
    Ct(n2);
  }
  function Je(e) {
    for (; e != null; e = e.nextSibling) {
      var n2 = e.nodeType;
      if (n2 === 1 || n2 === 3) break;
      if (n2 === 8) {
        if (n2 = e.data, n2 === "$" || n2 === "$!" || n2 === "$?") break;
        if (n2 === "/$") return null;
      }
    }
    return e;
  }
  function ju(e) {
    e = e.previousSibling;
    for (var n2 = 0; e; ) {
      if (e.nodeType === 8) {
        var t = e.data;
        if (t === "$" || t === "$!" || t === "$?") {
          if (n2 === 0) return e;
          n2--;
        } else t === "/$" && n2++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Zn = Math.random().toString(36).slice(2), ze2 = "__reactFiber$" + Zn, Pt = "__reactProps$" + Zn, Ie3 = "__reactContainer$" + Zn, Yl = "__reactEvents$" + Zn, Hc = "__reactListeners$" + Zn, Wc = "__reactHandles$" + Zn;
  function cn(e) {
    var n2 = e[ze2];
    if (n2) return n2;
    for (var t = e.parentNode; t; ) {
      if (n2 = t[Ie3] || t[ze2]) {
        if (t = n2.alternate, n2.child !== null || t !== null && t.child !== null) for (e = ju(e); e !== null; ) {
          if (t = e[ze2]) return t;
          e = ju(e);
        }
        return n2;
      }
      e = t, t = e.parentNode;
    }
    return null;
  }
  function jt(e) {
    return e = e[ze2] || e[Ie3], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ln(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(v(33));
  }
  function Hr(e) {
    return e[Pt] || null;
  }
  var Xl = [], Tn = -1;
  function un(e) {
    return {
      current: e
    };
  }
  function M2(e) {
    0 > Tn || (e.current = Xl[Tn], Xl[Tn] = null, Tn--);
  }
  function L2(e, n2) {
    Tn++, Xl[Tn] = e.current, e.current = n2;
  }
  var rn = {}, J = un(rn), re = un(false), hn = rn;
  function Wn(e, n2) {
    var t = e.type.contextTypes;
    if (!t) return rn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === n2) return r.__reactInternalMemoizedMaskedChildContext;
    var l2 = {}, i;
    for (i in t) l2[i] = n2[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = n2, e.__reactInternalMemoizedMaskedChildContext = l2), l2;
  }
  function le2(e) {
    return e = e.childContextTypes, e != null;
  }
  function Cr() {
    M2(re), M2(J);
  }
  function Uu(e, n2, t) {
    if (J.current !== rn) throw Error(v(168));
    L2(J, n2), L2(re, t);
  }
  function ss(e, n2, t) {
    var r = e.stateNode;
    if (n2 = n2.childContextTypes, typeof r.getChildContext != "function") return t;
    r = r.getChildContext();
    for (var l2 in r) if (!(l2 in n2)) throw Error(v(108, La(e) || "Unknown", l2));
    return F2({}, t, r);
  }
  function xr(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || rn, hn = J.current, L2(J, e), L2(re, re.current), true;
  }
  function Vu(e, n2, t) {
    var r = e.stateNode;
    if (!r) throw Error(v(169));
    t ? (e = ss(e, n2, hn), r.__reactInternalMemoizedMergedChildContext = e, M2(re), M2(J), L2(J, e)) : M2(re), L2(re, t);
  }
  var Me2 = null, Wr = false, pl = false;
  function as(e) {
    Me2 === null ? Me2 = [
      e
    ] : Me2.push(e);
  }
  function Qc(e) {
    Wr = true, as(e);
  }
  function on() {
    if (!pl && Me2 !== null) {
      pl = true;
      var e = 0, n2 = P;
      try {
        var t = Me2;
        for (P = 1; e < t.length; e++) {
          var r = t[e];
          do
            r = r(true);
          while (r !== null);
        }
        Me2 = null, Wr = false;
      } catch (l2) {
        throw Me2 !== null && (Me2 = Me2.slice(e + 1)), Ro(ki, on), l2;
      } finally {
        P = n2, pl = false;
      }
    }
    return null;
  }
  var Mn = [], Dn = 0, Nr = null, _r = 0, de3 = [], pe3 = 0, vn = null, De2 = 1, Oe2 = "";
  function sn(e, n2) {
    Mn[Dn++] = _r, Mn[Dn++] = Nr, Nr = e, _r = n2;
  }
  function cs(e, n2, t) {
    de3[pe3++] = De2, de3[pe3++] = Oe2, de3[pe3++] = vn, vn = e;
    var r = De2;
    e = Oe2;
    var l2 = 32 - Ee2(r) - 1;
    r &= ~(1 << l2), t += 1;
    var i = 32 - Ee2(n2) + l2;
    if (30 < i) {
      var u2 = l2 - l2 % 5;
      i = (r & (1 << u2) - 1).toString(32), r >>= u2, l2 -= u2, De2 = 1 << 32 - Ee2(n2) + l2 | t << l2 | r, Oe2 = i + e;
    } else De2 = 1 << i | t << l2 | r, Oe2 = e;
  }
  function Ti(e) {
    e.return !== null && (sn(e, 1), cs(e, 1, 0));
  }
  function Mi(e) {
    for (; e === Nr; ) Nr = Mn[--Dn], Mn[Dn] = null, _r = Mn[--Dn], Mn[Dn] = null;
    for (; e === vn; ) vn = de3[--pe3], de3[pe3] = null, Oe2 = de3[--pe3], de3[pe3] = null, De2 = de3[--pe3], de3[pe3] = null;
  }
  var se2 = null, oe2 = null, D2 = false, ke3 = null;
  function fs(e, n2) {
    var t = me3(5, null, null, 0);
    t.elementType = "DELETED", t.stateNode = n2, t.return = e, n2 = e.deletions, n2 === null ? (e.deletions = [
      t
    ], e.flags |= 16) : n2.push(t);
  }
  function Au(e, n2) {
    switch (e.tag) {
      case 5:
        var t = e.type;
        return n2 = n2.nodeType !== 1 || t.toLowerCase() !== n2.nodeName.toLowerCase() ? null : n2, n2 !== null ? (e.stateNode = n2, se2 = e, oe2 = Je(n2.firstChild), true) : false;
      case 6:
        return n2 = e.pendingProps === "" || n2.nodeType !== 3 ? null : n2, n2 !== null ? (e.stateNode = n2, se2 = e, oe2 = null, true) : false;
      case 13:
        return n2 = n2.nodeType !== 8 ? null : n2, n2 !== null ? (t = vn !== null ? {
          id: De2,
          overflow: Oe2
        } : null, e.memoizedState = {
          dehydrated: n2,
          treeContext: t,
          retryLane: 1073741824
        }, t = me3(18, null, null, 0), t.stateNode = n2, t.return = e, e.child = t, se2 = e, oe2 = null, true) : false;
      default:
        return false;
    }
  }
  function Gl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Zl(e) {
    if (D2) {
      var n2 = oe2;
      if (n2) {
        var t = n2;
        if (!Au(e, n2)) {
          if (Gl(e)) throw Error(v(418));
          n2 = Je(t.nextSibling);
          var r = se2;
          n2 && Au(e, n2) ? fs(r, t) : (e.flags = e.flags & -4097 | 2, D2 = false, se2 = e);
        }
      } else {
        if (Gl(e)) throw Error(v(418));
        e.flags = e.flags & -4097 | 2, D2 = false, se2 = e;
      }
    }
  }
  function Bu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    se2 = e;
  }
  function bt(e) {
    if (e !== se2) return false;
    if (!D2) return Bu(e), D2 = true, false;
    var n2;
    if ((n2 = e.tag !== 3) && !(n2 = e.tag !== 5) && (n2 = e.type, n2 = n2 !== "head" && n2 !== "body" && !$l(e.type, e.memoizedProps)), n2 && (n2 = oe2)) {
      if (Gl(e)) throw ds(), Error(v(418));
      for (; n2; ) fs(e, n2), n2 = Je(n2.nextSibling);
    }
    if (Bu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(v(317));
      e: {
        for (e = e.nextSibling, n2 = 0; e; ) {
          if (e.nodeType === 8) {
            var t = e.data;
            if (t === "/$") {
              if (n2 === 0) {
                oe2 = Je(e.nextSibling);
                break e;
              }
              n2--;
            } else t !== "$" && t !== "$!" && t !== "$?" || n2++;
          }
          e = e.nextSibling;
        }
        oe2 = null;
      }
    } else oe2 = se2 ? Je(e.stateNode.nextSibling) : null;
    return true;
  }
  function ds() {
    for (var e = oe2; e; ) e = Je(e.nextSibling);
  }
  function Qn() {
    oe2 = se2 = null, D2 = false;
  }
  function Di(e) {
    ke3 === null ? ke3 = [
      e
    ] : ke3.push(e);
  }
  var $c = Ve2.ReactCurrentBatchConfig;
  function nt(e, n2, t) {
    if (e = t.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (t._owner) {
        if (t = t._owner, t) {
          if (t.tag !== 1) throw Error(v(309));
          var r = t.stateNode;
        }
        if (!r) throw Error(v(147, e));
        var l2 = r, i = "" + e;
        return n2 !== null && n2.ref !== null && typeof n2.ref == "function" && n2.ref._stringRef === i ? n2.ref : (n2 = function(u2) {
          var o = l2.refs;
          u2 === null ? delete o[i] : o[i] = u2;
        }, n2._stringRef = i, n2);
      }
      if (typeof e != "string") throw Error(v(284));
      if (!t._owner) throw Error(v(290, e));
    }
    return e;
  }
  function er(e, n2) {
    throw e = Object.prototype.toString.call(n2), Error(v(31, e === "[object Object]" ? "object with keys {" + Object.keys(n2).join(", ") + "}" : e));
  }
  function Hu(e) {
    var n2 = e._init;
    return n2(e._payload);
  }
  function ps(e) {
    function n2(c2, a) {
      if (e) {
        var f2 = c2.deletions;
        f2 === null ? (c2.deletions = [
          a
        ], c2.flags |= 16) : f2.push(a);
      }
    }
    function t(c2, a) {
      if (!e) return null;
      for (; a !== null; ) n2(c2, a), a = a.sibling;
      return null;
    }
    function r(c2, a) {
      for (c2 = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? c2.set(a.key, a) : c2.set(a.index, a), a = a.sibling;
      return c2;
    }
    function l2(c2, a) {
      return c2 = nn(c2, a), c2.index = 0, c2.sibling = null, c2;
    }
    function i(c2, a, f2) {
      return c2.index = f2, e ? (f2 = c2.alternate, f2 !== null ? (f2 = f2.index, f2 < a ? (c2.flags |= 2, a) : f2) : (c2.flags |= 2, a)) : (c2.flags |= 1048576, a);
    }
    function u2(c2) {
      return e && c2.alternate === null && (c2.flags |= 2), c2;
    }
    function o(c2, a, f2, y2) {
      return a === null || a.tag !== 6 ? (a = Sl(f2, c2.mode, y2), a.return = c2, a) : (a = l2(a, f2), a.return = c2, a);
    }
    function s(c2, a, f2, y2) {
      var E2 = f2.type;
      return E2 === Nn ? m2(c2, a, f2.props.children, y2, f2.key) : a !== null && (a.elementType === E2 || typeof E2 == "object" && E2 !== null && E2.$$typeof === He2 && Hu(E2) === a.type) ? (y2 = l2(a, f2.props), y2.ref = nt(c2, a, f2), y2.return = c2, y2) : (y2 = pr(f2.type, f2.key, f2.props, null, c2.mode, y2), y2.ref = nt(c2, a, f2), y2.return = c2, y2);
    }
    function d2(c2, a, f2, y2) {
      return a === null || a.tag !== 4 || a.stateNode.containerInfo !== f2.containerInfo || a.stateNode.implementation !== f2.implementation ? (a = kl(f2, c2.mode, y2), a.return = c2, a) : (a = l2(a, f2.children || []), a.return = c2, a);
    }
    function m2(c2, a, f2, y2, E2) {
      return a === null || a.tag !== 7 ? (a = mn(f2, c2.mode, y2, E2), a.return = c2, a) : (a = l2(a, f2), a.return = c2, a);
    }
    function h3(c2, a, f2) {
      if (typeof a == "string" && a !== "" || typeof a == "number") return a = Sl("" + a, c2.mode, f2), a.return = c2, a;
      if (typeof a == "object" && a !== null) {
        switch (a.$$typeof) {
          case Vt:
            return f2 = pr(a.type, a.key, a.props, null, c2.mode, f2), f2.ref = nt(c2, null, a), f2.return = c2, f2;
          case xn:
            return a = kl(a, c2.mode, f2), a.return = c2, a;
          case He2:
            var y2 = a._init;
            return h3(c2, y2(a._payload), f2);
        }
        if (ut(a) || Jn(a)) return a = mn(a, c2.mode, f2, null), a.return = c2, a;
        er(c2, a);
      }
      return null;
    }
    function p(c2, a, f2, y2) {
      var E2 = a !== null ? a.key : null;
      if (typeof f2 == "string" && f2 !== "" || typeof f2 == "number") return E2 !== null ? null : o(c2, a, "" + f2, y2);
      if (typeof f2 == "object" && f2 !== null) {
        switch (f2.$$typeof) {
          case Vt:
            return f2.key === E2 ? s(c2, a, f2, y2) : null;
          case xn:
            return f2.key === E2 ? d2(c2, a, f2, y2) : null;
          case He2:
            return E2 = f2._init, p(c2, a, E2(f2._payload), y2);
        }
        if (ut(f2) || Jn(f2)) return E2 !== null ? null : m2(c2, a, f2, y2, null);
        er(c2, f2);
      }
      return null;
    }
    function g2(c2, a, f2, y2, E2) {
      if (typeof y2 == "string" && y2 !== "" || typeof y2 == "number") return c2 = c2.get(f2) || null, o(a, c2, "" + y2, E2);
      if (typeof y2 == "object" && y2 !== null) {
        switch (y2.$$typeof) {
          case Vt:
            return c2 = c2.get(y2.key === null ? f2 : y2.key) || null, s(a, c2, y2, E2);
          case xn:
            return c2 = c2.get(y2.key === null ? f2 : y2.key) || null, d2(a, c2, y2, E2);
          case He2:
            var C = y2._init;
            return g2(c2, a, f2, C(y2._payload), E2);
        }
        if (ut(y2) || Jn(y2)) return c2 = c2.get(f2) || null, m2(a, c2, y2, E2, null);
        er(a, y2);
      }
      return null;
    }
    function S2(c2, a, f2, y2) {
      for (var E2 = null, C = null, x3 = a, N = a = 0, H2 = null; x3 !== null && N < f2.length; N++) {
        x3.index > N ? (H2 = x3, x3 = null) : H2 = x3.sibling;
        var z2 = p(c2, x3, f2[N], y2);
        if (z2 === null) {
          x3 === null && (x3 = H2);
          break;
        }
        e && x3 && z2.alternate === null && n2(c2, x3), a = i(z2, a, N), C === null ? E2 = z2 : C.sibling = z2, C = z2, x3 = H2;
      }
      if (N === f2.length) return t(c2, x3), D2 && sn(c2, N), E2;
      if (x3 === null) {
        for (; N < f2.length; N++) x3 = h3(c2, f2[N], y2), x3 !== null && (a = i(x3, a, N), C === null ? E2 = x3 : C.sibling = x3, C = x3);
        return D2 && sn(c2, N), E2;
      }
      for (x3 = r(c2, x3); N < f2.length; N++) H2 = g2(x3, c2, N, f2[N], y2), H2 !== null && (e && H2.alternate !== null && x3.delete(H2.key === null ? N : H2.key), a = i(H2, a, N), C === null ? E2 = H2 : C.sibling = H2, C = H2);
      return e && x3.forEach(function(Ae2) {
        return n2(c2, Ae2);
      }), D2 && sn(c2, N), E2;
    }
    function k2(c2, a, f2, y2) {
      var E2 = Jn(f2);
      if (typeof E2 != "function") throw Error(v(150));
      if (f2 = E2.call(f2), f2 == null) throw Error(v(151));
      for (var C = E2 = null, x3 = a, N = a = 0, H2 = null, z2 = f2.next(); x3 !== null && !z2.done; N++, z2 = f2.next()) {
        x3.index > N ? (H2 = x3, x3 = null) : H2 = x3.sibling;
        var Ae2 = p(c2, x3, z2.value, y2);
        if (Ae2 === null) {
          x3 === null && (x3 = H2);
          break;
        }
        e && x3 && Ae2.alternate === null && n2(c2, x3), a = i(Ae2, a, N), C === null ? E2 = Ae2 : C.sibling = Ae2, C = Ae2, x3 = H2;
      }
      if (z2.done) return t(c2, x3), D2 && sn(c2, N), E2;
      if (x3 === null) {
        for (; !z2.done; N++, z2 = f2.next()) z2 = h3(c2, z2.value, y2), z2 !== null && (a = i(z2, a, N), C === null ? E2 = z2 : C.sibling = z2, C = z2);
        return D2 && sn(c2, N), E2;
      }
      for (x3 = r(c2, x3); !z2.done; N++, z2 = f2.next()) z2 = g2(x3, c2, N, z2.value, y2), z2 !== null && (e && z2.alternate !== null && x3.delete(z2.key === null ? N : z2.key), a = i(z2, a, N), C === null ? E2 = z2 : C.sibling = z2, C = z2);
      return e && x3.forEach(function(ha) {
        return n2(c2, ha);
      }), D2 && sn(c2, N), E2;
    }
    function j(c2, a, f2, y2) {
      if (typeof f2 == "object" && f2 !== null && f2.type === Nn && f2.key === null && (f2 = f2.props.children), typeof f2 == "object" && f2 !== null) {
        switch (f2.$$typeof) {
          case Vt:
            e: {
              for (var E2 = f2.key, C = a; C !== null; ) {
                if (C.key === E2) {
                  if (E2 = f2.type, E2 === Nn) {
                    if (C.tag === 7) {
                      t(c2, C.sibling), a = l2(C, f2.props.children), a.return = c2, c2 = a;
                      break e;
                    }
                  } else if (C.elementType === E2 || typeof E2 == "object" && E2 !== null && E2.$$typeof === He2 && Hu(E2) === C.type) {
                    t(c2, C.sibling), a = l2(C, f2.props), a.ref = nt(c2, C, f2), a.return = c2, c2 = a;
                    break e;
                  }
                  t(c2, C);
                  break;
                } else n2(c2, C);
                C = C.sibling;
              }
              f2.type === Nn ? (a = mn(f2.props.children, c2.mode, y2, f2.key), a.return = c2, c2 = a) : (y2 = pr(f2.type, f2.key, f2.props, null, c2.mode, y2), y2.ref = nt(c2, a, f2), y2.return = c2, c2 = y2);
            }
            return u2(c2);
          case xn:
            e: {
              for (C = f2.key; a !== null; ) {
                if (a.key === C) if (a.tag === 4 && a.stateNode.containerInfo === f2.containerInfo && a.stateNode.implementation === f2.implementation) {
                  t(c2, a.sibling), a = l2(a, f2.children || []), a.return = c2, c2 = a;
                  break e;
                } else {
                  t(c2, a);
                  break;
                }
                else n2(c2, a);
                a = a.sibling;
              }
              a = kl(f2, c2.mode, y2), a.return = c2, c2 = a;
            }
            return u2(c2);
          case He2:
            return C = f2._init, j(c2, a, C(f2._payload), y2);
        }
        if (ut(f2)) return S2(c2, a, f2, y2);
        if (Jn(f2)) return k2(c2, a, f2, y2);
        er(c2, f2);
      }
      return typeof f2 == "string" && f2 !== "" || typeof f2 == "number" ? (f2 = "" + f2, a !== null && a.tag === 6 ? (t(c2, a.sibling), a = l2(a, f2), a.return = c2, c2 = a) : (t(c2, a), a = Sl(f2, c2.mode, y2), a.return = c2, c2 = a), u2(c2)) : t(c2, a);
    }
    return j;
  }
  var $n = ps(true), ms = ps(false), zr = un(null), Pr = null, On = null, Oi = null;
  function Ri() {
    Oi = On = Pr = null;
  }
  function Fi(e) {
    var n2 = zr.current;
    M2(zr), e._currentValue = n2;
  }
  function Jl(e, n2, t) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & n2) !== n2 ? (e.childLanes |= n2, r !== null && (r.childLanes |= n2)) : r !== null && (r.childLanes & n2) !== n2 && (r.childLanes |= n2), e === t) break;
      e = e.return;
    }
  }
  function An(e, n2) {
    Pr = e, Oi = On = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & n2) !== 0 && (te = true), e.firstContext = null);
  }
  function ve3(e) {
    var n2 = e._currentValue;
    if (Oi !== e) if (e = {
      context: e,
      memoizedValue: n2,
      next: null
    }, On === null) {
      if (Pr === null) throw Error(v(308));
      On = e, Pr.dependencies = {
        lanes: 0,
        firstContext: e
      };
    } else On = On.next = e;
    return n2;
  }
  var fn = null;
  function Ii(e) {
    fn === null ? fn = [
      e
    ] : fn.push(e);
  }
  function hs(e, n2, t, r) {
    var l2 = n2.interleaved;
    return l2 === null ? (t.next = t, Ii(n2)) : (t.next = l2.next, l2.next = t), n2.interleaved = t, je2(e, r);
  }
  function je2(e, n2) {
    e.lanes |= n2;
    var t = e.alternate;
    for (t !== null && (t.lanes |= n2), t = e, e = e.return; e !== null; ) e.childLanes |= n2, t = e.alternate, t !== null && (t.childLanes |= n2), t = e, e = e.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var We2 = false;
  function ji(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: {
        pending: null,
        interleaved: null,
        lanes: 0
      },
      effects: null
    };
  }
  function vs(e, n2) {
    e = e.updateQueue, n2.updateQueue === e && (n2.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      effects: e.effects
    });
  }
  function Re2(e, n2) {
    return {
      eventTime: e,
      lane: n2,
      tag: 0,
      payload: null,
      callback: null,
      next: null
    };
  }
  function qe2(e, n2, t) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (_2 & 2) !== 0) {
      var l2 = r.pending;
      return l2 === null ? n2.next = n2 : (n2.next = l2.next, l2.next = n2), r.pending = n2, je2(e, t);
    }
    return l2 = r.interleaved, l2 === null ? (n2.next = n2, Ii(r)) : (n2.next = l2.next, l2.next = n2), r.interleaved = n2, je2(e, t);
  }
  function or(e, n2, t) {
    if (n2 = n2.updateQueue, n2 !== null && (n2 = n2.shared, (t & 4194240) !== 0)) {
      var r = n2.lanes;
      r &= e.pendingLanes, t |= r, n2.lanes = t, Ei(e, t);
    }
  }
  function Wu(e, n2) {
    var t = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, t === r)) {
      var l2 = null, i = null;
      if (t = t.firstBaseUpdate, t !== null) {
        do {
          var u2 = {
            eventTime: t.eventTime,
            lane: t.lane,
            tag: t.tag,
            payload: t.payload,
            callback: t.callback,
            next: null
          };
          i === null ? l2 = i = u2 : i = i.next = u2, t = t.next;
        } while (t !== null);
        i === null ? l2 = i = n2 : i = i.next = n2;
      } else l2 = i = n2;
      t = {
        baseState: r.baseState,
        firstBaseUpdate: l2,
        lastBaseUpdate: i,
        shared: r.shared,
        effects: r.effects
      }, e.updateQueue = t;
      return;
    }
    e = t.lastBaseUpdate, e === null ? t.firstBaseUpdate = n2 : e.next = n2, t.lastBaseUpdate = n2;
  }
  function Lr(e, n2, t, r) {
    var l2 = e.updateQueue;
    We2 = false;
    var i = l2.firstBaseUpdate, u2 = l2.lastBaseUpdate, o = l2.shared.pending;
    if (o !== null) {
      l2.shared.pending = null;
      var s = o, d2 = s.next;
      s.next = null, u2 === null ? i = d2 : u2.next = d2, u2 = s;
      var m2 = e.alternate;
      m2 !== null && (m2 = m2.updateQueue, o = m2.lastBaseUpdate, o !== u2 && (o === null ? m2.firstBaseUpdate = d2 : o.next = d2, m2.lastBaseUpdate = s));
    }
    if (i !== null) {
      var h3 = l2.baseState;
      u2 = 0, m2 = d2 = s = null, o = i;
      do {
        var p = o.lane, g2 = o.eventTime;
        if ((r & p) === p) {
          m2 !== null && (m2 = m2.next = {
            eventTime: g2,
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          });
          e: {
            var S2 = e, k2 = o;
            switch (p = n2, g2 = t, k2.tag) {
              case 1:
                if (S2 = k2.payload, typeof S2 == "function") {
                  h3 = S2.call(g2, h3, p);
                  break e;
                }
                h3 = S2;
                break e;
              case 3:
                S2.flags = S2.flags & -65537 | 128;
              case 0:
                if (S2 = k2.payload, p = typeof S2 == "function" ? S2.call(g2, h3, p) : S2, p == null) break e;
                h3 = F2({}, h3, p);
                break e;
              case 2:
                We2 = true;
            }
          }
          o.callback !== null && o.lane !== 0 && (e.flags |= 64, p = l2.effects, p === null ? l2.effects = [
            o
          ] : p.push(o));
        } else g2 = {
          eventTime: g2,
          lane: p,
          tag: o.tag,
          payload: o.payload,
          callback: o.callback,
          next: null
        }, m2 === null ? (d2 = m2 = g2, s = h3) : m2 = m2.next = g2, u2 |= p;
        if (o = o.next, o === null) {
          if (o = l2.shared.pending, o === null) break;
          p = o, o = p.next, p.next = null, l2.lastBaseUpdate = p, l2.shared.pending = null;
        }
      } while (true);
      if (m2 === null && (s = h3), l2.baseState = s, l2.firstBaseUpdate = d2, l2.lastBaseUpdate = m2, n2 = l2.shared.interleaved, n2 !== null) {
        l2 = n2;
        do
          u2 |= l2.lane, l2 = l2.next;
        while (l2 !== n2);
      } else i === null && (l2.shared.lanes = 0);
      gn |= u2, e.lanes = u2, e.memoizedState = h3;
    }
  }
  function Qu(e, n2, t) {
    if (e = n2.effects, n2.effects = null, e !== null) for (n2 = 0; n2 < e.length; n2++) {
      var r = e[n2], l2 = r.callback;
      if (l2 !== null) {
        if (r.callback = null, r = t, typeof l2 != "function") throw Error(v(191, l2));
        l2.call(r);
      }
    }
  }
  var Ut = {}, Le2 = un(Ut), Lt = un(Ut), Tt = un(Ut);
  function dn(e) {
    if (e === Ut) throw Error(v(174));
    return e;
  }
  function Ui(e, n2) {
    switch (L2(Tt, n2), L2(Lt, e), L2(Le2, Ut), e = n2.nodeType, e) {
      case 9:
      case 11:
        n2 = (n2 = n2.documentElement) ? n2.namespaceURI : Ml(null, "");
        break;
      default:
        e = e === 8 ? n2.parentNode : n2, n2 = e.namespaceURI || null, e = e.tagName, n2 = Ml(n2, e);
    }
    M2(Le2), L2(Le2, n2);
  }
  function Kn() {
    M2(Le2), M2(Lt), M2(Tt);
  }
  function ys(e) {
    dn(Tt.current);
    var n2 = dn(Le2.current), t = Ml(n2, e.type);
    n2 !== t && (L2(Lt, e), L2(Le2, t));
  }
  function Vi(e) {
    Lt.current === e && (M2(Le2), M2(Lt));
  }
  var O2 = un(0);
  function Tr(e) {
    for (var n2 = e; n2 !== null; ) {
      if (n2.tag === 13) {
        var t = n2.memoizedState;
        if (t !== null && (t = t.dehydrated, t === null || t.data === "$?" || t.data === "$!")) return n2;
      } else if (n2.tag === 19 && n2.memoizedProps.revealOrder !== void 0) {
        if ((n2.flags & 128) !== 0) return n2;
      } else if (n2.child !== null) {
        n2.child.return = n2, n2 = n2.child;
        continue;
      }
      if (n2 === e) break;
      for (; n2.sibling === null; ) {
        if (n2.return === null || n2.return === e) return null;
        n2 = n2.return;
      }
      n2.sibling.return = n2.return, n2 = n2.sibling;
    }
    return null;
  }
  var ml = [];
  function Ai() {
    for (var e = 0; e < ml.length; e++) ml[e]._workInProgressVersionPrimary = null;
    ml.length = 0;
  }
  var sr = Ve2.ReactCurrentDispatcher, hl = Ve2.ReactCurrentBatchConfig, yn = 0, R2 = null, A2 = null, W = null, Mr = false, mt = false, Mt = 0, Kc = 0;
  function X2() {
    throw Error(v(321));
  }
  function Bi(e, n2) {
    if (n2 === null) return false;
    for (var t = 0; t < n2.length && t < e.length; t++) if (!xe3(e[t], n2[t])) return false;
    return true;
  }
  function Hi(e, n2, t, r, l2, i) {
    if (yn = i, R2 = n2, n2.memoizedState = null, n2.updateQueue = null, n2.lanes = 0, sr.current = e === null || e.memoizedState === null ? Zc : Jc, e = t(r, l2), mt) {
      i = 0;
      do {
        if (mt = false, Mt = 0, 25 <= i) throw Error(v(301));
        i += 1, W = A2 = null, n2.updateQueue = null, sr.current = qc, e = t(r, l2);
      } while (mt);
    }
    if (sr.current = Dr, n2 = A2 !== null && A2.next !== null, yn = 0, W = A2 = R2 = null, Mr = false, n2) throw Error(v(300));
    return e;
  }
  function Wi() {
    var e = Mt !== 0;
    return Mt = 0, e;
  }
  function _e3() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return W === null ? R2.memoizedState = W = e : W = W.next = e, W;
  }
  function ye3() {
    if (A2 === null) {
      var e = R2.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = A2.next;
    var n2 = W === null ? R2.memoizedState : W.next;
    if (n2 !== null) W = n2, A2 = e;
    else {
      if (e === null) throw Error(v(310));
      A2 = e, e = {
        memoizedState: A2.memoizedState,
        baseState: A2.baseState,
        baseQueue: A2.baseQueue,
        queue: A2.queue,
        next: null
      }, W === null ? R2.memoizedState = W = e : W = W.next = e;
    }
    return W;
  }
  function Dt(e, n2) {
    return typeof n2 == "function" ? n2(e) : n2;
  }
  function vl(e) {
    var n2 = ye3(), t = n2.queue;
    if (t === null) throw Error(v(311));
    t.lastRenderedReducer = e;
    var r = A2, l2 = r.baseQueue, i = t.pending;
    if (i !== null) {
      if (l2 !== null) {
        var u2 = l2.next;
        l2.next = i.next, i.next = u2;
      }
      r.baseQueue = l2 = i, t.pending = null;
    }
    if (l2 !== null) {
      i = l2.next, r = r.baseState;
      var o = u2 = null, s = null, d2 = i;
      do {
        var m2 = d2.lane;
        if ((yn & m2) === m2) s !== null && (s = s.next = {
          lane: 0,
          action: d2.action,
          hasEagerState: d2.hasEagerState,
          eagerState: d2.eagerState,
          next: null
        }), r = d2.hasEagerState ? d2.eagerState : e(r, d2.action);
        else {
          var h3 = {
            lane: m2,
            action: d2.action,
            hasEagerState: d2.hasEagerState,
            eagerState: d2.eagerState,
            next: null
          };
          s === null ? (o = s = h3, u2 = r) : s = s.next = h3, R2.lanes |= m2, gn |= m2;
        }
        d2 = d2.next;
      } while (d2 !== null && d2 !== i);
      s === null ? u2 = r : s.next = o, xe3(r, n2.memoizedState) || (te = true), n2.memoizedState = r, n2.baseState = u2, n2.baseQueue = s, t.lastRenderedState = r;
    }
    if (e = t.interleaved, e !== null) {
      l2 = e;
      do
        i = l2.lane, R2.lanes |= i, gn |= i, l2 = l2.next;
      while (l2 !== e);
    } else l2 === null && (t.lanes = 0);
    return [
      n2.memoizedState,
      t.dispatch
    ];
  }
  function yl(e) {
    var n2 = ye3(), t = n2.queue;
    if (t === null) throw Error(v(311));
    t.lastRenderedReducer = e;
    var r = t.dispatch, l2 = t.pending, i = n2.memoizedState;
    if (l2 !== null) {
      t.pending = null;
      var u2 = l2 = l2.next;
      do
        i = e(i, u2.action), u2 = u2.next;
      while (u2 !== l2);
      xe3(i, n2.memoizedState) || (te = true), n2.memoizedState = i, n2.baseQueue === null && (n2.baseState = i), t.lastRenderedState = i;
    }
    return [
      i,
      r
    ];
  }
  function gs() {
  }
  function ws(e, n2) {
    var t = R2, r = ye3(), l2 = n2(), i = !xe3(r.memoizedState, l2);
    if (i && (r.memoizedState = l2, te = true), r = r.queue, Qi(Es.bind(null, t, r, e), [
      e
    ]), r.getSnapshot !== n2 || i || W !== null && W.memoizedState.tag & 1) {
      if (t.flags |= 2048, Ot(9, ks.bind(null, t, r, l2, n2), void 0, null), Q === null) throw Error(v(349));
      (yn & 30) !== 0 || Ss(t, n2, l2);
    }
    return l2;
  }
  function Ss(e, n2, t) {
    e.flags |= 16384, e = {
      getSnapshot: n2,
      value: t
    }, n2 = R2.updateQueue, n2 === null ? (n2 = {
      lastEffect: null,
      stores: null
    }, R2.updateQueue = n2, n2.stores = [
      e
    ]) : (t = n2.stores, t === null ? n2.stores = [
      e
    ] : t.push(e));
  }
  function ks(e, n2, t, r) {
    n2.value = t, n2.getSnapshot = r, Cs(n2) && xs(e);
  }
  function Es(e, n2, t) {
    return t(function() {
      Cs(n2) && xs(e);
    });
  }
  function Cs(e) {
    var n2 = e.getSnapshot;
    e = e.value;
    try {
      var t = n2();
      return !xe3(e, t);
    } catch {
      return true;
    }
  }
  function xs(e) {
    var n2 = je2(e, 1);
    n2 !== null && Ce2(n2, e, 1, -1);
  }
  function $u(e) {
    var n2 = _e3();
    return typeof e == "function" && (e = e()), n2.memoizedState = n2.baseState = e, e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Dt,
      lastRenderedState: e
    }, n2.queue = e, e = e.dispatch = Gc.bind(null, R2, e), [
      n2.memoizedState,
      e
    ];
  }
  function Ot(e, n2, t, r) {
    return e = {
      tag: e,
      create: n2,
      destroy: t,
      deps: r,
      next: null
    }, n2 = R2.updateQueue, n2 === null ? (n2 = {
      lastEffect: null,
      stores: null
    }, R2.updateQueue = n2, n2.lastEffect = e.next = e) : (t = n2.lastEffect, t === null ? n2.lastEffect = e.next = e : (r = t.next, t.next = e, e.next = r, n2.lastEffect = e)), e;
  }
  function Ns() {
    return ye3().memoizedState;
  }
  function ar(e, n2, t, r) {
    var l2 = _e3();
    R2.flags |= e, l2.memoizedState = Ot(1 | n2, t, void 0, r === void 0 ? null : r);
  }
  function Qr(e, n2, t, r) {
    var l2 = ye3();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (A2 !== null) {
      var u2 = A2.memoizedState;
      if (i = u2.destroy, r !== null && Bi(r, u2.deps)) {
        l2.memoizedState = Ot(n2, t, i, r);
        return;
      }
    }
    R2.flags |= e, l2.memoizedState = Ot(1 | n2, t, i, r);
  }
  function Ku(e, n2) {
    return ar(8390656, 8, e, n2);
  }
  function Qi(e, n2) {
    return Qr(2048, 8, e, n2);
  }
  function _s(e, n2) {
    return Qr(4, 2, e, n2);
  }
  function zs(e, n2) {
    return Qr(4, 4, e, n2);
  }
  function Ps(e, n2) {
    if (typeof n2 == "function") return e = e(), n2(e), function() {
      n2(null);
    };
    if (n2 != null) return e = e(), n2.current = e, function() {
      n2.current = null;
    };
  }
  function Ls(e, n2, t) {
    return t = t != null ? t.concat([
      e
    ]) : null, Qr(4, 4, Ps.bind(null, n2, e), t);
  }
  function $i() {
  }
  function Ts(e, n2) {
    var t = ye3();
    n2 = n2 === void 0 ? null : n2;
    var r = t.memoizedState;
    return r !== null && n2 !== null && Bi(n2, r[1]) ? r[0] : (t.memoizedState = [
      e,
      n2
    ], e);
  }
  function Ms(e, n2) {
    var t = ye3();
    n2 = n2 === void 0 ? null : n2;
    var r = t.memoizedState;
    return r !== null && n2 !== null && Bi(n2, r[1]) ? r[0] : (e = e(), t.memoizedState = [
      e,
      n2
    ], e);
  }
  function Ds(e, n2, t) {
    return (yn & 21) === 0 ? (e.baseState && (e.baseState = false, te = true), e.memoizedState = t) : (xe3(t, n2) || (t = jo(), R2.lanes |= t, gn |= t, e.baseState = true), n2);
  }
  function Yc(e, n2) {
    var t = P;
    P = t !== 0 && 4 > t ? t : 4, e(true);
    var r = hl.transition;
    hl.transition = {};
    try {
      e(false), n2();
    } finally {
      P = t, hl.transition = r;
    }
  }
  function Os() {
    return ye3().memoizedState;
  }
  function Xc(e, n2, t) {
    var r = en(e);
    if (t = {
      lane: r,
      action: t,
      hasEagerState: false,
      eagerState: null,
      next: null
    }, Rs(e)) Fs(n2, t);
    else if (t = hs(e, n2, t, r), t !== null) {
      var l2 = b();
      Ce2(t, e, r, l2), Is(t, n2, r);
    }
  }
  function Gc(e, n2, t) {
    var r = en(e), l2 = {
      lane: r,
      action: t,
      hasEagerState: false,
      eagerState: null,
      next: null
    };
    if (Rs(e)) Fs(n2, l2);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = n2.lastRenderedReducer, i !== null)) try {
        var u2 = n2.lastRenderedState, o = i(u2, t);
        if (l2.hasEagerState = true, l2.eagerState = o, xe3(o, u2)) {
          var s = n2.interleaved;
          s === null ? (l2.next = l2, Ii(n2)) : (l2.next = s.next, s.next = l2), n2.interleaved = l2;
          return;
        }
      } catch {
      } finally {
      }
      t = hs(e, n2, l2, r), t !== null && (l2 = b(), Ce2(t, e, r, l2), Is(t, n2, r));
    }
  }
  function Rs(e) {
    var n2 = e.alternate;
    return e === R2 || n2 !== null && n2 === R2;
  }
  function Fs(e, n2) {
    mt = Mr = true;
    var t = e.pending;
    t === null ? n2.next = n2 : (n2.next = t.next, t.next = n2), e.pending = n2;
  }
  function Is(e, n2, t) {
    if ((t & 4194240) !== 0) {
      var r = n2.lanes;
      r &= e.pendingLanes, t |= r, n2.lanes = t, Ei(e, t);
    }
  }
  var Dr = {
    readContext: ve3,
    useCallback: X2,
    useContext: X2,
    useEffect: X2,
    useImperativeHandle: X2,
    useInsertionEffect: X2,
    useLayoutEffect: X2,
    useMemo: X2,
    useReducer: X2,
    useRef: X2,
    useState: X2,
    useDebugValue: X2,
    useDeferredValue: X2,
    useTransition: X2,
    useMutableSource: X2,
    useSyncExternalStore: X2,
    useId: X2,
    unstable_isNewReconciler: false
  }, Zc = {
    readContext: ve3,
    useCallback: function(e, n2) {
      return _e3().memoizedState = [
        e,
        n2 === void 0 ? null : n2
      ], e;
    },
    useContext: ve3,
    useEffect: Ku,
    useImperativeHandle: function(e, n2, t) {
      return t = t != null ? t.concat([
        e
      ]) : null, ar(4194308, 4, Ps.bind(null, n2, e), t);
    },
    useLayoutEffect: function(e, n2) {
      return ar(4194308, 4, e, n2);
    },
    useInsertionEffect: function(e, n2) {
      return ar(4, 2, e, n2);
    },
    useMemo: function(e, n2) {
      var t = _e3();
      return n2 = n2 === void 0 ? null : n2, e = e(), t.memoizedState = [
        e,
        n2
      ], e;
    },
    useReducer: function(e, n2, t) {
      var r = _e3();
      return n2 = t !== void 0 ? t(n2) : n2, r.memoizedState = r.baseState = n2, e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n2
      }, r.queue = e, e = e.dispatch = Xc.bind(null, R2, e), [
        r.memoizedState,
        e
      ];
    },
    useRef: function(e) {
      var n2 = _e3();
      return e = {
        current: e
      }, n2.memoizedState = e;
    },
    useState: $u,
    useDebugValue: $i,
    useDeferredValue: function(e) {
      return _e3().memoizedState = e;
    },
    useTransition: function() {
      var e = $u(false), n2 = e[0];
      return e = Yc.bind(null, e[1]), _e3().memoizedState = e, [
        n2,
        e
      ];
    },
    useMutableSource: function() {
    },
    useSyncExternalStore: function(e, n2, t) {
      var r = R2, l2 = _e3();
      if (D2) {
        if (t === void 0) throw Error(v(407));
        t = t();
      } else {
        if (t = n2(), Q === null) throw Error(v(349));
        (yn & 30) !== 0 || Ss(r, n2, t);
      }
      l2.memoizedState = t;
      var i = {
        value: t,
        getSnapshot: n2
      };
      return l2.queue = i, Ku(Es.bind(null, r, i, e), [
        e
      ]), r.flags |= 2048, Ot(9, ks.bind(null, r, i, t, n2), void 0, null), t;
    },
    useId: function() {
      var e = _e3(), n2 = Q.identifierPrefix;
      if (D2) {
        var t = Oe2, r = De2;
        t = (r & ~(1 << 32 - Ee2(r) - 1)).toString(32) + t, n2 = ":" + n2 + "R" + t, t = Mt++, 0 < t && (n2 += "H" + t.toString(32)), n2 += ":";
      } else t = Kc++, n2 = ":" + n2 + "r" + t.toString(32) + ":";
      return e.memoizedState = n2;
    },
    unstable_isNewReconciler: false
  }, Jc = {
    readContext: ve3,
    useCallback: Ts,
    useContext: ve3,
    useEffect: Qi,
    useImperativeHandle: Ls,
    useInsertionEffect: _s,
    useLayoutEffect: zs,
    useMemo: Ms,
    useReducer: vl,
    useRef: Ns,
    useState: function() {
      return vl(Dt);
    },
    useDebugValue: $i,
    useDeferredValue: function(e) {
      var n2 = ye3();
      return Ds(n2, A2.memoizedState, e);
    },
    useTransition: function() {
      var e = vl(Dt)[0], n2 = ye3().memoizedState;
      return [
        e,
        n2
      ];
    },
    useMutableSource: gs,
    useSyncExternalStore: ws,
    useId: Os,
    unstable_isNewReconciler: false
  }, qc = {
    readContext: ve3,
    useCallback: Ts,
    useContext: ve3,
    useEffect: Qi,
    useImperativeHandle: Ls,
    useInsertionEffect: _s,
    useLayoutEffect: zs,
    useMemo: Ms,
    useReducer: yl,
    useRef: Ns,
    useState: function() {
      return yl(Dt);
    },
    useDebugValue: $i,
    useDeferredValue: function(e) {
      var n2 = ye3();
      return A2 === null ? n2.memoizedState = e : Ds(n2, A2.memoizedState, e);
    },
    useTransition: function() {
      var e = yl(Dt)[0], n2 = ye3().memoizedState;
      return [
        e,
        n2
      ];
    },
    useMutableSource: gs,
    useSyncExternalStore: ws,
    useId: Os,
    unstable_isNewReconciler: false
  };
  function we3(e, n2) {
    if (e && e.defaultProps) {
      n2 = F2({}, n2), e = e.defaultProps;
      for (var t in e) n2[t] === void 0 && (n2[t] = e[t]);
      return n2;
    }
    return n2;
  }
  function ql(e, n2, t, r) {
    n2 = e.memoizedState, t = t(r, n2), t = t == null ? n2 : F2({}, n2, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
  }
  var $r = {
    isMounted: function(e) {
      return (e = e._reactInternals) ? kn(e) === e : false;
    },
    enqueueSetState: function(e, n2, t) {
      e = e._reactInternals;
      var r = b(), l2 = en(e), i = Re2(r, l2);
      i.payload = n2, t != null && (i.callback = t), n2 = qe2(e, i, l2), n2 !== null && (Ce2(n2, e, l2, r), or(n2, e, l2));
    },
    enqueueReplaceState: function(e, n2, t) {
      e = e._reactInternals;
      var r = b(), l2 = en(e), i = Re2(r, l2);
      i.tag = 1, i.payload = n2, t != null && (i.callback = t), n2 = qe2(e, i, l2), n2 !== null && (Ce2(n2, e, l2, r), or(n2, e, l2));
    },
    enqueueForceUpdate: function(e, n2) {
      e = e._reactInternals;
      var t = b(), r = en(e), l2 = Re2(t, r);
      l2.tag = 2, n2 != null && (l2.callback = n2), n2 = qe2(e, l2, r), n2 !== null && (Ce2(n2, e, r, t), or(n2, e, r));
    }
  };
  function Yu(e, n2, t, r, l2, i, u2) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, u2) : n2.prototype && n2.prototype.isPureReactComponent ? !Nt(t, r) || !Nt(l2, i) : true;
  }
  function js(e, n2, t) {
    var r = false, l2 = rn, i = n2.contextType;
    return typeof i == "object" && i !== null ? i = ve3(i) : (l2 = le2(n2) ? hn : J.current, r = n2.contextTypes, i = (r = r != null) ? Wn(e, l2) : rn), n2 = new n2(t, i), e.memoizedState = n2.state !== null && n2.state !== void 0 ? n2.state : null, n2.updater = $r, e.stateNode = n2, n2._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l2, e.__reactInternalMemoizedMaskedChildContext = i), n2;
  }
  function Xu(e, n2, t, r) {
    e = n2.state, typeof n2.componentWillReceiveProps == "function" && n2.componentWillReceiveProps(t, r), typeof n2.UNSAFE_componentWillReceiveProps == "function" && n2.UNSAFE_componentWillReceiveProps(t, r), n2.state !== e && $r.enqueueReplaceState(n2, n2.state, null);
  }
  function bl(e, n2, t, r) {
    var l2 = e.stateNode;
    l2.props = t, l2.state = e.memoizedState, l2.refs = {}, ji(e);
    var i = n2.contextType;
    typeof i == "object" && i !== null ? l2.context = ve3(i) : (i = le2(n2) ? hn : J.current, l2.context = Wn(e, i)), l2.state = e.memoizedState, i = n2.getDerivedStateFromProps, typeof i == "function" && (ql(e, n2, i, t), l2.state = e.memoizedState), typeof n2.getDerivedStateFromProps == "function" || typeof l2.getSnapshotBeforeUpdate == "function" || typeof l2.UNSAFE_componentWillMount != "function" && typeof l2.componentWillMount != "function" || (n2 = l2.state, typeof l2.componentWillMount == "function" && l2.componentWillMount(), typeof l2.UNSAFE_componentWillMount == "function" && l2.UNSAFE_componentWillMount(), n2 !== l2.state && $r.enqueueReplaceState(l2, l2.state, null), Lr(e, t, l2, r), l2.state = e.memoizedState), typeof l2.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Yn(e, n2) {
    try {
      var t = "", r = n2;
      do
        t += Pa(r), r = r.return;
      while (r);
      var l2 = t;
    } catch (i) {
      l2 = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return {
      value: e,
      source: n2,
      stack: l2,
      digest: null
    };
  }
  function gl(e, n2, t) {
    return {
      value: e,
      source: null,
      stack: t ?? null,
      digest: n2 ?? null
    };
  }
  function ei(e, n2) {
    try {
      console.error(n2.value);
    } catch (t) {
      setTimeout(function() {
        throw t;
      });
    }
  }
  var bc = typeof WeakMap == "function" ? WeakMap : Map;
  function Us(e, n2, t) {
    t = Re2(-1, t), t.tag = 3, t.payload = {
      element: null
    };
    var r = n2.value;
    return t.callback = function() {
      Rr || (Rr = true, ci = r), ei(e, n2);
    }, t;
  }
  function Vs(e, n2, t) {
    t = Re2(-1, t), t.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l2 = n2.value;
      t.payload = function() {
        return r(l2);
      }, t.callback = function() {
        ei(e, n2);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      ei(e, n2), typeof r != "function" && (be3 === null ? be3 = /* @__PURE__ */ new Set([
        this
      ]) : be3.add(this));
      var u2 = n2.stack;
      this.componentDidCatch(n2.value, {
        componentStack: u2 !== null ? u2 : ""
      });
    }), t;
  }
  function Gu(e, n2, t) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new bc();
      var l2 = /* @__PURE__ */ new Set();
      r.set(n2, l2);
    } else l2 = r.get(n2), l2 === void 0 && (l2 = /* @__PURE__ */ new Set(), r.set(n2, l2));
    l2.has(t) || (l2.add(t), e = mf.bind(null, e, n2, t), n2.then(e, e));
  }
  function Zu(e) {
    do {
      var n2;
      if ((n2 = e.tag === 13) && (n2 = e.memoizedState, n2 = n2 !== null ? n2.dehydrated !== null : true), n2) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Ju(e, n2, t, r, l2) {
    return (e.mode & 1) === 0 ? (e === n2 ? e.flags |= 65536 : (e.flags |= 128, t.flags |= 131072, t.flags &= -52805, t.tag === 1 && (t.alternate === null ? t.tag = 17 : (n2 = Re2(-1, 1), n2.tag = 2, qe2(t, n2, 1))), t.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l2, e);
  }
  var ef = Ve2.ReactCurrentOwner, te = false;
  function q2(e, n2, t, r) {
    n2.child = e === null ? ms(n2, null, t, r) : $n(n2, e.child, t, r);
  }
  function qu(e, n2, t, r, l2) {
    t = t.render;
    var i = n2.ref;
    return An(n2, l2), r = Hi(e, n2, t, r, i, l2), t = Wi(), e !== null && !te ? (n2.updateQueue = e.updateQueue, n2.flags &= -2053, e.lanes &= ~l2, Ue2(e, n2, l2)) : (D2 && t && Ti(n2), n2.flags |= 1, q2(e, n2, r, l2), n2.child);
  }
  function bu(e, n2, t, r, l2) {
    if (e === null) {
      var i = t.type;
      return typeof i == "function" && !bi(i) && i.defaultProps === void 0 && t.compare === null && t.defaultProps === void 0 ? (n2.tag = 15, n2.type = i, As(e, n2, i, r, l2)) : (e = pr(t.type, null, r, n2, n2.mode, l2), e.ref = n2.ref, e.return = n2, n2.child = e);
    }
    if (i = e.child, (e.lanes & l2) === 0) {
      var u2 = i.memoizedProps;
      if (t = t.compare, t = t !== null ? t : Nt, t(u2, r) && e.ref === n2.ref) return Ue2(e, n2, l2);
    }
    return n2.flags |= 1, e = nn(i, r), e.ref = n2.ref, e.return = n2, n2.child = e;
  }
  function As(e, n2, t, r, l2) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Nt(i, r) && e.ref === n2.ref) if (te = false, n2.pendingProps = r = i, (e.lanes & l2) !== 0) (e.flags & 131072) !== 0 && (te = true);
      else return n2.lanes = e.lanes, Ue2(e, n2, l2);
    }
    return ni(e, n2, t, r, l2);
  }
  function Bs(e, n2, t) {
    var r = n2.pendingProps, l2 = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((n2.mode & 1) === 0) n2.memoizedState = {
      baseLanes: 0,
      cachePool: null,
      transitions: null
    }, L2(Fn, ue2), ue2 |= t;
    else {
      if ((t & 1073741824) === 0) return e = i !== null ? i.baseLanes | t : t, n2.lanes = n2.childLanes = 1073741824, n2.memoizedState = {
        baseLanes: e,
        cachePool: null,
        transitions: null
      }, n2.updateQueue = null, L2(Fn, ue2), ue2 |= e, null;
      n2.memoizedState = {
        baseLanes: 0,
        cachePool: null,
        transitions: null
      }, r = i !== null ? i.baseLanes : t, L2(Fn, ue2), ue2 |= r;
    }
    else i !== null ? (r = i.baseLanes | t, n2.memoizedState = null) : r = t, L2(Fn, ue2), ue2 |= r;
    return q2(e, n2, l2, t), n2.child;
  }
  function Hs(e, n2) {
    var t = n2.ref;
    (e === null && t !== null || e !== null && e.ref !== t) && (n2.flags |= 512, n2.flags |= 2097152);
  }
  function ni(e, n2, t, r, l2) {
    var i = le2(t) ? hn : J.current;
    return i = Wn(n2, i), An(n2, l2), t = Hi(e, n2, t, r, i, l2), r = Wi(), e !== null && !te ? (n2.updateQueue = e.updateQueue, n2.flags &= -2053, e.lanes &= ~l2, Ue2(e, n2, l2)) : (D2 && r && Ti(n2), n2.flags |= 1, q2(e, n2, t, l2), n2.child);
  }
  function eo(e, n2, t, r, l2) {
    if (le2(t)) {
      var i = true;
      xr(n2);
    } else i = false;
    if (An(n2, l2), n2.stateNode === null) cr(e, n2), js(n2, t, r), bl(n2, t, r, l2), r = true;
    else if (e === null) {
      var u2 = n2.stateNode, o = n2.memoizedProps;
      u2.props = o;
      var s = u2.context, d2 = t.contextType;
      typeof d2 == "object" && d2 !== null ? d2 = ve3(d2) : (d2 = le2(t) ? hn : J.current, d2 = Wn(n2, d2));
      var m2 = t.getDerivedStateFromProps, h3 = typeof m2 == "function" || typeof u2.getSnapshotBeforeUpdate == "function";
      h3 || typeof u2.UNSAFE_componentWillReceiveProps != "function" && typeof u2.componentWillReceiveProps != "function" || (o !== r || s !== d2) && Xu(n2, u2, r, d2), We2 = false;
      var p = n2.memoizedState;
      u2.state = p, Lr(n2, r, u2, l2), s = n2.memoizedState, o !== r || p !== s || re.current || We2 ? (typeof m2 == "function" && (ql(n2, t, m2, r), s = n2.memoizedState), (o = We2 || Yu(n2, t, o, r, p, s, d2)) ? (h3 || typeof u2.UNSAFE_componentWillMount != "function" && typeof u2.componentWillMount != "function" || (typeof u2.componentWillMount == "function" && u2.componentWillMount(), typeof u2.UNSAFE_componentWillMount == "function" && u2.UNSAFE_componentWillMount()), typeof u2.componentDidMount == "function" && (n2.flags |= 4194308)) : (typeof u2.componentDidMount == "function" && (n2.flags |= 4194308), n2.memoizedProps = r, n2.memoizedState = s), u2.props = r, u2.state = s, u2.context = d2, r = o) : (typeof u2.componentDidMount == "function" && (n2.flags |= 4194308), r = false);
    } else {
      u2 = n2.stateNode, vs(e, n2), o = n2.memoizedProps, d2 = n2.type === n2.elementType ? o : we3(n2.type, o), u2.props = d2, h3 = n2.pendingProps, p = u2.context, s = t.contextType, typeof s == "object" && s !== null ? s = ve3(s) : (s = le2(t) ? hn : J.current, s = Wn(n2, s));
      var g2 = t.getDerivedStateFromProps;
      (m2 = typeof g2 == "function" || typeof u2.getSnapshotBeforeUpdate == "function") || typeof u2.UNSAFE_componentWillReceiveProps != "function" && typeof u2.componentWillReceiveProps != "function" || (o !== h3 || p !== s) && Xu(n2, u2, r, s), We2 = false, p = n2.memoizedState, u2.state = p, Lr(n2, r, u2, l2);
      var S2 = n2.memoizedState;
      o !== h3 || p !== S2 || re.current || We2 ? (typeof g2 == "function" && (ql(n2, t, g2, r), S2 = n2.memoizedState), (d2 = We2 || Yu(n2, t, d2, r, p, S2, s) || false) ? (m2 || typeof u2.UNSAFE_componentWillUpdate != "function" && typeof u2.componentWillUpdate != "function" || (typeof u2.componentWillUpdate == "function" && u2.componentWillUpdate(r, S2, s), typeof u2.UNSAFE_componentWillUpdate == "function" && u2.UNSAFE_componentWillUpdate(r, S2, s)), typeof u2.componentDidUpdate == "function" && (n2.flags |= 4), typeof u2.getSnapshotBeforeUpdate == "function" && (n2.flags |= 1024)) : (typeof u2.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (n2.flags |= 4), typeof u2.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (n2.flags |= 1024), n2.memoizedProps = r, n2.memoizedState = S2), u2.props = r, u2.state = S2, u2.context = s, r = d2) : (typeof u2.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (n2.flags |= 4), typeof u2.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (n2.flags |= 1024), r = false);
    }
    return ti(e, n2, t, r, i, l2);
  }
  function ti(e, n2, t, r, l2, i) {
    Hs(e, n2);
    var u2 = (n2.flags & 128) !== 0;
    if (!r && !u2) return l2 && Vu(n2, t, false), Ue2(e, n2, i);
    r = n2.stateNode, ef.current = n2;
    var o = u2 && typeof t.getDerivedStateFromError != "function" ? null : r.render();
    return n2.flags |= 1, e !== null && u2 ? (n2.child = $n(n2, e.child, null, i), n2.child = $n(n2, null, o, i)) : q2(e, n2, o, i), n2.memoizedState = r.state, l2 && Vu(n2, t, true), n2.child;
  }
  function Ws(e) {
    var n2 = e.stateNode;
    n2.pendingContext ? Uu(e, n2.pendingContext, n2.pendingContext !== n2.context) : n2.context && Uu(e, n2.context, false), Ui(e, n2.containerInfo);
  }
  function no(e, n2, t, r, l2) {
    return Qn(), Di(l2), n2.flags |= 256, q2(e, n2, t, r), n2.child;
  }
  var ri = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
  };
  function li(e) {
    return {
      baseLanes: e,
      cachePool: null,
      transitions: null
    };
  }
  function Qs(e, n2, t) {
    var r = n2.pendingProps, l2 = O2.current, i = false, u2 = (n2.flags & 128) !== 0, o;
    if ((o = u2) || (o = e !== null && e.memoizedState === null ? false : (l2 & 2) !== 0), o ? (i = true, n2.flags &= -129) : (e === null || e.memoizedState !== null) && (l2 |= 1), L2(O2, l2 & 1), e === null) return Zl(n2), e = n2.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((n2.mode & 1) === 0 ? n2.lanes = 1 : e.data === "$!" ? n2.lanes = 8 : n2.lanes = 1073741824, null) : (u2 = r.children, e = r.fallback, i ? (r = n2.mode, i = n2.child, u2 = {
      mode: "hidden",
      children: u2
    }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = u2) : i = Xr(u2, r, 0, null), e = mn(e, r, t, null), i.return = n2, e.return = n2, i.sibling = e, n2.child = i, n2.child.memoizedState = li(t), n2.memoizedState = ri, e) : Ki(n2, u2));
    if (l2 = e.memoizedState, l2 !== null && (o = l2.dehydrated, o !== null)) return nf(e, n2, u2, r, o, l2, t);
    if (i) {
      i = r.fallback, u2 = n2.mode, l2 = e.child, o = l2.sibling;
      var s = {
        mode: "hidden",
        children: r.children
      };
      return (u2 & 1) === 0 && n2.child !== l2 ? (r = n2.child, r.childLanes = 0, r.pendingProps = s, n2.deletions = null) : (r = nn(l2, s), r.subtreeFlags = l2.subtreeFlags & 14680064), o !== null ? i = nn(o, i) : (i = mn(i, u2, t, null), i.flags |= 2), i.return = n2, r.return = n2, r.sibling = i, n2.child = r, r = i, i = n2.child, u2 = e.child.memoizedState, u2 = u2 === null ? li(t) : {
        baseLanes: u2.baseLanes | t,
        cachePool: null,
        transitions: u2.transitions
      }, i.memoizedState = u2, i.childLanes = e.childLanes & ~t, n2.memoizedState = ri, r;
    }
    return i = e.child, e = i.sibling, r = nn(i, {
      mode: "visible",
      children: r.children
    }), (n2.mode & 1) === 0 && (r.lanes = t), r.return = n2, r.sibling = null, e !== null && (t = n2.deletions, t === null ? (n2.deletions = [
      e
    ], n2.flags |= 16) : t.push(e)), n2.child = r, n2.memoizedState = null, r;
  }
  function Ki(e, n2) {
    return n2 = Xr({
      mode: "visible",
      children: n2
    }, e.mode, 0, null), n2.return = e, e.child = n2;
  }
  function nr(e, n2, t, r) {
    return r !== null && Di(r), $n(n2, e.child, null, t), e = Ki(n2, n2.pendingProps.children), e.flags |= 2, n2.memoizedState = null, e;
  }
  function nf(e, n2, t, r, l2, i, u2) {
    if (t) return n2.flags & 256 ? (n2.flags &= -257, r = gl(Error(v(422))), nr(e, n2, u2, r)) : n2.memoizedState !== null ? (n2.child = e.child, n2.flags |= 128, null) : (i = r.fallback, l2 = n2.mode, r = Xr({
      mode: "visible",
      children: r.children
    }, l2, 0, null), i = mn(i, l2, u2, null), i.flags |= 2, r.return = n2, i.return = n2, r.sibling = i, n2.child = r, (n2.mode & 1) !== 0 && $n(n2, e.child, null, u2), n2.child.memoizedState = li(u2), n2.memoizedState = ri, i);
    if ((n2.mode & 1) === 0) return nr(e, n2, u2, null);
    if (l2.data === "$!") {
      if (r = l2.nextSibling && l2.nextSibling.dataset, r) var o = r.dgst;
      return r = o, i = Error(v(419)), r = gl(i, r, void 0), nr(e, n2, u2, r);
    }
    if (o = (u2 & e.childLanes) !== 0, te || o) {
      if (r = Q, r !== null) {
        switch (u2 & -u2) {
          case 4:
            l2 = 2;
            break;
          case 16:
            l2 = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l2 = 32;
            break;
          case 536870912:
            l2 = 268435456;
            break;
          default:
            l2 = 0;
        }
        l2 = (l2 & (r.suspendedLanes | u2)) !== 0 ? 0 : l2, l2 !== 0 && l2 !== i.retryLane && (i.retryLane = l2, je2(e, l2), Ce2(r, e, l2, -1));
      }
      return qi(), r = gl(Error(v(421))), nr(e, n2, u2, r);
    }
    return l2.data === "$?" ? (n2.flags |= 128, n2.child = e.child, n2 = hf.bind(null, e), l2._reactRetry = n2, null) : (e = i.treeContext, oe2 = Je(l2.nextSibling), se2 = n2, D2 = true, ke3 = null, e !== null && (de3[pe3++] = De2, de3[pe3++] = Oe2, de3[pe3++] = vn, De2 = e.id, Oe2 = e.overflow, vn = n2), n2 = Ki(n2, r.children), n2.flags |= 4096, n2);
  }
  function to(e, n2, t) {
    e.lanes |= n2;
    var r = e.alternate;
    r !== null && (r.lanes |= n2), Jl(e.return, n2, t);
  }
  function wl(e, n2, t, r, l2) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
      isBackwards: n2,
      rendering: null,
      renderingStartTime: 0,
      last: r,
      tail: t,
      tailMode: l2
    } : (i.isBackwards = n2, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = t, i.tailMode = l2);
  }
  function $s(e, n2, t) {
    var r = n2.pendingProps, l2 = r.revealOrder, i = r.tail;
    if (q2(e, n2, r.children, t), r = O2.current, (r & 2) !== 0) r = r & 1 | 2, n2.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = n2.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && to(e, t, n2);
        else if (e.tag === 19) to(e, t, n2);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === n2) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === n2) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (L2(O2, r), (n2.mode & 1) === 0) n2.memoizedState = null;
    else switch (l2) {
      case "forwards":
        for (t = n2.child, l2 = null; t !== null; ) e = t.alternate, e !== null && Tr(e) === null && (l2 = t), t = t.sibling;
        t = l2, t === null ? (l2 = n2.child, n2.child = null) : (l2 = t.sibling, t.sibling = null), wl(n2, false, l2, t, i);
        break;
      case "backwards":
        for (t = null, l2 = n2.child, n2.child = null; l2 !== null; ) {
          if (e = l2.alternate, e !== null && Tr(e) === null) {
            n2.child = l2;
            break;
          }
          e = l2.sibling, l2.sibling = t, t = l2, l2 = e;
        }
        wl(n2, true, t, null, i);
        break;
      case "together":
        wl(n2, false, null, null, void 0);
        break;
      default:
        n2.memoizedState = null;
    }
    return n2.child;
  }
  function cr(e, n2) {
    (n2.mode & 1) === 0 && e !== null && (e.alternate = null, n2.alternate = null, n2.flags |= 2);
  }
  function Ue2(e, n2, t) {
    if (e !== null && (n2.dependencies = e.dependencies), gn |= n2.lanes, (t & n2.childLanes) === 0) return null;
    if (e !== null && n2.child !== e.child) throw Error(v(153));
    if (n2.child !== null) {
      for (e = n2.child, t = nn(e, e.pendingProps), n2.child = t, t.return = n2; e.sibling !== null; ) e = e.sibling, t = t.sibling = nn(e, e.pendingProps), t.return = n2;
      t.sibling = null;
    }
    return n2.child;
  }
  function tf(e, n2, t) {
    switch (n2.tag) {
      case 3:
        Ws(n2), Qn();
        break;
      case 5:
        ys(n2);
        break;
      case 1:
        le2(n2.type) && xr(n2);
        break;
      case 4:
        Ui(n2, n2.stateNode.containerInfo);
        break;
      case 10:
        var r = n2.type._context, l2 = n2.memoizedProps.value;
        L2(zr, r._currentValue), r._currentValue = l2;
        break;
      case 13:
        if (r = n2.memoizedState, r !== null) return r.dehydrated !== null ? (L2(O2, O2.current & 1), n2.flags |= 128, null) : (t & n2.child.childLanes) !== 0 ? Qs(e, n2, t) : (L2(O2, O2.current & 1), e = Ue2(e, n2, t), e !== null ? e.sibling : null);
        L2(O2, O2.current & 1);
        break;
      case 19:
        if (r = (t & n2.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return $s(e, n2, t);
          n2.flags |= 128;
        }
        if (l2 = n2.memoizedState, l2 !== null && (l2.rendering = null, l2.tail = null, l2.lastEffect = null), L2(O2, O2.current), r) break;
        return null;
      case 22:
      case 23:
        return n2.lanes = 0, Bs(e, n2, t);
    }
    return Ue2(e, n2, t);
  }
  var Ks, ii, Ys, Xs;
  Ks = function(e, n2) {
    for (var t = n2.child; t !== null; ) {
      if (t.tag === 5 || t.tag === 6) e.appendChild(t.stateNode);
      else if (t.tag !== 4 && t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === n2) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === n2) return;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  };
  ii = function() {
  };
  Ys = function(e, n2, t, r) {
    var l2 = e.memoizedProps;
    if (l2 !== r) {
      e = n2.stateNode, dn(Le2.current);
      var i = null;
      switch (t) {
        case "input":
          l2 = zl(e, l2), r = zl(e, r), i = [];
          break;
        case "select":
          l2 = F2({}, l2, {
            value: void 0
          }), r = F2({}, r, {
            value: void 0
          }), i = [];
          break;
        case "textarea":
          l2 = Tl(e, l2), r = Tl(e, r), i = [];
          break;
        default:
          typeof l2.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Er);
      }
      Dl(t, r);
      var u2;
      t = null;
      for (d2 in l2) if (!r.hasOwnProperty(d2) && l2.hasOwnProperty(d2) && l2[d2] != null) if (d2 === "style") {
        var o = l2[d2];
        for (u2 in o) o.hasOwnProperty(u2) && (t || (t = {}), t[u2] = "");
      } else d2 !== "dangerouslySetInnerHTML" && d2 !== "children" && d2 !== "suppressContentEditableWarning" && d2 !== "suppressHydrationWarning" && d2 !== "autoFocus" && (gt.hasOwnProperty(d2) ? i || (i = []) : (i = i || []).push(d2, null));
      for (d2 in r) {
        var s = r[d2];
        if (o = l2?.[d2], r.hasOwnProperty(d2) && s !== o && (s != null || o != null)) if (d2 === "style") if (o) {
          for (u2 in o) !o.hasOwnProperty(u2) || s && s.hasOwnProperty(u2) || (t || (t = {}), t[u2] = "");
          for (u2 in s) s.hasOwnProperty(u2) && o[u2] !== s[u2] && (t || (t = {}), t[u2] = s[u2]);
        } else t || (i || (i = []), i.push(d2, t)), t = s;
        else d2 === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, o = o ? o.__html : void 0, s != null && o !== s && (i = i || []).push(d2, s)) : d2 === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(d2, "" + s) : d2 !== "suppressContentEditableWarning" && d2 !== "suppressHydrationWarning" && (gt.hasOwnProperty(d2) ? (s != null && d2 === "onScroll" && T("scroll", e), i || o === s || (i = [])) : (i = i || []).push(d2, s));
      }
      t && (i = i || []).push("style", t);
      var d2 = i;
      (n2.updateQueue = d2) && (n2.flags |= 4);
    }
  };
  Xs = function(e, n2, t, r) {
    t !== r && (n2.flags |= 4);
  };
  function tt(e, n2) {
    if (!D2) switch (e.tailMode) {
      case "hidden":
        n2 = e.tail;
        for (var t = null; n2 !== null; ) n2.alternate !== null && (t = n2), n2 = n2.sibling;
        t === null ? e.tail = null : t.sibling = null;
        break;
      case "collapsed":
        t = e.tail;
        for (var r = null; t !== null; ) t.alternate !== null && (r = t), t = t.sibling;
        r === null ? n2 || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function G(e) {
    var n2 = e.alternate !== null && e.alternate.child === e.child, t = 0, r = 0;
    if (n2) for (var l2 = e.child; l2 !== null; ) t |= l2.lanes | l2.childLanes, r |= l2.subtreeFlags & 14680064, r |= l2.flags & 14680064, l2.return = e, l2 = l2.sibling;
    else for (l2 = e.child; l2 !== null; ) t |= l2.lanes | l2.childLanes, r |= l2.subtreeFlags, r |= l2.flags, l2.return = e, l2 = l2.sibling;
    return e.subtreeFlags |= r, e.childLanes = t, n2;
  }
  function rf(e, n2, t) {
    var r = n2.pendingProps;
    switch (Mi(n2), n2.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return G(n2), null;
      case 1:
        return le2(n2.type) && Cr(), G(n2), null;
      case 3:
        return r = n2.stateNode, Kn(), M2(re), M2(J), Ai(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (bt(n2) ? n2.flags |= 4 : e === null || e.memoizedState.isDehydrated && (n2.flags & 256) === 0 || (n2.flags |= 1024, ke3 !== null && (pi(ke3), ke3 = null))), ii(e, n2), G(n2), null;
      case 5:
        Vi(n2);
        var l2 = dn(Tt.current);
        if (t = n2.type, e !== null && n2.stateNode != null) Ys(e, n2, t, r, l2), e.ref !== n2.ref && (n2.flags |= 512, n2.flags |= 2097152);
        else {
          if (!r) {
            if (n2.stateNode === null) throw Error(v(166));
            return G(n2), null;
          }
          if (e = dn(Le2.current), bt(n2)) {
            r = n2.stateNode, t = n2.type;
            var i = n2.memoizedProps;
            switch (r[ze2] = n2, r[Pt] = i, e = (n2.mode & 1) !== 0, t) {
              case "dialog":
                T("cancel", r), T("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                T("load", r);
                break;
              case "video":
              case "audio":
                for (l2 = 0; l2 < st.length; l2++) T(st[l2], r);
                break;
              case "source":
                T("error", r);
                break;
              case "img":
              case "image":
              case "link":
                T("error", r), T("load", r);
                break;
              case "details":
                T("toggle", r);
                break;
              case "input":
                cu(r, i), T("invalid", r);
                break;
              case "select":
                r._wrapperState = {
                  wasMultiple: !!i.multiple
                }, T("invalid", r);
                break;
              case "textarea":
                du(r, i), T("invalid", r);
            }
            Dl(t, i), l2 = null;
            for (var u2 in i) if (i.hasOwnProperty(u2)) {
              var o = i[u2];
              u2 === "children" ? typeof o == "string" ? r.textContent !== o && (i.suppressHydrationWarning !== true && qt(r.textContent, o, e), l2 = [
                "children",
                o
              ]) : typeof o == "number" && r.textContent !== "" + o && (i.suppressHydrationWarning !== true && qt(r.textContent, o, e), l2 = [
                "children",
                "" + o
              ]) : gt.hasOwnProperty(u2) && o != null && u2 === "onScroll" && T("scroll", r);
            }
            switch (t) {
              case "input":
                At(r), fu(r, i, true);
                break;
              case "textarea":
                At(r), pu(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = Er);
            }
            r = l2, n2.updateQueue = r, r !== null && (n2.flags |= 4);
          } else {
            u2 = l2.nodeType === 9 ? l2 : l2.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Eo(t)), e === "http://www.w3.org/1999/xhtml" ? t === "script" ? (e = u2.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u2.createElement(t, {
              is: r.is
            }) : (e = u2.createElement(t), t === "select" && (u2 = e, r.multiple ? u2.multiple = true : r.size && (u2.size = r.size))) : e = u2.createElementNS(e, t), e[ze2] = n2, e[Pt] = r, Ks(e, n2, false, false), n2.stateNode = e;
            e: {
              switch (u2 = Ol(t, r), t) {
                case "dialog":
                  T("cancel", e), T("close", e), l2 = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  T("load", e), l2 = r;
                  break;
                case "video":
                case "audio":
                  for (l2 = 0; l2 < st.length; l2++) T(st[l2], e);
                  l2 = r;
                  break;
                case "source":
                  T("error", e), l2 = r;
                  break;
                case "img":
                case "image":
                case "link":
                  T("error", e), T("load", e), l2 = r;
                  break;
                case "details":
                  T("toggle", e), l2 = r;
                  break;
                case "input":
                  cu(e, r), l2 = zl(e, r), T("invalid", e);
                  break;
                case "option":
                  l2 = r;
                  break;
                case "select":
                  e._wrapperState = {
                    wasMultiple: !!r.multiple
                  }, l2 = F2({}, r, {
                    value: void 0
                  }), T("invalid", e);
                  break;
                case "textarea":
                  du(e, r), l2 = Tl(e, r), T("invalid", e);
                  break;
                default:
                  l2 = r;
              }
              Dl(t, l2), o = l2;
              for (i in o) if (o.hasOwnProperty(i)) {
                var s = o[i];
                i === "style" ? No(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Co(e, s)) : i === "children" ? typeof s == "string" ? (t !== "textarea" || s !== "") && wt(e, s) : typeof s == "number" && wt(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (gt.hasOwnProperty(i) ? s != null && i === "onScroll" && T("scroll", e) : s != null && vi(e, i, s, u2));
              }
              switch (t) {
                case "input":
                  At(e), fu(e, r, false);
                  break;
                case "textarea":
                  At(e), pu(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + tn(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? In(e, !!r.multiple, i, false) : r.defaultValue != null && In(e, !!r.multiple, r.defaultValue, true);
                  break;
                default:
                  typeof l2.onClick == "function" && (e.onclick = Er);
              }
              switch (t) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = true;
                  break e;
                default:
                  r = false;
              }
            }
            r && (n2.flags |= 4);
          }
          n2.ref !== null && (n2.flags |= 512, n2.flags |= 2097152);
        }
        return G(n2), null;
      case 6:
        if (e && n2.stateNode != null) Xs(e, n2, e.memoizedProps, r);
        else {
          if (typeof r != "string" && n2.stateNode === null) throw Error(v(166));
          if (t = dn(Tt.current), dn(Le2.current), bt(n2)) {
            if (r = n2.stateNode, t = n2.memoizedProps, r[ze2] = n2, (i = r.nodeValue !== t) && (e = se2, e !== null)) switch (e.tag) {
              case 3:
                qt(r.nodeValue, t, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== true && qt(r.nodeValue, t, (e.mode & 1) !== 0);
            }
            i && (n2.flags |= 4);
          } else r = (t.nodeType === 9 ? t : t.ownerDocument).createTextNode(r), r[ze2] = n2, n2.stateNode = r;
        }
        return G(n2), null;
      case 13:
        if (M2(O2), r = n2.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (D2 && oe2 !== null && (n2.mode & 1) !== 0 && (n2.flags & 128) === 0) ds(), Qn(), n2.flags |= 98560, i = false;
          else if (i = bt(n2), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(v(318));
              if (i = n2.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(v(317));
              i[ze2] = n2;
            } else Qn(), (n2.flags & 128) === 0 && (n2.memoizedState = null), n2.flags |= 4;
            G(n2), i = false;
          } else ke3 !== null && (pi(ke3), ke3 = null), i = true;
          if (!i) return n2.flags & 65536 ? n2 : null;
        }
        return (n2.flags & 128) !== 0 ? (n2.lanes = t, n2) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (n2.child.flags |= 8192, (n2.mode & 1) !== 0 && (e === null || (O2.current & 1) !== 0 ? B3 === 0 && (B3 = 3) : qi())), n2.updateQueue !== null && (n2.flags |= 4), G(n2), null);
      case 4:
        return Kn(), ii(e, n2), e === null && _t(n2.stateNode.containerInfo), G(n2), null;
      case 10:
        return Fi(n2.type._context), G(n2), null;
      case 17:
        return le2(n2.type) && Cr(), G(n2), null;
      case 19:
        if (M2(O2), i = n2.memoizedState, i === null) return G(n2), null;
        if (r = (n2.flags & 128) !== 0, u2 = i.rendering, u2 === null) if (r) tt(i, false);
        else {
          if (B3 !== 0 || e !== null && (e.flags & 128) !== 0) for (e = n2.child; e !== null; ) {
            if (u2 = Tr(e), u2 !== null) {
              for (n2.flags |= 128, tt(i, false), r = u2.updateQueue, r !== null && (n2.updateQueue = r, n2.flags |= 4), n2.subtreeFlags = 0, r = t, t = n2.child; t !== null; ) i = t, e = r, i.flags &= 14680066, u2 = i.alternate, u2 === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = u2.childLanes, i.lanes = u2.lanes, i.child = u2.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = u2.memoizedProps, i.memoizedState = u2.memoizedState, i.updateQueue = u2.updateQueue, i.type = u2.type, e = u2.dependencies, i.dependencies = e === null ? null : {
                lanes: e.lanes,
                firstContext: e.firstContext
              }), t = t.sibling;
              return L2(O2, O2.current & 1 | 2), n2.child;
            }
            e = e.sibling;
          }
          i.tail !== null && U3() > Xn && (n2.flags |= 128, r = true, tt(i, false), n2.lanes = 4194304);
        }
        else {
          if (!r) if (e = Tr(u2), e !== null) {
            if (n2.flags |= 128, r = true, t = e.updateQueue, t !== null && (n2.updateQueue = t, n2.flags |= 4), tt(i, true), i.tail === null && i.tailMode === "hidden" && !u2.alternate && !D2) return G(n2), null;
          } else 2 * U3() - i.renderingStartTime > Xn && t !== 1073741824 && (n2.flags |= 128, r = true, tt(i, false), n2.lanes = 4194304);
          i.isBackwards ? (u2.sibling = n2.child, n2.child = u2) : (t = i.last, t !== null ? t.sibling = u2 : n2.child = u2, i.last = u2);
        }
        return i.tail !== null ? (n2 = i.tail, i.rendering = n2, i.tail = n2.sibling, i.renderingStartTime = U3(), n2.sibling = null, t = O2.current, L2(O2, r ? t & 1 | 2 : t & 1), n2) : (G(n2), null);
      case 22:
      case 23:
        return Ji(), r = n2.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (n2.flags |= 8192), r && (n2.mode & 1) !== 0 ? (ue2 & 1073741824) !== 0 && (G(n2), n2.subtreeFlags & 6 && (n2.flags |= 8192)) : G(n2), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(v(156, n2.tag));
  }
  function lf(e, n2) {
    switch (Mi(n2), n2.tag) {
      case 1:
        return le2(n2.type) && Cr(), e = n2.flags, e & 65536 ? (n2.flags = e & -65537 | 128, n2) : null;
      case 3:
        return Kn(), M2(re), M2(J), Ai(), e = n2.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n2.flags = e & -65537 | 128, n2) : null;
      case 5:
        return Vi(n2), null;
      case 13:
        if (M2(O2), e = n2.memoizedState, e !== null && e.dehydrated !== null) {
          if (n2.alternate === null) throw Error(v(340));
          Qn();
        }
        return e = n2.flags, e & 65536 ? (n2.flags = e & -65537 | 128, n2) : null;
      case 19:
        return M2(O2), null;
      case 4:
        return Kn(), null;
      case 10:
        return Fi(n2.type._context), null;
      case 22:
      case 23:
        return Ji(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var tr = false, Z2 = false, uf = typeof WeakSet == "function" ? WeakSet : Set, w2 = null;
  function Rn(e, n2) {
    var t = e.ref;
    if (t !== null) if (typeof t == "function") try {
      t(null);
    } catch (r) {
      I(e, n2, r);
    }
    else t.current = null;
  }
  function ui(e, n2, t) {
    try {
      t();
    } catch (r) {
      I(e, n2, r);
    }
  }
  var ro = false;
  function of(e, n2) {
    if (Wl = wr, e = bo(), Li(e)) {
      if ("selectionStart" in e) var t = {
        start: e.selectionStart,
        end: e.selectionEnd
      };
      else e: {
        t = (t = e.ownerDocument) && t.defaultView || globalThis;
        var r = t.getSelection && t.getSelection();
        if (r && r.rangeCount !== 0) {
          t = r.anchorNode;
          var l2 = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            t.nodeType, i.nodeType;
          } catch {
            t = null;
            break e;
          }
          var u2 = 0, o = -1, s = -1, d2 = 0, m2 = 0, h3 = e, p = null;
          n: for (; ; ) {
            for (var g2; h3 !== t || l2 !== 0 && h3.nodeType !== 3 || (o = u2 + l2), h3 !== i || r !== 0 && h3.nodeType !== 3 || (s = u2 + r), h3.nodeType === 3 && (u2 += h3.nodeValue.length), (g2 = h3.firstChild) !== null; ) p = h3, h3 = g2;
            for (; ; ) {
              if (h3 === e) break n;
              if (p === t && ++d2 === l2 && (o = u2), p === i && ++m2 === r && (s = u2), (g2 = h3.nextSibling) !== null) break;
              h3 = p, p = h3.parentNode;
            }
            h3 = g2;
          }
          t = o === -1 || s === -1 ? null : {
            start: o,
            end: s
          };
        } else t = null;
      }
      t = t || {
        start: 0,
        end: 0
      };
    } else t = null;
    for (Ql = {
      focusedElem: e,
      selectionRange: t
    }, wr = false, w2 = n2; w2 !== null; ) if (n2 = w2, e = n2.child, (n2.subtreeFlags & 1028) !== 0 && e !== null) e.return = n2, w2 = e;
    else for (; w2 !== null; ) {
      n2 = w2;
      try {
        var S2 = n2.alternate;
        if ((n2.flags & 1024) !== 0) switch (n2.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (S2 !== null) {
              var k2 = S2.memoizedProps, j = S2.memoizedState, c2 = n2.stateNode, a = c2.getSnapshotBeforeUpdate(n2.elementType === n2.type ? k2 : we3(n2.type, k2), j);
              c2.__reactInternalSnapshotBeforeUpdate = a;
            }
            break;
          case 3:
            var f2 = n2.stateNode.containerInfo;
            f2.nodeType === 1 ? f2.textContent = "" : f2.nodeType === 9 && f2.documentElement && f2.removeChild(f2.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(v(163));
        }
      } catch (y2) {
        I(n2, n2.return, y2);
      }
      if (e = n2.sibling, e !== null) {
        e.return = n2.return, w2 = e;
        break;
      }
      w2 = n2.return;
    }
    return S2 = ro, ro = false, S2;
  }
  function ht(e, n2, t) {
    var r = n2.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l2 = r = r.next;
      do {
        if ((l2.tag & e) === e) {
          var i = l2.destroy;
          l2.destroy = void 0, i !== void 0 && ui(n2, t, i);
        }
        l2 = l2.next;
      } while (l2 !== r);
    }
  }
  function Kr(e, n2) {
    if (n2 = n2.updateQueue, n2 = n2 !== null ? n2.lastEffect : null, n2 !== null) {
      var t = n2 = n2.next;
      do {
        if ((t.tag & e) === e) {
          var r = t.create;
          t.destroy = r();
        }
        t = t.next;
      } while (t !== n2);
    }
  }
  function oi(e) {
    var n2 = e.ref;
    if (n2 !== null) {
      var t = e.stateNode;
      switch (e.tag) {
        case 5:
          e = t;
          break;
        default:
          e = t;
      }
      typeof n2 == "function" ? n2(e) : n2.current = e;
    }
  }
  function Gs(e) {
    var n2 = e.alternate;
    n2 !== null && (e.alternate = null, Gs(n2)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n2 = e.stateNode, n2 !== null && (delete n2[ze2], delete n2[Pt], delete n2[Yl], delete n2[Hc], delete n2[Wc])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Zs(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function lo(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Zs(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function si(e, n2, t) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, n2 ? t.nodeType === 8 ? t.parentNode.insertBefore(e, n2) : t.insertBefore(e, n2) : (t.nodeType === 8 ? (n2 = t.parentNode, n2.insertBefore(e, t)) : (n2 = t, n2.appendChild(e)), t = t._reactRootContainer, t != null || n2.onclick !== null || (n2.onclick = Er));
    else if (r !== 4 && (e = e.child, e !== null)) for (si(e, n2, t), e = e.sibling; e !== null; ) si(e, n2, t), e = e.sibling;
  }
  function ai(e, n2, t) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, n2 ? t.insertBefore(e, n2) : t.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (ai(e, n2, t), e = e.sibling; e !== null; ) ai(e, n2, t), e = e.sibling;
  }
  var $2 = null, Se2 = false;
  function Be2(e, n2, t) {
    for (t = t.child; t !== null; ) Js(e, n2, t), t = t.sibling;
  }
  function Js(e, n2, t) {
    if (Pe3 && typeof Pe3.onCommitFiberUnmount == "function") try {
      Pe3.onCommitFiberUnmount(Ur, t);
    } catch {
    }
    switch (t.tag) {
      case 5:
        Z2 || Rn(t, n2);
      case 6:
        var r = $2, l2 = Se2;
        $2 = null, Be2(e, n2, t), $2 = r, Se2 = l2, $2 !== null && (Se2 ? (e = $2, t = t.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(t) : e.removeChild(t)) : $2.removeChild(t.stateNode));
        break;
      case 18:
        $2 !== null && (Se2 ? (e = $2, t = t.stateNode, e.nodeType === 8 ? dl(e.parentNode, t) : e.nodeType === 1 && dl(e, t), Ct(e)) : dl($2, t.stateNode));
        break;
      case 4:
        r = $2, l2 = Se2, $2 = t.stateNode.containerInfo, Se2 = true, Be2(e, n2, t), $2 = r, Se2 = l2;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Z2 && (r = t.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l2 = r = r.next;
          do {
            var i = l2, u2 = i.destroy;
            i = i.tag, u2 !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && ui(t, n2, u2), l2 = l2.next;
          } while (l2 !== r);
        }
        Be2(e, n2, t);
        break;
      case 1:
        if (!Z2 && (Rn(t, n2), r = t.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = t.memoizedProps, r.state = t.memoizedState, r.componentWillUnmount();
        } catch (o) {
          I(t, n2, o);
        }
        Be2(e, n2, t);
        break;
      case 21:
        Be2(e, n2, t);
        break;
      case 22:
        t.mode & 1 ? (Z2 = (r = Z2) || t.memoizedState !== null, Be2(e, n2, t), Z2 = r) : Be2(e, n2, t);
        break;
      default:
        Be2(e, n2, t);
    }
  }
  function io(e) {
    var n2 = e.updateQueue;
    if (n2 !== null) {
      e.updateQueue = null;
      var t = e.stateNode;
      t === null && (t = e.stateNode = new uf()), n2.forEach(function(r) {
        var l2 = vf.bind(null, e, r);
        t.has(r) || (t.add(r), r.then(l2, l2));
      });
    }
  }
  function ge3(e, n2) {
    var t = n2.deletions;
    if (t !== null) for (var r = 0; r < t.length; r++) {
      var l2 = t[r];
      try {
        var i = e, u2 = n2, o = u2;
        e: for (; o !== null; ) {
          switch (o.tag) {
            case 5:
              $2 = o.stateNode, Se2 = false;
              break e;
            case 3:
              $2 = o.stateNode.containerInfo, Se2 = true;
              break e;
            case 4:
              $2 = o.stateNode.containerInfo, Se2 = true;
              break e;
          }
          o = o.return;
        }
        if ($2 === null) throw Error(v(160));
        Js(i, u2, l2), $2 = null, Se2 = false;
        var s = l2.alternate;
        s !== null && (s.return = null), l2.return = null;
      } catch (d2) {
        I(l2, n2, d2);
      }
    }
    if (n2.subtreeFlags & 12854) for (n2 = n2.child; n2 !== null; ) qs(n2, e), n2 = n2.sibling;
  }
  function qs(e, n2) {
    var t = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (ge3(n2, e), Ne2(e), r & 4) {
          try {
            ht(3, e, e.return), Kr(3, e);
          } catch (k2) {
            I(e, e.return, k2);
          }
          try {
            ht(5, e, e.return);
          } catch (k2) {
            I(e, e.return, k2);
          }
        }
        break;
      case 1:
        ge3(n2, e), Ne2(e), r & 512 && t !== null && Rn(t, t.return);
        break;
      case 5:
        if (ge3(n2, e), Ne2(e), r & 512 && t !== null && Rn(t, t.return), e.flags & 32) {
          var l2 = e.stateNode;
          try {
            wt(l2, "");
          } catch (k2) {
            I(e, e.return, k2);
          }
        }
        if (r & 4 && (l2 = e.stateNode, l2 != null)) {
          var i = e.memoizedProps, u2 = t !== null ? t.memoizedProps : i, o = e.type, s = e.updateQueue;
          if (e.updateQueue = null, s !== null) try {
            o === "input" && i.type === "radio" && i.name != null && So(l2, i), Ol(o, u2);
            var d2 = Ol(o, i);
            for (u2 = 0; u2 < s.length; u2 += 2) {
              var m2 = s[u2], h3 = s[u2 + 1];
              m2 === "style" ? No(l2, h3) : m2 === "dangerouslySetInnerHTML" ? Co(l2, h3) : m2 === "children" ? wt(l2, h3) : vi(l2, m2, h3, d2);
            }
            switch (o) {
              case "input":
                Pl(l2, i);
                break;
              case "textarea":
                ko(l2, i);
                break;
              case "select":
                var p = l2._wrapperState.wasMultiple;
                l2._wrapperState.wasMultiple = !!i.multiple;
                var g2 = i.value;
                g2 != null ? In(l2, !!i.multiple, g2, false) : p !== !!i.multiple && (i.defaultValue != null ? In(l2, !!i.multiple, i.defaultValue, true) : In(l2, !!i.multiple, i.multiple ? [] : "", false));
            }
            l2[Pt] = i;
          } catch (k2) {
            I(e, e.return, k2);
          }
        }
        break;
      case 6:
        if (ge3(n2, e), Ne2(e), r & 4) {
          if (e.stateNode === null) throw Error(v(162));
          l2 = e.stateNode, i = e.memoizedProps;
          try {
            l2.nodeValue = i;
          } catch (k2) {
            I(e, e.return, k2);
          }
        }
        break;
      case 3:
        if (ge3(n2, e), Ne2(e), r & 4 && t !== null && t.memoizedState.isDehydrated) try {
          Ct(n2.containerInfo);
        } catch (k2) {
          I(e, e.return, k2);
        }
        break;
      case 4:
        ge3(n2, e), Ne2(e);
        break;
      case 13:
        ge3(n2, e), Ne2(e), l2 = e.child, l2.flags & 8192 && (i = l2.memoizedState !== null, l2.stateNode.isHidden = i, !i || l2.alternate !== null && l2.alternate.memoizedState !== null || (Gi = U3())), r & 4 && io(e);
        break;
      case 22:
        if (m2 = t !== null && t.memoizedState !== null, e.mode & 1 ? (Z2 = (d2 = Z2) || m2, ge3(n2, e), Z2 = d2) : ge3(n2, e), Ne2(e), r & 8192) {
          if (d2 = e.memoizedState !== null, (e.stateNode.isHidden = d2) && !m2 && (e.mode & 1) !== 0) for (w2 = e, m2 = e.child; m2 !== null; ) {
            for (h3 = w2 = m2; w2 !== null; ) {
              switch (p = w2, g2 = p.child, p.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ht(4, p, p.return);
                  break;
                case 1:
                  Rn(p, p.return);
                  var S2 = p.stateNode;
                  if (typeof S2.componentWillUnmount == "function") {
                    r = p, t = p.return;
                    try {
                      n2 = r, S2.props = n2.memoizedProps, S2.state = n2.memoizedState, S2.componentWillUnmount();
                    } catch (k2) {
                      I(r, t, k2);
                    }
                  }
                  break;
                case 5:
                  Rn(p, p.return);
                  break;
                case 22:
                  if (p.memoizedState !== null) {
                    oo(h3);
                    continue;
                  }
              }
              g2 !== null ? (g2.return = p, w2 = g2) : oo(h3);
            }
            m2 = m2.sibling;
          }
          e: for (m2 = null, h3 = e; ; ) {
            if (h3.tag === 5) {
              if (m2 === null) {
                m2 = h3;
                try {
                  l2 = h3.stateNode, d2 ? (i = l2.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (o = h3.stateNode, s = h3.memoizedProps.style, u2 = s != null && s.hasOwnProperty("display") ? s.display : null, o.style.display = xo("display", u2));
                } catch (k2) {
                  I(e, e.return, k2);
                }
              }
            } else if (h3.tag === 6) {
              if (m2 === null) try {
                h3.stateNode.nodeValue = d2 ? "" : h3.memoizedProps;
              } catch (k2) {
                I(e, e.return, k2);
              }
            } else if ((h3.tag !== 22 && h3.tag !== 23 || h3.memoizedState === null || h3 === e) && h3.child !== null) {
              h3.child.return = h3, h3 = h3.child;
              continue;
            }
            if (h3 === e) break e;
            for (; h3.sibling === null; ) {
              if (h3.return === null || h3.return === e) break e;
              m2 === h3 && (m2 = null), h3 = h3.return;
            }
            m2 === h3 && (m2 = null), h3.sibling.return = h3.return, h3 = h3.sibling;
          }
        }
        break;
      case 19:
        ge3(n2, e), Ne2(e), r & 4 && io(e);
        break;
      case 21:
        break;
      default:
        ge3(n2, e), Ne2(e);
    }
  }
  function Ne2(e) {
    var n2 = e.flags;
    if (n2 & 2) {
      try {
        e: {
          for (var t = e.return; t !== null; ) {
            if (Zs(t)) {
              var r = t;
              break e;
            }
            t = t.return;
          }
          throw Error(v(160));
        }
        switch (r.tag) {
          case 5:
            var l2 = r.stateNode;
            r.flags & 32 && (wt(l2, ""), r.flags &= -33);
            var i = lo(e);
            ai(e, i, l2);
            break;
          case 3:
          case 4:
            var u2 = r.stateNode.containerInfo, o = lo(e);
            si(e, o, u2);
            break;
          default:
            throw Error(v(161));
        }
      } catch (s) {
        I(e, e.return, s);
      }
      e.flags &= -3;
    }
    n2 & 4096 && (e.flags &= -4097);
  }
  function sf(e, n2, t) {
    w2 = e, bs(e, n2, t);
  }
  function bs(e, n2, t) {
    for (var r = (e.mode & 1) !== 0; w2 !== null; ) {
      var l2 = w2, i = l2.child;
      if (l2.tag === 22 && r) {
        var u2 = l2.memoizedState !== null || tr;
        if (!u2) {
          var o = l2.alternate, s = o !== null && o.memoizedState !== null || Z2;
          o = tr;
          var d2 = Z2;
          if (tr = u2, (Z2 = s) && !d2) for (w2 = l2; w2 !== null; ) u2 = w2, s = u2.child, u2.tag === 22 && u2.memoizedState !== null ? so(l2) : s !== null ? (s.return = u2, w2 = s) : so(l2);
          for (; i !== null; ) w2 = i, bs(i, n2, t), i = i.sibling;
          w2 = l2, tr = o, Z2 = d2;
        }
        uo(e, n2, t);
      } else (l2.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l2, w2 = i) : uo(e, n2, t);
    }
  }
  function uo(e) {
    for (; w2 !== null; ) {
      var n2 = w2;
      if ((n2.flags & 8772) !== 0) {
        var t = n2.alternate;
        try {
          if ((n2.flags & 8772) !== 0) switch (n2.tag) {
            case 0:
            case 11:
            case 15:
              Z2 || Kr(5, n2);
              break;
            case 1:
              var r = n2.stateNode;
              if (n2.flags & 4 && !Z2) if (t === null) r.componentDidMount();
              else {
                var l2 = n2.elementType === n2.type ? t.memoizedProps : we3(n2.type, t.memoizedProps);
                r.componentDidUpdate(l2, t.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = n2.updateQueue;
              i !== null && Qu(n2, i, r);
              break;
            case 3:
              var u2 = n2.updateQueue;
              if (u2 !== null) {
                if (t = null, n2.child !== null) switch (n2.child.tag) {
                  case 5:
                    t = n2.child.stateNode;
                    break;
                  case 1:
                    t = n2.child.stateNode;
                }
                Qu(n2, u2, t);
              }
              break;
            case 5:
              var o = n2.stateNode;
              if (t === null && n2.flags & 4) {
                t = o;
                var s = n2.memoizedProps;
                switch (n2.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && t.focus();
                    break;
                  case "img":
                    s.src && (t.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (n2.memoizedState === null) {
                var d2 = n2.alternate;
                if (d2 !== null) {
                  var m2 = d2.memoizedState;
                  if (m2 !== null) {
                    var h3 = m2.dehydrated;
                    h3 !== null && Ct(h3);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(v(163));
          }
          Z2 || n2.flags & 512 && oi(n2);
        } catch (p) {
          I(n2, n2.return, p);
        }
      }
      if (n2 === e) {
        w2 = null;
        break;
      }
      if (t = n2.sibling, t !== null) {
        t.return = n2.return, w2 = t;
        break;
      }
      w2 = n2.return;
    }
  }
  function oo(e) {
    for (; w2 !== null; ) {
      var n2 = w2;
      if (n2 === e) {
        w2 = null;
        break;
      }
      var t = n2.sibling;
      if (t !== null) {
        t.return = n2.return, w2 = t;
        break;
      }
      w2 = n2.return;
    }
  }
  function so(e) {
    for (; w2 !== null; ) {
      var n2 = w2;
      try {
        switch (n2.tag) {
          case 0:
          case 11:
          case 15:
            var t = n2.return;
            try {
              Kr(4, n2);
            } catch (s) {
              I(n2, t, s);
            }
            break;
          case 1:
            var r = n2.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l2 = n2.return;
              try {
                r.componentDidMount();
              } catch (s) {
                I(n2, l2, s);
              }
            }
            var i = n2.return;
            try {
              oi(n2);
            } catch (s) {
              I(n2, i, s);
            }
            break;
          case 5:
            var u2 = n2.return;
            try {
              oi(n2);
            } catch (s) {
              I(n2, u2, s);
            }
        }
      } catch (s) {
        I(n2, n2.return, s);
      }
      if (n2 === e) {
        w2 = null;
        break;
      }
      var o = n2.sibling;
      if (o !== null) {
        o.return = n2.return, w2 = o;
        break;
      }
      w2 = n2.return;
    }
  }
  var af = Math.ceil, Or = Ve2.ReactCurrentDispatcher, Yi = Ve2.ReactCurrentOwner, he3 = Ve2.ReactCurrentBatchConfig, _2 = 0, Q = null, V2 = null, K2 = 0, ue2 = 0, Fn = un(0), B3 = 0, Rt = null, gn = 0, Yr = 0, Xi = 0, vt = null, ne2 = null, Gi = 0, Xn = 1 / 0, Te2 = null, Rr = false, ci = null, be3 = null, rr = false, Ye = null, Fr = 0, yt = 0, fi = null, fr = -1, dr = 0;
  function b() {
    return (_2 & 6) !== 0 ? U3() : fr !== -1 ? fr : fr = U3();
  }
  function en(e) {
    return (e.mode & 1) === 0 ? 1 : (_2 & 2) !== 0 && K2 !== 0 ? K2 & -K2 : $c.transition !== null ? (dr === 0 && (dr = jo()), dr) : (e = P, e !== 0 || (e = globalThis.event, e = e === void 0 ? 16 : Qo(e.type)), e);
  }
  function Ce2(e, n2, t, r) {
    if (50 < yt) throw yt = 0, fi = null, Error(v(185));
    Ft(e, t, r), ((_2 & 2) === 0 || e !== Q) && (e === Q && ((_2 & 2) === 0 && (Yr |= t), B3 === 4 && $e2(e, K2)), ie(e, r), t === 1 && _2 === 0 && (n2.mode & 1) === 0 && (Xn = U3() + 500, Wr && on()));
  }
  function ie(e, n2) {
    var t = e.callbackNode;
    Ya(e, n2);
    var r = gr(e, e === Q ? K2 : 0);
    if (r === 0) t !== null && vu(t), e.callbackNode = null, e.callbackPriority = 0;
    else if (n2 = r & -r, e.callbackPriority !== n2) {
      if (t != null && vu(t), n2 === 1) e.tag === 0 ? Qc(ao.bind(null, e)) : as(ao.bind(null, e)), Ac(function() {
        (_2 & 6) === 0 && on();
      }), t = null;
      else {
        switch (Uo(r)) {
          case 1:
            t = ki;
            break;
          case 4:
            t = Fo;
            break;
          case 16:
            t = yr;
            break;
          case 536870912:
            t = Io;
            break;
          default:
            t = yr;
        }
        t = oa(t, ea.bind(null, e));
      }
      e.callbackPriority = n2, e.callbackNode = t;
    }
  }
  function ea(e, n2) {
    if (fr = -1, dr = 0, (_2 & 6) !== 0) throw Error(v(327));
    var t = e.callbackNode;
    if (Bn() && e.callbackNode !== t) return null;
    var r = gr(e, e === Q ? K2 : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || n2) n2 = Ir(e, r);
    else {
      n2 = r;
      var l2 = _2;
      _2 |= 2;
      var i = ta();
      (Q !== e || K2 !== n2) && (Te2 = null, Xn = U3() + 500, pn(e, n2));
      do
        try {
          df();
          break;
        } catch (o) {
          na(e, o);
        }
      while (true);
      Ri(), Or.current = i, _2 = l2, V2 !== null ? n2 = 0 : (Q = null, K2 = 0, n2 = B3);
    }
    if (n2 !== 0) {
      if (n2 === 2 && (l2 = Ul(e), l2 !== 0 && (r = l2, n2 = di(e, l2))), n2 === 1) throw t = Rt, pn(e, 0), $e2(e, r), ie(e, U3()), t;
      if (n2 === 6) $e2(e, r);
      else {
        if (l2 = e.current.alternate, (r & 30) === 0 && !cf(l2) && (n2 = Ir(e, r), n2 === 2 && (i = Ul(e), i !== 0 && (r = i, n2 = di(e, i))), n2 === 1)) throw t = Rt, pn(e, 0), $e2(e, r), ie(e, U3()), t;
        switch (e.finishedWork = l2, e.finishedLanes = r, n2) {
          case 0:
          case 1:
            throw Error(v(345));
          case 2:
            an(e, ne2, Te2);
            break;
          case 3:
            if ($e2(e, r), (r & 130023424) === r && (n2 = Gi + 500 - U3(), 10 < n2)) {
              if (gr(e, 0) !== 0) break;
              if (l2 = e.suspendedLanes, (l2 & r) !== r) {
                b(), e.pingedLanes |= e.suspendedLanes & l2;
                break;
              }
              e.timeoutHandle = Kl(an.bind(null, e, ne2, Te2), n2);
              break;
            }
            an(e, ne2, Te2);
            break;
          case 4:
            if ($e2(e, r), (r & 4194240) === r) break;
            for (n2 = e.eventTimes, l2 = -1; 0 < r; ) {
              var u2 = 31 - Ee2(r);
              i = 1 << u2, u2 = n2[u2], u2 > l2 && (l2 = u2), r &= ~i;
            }
            if (r = l2, r = U3() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * af(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Kl(an.bind(null, e, ne2, Te2), r);
              break;
            }
            an(e, ne2, Te2);
            break;
          case 5:
            an(e, ne2, Te2);
            break;
          default:
            throw Error(v(329));
        }
      }
    }
    return ie(e, U3()), e.callbackNode === t ? ea.bind(null, e) : null;
  }
  function di(e, n2) {
    var t = vt;
    return e.current.memoizedState.isDehydrated && (pn(e, n2).flags |= 256), e = Ir(e, n2), e !== 2 && (n2 = ne2, ne2 = t, n2 !== null && pi(n2)), e;
  }
  function pi(e) {
    ne2 === null ? ne2 = e : ne2.push.apply(ne2, e);
  }
  function cf(e) {
    for (var n2 = e; ; ) {
      if (n2.flags & 16384) {
        var t = n2.updateQueue;
        if (t !== null && (t = t.stores, t !== null)) for (var r = 0; r < t.length; r++) {
          var l2 = t[r], i = l2.getSnapshot;
          l2 = l2.value;
          try {
            if (!xe3(i(), l2)) return false;
          } catch {
            return false;
          }
        }
      }
      if (t = n2.child, n2.subtreeFlags & 16384 && t !== null) t.return = n2, n2 = t;
      else {
        if (n2 === e) break;
        for (; n2.sibling === null; ) {
          if (n2.return === null || n2.return === e) return true;
          n2 = n2.return;
        }
        n2.sibling.return = n2.return, n2 = n2.sibling;
      }
    }
    return true;
  }
  function $e2(e, n2) {
    for (n2 &= ~Xi, n2 &= ~Yr, e.suspendedLanes |= n2, e.pingedLanes &= ~n2, e = e.expirationTimes; 0 < n2; ) {
      var t = 31 - Ee2(n2), r = 1 << t;
      e[t] = -1, n2 &= ~r;
    }
  }
  function ao(e) {
    if ((_2 & 6) !== 0) throw Error(v(327));
    Bn();
    var n2 = gr(e, 0);
    if ((n2 & 1) === 0) return ie(e, U3()), null;
    var t = Ir(e, n2);
    if (e.tag !== 0 && t === 2) {
      var r = Ul(e);
      r !== 0 && (n2 = r, t = di(e, r));
    }
    if (t === 1) throw t = Rt, pn(e, 0), $e2(e, n2), ie(e, U3()), t;
    if (t === 6) throw Error(v(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = n2, an(e, ne2, Te2), ie(e, U3()), null;
  }
  function Zi(e, n2) {
    var t = _2;
    _2 |= 1;
    try {
      return e(n2);
    } finally {
      _2 = t, _2 === 0 && (Xn = U3() + 500, Wr && on());
    }
  }
  function wn(e) {
    Ye !== null && Ye.tag === 0 && (_2 & 6) === 0 && Bn();
    var n2 = _2;
    _2 |= 1;
    var t = he3.transition, r = P;
    try {
      if (he3.transition = null, P = 1, e) return e();
    } finally {
      P = r, he3.transition = t, _2 = n2, (_2 & 6) === 0 && on();
    }
  }
  function Ji() {
    ue2 = Fn.current, M2(Fn);
  }
  function pn(e, n2) {
    e.finishedWork = null, e.finishedLanes = 0;
    var t = e.timeoutHandle;
    if (t !== -1 && (e.timeoutHandle = -1, Vc(t)), V2 !== null) for (t = V2.return; t !== null; ) {
      var r = t;
      switch (Mi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Cr();
          break;
        case 3:
          Kn(), M2(re), M2(J), Ai();
          break;
        case 5:
          Vi(r);
          break;
        case 4:
          Kn();
          break;
        case 13:
          M2(O2);
          break;
        case 19:
          M2(O2);
          break;
        case 10:
          Fi(r.type._context);
          break;
        case 22:
        case 23:
          Ji();
      }
      t = t.return;
    }
    if (Q = e, V2 = e = nn(e.current, null), K2 = ue2 = n2, B3 = 0, Rt = null, Xi = Yr = gn = 0, ne2 = vt = null, fn !== null) {
      for (n2 = 0; n2 < fn.length; n2++) if (t = fn[n2], r = t.interleaved, r !== null) {
        t.interleaved = null;
        var l2 = r.next, i = t.pending;
        if (i !== null) {
          var u2 = i.next;
          i.next = l2, r.next = u2;
        }
        t.pending = r;
      }
      fn = null;
    }
    return e;
  }
  function na(e, n2) {
    do {
      var t = V2;
      try {
        if (Ri(), sr.current = Dr, Mr) {
          for (var r = R2.memoizedState; r !== null; ) {
            var l2 = r.queue;
            l2 !== null && (l2.pending = null), r = r.next;
          }
          Mr = false;
        }
        if (yn = 0, W = A2 = R2 = null, mt = false, Mt = 0, Yi.current = null, t === null || t.return === null) {
          B3 = 1, Rt = n2, V2 = null;
          break;
        }
        e: {
          var i = e, u2 = t.return, o = t, s = n2;
          if (n2 = K2, o.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
            var d2 = s, m2 = o, h3 = m2.tag;
            if ((m2.mode & 1) === 0 && (h3 === 0 || h3 === 11 || h3 === 15)) {
              var p = m2.alternate;
              p ? (m2.updateQueue = p.updateQueue, m2.memoizedState = p.memoizedState, m2.lanes = p.lanes) : (m2.updateQueue = null, m2.memoizedState = null);
            }
            var g2 = Zu(u2);
            if (g2 !== null) {
              g2.flags &= -257, Ju(g2, u2, o, i, n2), g2.mode & 1 && Gu(i, d2, n2), n2 = g2, s = d2;
              var S2 = n2.updateQueue;
              if (S2 === null) {
                var k2 = /* @__PURE__ */ new Set();
                k2.add(s), n2.updateQueue = k2;
              } else S2.add(s);
              break e;
            } else {
              if ((n2 & 1) === 0) {
                Gu(i, d2, n2), qi();
                break e;
              }
              s = Error(v(426));
            }
          } else if (D2 && o.mode & 1) {
            var j = Zu(u2);
            if (j !== null) {
              (j.flags & 65536) === 0 && (j.flags |= 256), Ju(j, u2, o, i, n2), Di(Yn(s, o));
              break e;
            }
          }
          i = s = Yn(s, o), B3 !== 4 && (B3 = 2), vt === null ? vt = [
            i
          ] : vt.push(i), i = u2;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, n2 &= -n2, i.lanes |= n2;
                var c2 = Us(i, s, n2);
                Wu(i, c2);
                break e;
              case 1:
                o = s;
                var a = i.type, f2 = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || f2 !== null && typeof f2.componentDidCatch == "function" && (be3 === null || !be3.has(f2)))) {
                  i.flags |= 65536, n2 &= -n2, i.lanes |= n2;
                  var y2 = Vs(i, o, n2);
                  Wu(i, y2);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        la(t);
      } catch (E2) {
        n2 = E2, V2 === t && t !== null && (V2 = t = t.return);
        continue;
      }
      break;
    } while (true);
  }
  function ta() {
    var e = Or.current;
    return Or.current = Dr, e === null ? Dr : e;
  }
  function qi() {
    (B3 === 0 || B3 === 3 || B3 === 2) && (B3 = 4), Q === null || (gn & 268435455) === 0 && (Yr & 268435455) === 0 || $e2(Q, K2);
  }
  function Ir(e, n2) {
    var t = _2;
    _2 |= 2;
    var r = ta();
    (Q !== e || K2 !== n2) && (Te2 = null, pn(e, n2));
    do
      try {
        ff();
        break;
      } catch (l2) {
        na(e, l2);
      }
    while (true);
    if (Ri(), _2 = t, Or.current = r, V2 !== null) throw Error(v(261));
    return Q = null, K2 = 0, B3;
  }
  function ff() {
    for (; V2 !== null; ) ra(V2);
  }
  function df() {
    for (; V2 !== null && !Ua(); ) ra(V2);
  }
  function ra(e) {
    var n2 = ua(e.alternate, e, ue2);
    e.memoizedProps = e.pendingProps, n2 === null ? la(e) : V2 = n2, Yi.current = null;
  }
  function la(e) {
    var n2 = e;
    do {
      var t = n2.alternate;
      if (e = n2.return, (n2.flags & 32768) === 0) {
        if (t = rf(t, n2, ue2), t !== null) {
          V2 = t;
          return;
        }
      } else {
        if (t = lf(t, n2), t !== null) {
          t.flags &= 32767, V2 = t;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          B3 = 6, V2 = null;
          return;
        }
      }
      if (n2 = n2.sibling, n2 !== null) {
        V2 = n2;
        return;
      }
      V2 = n2 = e;
    } while (n2 !== null);
    B3 === 0 && (B3 = 5);
  }
  function an(e, n2, t) {
    var r = P, l2 = he3.transition;
    try {
      he3.transition = null, P = 1, pf(e, n2, t, r);
    } finally {
      he3.transition = l2, P = r;
    }
    return null;
  }
  function pf(e, n2, t, r) {
    do
      Bn();
    while (Ye !== null);
    if ((_2 & 6) !== 0) throw Error(v(327));
    t = e.finishedWork;
    var l2 = e.finishedLanes;
    if (t === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, t === e.current) throw Error(v(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = t.lanes | t.childLanes;
    if (Xa(e, i), e === Q && (V2 = Q = null, K2 = 0), (t.subtreeFlags & 2064) === 0 && (t.flags & 2064) === 0 || rr || (rr = true, oa(yr, function() {
      return Bn(), null;
    })), i = (t.flags & 15990) !== 0, (t.subtreeFlags & 15990) !== 0 || i) {
      i = he3.transition, he3.transition = null;
      var u2 = P;
      P = 1;
      var o = _2;
      _2 |= 4, Yi.current = null, of(e, t), qs(t, e), Rc(Ql), wr = !!Wl, Ql = Wl = null, e.current = t, sf(t, e, l2), Va(), _2 = o, P = u2, he3.transition = i;
    } else e.current = t;
    if (rr && (rr = false, Ye = e, Fr = l2), i = e.pendingLanes, i === 0 && (be3 = null), Ha(t.stateNode, r), ie(e, U3()), n2 !== null) for (r = e.onRecoverableError, t = 0; t < n2.length; t++) l2 = n2[t], r(l2.value, {
      componentStack: l2.stack,
      digest: l2.digest
    });
    if (Rr) throw Rr = false, e = ci, ci = null, e;
    return (Fr & 1) !== 0 && e.tag !== 0 && Bn(), i = e.pendingLanes, (i & 1) !== 0 ? e === fi ? yt++ : (yt = 0, fi = e) : yt = 0, on(), null;
  }
  function Bn() {
    if (Ye !== null) {
      var e = Uo(Fr), n2 = he3.transition, t = P;
      try {
        if (he3.transition = null, P = 16 > e ? 16 : e, Ye === null) var r = false;
        else {
          if (e = Ye, Ye = null, Fr = 0, (_2 & 6) !== 0) throw Error(v(331));
          var l2 = _2;
          for (_2 |= 4, w2 = e.current; w2 !== null; ) {
            var i = w2, u2 = i.child;
            if ((w2.flags & 16) !== 0) {
              var o = i.deletions;
              if (o !== null) {
                for (var s = 0; s < o.length; s++) {
                  var d2 = o[s];
                  for (w2 = d2; w2 !== null; ) {
                    var m2 = w2;
                    switch (m2.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ht(8, m2, i);
                    }
                    var h3 = m2.child;
                    if (h3 !== null) h3.return = m2, w2 = h3;
                    else for (; w2 !== null; ) {
                      m2 = w2;
                      var p = m2.sibling, g2 = m2.return;
                      if (Gs(m2), m2 === d2) {
                        w2 = null;
                        break;
                      }
                      if (p !== null) {
                        p.return = g2, w2 = p;
                        break;
                      }
                      w2 = g2;
                    }
                  }
                }
                var S2 = i.alternate;
                if (S2 !== null) {
                  var k2 = S2.child;
                  if (k2 !== null) {
                    S2.child = null;
                    do {
                      var j = k2.sibling;
                      k2.sibling = null, k2 = j;
                    } while (k2 !== null);
                  }
                }
                w2 = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && u2 !== null) u2.return = i, w2 = u2;
            else e: for (; w2 !== null; ) {
              if (i = w2, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  ht(9, i, i.return);
              }
              var c2 = i.sibling;
              if (c2 !== null) {
                c2.return = i.return, w2 = c2;
                break e;
              }
              w2 = i.return;
            }
          }
          var a = e.current;
          for (w2 = a; w2 !== null; ) {
            u2 = w2;
            var f2 = u2.child;
            if ((u2.subtreeFlags & 2064) !== 0 && f2 !== null) f2.return = u2, w2 = f2;
            else e: for (u2 = a; w2 !== null; ) {
              if (o = w2, (o.flags & 2048) !== 0) try {
                switch (o.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Kr(9, o);
                }
              } catch (E2) {
                I(o, o.return, E2);
              }
              if (o === u2) {
                w2 = null;
                break e;
              }
              var y2 = o.sibling;
              if (y2 !== null) {
                y2.return = o.return, w2 = y2;
                break e;
              }
              w2 = o.return;
            }
          }
          if (_2 = l2, on(), Pe3 && typeof Pe3.onPostCommitFiberRoot == "function") try {
            Pe3.onPostCommitFiberRoot(Ur, e);
          } catch {
          }
          r = true;
        }
        return r;
      } finally {
        P = t, he3.transition = n2;
      }
    }
    return false;
  }
  function co(e, n2, t) {
    n2 = Yn(t, n2), n2 = Us(e, n2, 1), e = qe2(e, n2, 1), n2 = b(), e !== null && (Ft(e, 1, n2), ie(e, n2));
  }
  function I(e, n2, t) {
    if (e.tag === 3) co(e, e, t);
    else for (; n2 !== null; ) {
      if (n2.tag === 3) {
        co(n2, e, t);
        break;
      } else if (n2.tag === 1) {
        var r = n2.stateNode;
        if (typeof n2.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (be3 === null || !be3.has(r))) {
          e = Yn(t, e), e = Vs(n2, e, 1), n2 = qe2(n2, e, 1), e = b(), n2 !== null && (Ft(n2, 1, e), ie(n2, e));
          break;
        }
      }
      n2 = n2.return;
    }
  }
  function mf(e, n2, t) {
    var r = e.pingCache;
    r !== null && r.delete(n2), n2 = b(), e.pingedLanes |= e.suspendedLanes & t, Q === e && (K2 & t) === t && (B3 === 4 || B3 === 3 && (K2 & 130023424) === K2 && 500 > U3() - Gi ? pn(e, 0) : Xi |= t), ie(e, n2);
  }
  function ia(e, n2) {
    n2 === 0 && ((e.mode & 1) === 0 ? n2 = 1 : (n2 = Wt, Wt <<= 1, (Wt & 130023424) === 0 && (Wt = 4194304)));
    var t = b();
    e = je2(e, n2), e !== null && (Ft(e, n2, t), ie(e, t));
  }
  function hf(e) {
    var n2 = e.memoizedState, t = 0;
    n2 !== null && (t = n2.retryLane), ia(e, t);
  }
  function vf(e, n2) {
    var t = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l2 = e.memoizedState;
        l2 !== null && (t = l2.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(v(314));
    }
    r !== null && r.delete(n2), ia(e, t);
  }
  var ua;
  ua = function(e, n2, t) {
    if (e !== null) if (e.memoizedProps !== n2.pendingProps || re.current) te = true;
    else {
      if ((e.lanes & t) === 0 && (n2.flags & 128) === 0) return te = false, tf(e, n2, t);
      te = (e.flags & 131072) !== 0;
    }
    else te = false, D2 && (n2.flags & 1048576) !== 0 && cs(n2, _r, n2.index);
    switch (n2.lanes = 0, n2.tag) {
      case 2:
        var r = n2.type;
        cr(e, n2), e = n2.pendingProps;
        var l2 = Wn(n2, J.current);
        An(n2, t), l2 = Hi(null, n2, r, e, l2, t);
        var i = Wi();
        return n2.flags |= 1, typeof l2 == "object" && l2 !== null && typeof l2.render == "function" && l2.$$typeof === void 0 ? (n2.tag = 1, n2.memoizedState = null, n2.updateQueue = null, le2(r) ? (i = true, xr(n2)) : i = false, n2.memoizedState = l2.state !== null && l2.state !== void 0 ? l2.state : null, ji(n2), l2.updater = $r, n2.stateNode = l2, l2._reactInternals = n2, bl(n2, r, e, t), n2 = ti(null, n2, r, true, i, t)) : (n2.tag = 0, D2 && i && Ti(n2), q2(null, n2, l2, t), n2 = n2.child), n2;
      case 16:
        r = n2.elementType;
        e: {
          switch (cr(e, n2), e = n2.pendingProps, l2 = r._init, r = l2(r._payload), n2.type = r, l2 = n2.tag = gf(r), e = we3(r, e), l2) {
            case 0:
              n2 = ni(null, n2, r, e, t);
              break e;
            case 1:
              n2 = eo(null, n2, r, e, t);
              break e;
            case 11:
              n2 = qu(null, n2, r, e, t);
              break e;
            case 14:
              n2 = bu(null, n2, r, we3(r.type, e), t);
              break e;
          }
          throw Error(v(306, r, ""));
        }
        return n2;
      case 0:
        return r = n2.type, l2 = n2.pendingProps, l2 = n2.elementType === r ? l2 : we3(r, l2), ni(e, n2, r, l2, t);
      case 1:
        return r = n2.type, l2 = n2.pendingProps, l2 = n2.elementType === r ? l2 : we3(r, l2), eo(e, n2, r, l2, t);
      case 3:
        e: {
          if (Ws(n2), e === null) throw Error(v(387));
          r = n2.pendingProps, i = n2.memoizedState, l2 = i.element, vs(e, n2), Lr(n2, r, null, t);
          var u2 = n2.memoizedState;
          if (r = u2.element, i.isDehydrated) if (i = {
            element: r,
            isDehydrated: false,
            cache: u2.cache,
            pendingSuspenseBoundaries: u2.pendingSuspenseBoundaries,
            transitions: u2.transitions
          }, n2.updateQueue.baseState = i, n2.memoizedState = i, n2.flags & 256) {
            l2 = Yn(Error(v(423)), n2), n2 = no(e, n2, r, t, l2);
            break e;
          } else if (r !== l2) {
            l2 = Yn(Error(v(424)), n2), n2 = no(e, n2, r, t, l2);
            break e;
          } else for (oe2 = Je(n2.stateNode.containerInfo.firstChild), se2 = n2, D2 = true, ke3 = null, t = ms(n2, null, r, t), n2.child = t; t; ) t.flags = t.flags & -3 | 4096, t = t.sibling;
          else {
            if (Qn(), r === l2) {
              n2 = Ue2(e, n2, t);
              break e;
            }
            q2(e, n2, r, t);
          }
          n2 = n2.child;
        }
        return n2;
      case 5:
        return ys(n2), e === null && Zl(n2), r = n2.type, l2 = n2.pendingProps, i = e !== null ? e.memoizedProps : null, u2 = l2.children, $l(r, l2) ? u2 = null : i !== null && $l(r, i) && (n2.flags |= 32), Hs(e, n2), q2(e, n2, u2, t), n2.child;
      case 6:
        return e === null && Zl(n2), null;
      case 13:
        return Qs(e, n2, t);
      case 4:
        return Ui(n2, n2.stateNode.containerInfo), r = n2.pendingProps, e === null ? n2.child = $n(n2, null, r, t) : q2(e, n2, r, t), n2.child;
      case 11:
        return r = n2.type, l2 = n2.pendingProps, l2 = n2.elementType === r ? l2 : we3(r, l2), qu(e, n2, r, l2, t);
      case 7:
        return q2(e, n2, n2.pendingProps, t), n2.child;
      case 8:
        return q2(e, n2, n2.pendingProps.children, t), n2.child;
      case 12:
        return q2(e, n2, n2.pendingProps.children, t), n2.child;
      case 10:
        e: {
          if (r = n2.type._context, l2 = n2.pendingProps, i = n2.memoizedProps, u2 = l2.value, L2(zr, r._currentValue), r._currentValue = u2, i !== null) if (xe3(i.value, u2)) {
            if (i.children === l2.children && !re.current) {
              n2 = Ue2(e, n2, t);
              break e;
            }
          } else for (i = n2.child, i !== null && (i.return = n2); i !== null; ) {
            var o = i.dependencies;
            if (o !== null) {
              u2 = i.child;
              for (var s = o.firstContext; s !== null; ) {
                if (s.context === r) {
                  if (i.tag === 1) {
                    s = Re2(-1, t & -t), s.tag = 2;
                    var d2 = i.updateQueue;
                    if (d2 !== null) {
                      d2 = d2.shared;
                      var m2 = d2.pending;
                      m2 === null ? s.next = s : (s.next = m2.next, m2.next = s), d2.pending = s;
                    }
                  }
                  i.lanes |= t, s = i.alternate, s !== null && (s.lanes |= t), Jl(i.return, t, n2), o.lanes |= t;
                  break;
                }
                s = s.next;
              }
            } else if (i.tag === 10) u2 = i.type === n2.type ? null : i.child;
            else if (i.tag === 18) {
              if (u2 = i.return, u2 === null) throw Error(v(341));
              u2.lanes |= t, o = u2.alternate, o !== null && (o.lanes |= t), Jl(u2, t, n2), u2 = i.sibling;
            } else u2 = i.child;
            if (u2 !== null) u2.return = i;
            else for (u2 = i; u2 !== null; ) {
              if (u2 === n2) {
                u2 = null;
                break;
              }
              if (i = u2.sibling, i !== null) {
                i.return = u2.return, u2 = i;
                break;
              }
              u2 = u2.return;
            }
            i = u2;
          }
          q2(e, n2, l2.children, t), n2 = n2.child;
        }
        return n2;
      case 9:
        return l2 = n2.type, r = n2.pendingProps.children, An(n2, t), l2 = ve3(l2), r = r(l2), n2.flags |= 1, q2(e, n2, r, t), n2.child;
      case 14:
        return r = n2.type, l2 = we3(r, n2.pendingProps), l2 = we3(r.type, l2), bu(e, n2, r, l2, t);
      case 15:
        return As(e, n2, n2.type, n2.pendingProps, t);
      case 17:
        return r = n2.type, l2 = n2.pendingProps, l2 = n2.elementType === r ? l2 : we3(r, l2), cr(e, n2), n2.tag = 1, le2(r) ? (e = true, xr(n2)) : e = false, An(n2, t), js(n2, r, l2), bl(n2, r, l2, t), ti(null, n2, r, true, e, t);
      case 19:
        return $s(e, n2, t);
      case 22:
        return Bs(e, n2, t);
    }
    throw Error(v(156, n2.tag));
  };
  function oa(e, n2) {
    return Ro(e, n2);
  }
  function yf(e, n2, t, r) {
    this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = n2, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function me3(e, n2, t, r) {
    return new yf(e, n2, t, r);
  }
  function bi(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function gf(e) {
    if (typeof e == "function") return bi(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === gi) return 11;
      if (e === wi) return 14;
    }
    return 2;
  }
  function nn(e, n2) {
    var t = e.alternate;
    return t === null ? (t = me3(e.tag, n2, e.key, e.mode), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = n2, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 14680064, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, n2 = e.dependencies, t.dependencies = n2 === null ? null : {
      lanes: n2.lanes,
      firstContext: n2.firstContext
    }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t;
  }
  function pr(e, n2, t, r, l2, i) {
    var u2 = 2;
    if (r = e, typeof e == "function") bi(e) && (u2 = 1);
    else if (typeof e == "string") u2 = 5;
    else e: switch (e) {
      case Nn:
        return mn(t.children, l2, i, n2);
      case yi:
        u2 = 8, l2 |= 8;
        break;
      case Cl:
        return e = me3(12, t, n2, l2 | 2), e.elementType = Cl, e.lanes = i, e;
      case xl:
        return e = me3(13, t, n2, l2), e.elementType = xl, e.lanes = i, e;
      case Nl:
        return e = me3(19, t, n2, l2), e.elementType = Nl, e.lanes = i, e;
      case yo:
        return Xr(t, l2, i, n2);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case ho:
            u2 = 10;
            break e;
          case vo:
            u2 = 9;
            break e;
          case gi:
            u2 = 11;
            break e;
          case wi:
            u2 = 14;
            break e;
          case He2:
            u2 = 16, r = null;
            break e;
        }
        throw Error(v(130, e == null ? e : typeof e, ""));
    }
    return n2 = me3(u2, t, n2, l2), n2.elementType = e, n2.type = r, n2.lanes = i, n2;
  }
  function mn(e, n2, t, r) {
    return e = me3(7, e, r, n2), e.lanes = t, e;
  }
  function Xr(e, n2, t, r) {
    return e = me3(22, e, r, n2), e.elementType = yo, e.lanes = t, e.stateNode = {
      isHidden: false
    }, e;
  }
  function Sl(e, n2, t) {
    return e = me3(6, e, null, n2), e.lanes = t, e;
  }
  function kl(e, n2, t) {
    return n2 = me3(4, e.children !== null ? e.children : [], e.key, n2), n2.lanes = t, n2.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, n2;
  }
  function wf(e, n2, t, r, l2) {
    this.tag = n2, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ll(0), this.expirationTimes = ll(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ll(0), this.identifierPrefix = r, this.onRecoverableError = l2, this.mutableSourceEagerHydrationData = null;
  }
  function eu(e, n2, t, r, l2, i, u2, o, s) {
    return e = new wf(e, n2, t, o, s), n2 === 1 ? (n2 = 1, i === true && (n2 |= 8)) : n2 = 0, i = me3(3, null, null, n2), e.current = i, i.stateNode = e, i.memoizedState = {
      element: r,
      isDehydrated: t,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null
    }, ji(i), e;
  }
  function Sf(e, n2, t) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: xn,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: n2,
      implementation: t
    };
  }
  function sa(e) {
    if (!e) return rn;
    e = e._reactInternals;
    e: {
      if (kn(e) !== e || e.tag !== 1) throw Error(v(170));
      var n2 = e;
      do {
        switch (n2.tag) {
          case 3:
            n2 = n2.stateNode.context;
            break e;
          case 1:
            if (le2(n2.type)) {
              n2 = n2.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        n2 = n2.return;
      } while (n2 !== null);
      throw Error(v(171));
    }
    if (e.tag === 1) {
      var t = e.type;
      if (le2(t)) return ss(e, t, n2);
    }
    return n2;
  }
  function aa(e, n2, t, r, l2, i, u2, o, s) {
    return e = eu(t, r, true, e, l2, i, u2, o, s), e.context = sa(null), t = e.current, r = b(), l2 = en(t), i = Re2(r, l2), i.callback = n2 ?? null, qe2(t, i, l2), e.current.lanes = l2, Ft(e, l2, r), ie(e, r), e;
  }
  function Gr(e, n2, t, r) {
    var l2 = n2.current, i = b(), u2 = en(l2);
    return t = sa(t), n2.context === null ? n2.context = t : n2.pendingContext = t, n2 = Re2(i, u2), n2.payload = {
      element: e
    }, r = r === void 0 ? null : r, r !== null && (n2.callback = r), e = qe2(l2, n2, u2), e !== null && (Ce2(e, l2, u2, i), or(e, l2, u2)), u2;
  }
  function jr(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function fo(e, n2) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var t = e.retryLane;
      e.retryLane = t !== 0 && t < n2 ? t : n2;
    }
  }
  function nu(e, n2) {
    fo(e, n2), (e = e.alternate) && fo(e, n2);
  }
  function kf() {
    return null;
  }
  var ca = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function tu(e) {
    this._internalRoot = e;
  }
  Zr.prototype.render = tu.prototype.render = function(e) {
    var n2 = this._internalRoot;
    if (n2 === null) throw Error(v(409));
    Gr(e, n2, null, null);
  };
  Zr.prototype.unmount = tu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n2 = e.containerInfo;
      wn(function() {
        Gr(null, e, null, null);
      }), n2[Ie3] = null;
    }
  };
  function Zr(e) {
    this._internalRoot = e;
  }
  Zr.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n2 = Bo();
      e = {
        blockedOn: null,
        target: e,
        priority: n2
      };
      for (var t = 0; t < Qe.length && n2 !== 0 && n2 < Qe[t].priority; t++) ;
      Qe.splice(t, 0, e), t === 0 && Wo(e);
    }
  };
  function ru(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Jr(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function po() {
  }
  function Ef(e, n2, t, r, l2) {
    if (l2) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var d2 = jr(u2);
          i.call(d2);
        };
      }
      var u2 = aa(n2, r, e, 0, null, false, false, "", po);
      return e._reactRootContainer = u2, e[Ie3] = u2.current, _t(e.nodeType === 8 ? e.parentNode : e), wn(), u2;
    }
    for (; l2 = e.lastChild; ) e.removeChild(l2);
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var d2 = jr(s);
        o.call(d2);
      };
    }
    var s = eu(e, 0, false, null, null, false, false, "", po);
    return e._reactRootContainer = s, e[Ie3] = s.current, _t(e.nodeType === 8 ? e.parentNode : e), wn(function() {
      Gr(n2, s, t, r);
    }), s;
  }
  function qr(e, n2, t, r, l2) {
    var i = t._reactRootContainer;
    if (i) {
      var u2 = i;
      if (typeof l2 == "function") {
        var o = l2;
        l2 = function() {
          var s = jr(u2);
          o.call(s);
        };
      }
      Gr(n2, u2, e, l2);
    } else u2 = Ef(t, n2, e, l2, r);
    return jr(u2);
  }
  Vo = function(e) {
    switch (e.tag) {
      case 3:
        var n2 = e.stateNode;
        if (n2.current.memoizedState.isDehydrated) {
          var t = ot(n2.pendingLanes);
          t !== 0 && (Ei(n2, t | 1), ie(n2, U3()), (_2 & 6) === 0 && (Xn = U3() + 500, on()));
        }
        break;
      case 13:
        wn(function() {
          var r = je2(e, 1);
          if (r !== null) {
            var l2 = b();
            Ce2(r, e, 1, l2);
          }
        }), nu(e, 1);
    }
  };
  Ci = function(e) {
    if (e.tag === 13) {
      var n2 = je2(e, 134217728);
      if (n2 !== null) {
        var t = b();
        Ce2(n2, e, 134217728, t);
      }
      nu(e, 134217728);
    }
  };
  Ao = function(e) {
    if (e.tag === 13) {
      var n2 = en(e), t = je2(e, n2);
      if (t !== null) {
        var r = b();
        Ce2(t, e, n2, r);
      }
      nu(e, n2);
    }
  };
  Bo = function() {
    return P;
  };
  Ho = function(e, n2) {
    var t = P;
    try {
      return P = e, n2();
    } finally {
      P = t;
    }
  };
  Fl = function(e, n2, t) {
    switch (n2) {
      case "input":
        if (Pl(e, t), n2 = t.name, t.type === "radio" && n2 != null) {
          for (t = e; t.parentNode; ) t = t.parentNode;
          for (t = t.querySelectorAll("input[name=" + JSON.stringify("" + n2) + '][type="radio"]'), n2 = 0; n2 < t.length; n2++) {
            var r = t[n2];
            if (r !== e && r.form === e.form) {
              var l2 = Hr(r);
              if (!l2) throw Error(v(90));
              wo(r), Pl(r, l2);
            }
          }
        }
        break;
      case "textarea":
        ko(e, t);
        break;
      case "select":
        n2 = t.value, n2 != null && In(e, !!t.multiple, n2, false);
    }
  };
  Po = Zi;
  Lo = wn;
  var Cf = {
    usingClientEntryPoint: false,
    Events: [
      jt,
      Ln,
      Hr,
      _o,
      zo,
      Zi
    ]
  }, rt = {
    findFiberByHostInstance: cn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
  }, xf = {
    bundleType: rt.bundleType,
    version: rt.version,
    rendererPackageName: rt.rendererPackageName,
    rendererConfig: rt.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Ve2.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
      return e = Do(e), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: rt.findFiberByHostInstance || kf,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (lt = __REACT_DEVTOOLS_GLOBAL_HOOK__, !lt.isDisabled && lt.supportsFiber)) try {
    Ur = lt.inject(xf), Pe3 = lt;
  } catch {
  }
  var lt;
  fe2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Cf;
  fe2.createPortal = function(e, n2) {
    var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ru(n2)) throw Error(v(200));
    return Sf(e, n2, null, t);
  };
  fe2.createRoot = function(e, n2) {
    if (!ru(e)) throw Error(v(299));
    var t = false, r = "", l2 = ca;
    return n2 != null && (n2.unstable_strictMode === true && (t = true), n2.identifierPrefix !== void 0 && (r = n2.identifierPrefix), n2.onRecoverableError !== void 0 && (l2 = n2.onRecoverableError)), n2 = eu(e, 1, false, null, null, t, false, r, l2), e[Ie3] = n2.current, _t(e.nodeType === 8 ? e.parentNode : e), new tu(n2);
  };
  fe2.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var n2 = e._reactInternals;
    if (n2 === void 0) throw typeof e.render == "function" ? Error(v(188)) : (e = Object.keys(e).join(","), Error(v(268, e)));
    return e = Do(n2), e = e === null ? null : e.stateNode, e;
  };
  fe2.flushSync = function(e) {
    return wn(e);
  };
  fe2.hydrate = function(e, n2, t) {
    if (!Jr(n2)) throw Error(v(200));
    return qr(null, e, n2, true, t);
  };
  fe2.hydrateRoot = function(e, n2, t) {
    if (!ru(e)) throw Error(v(405));
    var r = t != null && t.hydratedSources || null, l2 = false, i = "", u2 = ca;
    if (t != null && (t.unstable_strictMode === true && (l2 = true), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (u2 = t.onRecoverableError)), n2 = aa(n2, null, e, 1, t ?? null, l2, false, i, u2), e[Ie3] = n2.current, _t(e), r) for (e = 0; e < r.length; e++) t = r[e], l2 = t._getVersion, l2 = l2(t._source), n2.mutableSourceEagerHydrationData == null ? n2.mutableSourceEagerHydrationData = [
      t,
      l2
    ] : n2.mutableSourceEagerHydrationData.push(t, l2);
    return new Zr(n2);
  };
  fe2.render = function(e, n2, t) {
    if (!Jr(n2)) throw Error(v(200));
    return qr(null, e, n2, false, t);
  };
  fe2.unmountComponentAtNode = function(e) {
    if (!Jr(e)) throw Error(v(40));
    return e._reactRootContainer ? (wn(function() {
      qr(null, null, e, false, function() {
        e._reactRootContainer = null, e[Ie3] = null;
      });
    }), true) : false;
  };
  fe2.unstable_batchedUpdates = Zi;
  fe2.unstable_renderSubtreeIntoContainer = function(e, n2, t, r) {
    if (!Jr(t)) throw Error(v(200));
    if (e == null || e._reactInternals === void 0) throw Error(v(38));
    return qr(e, n2, t, false, r);
  };
  fe2.version = "18.3.1-next-f1338f8080-20240426";
});
var ma = uu((zf, pa) => {
  "use strict";
  function da() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(da);
    } catch (e) {
      console.error(e);
    }
  }
  da(), pa.exports = fa();
});
var br = Ea(ma());
var { __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Pf, createPortal: Lf, createRoot: Tf, findDOMNode: Mf, flushSync: Df, hydrate: Of, hydrateRoot: Rf, render: Ff, unmountComponentAtNode: If, unstable_batchedUpdates: jf, unstable_renderSubtreeIntoContainer: Uf, version: Vf } = br;
var Af = br.default ?? br;

// deno:https://esm.sh/react-dom@18.3.1/denonext/client.mjs
var require3 = (n2) => {
  const e = (m2) => typeof m2.default < "u" ? m2.default : m2, c2 = (m2) => Object.assign({
    __esModule: true
  }, m2);
  switch (n2) {
    case "react-dom":
      return e(react_dom_exports);
    default:
      console.error('module "' + n2 + '" not found');
      return null;
  }
};
var R = Object.create;
var c = Object.defineProperty;
var l = Object.getOwnPropertyDescriptor;
var y = Object.getOwnPropertyNames;
var E = Object.getPrototypeOf;
var _ = Object.prototype.hasOwnProperty;
var f = ((t) => typeof require3 < "u" ? require3 : typeof Proxy < "u" ? new Proxy(t, {
  get: (o, e) => (typeof require3 < "u" ? require3 : o)[e]
}) : t)(function(t) {
  if (typeof require3 < "u") return require3.apply(this, arguments);
  throw Error('Dynamic require of "' + t + '" is not supported');
});
var d = (t, o) => () => (o || t((o = {
  exports: {}
}).exports, o), o.exports);
var m = (t, o, e, a) => {
  if (o && typeof o == "object" || typeof o == "function") for (let r of y(o)) !_.call(t, r) && r !== e && c(t, r, {
    get: () => o[r],
    enumerable: !(a = l(o, r)) || a.enumerable
  });
  return t;
};
var h2 = (t, o, e) => (e = t != null ? R(E(t)) : {}, m(o || !t || !t.__esModule ? c(e, "default", {
  value: t,
  enumerable: true
}) : e, t));
var u = d((i) => {
  "use strict";
  var s = f("react-dom");
  i.createRoot = s.createRoot, i.hydrateRoot = s.hydrateRoot;
  var C;
});
var n = h2(u());
var { createRoot: O, hydrateRoot: g } = n;
var x2 = n.default ?? n;

// web/dashboard/src/main.jsx
var categories = {
  GBV_HARMFUL: {
    label: "GBV",
    color: "#b43b2d"
  },
  FGM_HARMFUL: {
    label: "FGM",
    color: "#c18b2f"
  },
  SRH_HARMFUL: {
    label: "SRH",
    color: "#637f72"
  }
};
var API_BASE = window.SENAY_API_BASE || "http://127.0.0.1:8000";
var trendColors = {
  GBV_HARMFUL: "#b43b2d",
  FGM_HARMFUL: "#c18b2f",
  SRH_HARMFUL: "#637f72"
};
var apiToken = "";
var apiTokenPrompt = null;
function getApiToken() {
  if (apiToken) return Promise.resolve(apiToken);
  if (!apiTokenPrompt) {
    apiTokenPrompt = Promise.resolve().then(() => window.prompt("Enter the SENAY dashboard access token")).then((value) => {
      apiToken = value?.trim() || "";
      return apiToken;
    }).finally(() => {
      apiTokenPrompt = null;
    });
  }
  return apiTokenPrompt;
}
async function apiFetch(url, options = {}) {
  const token = await getApiToken();
  if (!token) throw new Error("An API access token is required.");
  const headers = new Headers(options.headers || {});
  headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(url, {
    ...options,
    headers
  });
  if (response.status === 401) apiToken = "";
  return response;
}
function smoothPath(values, max) {
  if (!values.length) return "";
  const points = values.map((value, index) => [
    index / Math.max(values.length - 1, 1) * 600,
    155 - value / Math.max(max, 1) * 135
  ]);
  if (points.length < 3) return points.map(([x3, y2]) => `${x3},${y2}`).join(" ");
  return points.reduce((path, [x3, y2], index) => {
    if (!index) return `M ${x3} ${y2}`;
    const previous = points[index - 1];
    const controlX = (previous[0] + x3) / 2;
    return `${path} C ${controlX} ${previous[1]}, ${controlX} ${y2}, ${x3} ${y2}`;
  }, "");
}
function Donut({ values }) {
  const total = Object.values(values).reduce((sum, value) => sum + value, 0);
  let offset = 0;
  const arcs = Object.entries(values).map(([key, value]) => {
    const dash = total ? value / total * 239 : 0;
    const circle = /* @__PURE__ */ We.createElement("circle", {
      key,
      cx: "50",
      cy: "50",
      r: "38",
      fill: "none",
      stroke: categories[key].color,
      strokeWidth: "12",
      strokeDasharray: `${dash} 239`,
      strokeDashoffset: -offset
    });
    offset += dash;
    return circle;
  });
  return /* @__PURE__ */ We.createElement("div", {
    className: "donut-wrap"
  }, /* @__PURE__ */ We.createElement("svg", {
    viewBox: "0 0 100 100",
    className: "donut",
    transform: "rotate(-90)"
  }, arcs), /* @__PURE__ */ We.createElement("div", {
    className: "donut-label"
  }, /* @__PURE__ */ We.createElement("strong", null, total), /* @__PURE__ */ We.createElement("span", null, "flagged")));
}
function App() {
  const [filter, setFilter] = Me("All");
  const [range, setRange] = Me(30);
  const [demoText, setDemoText] = Me("");
  const [demoResult, setDemoResult] = Me(null);
  const [apiPosts, setApiPosts] = Me([]);
  const [metrics, setMetrics] = Me({
    harmful_posts: 0,
    total_posts: 0,
    active_channels: 0,
    today_harmful: 0,
    week_harmful: 0
  });
  const [categoryCounts, setCategoryCounts] = Me({
    GBV_HARMFUL: 0,
    FGM_HARMFUL: 0,
    SRH_HARMFUL: 0
  });
  const [spikes, setSpikes] = Me([]);
  const [trends, setTrends] = Me([]);
  const [channels, setChannels] = Me([]);
  const [status, setStatus] = Me("Connecting to SENAY API\u2026");
  const [busy, setBusy] = Me("");
  const rangeLabel = range === 0 ? "All time" : range === 24 ? "24 hours ago" : `${range} days ago`;
  const loadData = () => {
    setStatus("Refreshing live data\u2026");
    return Promise.all([
      apiFetch(`${API_BASE}/api/metrics`),
      apiFetch(`${API_BASE}/api/posts?limit=50`),
      apiFetch(`${API_BASE}/api/categories`),
      apiFetch(`${API_BASE}/api/spikes?limit=20`),
      apiFetch(range === 0 ? `${API_BASE}/api/trends?all_time=true` : range === 24 ? `${API_BASE}/api/trends?hours=24` : `${API_BASE}/api/trends?days=${range}`),
      apiFetch(`${API_BASE}/api/channels?limit=10`)
    ]).then(async (responses) => {
      if (responses.some((response) => !response.ok)) throw new Error("API request failed");
      const [liveMetrics, livePosts, liveCategories, liveSpikes, liveTrends, liveChannels] = await Promise.all(responses.map((response) => response.json()));
      setMetrics(liveMetrics);
      setApiPosts(livePosts.map((post) => ({
        ...post,
        platform: post.platform[0].toUpperCase() + post.platform.slice(1),
        source: post.source_name,
        time: post.timestamp
      })));
      setCategoryCounts(liveCategories.reduce((counts, item) => ({
        ...counts,
        [item.category]: item.count
      }), {
        GBV_HARMFUL: 0,
        FGM_HARMFUL: 0,
        SRH_HARMFUL: 0
      }));
      setSpikes(liveSpikes);
      setTrends(liveTrends);
      setChannels(liveChannels);
      setStatus(`Live \xB7 updated ${(/* @__PURE__ */ new Date()).toLocaleTimeString()}`);
    }).catch(() => setStatus("API unavailable \xB7 verify the API URL and access token"));
  };
  De(() => {
    loadData();
  }, [
    range
  ]);
  const filteredPosts = Ue(() => filter === "All" ? apiPosts : apiPosts.filter((post) => categories[post.category]?.label === filter), [
    filter,
    apiPosts
  ]);
  const trendSeries = Ue(() => {
    const dates = [
      ...new Set(trends.map((row) => row.date))
    ];
    const max = Math.max(...trends.map((row) => row.count), 1);
    return Object.keys(trendColors).map((category) => ({
      category,
      path: smoothPath(dates.map((date) => trends.find((row) => row.date === date && row.category === category)?.count || 0), max)
    }));
  }, [
    trends
  ]);
  const hasTrendData = trends.length > 0;
  const runAction = (name, endpoint) => {
    setBusy(name);
    apiFetch(`${API_BASE}${endpoint}`, {
      method: "POST"
    }).then(async (response) => {
      if (!response.ok) {
        const detail = await response.json().catch(() => ({}));
        throw new Error(detail.detail || "Action failed");
      }
    }).then(() => setStatus(`${name} started \xB7 refresh shortly`)).catch((error) => setStatus(`${name} could not start: ${error.message}`)).finally(() => setBusy(""));
  };
  const classify = () => {
    if (!demoText.trim()) return;
    setBusy("Classifying");
    apiFetch(`${API_BASE}/api/classify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: demoText
      })
    }).then((response) => response.ok ? response.json() : Promise.reject(new Error("Classification unavailable"))).then(setDemoResult).catch(() => setStatus("Live classifier unavailable \xB7 verify model files and dependencies")).finally(() => setBusy(""));
  };
  return /* @__PURE__ */ We.createElement("div", {
    className: "app-shell"
  }, /* @__PURE__ */ We.createElement("aside", {
    className: "sidebar"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "brand"
  }, /* @__PURE__ */ We.createElement("span", null, "SENAY"), /* @__PURE__ */ We.createElement("b", null, "\u1230\u1293\u12ED")), /* @__PURE__ */ We.createElement("div", {
    className: "side-kicker"
  }, "HARMFUL NARRATIVE", /* @__PURE__ */ We.createElement("br", null), "MONITOR"), /* @__PURE__ */ We.createElement("nav", null, /* @__PURE__ */ We.createElement("a", {
    className: "active",
    href: "#overview"
  }, "\u25C8 ", /* @__PURE__ */ We.createElement("span", null, "Overview")), /* @__PURE__ */ We.createElement("a", {
    href: "#flagged"
  }, "\u25CE ", /* @__PURE__ */ We.createElement("span", null, "Flagged posts"), /* @__PURE__ */ We.createElement("em", null, apiPosts.length)), /* @__PURE__ */ We.createElement("a", {
    href: "#sources"
  }, "\u2301 ", /* @__PURE__ */ We.createElement("span", null, "Sources")), /* @__PURE__ */ We.createElement("a", {
    href: "#alerts"
  }, "\u25B3 ", /* @__PURE__ */ We.createElement("span", null, "Alerts"), /* @__PURE__ */ We.createElement("em", null, spikes.length))), /* @__PURE__ */ We.createElement("div", {
    className: "sidebar-bottom"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "mini-status"
  }, /* @__PURE__ */ We.createElement("span", {
    className: "status-dot"
  }), " ", status), /* @__PURE__ */ We.createElement("div", {
    className: "side-meta"
  }, "Last scrape", /* @__PURE__ */ We.createElement("br", null), /* @__PURE__ */ We.createElement("strong", null, metrics.last_scrape || "No posts yet")), /* @__PURE__ */ We.createElement("button", {
    className: "side-button",
    onClick: () => runAction("Pipeline", "/api/pipeline"),
    disabled: Boolean(busy)
  }, "Run pipeline \u2197"), /* @__PURE__ */ We.createElement("button", {
    className: "side-button",
    onClick: () => runAction("Classification", "/api/classify-unclassified"),
    disabled: Boolean(busy)
  }, "Classify queue \u2197"), /* @__PURE__ */ We.createElement("button", {
    className: "side-button",
    onClick: () => runAction("Digest", "/api/digest"),
    disabled: Boolean(busy)
  }, "Send digest \u2197"))), /* @__PURE__ */ We.createElement("main", {
    className: "main"
  }, /* @__PURE__ */ We.createElement("header", {
    className: "topbar"
  }, /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("span", {
    className: "eyebrow"
  }, "SENAY OPERATIONS"), /* @__PURE__ */ We.createElement("h1", null, "Good morning, ECYDO."), /* @__PURE__ */ We.createElement("p", null, "Live intelligence from your monitored public sources.")), /* @__PURE__ */ We.createElement("div", {
    className: "top-actions"
  }, /* @__PURE__ */ We.createElement("button", {
    className: "icon-button",
    onClick: loadData,
    disabled: Boolean(busy)
  }, "\u21BB"), /* @__PURE__ */ We.createElement("div", {
    className: "avatar"
  }, "EC"))), /* @__PURE__ */ We.createElement("section", {
    className: "metrics",
    id: "overview"
  }, /* @__PURE__ */ We.createElement("article", {
    className: "metric-card dark"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "metric-head"
  }, /* @__PURE__ */ We.createElement("span", null, "HARMFUL POSTS"), /* @__PURE__ */ We.createElement("span", {
    className: "metric-icon"
  }, "\u2197")), /* @__PURE__ */ We.createElement("strong", null, metrics.harmful_posts), /* @__PURE__ */ We.createElement("small", null, metrics.week_harmful, " in the last 7 days")), /* @__PURE__ */ We.createElement("article", {
    className: "metric-card"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "metric-head"
  }, /* @__PURE__ */ We.createElement("span", null, "POSTS SCANNED"), /* @__PURE__ */ We.createElement("span", {
    className: "metric-icon"
  }, "\u25CE")), /* @__PURE__ */ We.createElement("strong", null, metrics.total_posts.toLocaleString()), /* @__PURE__ */ We.createElement("div", {
    className: "metric-foot"
  }, "Across ", /* @__PURE__ */ We.createElement("b", null, metrics.active_channels), " active sources")), /* @__PURE__ */ We.createElement("article", {
    className: "metric-card"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "metric-head"
  }, /* @__PURE__ */ We.createElement("span", null, "ACTIVE ALERTS"), /* @__PURE__ */ We.createElement("span", {
    className: "metric-icon alert"
  }, "\u25B3")), /* @__PURE__ */ We.createElement("strong", null, spikes.length), /* @__PURE__ */ We.createElement("div", {
    className: "metric-foot alert-copy"
  }, "Recorded spike events")), /* @__PURE__ */ We.createElement("article", {
    className: "metric-card cream"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "metric-head"
  }, /* @__PURE__ */ We.createElement("span", null, "TODAY'S HARMFUL"), /* @__PURE__ */ We.createElement("span", {
    className: "metric-icon"
  }, "\u2726")), /* @__PURE__ */ We.createElement("strong", null, metrics.today_harmful), /* @__PURE__ */ We.createElement("small", null, "Live database count"))), /* @__PURE__ */ We.createElement("section", {
    className: "section-grid"
  }, /* @__PURE__ */ We.createElement("article", {
    className: "panel trend-panel"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "panel-head"
  }, /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("span", {
    className: "eyebrow"
  }, "ACTIVITY"), /* @__PURE__ */ We.createElement("h2", null, "Harmful narratives over time")), /* @__PURE__ */ We.createElement("select", {
    value: range,
    onChange: (event) => setRange(Number(event.target.value))
  }, /* @__PURE__ */ We.createElement("option", {
    value: "24"
  }, "Last 24 hours"), /* @__PURE__ */ We.createElement("option", {
    value: "7"
  }, "Last 7 days"), /* @__PURE__ */ We.createElement("option", {
    value: "30"
  }, "Last 30 days"), /* @__PURE__ */ We.createElement("option", {
    value: "0"
  }, "All time"))), /* @__PURE__ */ We.createElement("div", {
    className: "chart-area"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "chart"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "grid-lines"
  }), hasTrendData ? /* @__PURE__ */ We.createElement("svg", {
    viewBox: "0 0 600 160",
    preserveAspectRatio: "none"
  }, trendSeries.map((series) => /* @__PURE__ */ We.createElement("path", {
    key: series.category,
    d: series.path,
    fill: "none",
    stroke: trendColors[series.category],
    strokeWidth: "5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))) : /* @__PURE__ */ We.createElement("p", {
    className: "empty-state"
  }, "No harmful posts in this window."), /* @__PURE__ */ We.createElement("div", {
    className: "x-labels"
  }, /* @__PURE__ */ We.createElement("span", null, rangeLabel), /* @__PURE__ */ We.createElement("span", null, "Today")))), /* @__PURE__ */ We.createElement("div", {
    className: "legend"
  }, Object.entries(trendColors).map(([category, color]) => /* @__PURE__ */ We.createElement("span", {
    key: category
  }, /* @__PURE__ */ We.createElement("i", {
    className: "dot",
    style: {
      background: color
    }
  }), categories[category].label)))), /* @__PURE__ */ We.createElement("article", {
    className: "panel breakdown"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "panel-head"
  }, /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("span", {
    className: "eyebrow"
  }, "CLASSIFICATION"), /* @__PURE__ */ We.createElement("h2", null, "What's being flagged")), /* @__PURE__ */ We.createElement("button", {
    className: "more",
    onClick: loadData
  }, "\u21BB")), /* @__PURE__ */ We.createElement("div", {
    className: "donut-row"
  }, /* @__PURE__ */ We.createElement(Donut, {
    values: categoryCounts
  }), /* @__PURE__ */ We.createElement("div", {
    className: "category-list"
  }, Object.entries(categoryCounts).map(([key, value]) => /* @__PURE__ */ We.createElement("div", {
    className: "cat-row",
    key
  }, /* @__PURE__ */ We.createElement("span", null, /* @__PURE__ */ We.createElement("i", {
    style: {
      background: categories[key].color
    }
  }), categories[key].label), /* @__PURE__ */ We.createElement("b", null, value))))), /* @__PURE__ */ We.createElement("div", {
    className: "breakdown-note"
  }, "Live totals from the SENAY database."))), /* @__PURE__ */ We.createElement("section", {
    className: "panel flagged",
    id: "flagged"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "panel-head"
  }, /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("span", {
    className: "eyebrow"
  }, "NEEDS YOUR ATTENTION"), /* @__PURE__ */ We.createElement("h2", null, "Recently flagged posts")), /* @__PURE__ */ We.createElement("div", {
    className: "filters"
  }, [
    "All",
    "GBV",
    "FGM",
    "SRH"
  ].map((item) => /* @__PURE__ */ We.createElement("button", {
    className: filter === item ? "selected" : "",
    onClick: () => setFilter(item),
    key: item
  }, item)), /* @__PURE__ */ We.createElement("button", {
    className: "view-all",
    onClick: () => document.getElementById("flagged").scrollIntoView({
      behavior: "smooth"
    })
  }, "View all \u2197"))), /* @__PURE__ */ We.createElement("div", {
    className: "post-table"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "table-header"
  }, /* @__PURE__ */ We.createElement("span", null, "POST"), /* @__PURE__ */ We.createElement("span", null, "CATEGORY"), /* @__PURE__ */ We.createElement("span", null, "CONFIDENCE"), /* @__PURE__ */ We.createElement("span", null, "WHEN")), filteredPosts.length ? filteredPosts.map((post) => /* @__PURE__ */ We.createElement("div", {
    className: "post-row",
    key: post.id
  }, /* @__PURE__ */ We.createElement("div", {
    className: "post-info"
  }, /* @__PURE__ */ We.createElement("span", {
    className: `platform ${post.platform.toLowerCase()}`
  }, post.platform === "Telegram" ? "\u2708" : "f"), /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("b", null, post.source), /* @__PURE__ */ We.createElement("p", null, post.text))), /* @__PURE__ */ We.createElement("span", {
    className: "category-pill",
    style: {
      color: categories[post.category]?.color,
      background: `${categories[post.category]?.color || "#999"}16`
    }
  }, categories[post.category]?.label || post.category), /* @__PURE__ */ We.createElement("div", {
    className: "confidence"
  }, /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("span", {
    style: {
      width: `${(post.confidence || 0) * 100}%`,
      background: categories[post.category]?.color
    }
  })), /* @__PURE__ */ We.createElement("b", null, Math.round((post.confidence || 0) * 100), "%")), /* @__PURE__ */ We.createElement("span", {
    className: "post-time"
  }, post.time))) : /* @__PURE__ */ We.createElement("p", {
    className: "empty-state"
  }, "No flagged posts match this filter."))), /* @__PURE__ */ We.createElement("section", {
    className: "panel",
    id: "sources"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "panel-head"
  }, /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("span", {
    className: "eyebrow"
  }, "MONITORED SOURCES"), /* @__PURE__ */ We.createElement("h2", null, "Top harmful sources")), /* @__PURE__ */ We.createElement("button", {
    className: "more",
    onClick: loadData
  }, "\u21BB")), /* @__PURE__ */ We.createElement("div", {
    className: "post-table"
  }, channels.length ? channels.map((channel) => /* @__PURE__ */ We.createElement("div", {
    className: "post-row",
    key: `${channel.platform}-${channel.source_name}`
  }, /* @__PURE__ */ We.createElement("div", {
    className: "post-info"
  }, /* @__PURE__ */ We.createElement("span", {
    className: `platform ${channel.platform}`
  }, channel.platform === "telegram" ? "\u2708" : "f"), /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("b", null, channel.source_name), /* @__PURE__ */ We.createElement("p", null, channel.platform))), /* @__PURE__ */ We.createElement("strong", null, channel.harmful_count, " harmful posts"))) : /* @__PURE__ */ We.createElement("p", {
    className: "empty-state"
  }, "No monitored source data yet."))), /* @__PURE__ */ We.createElement("section", {
    className: "bottom-grid"
  }, /* @__PURE__ */ We.createElement("article", {
    className: "panel demo"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "panel-head"
  }, /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("span", {
    className: "eyebrow"
  }, "TRY IT YOURSELF"), /* @__PURE__ */ We.createElement("h2", null, "Classify an Amharic post")), /* @__PURE__ */ We.createElement("span", {
    className: "demo-badge"
  }, "LIVE MODEL")), /* @__PURE__ */ We.createElement("textarea", {
    value: demoText,
    onChange: (event) => setDemoText(event.target.value),
    placeholder: "Paste an Amharic message here\u2026"
  }), /* @__PURE__ */ We.createElement("div", {
    className: "demo-footer"
  }, /* @__PURE__ */ We.createElement("span", null, "Private \xB7 not saved to your database"), /* @__PURE__ */ We.createElement("button", {
    className: "classify-button",
    onClick: classify,
    disabled: Boolean(busy)
  }, "Classify post \u2197")), demoResult && /* @__PURE__ */ We.createElement("div", {
    className: "demo-result"
  }, /* @__PURE__ */ We.createElement("span", null, "Predicted category"), /* @__PURE__ */ We.createElement("b", null, categories[demoResult.label]?.label || demoResult.label, " \xB7 ", Math.round(demoResult.confidence * 100), "% confidence"))), /* @__PURE__ */ We.createElement("article", {
    className: "panel attention",
    id: "alerts"
  }, /* @__PURE__ */ We.createElement("div", {
    className: "panel-head"
  }, /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("span", {
    className: "eyebrow"
  }, "SIGNAL"), /* @__PURE__ */ We.createElement("h2", null, "Spike alerts")), /* @__PURE__ */ We.createElement("span", {
    className: "alert-count"
  }, spikes.length)), spikes.length ? spikes.slice(0, 3).map((spike) => /* @__PURE__ */ We.createElement("div", {
    className: "alert-item",
    key: spike.id
  }, /* @__PURE__ */ We.createElement("span", {
    className: "alert-mark"
  }, "\u25B3"), /* @__PURE__ */ We.createElement("div", null, /* @__PURE__ */ We.createElement("b", null, "Harmful volume spike"), /* @__PURE__ */ We.createElement("p", null, spike.channel, " \xB7 ", spike.platform), /* @__PURE__ */ We.createElement("small", null, spike.harmful_posts, " posts \xB7 ", spike.multiplier, "\xD7 baseline")))) : /* @__PURE__ */ We.createElement("p", {
    className: "empty-state"
  }, "No spike alerts recorded."), /* @__PURE__ */ We.createElement("button", {
    className: "full-alerts",
    onClick: loadData
  }, "Refresh alert log \u2197"))), /* @__PURE__ */ We.createElement("footer", null, /* @__PURE__ */ We.createElement("span", null, "\xA9 SENAY \xB7 ECYDO"), /* @__PURE__ */ We.createElement("span", null, status))));
}
O(document.getElementById("root")).render(/* @__PURE__ */ We.createElement(App, null));
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
/*! Bundled license information:

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
/*! Bundled license information:

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
