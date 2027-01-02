function eb(o, u) {
  for (var c = 0; c < u.length; c++) {
    const f = u[c];
    if (typeof f != "string" && !Array.isArray(f)) {
      for (const h in f)
        if (h !== "default" && !(h in o)) {
          const y = Object.getOwnPropertyDescriptor(f, h);
          y &&
            Object.defineProperty(
              o,
              h,
              y.get ? y : { enumerable: !0, get: () => f[h] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(o, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const u = document.createElement("link").relList;
  if (u && u.supports && u.supports("modulepreload")) return;
  for (const h of document.querySelectorAll('link[rel="modulepreload"]')) f(h);
  new MutationObserver((h) => {
    for (const y of h)
      if (y.type === "childList")
        for (const b of y.addedNodes)
          b.tagName === "LINK" && b.rel === "modulepreload" && f(b);
  }).observe(document, { childList: !0, subtree: !0 });
  function c(h) {
    const y = {};
    return (
      h.integrity && (y.integrity = h.integrity),
      h.referrerPolicy && (y.referrerPolicy = h.referrerPolicy),
      h.crossOrigin === "use-credentials"
        ? (y.credentials = "include")
        : h.crossOrigin === "anonymous"
          ? (y.credentials = "omit")
          : (y.credentials = "same-origin"),
      y
    );
  }
  function f(h) {
    if (h.ep) return;
    h.ep = !0;
    const y = c(h);
    fetch(h.href, y);
  }
})();
function sp(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default")
    ? o.default
    : o;
}
var Mu = { exports: {} },
  io = {};
var Tg;
function tb() {
  if (Tg) return io;
  Tg = 1;
  var o = Symbol.for("react.transitional.element"),
    u = Symbol.for("react.fragment");
  function c(f, h, y) {
    var b = null;
    if (
      (y !== void 0 && (b = "" + y),
      h.key !== void 0 && (b = "" + h.key),
      "key" in h)
    ) {
      y = {};
      for (var w in h) w !== "key" && (y[w] = h[w]);
    } else y = h;
    return (
      (h = y.ref),
      { $$typeof: o, type: f, key: b, ref: h !== void 0 ? h : null, props: y }
    );
  }
  return ((io.Fragment = u), (io.jsx = c), (io.jsxs = c), io);
}
var Eg;
function ab() {
  return (Eg || ((Eg = 1), (Mu.exports = tb())), Mu.exports);
}
var s = ab();
function nb() {
  const o = (u, c = {}) => window.gtag?.("event", u, c);
  if (document.referrer)
    try {
      const u = new URL(document.referrer);
      u.origin !== location.origin &&
        o("referral_source", {
          channel:
            [
              "google",
              "chatgpt",
              "bing",
              "linkedin",
              "instagram",
              "facebook",
              "perplexity",
            ].find((c) => u.hostname.split(".").includes(c)) || "other",
        });
    } catch {}
  document.addEventListener(
    "click",
    (u) => {
      const c = u.target instanceof Element ? u.target.closest("a") : null;
      c &&
        (c.hasAttribute("download")
          ? o(
              c.pathname.endsWith(".pdf")
                ? "speaker_kit_download"
                : "organiser_download",
            )
          : c.hash === "#contact" || c.protocol === "mailto:"
            ? o("enquiry_click")
            : c.hasAttribute("data-service")
              ? o("engagement_to_service", { programme: c.pathname })
              : c.protocol === "https:" &&
                c.origin !== location.origin &&
                o("external_coverage_click", { site: c.hostname }));
    },
    !0,
  );
}
var Du = { exports: {} },
  oo = {},
  Ru = { exports: {} },
  Uu = {};
var Cg;
function lb() {
  return (
    Cg ||
      ((Cg = 1),
      (function (o) {
        function u(R, W) {
          var ee = R.length;
          R.push(W);
          e: for (; 0 < ee;) {
            var se = (ee - 1) >>> 1,
              q = R[se];
            if (0 < h(q, W)) ((R[se] = W), (R[ee] = q), (ee = se));
            else break e;
          }
        }
        function c(R) {
          return R.length === 0 ? null : R[0];
        }
        function f(R) {
          if (R.length === 0) return null;
          var W = R[0],
            ee = R.pop();
          if (ee !== W) {
            R[0] = ee;
            e: for (var se = 0, q = R.length, Be = q >>> 1; se < Be;) {
              var Je = 2 * (se + 1) - 1,
                ht = R[Je],
                p = Je + 1,
                z = R[p];
              if (0 > h(ht, ee))
                p < q && 0 > h(z, ht)
                  ? ((R[se] = z), (R[p] = ee), (se = p))
                  : ((R[se] = ht), (R[Je] = ee), (se = Je));
              else if (p < q && 0 > h(z, ee))
                ((R[se] = z), (R[p] = ee), (se = p));
              else break e;
            }
          }
          return W;
        }
        function h(R, W) {
          var ee = R.sortIndex - W.sortIndex;
          return ee !== 0 ? ee : R.id - W.id;
        }
        if (
          ((o.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var y = performance;
          o.unstable_now = function () {
            return y.now();
          };
        } else {
          var b = Date,
            w = b.now();
          o.unstable_now = function () {
            return b.now() - w;
          };
        }
        var E = [],
          N = [],
          _ = 1,
          m = null,
          k = 3,
          B = !1,
          D = !1,
          I = !1,
          V = !1,
          X = typeof setTimeout == "function" ? setTimeout : null,
          ve = typeof clearTimeout == "function" ? clearTimeout : null,
          Ie = typeof setImmediate < "u" ? setImmediate : null;
        function Ke(R) {
          for (var W = c(N); W !== null;) {
            if (W.callback === null) f(N);
            else if (W.startTime <= R)
              (f(N), (W.sortIndex = W.expirationTime), u(E, W));
            else break;
            W = c(N);
          }
        }
        function Le(R) {
          if (((I = !1), Ke(R), !D))
            if (c(E) !== null) ((D = !0), Ue || ((Ue = !0), He()));
            else {
              var W = c(N);
              W !== null && Se(Le, W.startTime - R);
            }
        }
        var Ue = !1,
          ne = -1,
          U = 5,
          xe = -1;
        function it() {
          return V ? !0 : !(o.unstable_now() - xe < U);
        }
        function We() {
          if (((V = !1), Ue)) {
            var R = o.unstable_now();
            xe = R;
            var W = !0;
            try {
              e: {
                ((D = !1), I && ((I = !1), ve(ne), (ne = -1)), (B = !0));
                var ee = k;
                try {
                  t: {
                    for (
                      Ke(R), m = c(E);
                      m !== null && !(m.expirationTime > R && it());
                    ) {
                      var se = m.callback;
                      if (typeof se == "function") {
                        ((m.callback = null), (k = m.priorityLevel));
                        var q = se(m.expirationTime <= R);
                        if (((R = o.unstable_now()), typeof q == "function")) {
                          ((m.callback = q), Ke(R), (W = !0));
                          break t;
                        }
                        (m === c(E) && f(E), Ke(R));
                      } else f(E);
                      m = c(E);
                    }
                    if (m !== null) W = !0;
                    else {
                      var Be = c(N);
                      (Be !== null && Se(Le, Be.startTime - R), (W = !1));
                    }
                  }
                  break e;
                } finally {
                  ((m = null), (k = ee), (B = !1));
                }
                W = void 0;
              }
            } finally {
              W ? He() : (Ue = !1);
            }
          }
        }
        var He;
        if (typeof Ie == "function")
          He = function () {
            Ie(We);
          };
        else if (typeof MessageChannel < "u") {
          var mt = new MessageChannel(),
            Ze = mt.port2;
          ((mt.port1.onmessage = We),
            (He = function () {
              Ze.postMessage(null);
            }));
        } else
          He = function () {
            X(We, 0);
          };
        function Se(R, W) {
          ne = X(function () {
            R(o.unstable_now());
          }, W);
        }
        ((o.unstable_IdlePriority = 5),
          (o.unstable_ImmediatePriority = 1),
          (o.unstable_LowPriority = 4),
          (o.unstable_NormalPriority = 3),
          (o.unstable_Profiling = null),
          (o.unstable_UserBlockingPriority = 2),
          (o.unstable_cancelCallback = function (R) {
            R.callback = null;
          }),
          (o.unstable_forceFrameRate = function (R) {
            0 > R || 125 < R
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (U = 0 < R ? Math.floor(1e3 / R) : 5);
          }),
          (o.unstable_getCurrentPriorityLevel = function () {
            return k;
          }),
          (o.unstable_next = function (R) {
            switch (k) {
              case 1:
              case 2:
              case 3:
                var W = 3;
                break;
              default:
                W = k;
            }
            var ee = k;
            k = W;
            try {
              return R();
            } finally {
              k = ee;
            }
          }),
          (o.unstable_requestPaint = function () {
            V = !0;
          }),
          (o.unstable_runWithPriority = function (R, W) {
            switch (R) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                R = 3;
            }
            var ee = k;
            k = R;
            try {
              return W();
            } finally {
              k = ee;
            }
          }),
          (o.unstable_scheduleCallback = function (R, W, ee) {
            var se = o.unstable_now();
            switch (
              (typeof ee == "object" && ee !== null
                ? ((ee = ee.delay),
                  (ee = typeof ee == "number" && 0 < ee ? se + ee : se))
                : (ee = se),
              R)
            ) {
              case 1:
                var q = -1;
                break;
              case 2:
                q = 250;
                break;
              case 5:
                q = 1073741823;
                break;
              case 4:
                q = 1e4;
                break;
              default:
                q = 5e3;
            }
            return (
              (q = ee + q),
              (R = {
                id: _++,
                callback: W,
                priorityLevel: R,
                startTime: ee,
                expirationTime: q,
                sortIndex: -1,
              }),
              ee > se
                ? ((R.sortIndex = ee),
                  u(N, R),
                  c(E) === null &&
                    R === c(N) &&
                    (I ? (ve(ne), (ne = -1)) : (I = !0), Se(Le, ee - se)))
                : ((R.sortIndex = q),
                  u(E, R),
                  D || B || ((D = !0), Ue || ((Ue = !0), He()))),
              R
            );
          }),
          (o.unstable_shouldYield = it),
          (o.unstable_wrapCallback = function (R) {
            var W = k;
            return function () {
              var ee = k;
              k = W;
              try {
                return R.apply(this, arguments);
              } finally {
                k = ee;
              }
            };
          }));
      })(Uu)),
    Uu
  );
}
var Ag;
function ib() {
  return (Ag || ((Ag = 1), (Ru.exports = lb())), Ru.exports);
}
var Hu = { exports: {} },
  oe = {};
var zg;
function ob() {
  if (zg) return oe;
  zg = 1;
  var o = Symbol.for("react.transitional.element"),
    u = Symbol.for("react.portal"),
    c = Symbol.for("react.fragment"),
    f = Symbol.for("react.strict_mode"),
    h = Symbol.for("react.profiler"),
    y = Symbol.for("react.consumer"),
    b = Symbol.for("react.context"),
    w = Symbol.for("react.forward_ref"),
    E = Symbol.for("react.suspense"),
    N = Symbol.for("react.memo"),
    _ = Symbol.for("react.lazy"),
    m = Symbol.for("react.activity"),
    k = Symbol.for("react.view_transition"),
    B = Symbol.iterator;
  function D(p) {
    return p === null || typeof p != "object"
      ? null
      : ((p = (B && p[B]) || p["@@iterator"]),
        typeof p == "function" ? p : null);
  }
  var I = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    V = Object.assign,
    X = {};
  function ve(p, z, H) {
    ((this.props = p),
      (this.context = z),
      (this.refs = X),
      (this.updater = H || I));
  }
  ((ve.prototype.isReactComponent = {}),
    (ve.prototype.setState = function (p, z) {
      if (typeof p != "object" && typeof p != "function" && p != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, p, z, "setState");
    }),
    (ve.prototype.forceUpdate = function (p) {
      this.updater.enqueueForceUpdate(this, p, "forceUpdate");
    }));
  function Ie() {}
  Ie.prototype = ve.prototype;
  function Ke(p, z, H) {
    ((this.props = p),
      (this.context = z),
      (this.refs = X),
      (this.updater = H || I));
  }
  var Le = (Ke.prototype = new Ie());
  ((Le.constructor = Ke), V(Le, ve.prototype), (Le.isPureReactComponent = !0));
  var Ue = Array.isArray;
  function ne() {}
  var U = { H: null, A: null, T: null, S: null },
    xe = Object.prototype.hasOwnProperty;
  function it(p, z, H) {
    var K = H.ref;
    return {
      $$typeof: o,
      type: p,
      key: z,
      ref: K !== void 0 ? K : null,
      props: H,
    };
  }
  function We(p, z) {
    return it(p.type, z, p.props);
  }
  function He(p) {
    return typeof p == "object" && p !== null && p.$$typeof === o;
  }
  function mt(p) {
    var z = { "=": "=0", ":": "=2" };
    return (
      "$" +
      p.replace(/[=:]/g, function (H) {
        return z[H];
      })
    );
  }
  var Ze = /\/+/g;
  function Se(p, z) {
    return typeof p == "object" && p !== null && p.key != null
      ? mt("" + p.key)
      : z.toString(36);
  }
  function R(p) {
    switch (p.status) {
      case "fulfilled":
        return p.value;
      case "rejected":
        throw p.reason;
      default:
        switch (
          (typeof p.status == "string"
            ? p.then(ne, ne)
            : ((p.status = "pending"),
              p.then(
                function (z) {
                  p.status === "pending" &&
                    ((p.status = "fulfilled"), (p.value = z));
                },
                function (z) {
                  p.status === "pending" &&
                    ((p.status = "rejected"), (p.reason = z));
                },
              )),
          p.status)
        ) {
          case "fulfilled":
            return p.value;
          case "rejected":
            throw p.reason;
        }
    }
    throw p;
  }
  function W(p, z, H, K, re) {
    var Q = typeof p;
    (Q === "undefined" || Q === "boolean") && (p = null);
    var fe = !1;
    if (p === null) fe = !0;
    else
      switch (Q) {
        case "bigint":
        case "string":
        case "number":
          fe = !0;
          break;
        case "object":
          switch (p.$$typeof) {
            case o:
            case u:
              fe = !0;
              break;
            case _:
              return ((fe = p._init), W(fe(p._payload), z, H, K, re));
          }
      }
    if (fe)
      return (
        (re = re(p)),
        (fe = K === "" ? "." + Se(p, 0) : K),
        Ue(re)
          ? ((H = ""),
            fe != null && (H = fe.replace(Ze, "$&/") + "/"),
            W(re, z, H, "", function (ot) {
              return ot;
            }))
          : re != null &&
            (He(re) &&
              (re = We(
                re,
                H +
                  (re.key == null || (p && p.key === re.key)
                    ? ""
                    : ("" + re.key).replace(Ze, "$&/") + "/") +
                  fe,
              )),
            z.push(re)),
        1
      );
    fe = 0;
    var F = K === "" ? "." : K + ":";
    if (Ue(p))
      for (var te = 0; te < p.length; te++)
        ((K = p[te]), (Q = F + Se(K, te)), (fe += W(K, z, H, Q, re)));
    else if (((te = D(p)), typeof te == "function"))
      for (p = te.call(p), te = 0; !(K = p.next()).done;)
        ((K = K.value), (Q = F + Se(K, te++)), (fe += W(K, z, H, Q, re)));
    else if (Q === "object") {
      if (typeof p.then == "function") return W(R(p), z, H, K, re);
      throw (
        (z = String(p)),
        Error(
          "Objects are not valid as a React child (found: " +
            (z === "[object Object]"
              ? "object with keys {" + Object.keys(p).join(", ") + "}"
              : z) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return fe;
  }
  function ee(p, z, H) {
    if (p == null) return p;
    var K = [],
      re = 0;
    return (
      W(p, K, "", "", function (Q) {
        return z.call(H, Q, re++);
      }),
      K
    );
  }
  function se(p) {
    if (p._status === -1) {
      var z = p._result,
        H = z();
      (H.then(
        function (K) {
          (p._status === 0 || p._status === -1) &&
            ((p._status = 1),
            (p._result = K),
            H.status === void 0 && ((H.status = "fulfilled"), (H.value = K)));
        },
        function (K) {
          (p._status === 0 || p._status === -1) &&
            ((p._status = 2),
            (p._result = K),
            H.status === void 0 && ((H.status = "rejected"), (H.reason = K)));
        },
      ),
        p._status === -1 && ((p._status = 0), (p._result = H)));
    }
    if (p._status === 1) return p._result.default;
    throw p._result;
  }
  var q =
    typeof reportError == "function"
      ? reportError
      : function (p) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var z = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof p == "object" &&
                p !== null &&
                typeof p.message == "string"
                  ? String(p.message)
                  : String(p),
              error: p,
            });
            if (!window.dispatchEvent(z)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", p);
            return;
          }
          console.error(p);
        };
  function Be(p) {
    var z = U.T,
      H = {};
    ((H.types = z !== null ? z.types : null), (U.T = H));
    try {
      var K = p(),
        re = U.S;
      (re !== null && re(H, K),
        typeof K == "object" &&
          K !== null &&
          typeof K.then == "function" &&
          K.then(ne, q));
    } catch (Q) {
      q(Q);
    } finally {
      (z !== null && H.types !== null && (z.types = H.types), (U.T = z));
    }
  }
  function Je(p) {
    var z = U.T;
    if (z !== null) {
      var H = z.types;
      H === null ? (z.types = [p]) : H.indexOf(p) === -1 && H.push(p);
    } else Be(Je.bind(null, p));
  }
  var ht = {
    map: ee,
    forEach: function (p, z, H) {
      ee(
        p,
        function () {
          z.apply(this, arguments);
        },
        H,
      );
    },
    count: function (p) {
      var z = 0;
      return (
        ee(p, function () {
          z++;
        }),
        z
      );
    },
    toArray: function (p) {
      return (
        ee(p, function (z) {
          return z;
        }) || []
      );
    },
    only: function (p) {
      if (!He(p))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return p;
    },
  };
  return (
    (oe.Activity = m),
    (oe.Children = ht),
    (oe.Component = ve),
    (oe.Fragment = c),
    (oe.Profiler = h),
    (oe.PureComponent = Ke),
    (oe.StrictMode = f),
    (oe.Suspense = E),
    (oe.ViewTransition = k),
    (oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = U),
    (oe.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (p) {
        return U.H.useMemoCache(p);
      },
    }),
    (oe.addTransitionType = Je),
    (oe.cache = function (p) {
      return function () {
        return p.apply(null, arguments);
      };
    }),
    (oe.cacheSignal = function () {
      return null;
    }),
    (oe.cloneElement = function (p, z, H) {
      if (p == null)
        throw Error(
          "The argument must be a React element, but you passed " + p + ".",
        );
      var K = V({}, p.props),
        re = p.key;
      if (z != null)
        for (Q in (z.key !== void 0 && (re = "" + z.key), z))
          !xe.call(z, Q) ||
            Q === "key" ||
            Q === "__self" ||
            Q === "__source" ||
            (Q === "ref" && z.ref === void 0) ||
            (K[Q] = z[Q]);
      var Q = arguments.length - 2;
      if (Q === 1) K.children = H;
      else if (1 < Q) {
        for (var fe = Array(Q), F = 0; F < Q; F++) fe[F] = arguments[F + 2];
        K.children = fe;
      }
      return it(p.type, re, K);
    }),
    (oe.createContext = function (p) {
      return (
        (p = {
          $$typeof: b,
          _currentValue: p,
          _currentValue2: p,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (p.Provider = p),
        (p.Consumer = { $$typeof: y, _context: p }),
        p
      );
    }),
    (oe.createElement = function (p, z, H) {
      var K,
        re = {},
        Q = null;
      if (z != null)
        for (K in (z.key !== void 0 && (Q = "" + z.key), z))
          xe.call(z, K) &&
            K !== "key" &&
            K !== "__self" &&
            K !== "__source" &&
            (re[K] = z[K]);
      var fe = arguments.length - 2;
      if (fe === 1) re.children = H;
      else if (1 < fe) {
        for (var F = Array(fe), te = 0; te < fe; te++)
          F[te] = arguments[te + 2];
        re.children = F;
      }
      if (p && p.defaultProps)
        for (K in ((fe = p.defaultProps), fe))
          re[K] === void 0 && (re[K] = fe[K]);
      return it(p, Q, re);
    }),
    (oe.createRef = function () {
      return { current: null };
    }),
    (oe.forwardRef = function (p) {
      return { $$typeof: w, render: p };
    }),
    (oe.isValidElement = He),
    (oe.lazy = function (p) {
      return { $$typeof: _, _payload: { _status: -1, _result: p }, _init: se };
    }),
    (oe.memo = function (p, z) {
      return { $$typeof: N, type: p, compare: z === void 0 ? null : z };
    }),
    (oe.startTransition = Be),
    (oe.unstable_useCacheRefresh = function () {
      return U.H.useCacheRefresh();
    }),
    (oe.use = function (p) {
      return U.H.use(p);
    }),
    (oe.useActionState = function (p, z, H) {
      return U.H.useActionState(p, z, H);
    }),
    (oe.useCallback = function (p, z) {
      return U.H.useCallback(p, z);
    }),
    (oe.useContext = function (p) {
      return U.H.useContext(p);
    }),
    (oe.useDebugValue = function () {}),
    (oe.useDeferredValue = function (p, z) {
      return U.H.useDeferredValue(p, z);
    }),
    (oe.useEffect = function (p, z) {
      return U.H.useEffect(p, z);
    }),
    (oe.useEffectEvent = function (p) {
      return U.H.useEffectEvent(p);
    }),
    (oe.useId = function () {
      return U.H.useId();
    }),
    (oe.useImperativeHandle = function (p, z, H) {
      return U.H.useImperativeHandle(p, z, H);
    }),
    (oe.useInsertionEffect = function (p, z) {
      return U.H.useInsertionEffect(p, z);
    }),
    (oe.useLayoutEffect = function (p, z) {
      return U.H.useLayoutEffect(p, z);
    }),
    (oe.useMemo = function (p, z) {
      return U.H.useMemo(p, z);
    }),
    (oe.useOptimistic = function (p, z) {
      return U.H.useOptimistic(p, z);
    }),
    (oe.useReducer = function (p, z, H) {
      return U.H.useReducer(p, z, H);
    }),
    (oe.useRef = function (p) {
      return U.H.useRef(p);
    }),
    (oe.useState = function (p) {
      return U.H.useState(p);
    }),
    (oe.useSyncExternalStore = function (p, z, H) {
      return U.H.useSyncExternalStore(p, z, H);
    }),
    (oe.useTransition = function () {
      return U.H.useTransition();
    }),
    (oe.version = "19.3.1"),
    oe
  );
}
var _g;
function Ws() {
  return (_g || ((_g = 1), (Hu.exports = ob())), Hu.exports);
}
var Bu = { exports: {} },
  wt = {};
var kg;
function sb() {
  if (kg) return wt;
  kg = 1;
  var o = Ws();
  function u(_) {
    var m = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var k = 2; k < arguments.length; k++)
        m += "&args[]=" + encodeURIComponent(arguments[k]);
    }
    return (
      "Minified React error #" +
      _ +
      "; visit " +
      m +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function c() {}
  var f = {
      d: {
        f: c,
        r: function () {
          throw Error(u(522));
        },
        D: c,
        C: c,
        L: c,
        m: c,
        X: c,
        S: c,
        M: c,
      },
      p: 0,
      findDOMNode: null,
    },
    h = Symbol.for("react.portal"),
    y = Symbol.for("react.recoverable"),
    b = Symbol.for("react.optimistic_key");
  function w(_, m, k) {
    var B =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: B == null ? null : B === b ? b : "" + B,
      children: _,
      containerInfo: m,
      implementation: k,
    };
  }
  var E = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function N(_, m) {
    if (_ === "font") return "";
    if (typeof m == "string") return m === "use-credentials" ? m : "";
  }
  return (
    (wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f),
    (wt.browser = function (_) {
      return { $$typeof: y, _reason: _ };
    }),
    (wt.createPortal = function (_, m) {
      var k =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!m || (m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11))
        throw Error(u(299));
      return w(_, m, null, k);
    }),
    (wt.flushSync = function (_) {
      var m = E.T,
        k = f.p;
      try {
        if (((E.T = null), (f.p = 2), _)) return _();
      } finally {
        ((E.T = m), (f.p = k), f.d.f());
      }
    }),
    (wt.preconnect = function (_, m) {
      typeof _ == "string" &&
        (m
          ? ((m = m.crossOrigin),
            (m =
              typeof m == "string"
                ? m === "use-credentials"
                  ? m
                  : ""
                : void 0))
          : (m = null),
        f.d.C(_, m));
    }),
    (wt.prefetchDNS = function (_) {
      typeof _ == "string" && f.d.D(_);
    }),
    (wt.preinit = function (_, m) {
      if (typeof _ == "string" && m && typeof m.as == "string") {
        var k = m.as,
          B = N(k, m.crossOrigin),
          D = typeof m.integrity == "string" ? m.integrity : void 0,
          I = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
        k === "style"
          ? f.d.S(_, typeof m.precedence == "string" ? m.precedence : void 0, {
              crossOrigin: B,
              integrity: D,
              fetchPriority: I,
            })
          : k === "script" &&
            f.d.X(_, {
              crossOrigin: B,
              integrity: D,
              fetchPriority: I,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
      }
    }),
    (wt.preinitModule = function (_, m) {
      if (typeof _ == "string")
        if (typeof m == "object" && m !== null) {
          if (m.as == null || m.as === "script") {
            var k = N(m.as, m.crossOrigin);
            f.d.M(_, {
              crossOrigin: k,
              integrity: typeof m.integrity == "string" ? m.integrity : void 0,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
              fetchPriority:
                typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
            });
          }
        } else m == null && f.d.M(_);
    }),
    (wt.preload = function (_, m) {
      if (
        typeof _ == "string" &&
        typeof m == "object" &&
        m !== null &&
        typeof m.as == "string"
      ) {
        var k = m.as,
          B = N(k, m.crossOrigin);
        f.d.L(_, k, {
          crossOrigin: B,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          type: typeof m.type == "string" ? m.type : void 0,
          fetchPriority:
            typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
          referrerPolicy:
            typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
          imageSrcSet:
            typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
          imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
          media: typeof m.media == "string" ? m.media : void 0,
        });
      }
    }),
    (wt.preloadModule = function (_, m) {
      if (typeof _ == "string")
        if (m) {
          var k = N(m.as, m.crossOrigin);
          f.d.m(_, {
            as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
            crossOrigin: k,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority:
              typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
          });
        } else f.d.m(_);
    }),
    (wt.requestFormReset = function (_) {
      f.d.r(_);
    }),
    (wt.unstable_batchedUpdates = function (_, m) {
      return _(m);
    }),
    (wt.useFormState = function (_, m, k) {
      return E.H.useFormState(_, m, k);
    }),
    (wt.useFormStatus = function () {
      return E.H.useHostTransitionStatus();
    }),
    (wt.version = "19.3.1"),
    wt
  );
}
var Og;
function rp() {
  if (Og) return Bu.exports;
  Og = 1;
  function o() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (u) {
        console.error(u);
      }
  }
  return (o(), (Bu.exports = sb()), Bu.exports);
}
var Mg;
function rb() {
  if (Mg) return oo;
  Mg = 1;
  var o = ib(),
    u = Ws(),
    c = rp();
  function f(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function h(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function y(e) {
    for (var t = e, a = t; a && !a.alternate;)
      ((t = a), (t.flags & 4098) !== 0 && (e = t.return), (a = t.return));
    for (; t.return;) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function b(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function w(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function E(e) {
    if (y(e) !== e) throw Error(f(188));
  }
  function N(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = y(e)), t === null)) throw Error(f(188));
      return t !== e ? null : e;
    }
    for (var a = e, n = t; ;) {
      var l = a.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (((n = l.return), n !== null)) {
          a = n;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i;) {
          if (i === a) return (E(l), e);
          if (i === n) return (E(l), t);
          i = i.sibling;
        }
        throw Error(f(188));
      }
      if (a.return !== n.return) ((a = l), (n = i));
      else {
        for (var r = !1, d = l.child; d;) {
          if (d === a) {
            ((r = !0), (a = l), (n = i));
            break;
          }
          if (d === n) {
            ((r = !0), (n = l), (a = i));
            break;
          }
          d = d.sibling;
        }
        if (!r) {
          for (d = i.child; d;) {
            if (d === a) {
              ((r = !0), (a = i), (n = l));
              break;
            }
            if (d === n) {
              ((r = !0), (n = i), (a = l));
              break;
            }
            d = d.sibling;
          }
          if (!r) throw Error(f(189));
        }
      }
      if (a.alternate !== n) throw Error(f(190));
    }
    if (a.tag !== 3) throw Error(f(188));
    return a.stateNode.current === a ? e : t;
  }
  function _(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = _(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  function m(e, t, a, n, l, i) {
    for (; e !== null;) {
      if (
        ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, n, l, i)) ||
        ((e.tag !== 22 || e.memoizedState === null) &&
          (t || (e.tag !== 5 && e.tag !== 27)) &&
          m(e.child, t, a, n, l, i))
      )
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function k(e) {
    for (e = e.return; e !== null;) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function B(e) {
    var t = !1;
    for (
      e = e.return;
      e !== null &&
      (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27));
    )
      e = e.return;
    return t;
  }
  function D(e) {
    var t = [null, null],
      a = k(e);
    return (a === null || I(t, e, a.child, { foundSelf: !1 }), t);
  }
  function I(e, t, a, n) {
    for (; a !== null;) {
      if (a === t) n.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (n.foundSelf) return ((e[1] = a), !0);
        e[0] = a;
      } else if (
        (a.tag !== 22 || a.memoizedState === null) &&
        I(e, t, a.child, n)
      )
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function V(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var X = null,
    ve = null;
  function Ie(e, t, a) {
    return e === a ? !0 : e === t ? ((X = e), !0) : !1;
  }
  function Ke(e, t, a) {
    return e === a
      ? ((ve = e), !1)
      : e === t
        ? (ve !== null && (X = e), !0)
        : !1;
  }
  function Le(e) {
    if (e === null) return null;
    do e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ue(e, t, a) {
    for (var n = 0, l = e; l; l = a(l)) n++;
    l = 0;
    for (var i = t; i; i = a(i)) l++;
    for (; 0 < n - l;) ((e = a(e)), n--);
    for (; 0 < l - n;) ((t = a(t)), l--);
    for (; n--;) {
      if (e === t || (t !== null && e === t.alternate)) return e;
      ((e = a(e)), (t = a(t)));
    }
    return null;
  }
  var ne = Object.assign,
    U = Symbol.for("react.element"),
    xe = Symbol.for("react.transitional.element"),
    it = Symbol.for("react.portal"),
    We = Symbol.for("react.fragment"),
    He = Symbol.for("react.strict_mode"),
    mt = Symbol.for("react.profiler"),
    Ze = Symbol.for("react.consumer"),
    Se = Symbol.for("react.context"),
    R = Symbol.for("react.forward_ref"),
    W = Symbol.for("react.suspense"),
    ee = Symbol.for("react.suspense_list"),
    se = Symbol.for("react.memo"),
    q = Symbol.for("react.lazy"),
    Be = Symbol.for("react.activity"),
    Je = Symbol.for("react.legacy_hidden"),
    ht = Symbol.for("react.memo_cache_sentinel"),
    p = Symbol.for("react.view_transition"),
    z = Symbol.for("react.recoverable"),
    H = Symbol.iterator;
  function K(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (H && e[H]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var re = Symbol.for("react.client.reference");
  function Q(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === re ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case We:
        return "Fragment";
      case mt:
        return "Profiler";
      case He:
        return "StrictMode";
      case W:
        return "Suspense";
      case ee:
        return "SuspenseList";
      case Be:
        return "Activity";
      case p:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case it:
          return "Portal";
        case Se:
          return e.displayName || "Context";
        case Ze:
          return (e._context.displayName || "Context") + ".Consumer";
        case R:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case se:
          return (
            (t = e.displayName || null),
            t !== null ? t : Q(e.type) || "Memo"
          );
        case q:
          ((t = e._payload), (e = e._init));
          try {
            return Q(e(t));
          } catch {}
      }
    return null;
  }
  var fe = Array.isArray,
    F = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    te = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ot = { pending: !1, data: null, method: null, action: null },
    Wt = [],
    Pa = -1;
  function Yt(e) {
    return { current: e };
  }
  function Ye(e) {
    0 > Pa || ((e.current = Wt[Pa]), (Wt[Pa] = null), Pa--);
  }
  function Ce(e, t) {
    (Pa++, (Wt[Pa] = e.current), (e.current = t));
  }
  var $e = Yt(null),
    Mn = Yt(null),
    va = Yt(null),
    Pe = Yt(null);
  function Dn(e, t) {
    switch ((Ce(va, t), Ce(Mn, e), Ce($e, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Dh(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = Dh(t)), (e = Rh(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (Ye($e), Ce($e, e));
  }
  function Gt() {
    (Ye($e), Ye(Mn), Ye(va));
  }
  function oi(e) {
    var t = e.memoizedState;
    (t !== null && (($l._currentValue = t.memoizedState), Ce(Pe, e)),
      (t = $e.current));
    var a = Rh(t, e.type);
    t !== a && (Ce(Mn, e), Ce($e, a));
  }
  function cl(e) {
    (Mn.current === e && (Ye($e), Ye(Mn)),
      Pe.current === e && (Ye(Pe), ($l._currentValue = ot)));
  }
  var en, yo;
  function ua(e) {
    if (en === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ((en = (t && t[1]) || ""),
          (yo =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      en +
      e +
      yo
    );
  }
  var Rn = !1;
  function ba(e, t) {
    if (!e || Rn) return "";
    Rn = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var M = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(M.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(M, []);
                } catch (G) {
                  var x = G;
                }
                Reflect.construct(e, [], M);
              } else {
                try {
                  M.call();
                } catch (G) {
                  x = G;
                }
                M = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(e.prototype, "props");
                  (Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (M = !0),
                    new e());
                } finally {
                  M &&
                    (C !== void 0
                      ? Object.defineProperty(e.prototype, "props", C)
                      : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (G) {
                x = G;
              }
              (M = e()) &&
                typeof M.catch == "function" &&
                M.catch(function () {});
            }
          } catch (G) {
            if (G && x && typeof G.stack == "string") return [G.stack, x.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name",
      );
      l &&
        l.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = n.DetermineComponentFrameRoot(),
        r = i[0],
        d = i[1];
      if (r && d) {
        var g = r.split(`
`),
          j = d.split(`
`);
        for (
          l = n = 0;
          n < g.length && !g[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; l < j.length && !j[l].includes("DetermineComponentFrameRoot");)
          l++;
        if (n === g.length || l === j.length)
          for (
            n = g.length - 1, l = j.length - 1;
            1 <= n && 0 <= l && g[n] !== j[l];
          )
            l--;
        for (; 1 <= n && 0 <= l; n--, l--)
          if (g[n] !== j[l]) {
            if (n !== 1 || l !== 1)
              do
                if ((n--, l--, 0 > l || g[n] !== j[l])) {
                  var A =
                    `
` + g[n].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      A.includes("<anonymous>") &&
                      (A = A.replace("<anonymous>", e.displayName)),
                    A
                  );
                }
              while (1 <= n && 0 <= l);
            break;
          }
      }
    } finally {
      ((Rn = !1), (Error.prepareStackTrace = a));
    }
    return (a = e ? e.displayName || e.name : "") ? ua(a) : "";
  }
  function vo(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ua(e.type);
      case 16:
        return ua("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? ua("Suspense Fallback")
          : ua("Suspense");
      case 19:
        return ua("SuspenseList");
      case 0:
      case 15:
        return ba(e.type, !1);
      case 11:
        return ba(e.type.render, !1);
      case 1:
        return ba(e.type, !0);
      case 31:
        return ua("Activity");
      case 30:
        return ua("ViewTransition");
      default:
        return "";
    }
  }
  function Da(e) {
    try {
      var t = "",
        a = null;
      do ((t += vo(e, a)), (a = e), (e = e.return));
      while (e);
      return t;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  var si = Object.prototype.hasOwnProperty,
    ri = o.unstable_scheduleCallback,
    ul = o.unstable_cancelCallback,
    bo = o.unstable_shouldYield,
    $t = o.unstable_requestPaint,
    Nt = o.unstable_now,
    ci = o.unstable_getCurrentPriorityLevel,
    fa = o.unstable_ImmediatePriority,
    ui = o.unstable_UserBlockingPriority,
    fl = o.unstable_NormalPriority,
    xo = o.unstable_LowPriority,
    fi = o.unstable_IdlePriority,
    ie = o.log,
    et = o.unstable_setDisableYieldValue,
    Ve = null,
    ke = null;
  function Ot(e) {
    if (
      (typeof ie == "function" && et(e),
      ke && typeof ke.setStrictMode == "function")
    )
      try {
        ke.setStrictMode(Ve, e);
      } catch {}
  }
  var je = Math.clz32 ? Math.clz32 : di,
    Mt = Math.log,
    Pt = Math.LN2;
  function di(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Mt(e) / Pt) | 0)) | 0);
  }
  var Tt = 256,
    tn = 262144,
    wo = 4194304;
  function Un(e) {
    var t = e & 42;
    if (t !== 0) return t;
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
        return 64;
      case 128:
        return 128;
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function So(e, t, a) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var l = 0,
      i = e.suspendedLanes,
      r = e.pingedLanes;
    e = e.warmLanes;
    var d = n & 134217727;
    return (
      d !== 0
        ? ((n = d & ~i),
          n !== 0
            ? (l = Un(n))
            : ((r &= d),
              r !== 0
                ? (l = Un(r))
                : a || ((a = d & ~e), a !== 0 && (l = Un(a)))))
        : ((d = n & ~i),
          d !== 0
            ? (l = Un(d))
            : r !== 0
              ? (l = Un(r))
              : a || ((a = n & ~e), a !== 0 && (l = Un(a)))),
      l === 0
        ? 0
        : t !== 0 &&
            t !== l &&
            (t & i) === 0 &&
            ((i = l & -l),
            (a = t & -t),
            i >= a || (i === 32 && (a & 4194048) !== 0))
          ? t
          : l
    );
  }
  function mi(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function of(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a;) {
        var n = 31 - je(a),
          l = 1 << n;
        ((t |= e[n]), (a &= ~l));
      }
    return t;
  }
  function h0(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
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
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function sf() {
    var e = wo;
    return ((wo <<= 1), (wo & 62914560) === 0 && (wo = 4194304), e);
  }
  function or(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function hi(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function g0(e, t, a, n, l, i) {
    var r = e.pendingLanes;
    ((e.pendingLanes = a),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= a),
      (e.entangledLanes &= a),
      (e.errorRecoveryDisabledLanes &= a),
      (e.shellSuspendCounter = 0));
    var d = e.entanglements,
      g = e.expirationTimes,
      j = e.hiddenUpdates;
    for (a = r & ~a; 0 < a;) {
      var A = 31 - je(a),
        M = 1 << A;
      ((d[A] = 0), (g[A] = -1));
      var x = j[A];
      if (x !== null)
        for (j[A] = null, A = 0; A < x.length; A++) {
          var C = x[A];
          C !== null && (C.lane &= -536870913);
        }
      a &= ~M;
    }
    (n !== 0 && rf(e, n, 0),
      i !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(r & ~t)));
  }
  function rf(e, t, a) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var n = 31 - je(t);
    ((e.entangledLanes |= t),
      (e.entanglements[n] = e.entanglements[n] | 1073741824 | (a & 261930)));
  }
  function cf(e, t) {
    var a = (e.entangledLanes |= t);
    for (e = e.entanglements; a;) {
      var n = 31 - je(a),
        l = 1 << n;
      ((l & t) | (e[n] & t) && (e[n] |= t), (a &= ~l));
    }
  }
  function uf(e, t) {
    var a = t & -t;
    return (
      (a = (a & 42) !== 0 ? 1 : sr(a)),
      (a & (e.suspendedLanes | t)) !== 0 ? 0 : a
    );
  }
  function sr(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function rr(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function ff() {
    var e = te.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : vg(e.type));
  }
  function df(e, t) {
    var a = te.p;
    try {
      return ((te.p = e), t());
    } finally {
      te.p = a;
    }
  }
  var Ra = Math.random().toString(36).slice(2),
    gt = "__reactFiber$" + Ra,
    Dt = "__reactProps$" + Ra,
    dl = "__reactContainer$" + Ra,
    mf = "__reactEvents$" + Ra,
    p0 = "__reactListeners$" + Ra,
    y0 = "__reactHandles$" + Ra,
    hf = "__reactResources$" + Ra,
    gi = "__reactMarker$" + Ra,
    jo = "__reactLoad$" + Ra;
  function No(e) {
    (delete e[gt], delete e[Dt], delete e[p0], delete e[y0]);
  }
  function Hn(e) {
    var t;
    if ((t = e[gt])) return t;
    for (var a = e.parentNode; a;) {
      if ((t = a[dl] || a[gt])) {
        if (
          ((a = t.alternate),
          t.child !== null || (a !== null && a.child !== null))
        )
          for (e = $h(e); e !== null;) {
            if ((a = e[gt])) return a;
            e = $h(e);
          }
        return t;
      }
      ((e = a), (a = e.parentNode));
    }
    return null;
  }
  function ml(e) {
    if ((e = e[gt] || e[dl])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function pi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(f(33));
  }
  function hl(e) {
    var t = e[hf];
    return (
      t ||
        (t = e[hf] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function ct(e) {
    e[gi] = !0;
  }
  function gf(e) {
    e[jo] = void 0;
  }
  var pf = new Set(),
    yf = {};
  function Bn(e, t) {
    (gl(e, t), gl(e + "Capture", t));
  }
  function gl(e, t) {
    for (yf[e] = t, e = 0; e < t.length; e++) pf.add(t[e]);
  }
  var v0 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    vf = {},
    bf = {};
  function b0(e) {
    return si.call(bf, e)
      ? !0
      : si.call(vf, e)
        ? !1
        : v0.test(e)
          ? (bf[e] = !0)
          : ((vf[e] = !0), !1);
  }
  var we = !1;
  function xf() {
    var e = we;
    return ((we = !1), e);
  }
  function To(e, t, a) {
    if (b0(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, a);
      }
  }
  function Eo(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, a);
    }
  }
  function Ua(e, t, a, n) {
    if (n === null) e.removeAttribute(a);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, n);
    }
  }
  function Vt(e) {
    switch (typeof e) {
      case "bigint":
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
  function wf(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function x0(e, t, a) {
    var n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var l = n.get,
        i = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (r) {
            ((a = "" + r), i.call(this, r));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (r) {
            a = "" + r;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function cr(e) {
    if (!e._valueTracker) {
      var t = wf(e) ? "checked" : "value";
      e._valueTracker = x0(e, t, "" + e[t]);
    }
  }
  function Sf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(),
      n = "";
    return (
      e && (n = wf(e) ? (e.checked ? "true" : "false") : e.value),
      (e = n),
      e !== a ? (t.setValue(e), !0) : !1
    );
  }
  var w0 = /[\n"\\]/g;
  function ea(e) {
    return e.replace(w0, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function ur(e, t, a, n, l, i, r, d) {
    ((e.name = ""),
      r != null &&
      typeof r != "function" &&
      typeof r != "symbol" &&
      typeof r != "boolean"
        ? (e.type = r)
        : e.removeAttribute("type"),
      t != null
        ? r === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + Vt(t))
          : e.value !== "" + Vt(t) && (e.value = "" + Vt(t))
        : (r !== "submit" && r !== "reset") || e.removeAttribute("value"),
      t != null
        ? r === "number" && e.value == t
          ? fr(e, Vt(e.value))
          : fr(e, Vt(t))
        : a != null
          ? fr(e, Vt(a))
          : n != null && e.removeAttribute("value"),
      l == null && i != null && (e.defaultChecked = !!i),
      l != null &&
        (e.checked = l && typeof l != "function" && typeof l != "symbol"),
      d != null &&
      typeof d != "function" &&
      typeof d != "symbol" &&
      typeof d != "boolean"
        ? (e.name = "" + Vt(d))
        : e.removeAttribute("name"));
  }
  function jf(e, t, a, n, l, i, r, d) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (e.type = i),
      t != null || a != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || t != null)) {
        cr(e);
        return;
      }
      ((a = a != null ? "" + Vt(a) : ""),
        (t = t != null ? "" + Vt(t) : a),
        d || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = n ?? l),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (e.checked = d ? e.checked : !!n),
      (e.defaultChecked = !!n),
      r != null &&
        typeof r != "function" &&
        typeof r != "symbol" &&
        typeof r != "boolean" &&
        (e.name = r),
      cr(e));
  }
  function fr(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function pl(e, t, a, n) {
    if (((e = e.options), t)) {
      t = {};
      for (var l = 0; l < a.length; l++) t["$" + a[l]] = !0;
      for (a = 0; a < e.length; a++)
        ((l = t.hasOwnProperty("$" + e[a].value)),
          e[a].selected !== l && (e[a].selected = l),
          l && n && (e[a].defaultSelected = !0));
    } else {
      for (a = "" + Vt(a), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === a) {
          ((e[l].selected = !0), n && (e[l].defaultSelected = !0));
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Nf(e, t, a) {
    if (
      t != null &&
      ((t = "" + Vt(t)), t !== e.value && (e.value = t), a == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Vt(a) : "";
  }
  function Tf(e, t, a, n) {
    if (t == null) {
      if (n != null) {
        if (a != null) throw Error(f(92));
        if (fe(n)) {
          if (1 < n.length) throw Error(f(93));
          n = n[0];
        }
        a = n;
      }
      (a == null && (a = ""), (t = a));
    }
    ((a = Vt(t)),
      (e.defaultValue = a),
      (n = e.textContent),
      n === a && n !== "" && n !== null && (e.value = n),
      cr(e));
  }
  function yl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var S0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Ef(e, t, a) {
    var n = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? n
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : n
        ? e.setProperty(t, a)
        : typeof a != "number" || a === 0 || S0.has(t)
          ? t === "float"
            ? (e.cssFloat = a)
            : (e[t] = ("" + a).trim())
          : (e[t] = a + "px");
  }
  function Cf(e, t, a) {
    if (t != null && typeof t != "object") throw Error(f(62));
    if (((e = e.style), a != null)) {
      for (var n in a)
        !a.hasOwnProperty(n) ||
          (t != null && t.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? e.setProperty(n, "")
            : n === "float"
              ? (e.cssFloat = "")
              : (e[n] = ""),
          (we = !0));
      for (var l in t)
        ((n = t[l]),
          t.hasOwnProperty(l) && a[l] !== n && (Ef(e, l, n), (we = !0)));
    } else for (var i in t) t.hasOwnProperty(i) && Ef(e, i, t[i]);
  }
  function dr(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var j0 = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["maskType", "mask-type"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    N0 =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Co(e) {
    return N0.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function xa() {}
  var mr = null;
  function hr(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var vl = null,
    bl = null;
  function Af(e) {
    var t = ml(e);
    if (t && (e = t.stateNode)) {
      var a = e[Dt] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (ur(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (t = a.name),
            a.type === "radio" && t != null)
          ) {
            for (a = e; a.parentNode;) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + ea("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < a.length;
              t++
            ) {
              var n = a[t];
              if (n !== e && n.form === e.form) {
                var l = n[Dt] || null;
                if (!l) throw Error(f(90));
                ur(
                  n,
                  l.value,
                  l.defaultValue,
                  l.defaultValue,
                  l.checked,
                  l.defaultChecked,
                  l.type,
                  l.name,
                );
              }
            }
            for (t = 0; t < a.length; t++)
              ((n = a[t]), n.form === e.form && Sf(n));
          }
          break e;
        case "textarea":
          Nf(e, a.value, a.defaultValue);
          break e;
        case "select":
          ((t = a.value), t != null && pl(e, !!a.multiple, t, !1));
      }
    }
  }
  var gr = !1;
  function zf(e, t, a) {
    if (gr) return e(t, a);
    gr = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (
        ((gr = !1),
        (vl !== null || bl !== null) &&
          (Cs(), vl && ((t = vl), (e = bl), (bl = vl = null), Af(t), e)))
      )
        for (t = 0; t < e.length; t++) Af(e[t]);
    }
  }
  function yi(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var n = a[Dt] || null;
    if (n === null) return null;
    a = n[t];
    e: switch (t) {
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
        ((n = !n.disabled) ||
          ((e = e.type),
          (n = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !n));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(f(231, t, typeof a));
    return a;
  }
  var Ha = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    pr = !1;
  if (Ha)
    try {
      var vi = {};
      (Object.defineProperty(vi, "passive", {
        get: function () {
          pr = !0;
        },
      }),
        window.addEventListener("test", vi, vi),
        window.removeEventListener("test", vi, vi));
    } catch {
      pr = !1;
    }
  var an = null,
    yr = null,
    Ao = null;
  function _f() {
    if (Ao) return Ao;
    var e,
      t = yr,
      a = t.length,
      n,
      l = "value" in an ? an.value : an.textContent,
      i = l.length;
    for (e = 0; e < a && t[e] === l[e]; e++);
    var r = a - e;
    for (n = 1; n <= r && t[a - n] === l[i - n]; n++);
    return (Ao = l.slice(e, 1 < n ? 1 - n : void 0));
  }
  function zo(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function _o() {
    return !0;
  }
  function kf() {
    return !1;
  }
  function Et(e) {
    function t(a, n, l, i, r) {
      ((this._reactName = a),
        (this._targetInst = l),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = r),
        (this.currentTarget = null));
      for (var d in e)
        e.hasOwnProperty(d) && ((a = e[d]), (this[d] = a ? a(i) : i[d]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? _o
          : kf),
        (this.isPropagationStopped = kf),
        this
      );
    }
    return (
      ne(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = _o));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = _o));
        },
        persist: function () {},
        isPersistent: _o,
      }),
      t
    );
  }
  var nn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ko = Et(nn),
    bi = ne({}, nn, { view: 0, detail: 0 }),
    T0 = Et(bi),
    vr,
    br,
    xi,
    Oo = ne({}, bi, {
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
      getModifierState: wr,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== xi &&
              (xi && e.type === "mousemove"
                ? ((vr = e.screenX - xi.screenX), (br = e.screenY - xi.screenY))
                : (br = vr = 0),
              (xi = e)),
            vr);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : br;
      },
    }),
    Of = Et(Oo),
    E0 = ne({}, Oo, { dataTransfer: 0 }),
    C0 = Et(E0),
    A0 = ne({}, bi, { relatedTarget: 0 }),
    xr = Et(A0),
    z0 = ne({}, nn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    _0 = Et(z0),
    k0 = ne({}, nn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    O0 = Et(k0),
    M0 = ne({}, nn, { data: 0 }),
    Mf = Et(M0),
    D0 = {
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
      MozPrintableKey: "Unidentified",
    },
    R0 = {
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
      224: "Meta",
    },
    U0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function H0(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = U0[e])
        ? !!t[e]
        : !1;
  }
  function wr() {
    return H0;
  }
  var B0 = ne({}, bi, {
      key: function (e) {
        if (e.key) {
          var t = D0[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = zo(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? R0[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: wr,
      charCode: function (e) {
        return e.type === "keypress" ? zo(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? zo(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    q0 = Et(B0),
    L0 = ne({}, Oo, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Df = Et(L0),
    Y0 = ne({}, nn, { submitter: 0 }),
    G0 = Et(Y0),
    V0 = ne({}, bi, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: wr,
    }),
    X0 = Et(V0),
    Q0 = ne({}, nn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    K0 = Et(Q0),
    Z0 = ne({}, Oo, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    J0 = Et(Z0),
    F0 = ne({}, nn, { newState: 0, oldState: 0, source: 0 }),
    I0 = Et(F0),
    W0 = [9, 13, 27, 32],
    Sr = Ha && "CompositionEvent" in window,
    wi = null;
  Ha && "documentMode" in document && (wi = document.documentMode);
  var $0 = Ha && "TextEvent" in window && !wi,
    Rf = Ha && (!Sr || (wi && 8 < wi && 11 >= wi)),
    Uf = " ",
    Hf = !1;
  function Bf(e, t) {
    switch (e) {
      case "keyup":
        return W0.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function qf(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var xl = !1;
  function P0(e, t) {
    switch (e) {
      case "compositionend":
        return qf(t);
      case "keypress":
        return t.which !== 32 ? null : ((Hf = !0), Uf);
      case "textInput":
        return ((e = t.data), e === Uf && Hf ? null : e);
      default:
        return null;
    }
  }
  function ey(e, t) {
    if (xl)
      return e === "compositionend" || (!Sr && Bf(e, t))
        ? ((e = _f()), (Ao = yr = an = null), (xl = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Rf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ty = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Lf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ty[e.type] : t === "textarea";
  }
  function Yf(e, t, a, n) {
    (vl ? (bl ? bl.push(n) : (bl = [n])) : (vl = n),
      (t = Ms(t, "onChange")),
      0 < t.length &&
        ((a = new ko("onChange", "change", null, a, n)),
        e.push({ event: a, listeners: t })));
  }
  var Si = null,
    ji = null;
  function ay(e) {
    Ah(e, 0);
  }
  function Mo(e) {
    var t = pi(e);
    if (Sf(t)) return e;
  }
  function Gf(e, t) {
    if (e === "change") return t;
  }
  var Vf = !1;
  if (Ha) {
    var jr;
    if (Ha) {
      var Nr = "oninput" in document;
      if (!Nr) {
        var Xf = document.createElement("div");
        (Xf.setAttribute("oninput", "return;"),
          (Nr = typeof Xf.oninput == "function"));
      }
      jr = Nr;
    } else jr = !1;
    Vf = jr && (!document.documentMode || 9 < document.documentMode);
  }
  function Qf() {
    Si && (Si.detachEvent("onpropertychange", Kf), (ji = Si = null));
  }
  function Kf(e) {
    if (e.propertyName === "value" && Mo(ji)) {
      var t = [];
      (Yf(t, ji, e, hr(e)), zf(ay, t));
    }
  }
  function ny(e, t, a) {
    e === "focusin"
      ? (Qf(), (Si = t), (ji = a), Si.attachEvent("onpropertychange", Kf))
      : e === "focusout" && Qf();
  }
  function ly(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Mo(ji);
  }
  function iy(e, t) {
    if (e === "click") return Mo(t);
  }
  function oy(e, t) {
    if (e === "input" || e === "change") return Mo(t);
  }
  function sy(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Xt = typeof Object.is == "function" ? Object.is : sy;
  function Ni(e, t) {
    if (Xt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var a = Object.keys(e),
      n = Object.keys(t);
    if (a.length !== n.length) return !1;
    for (n = 0; n < a.length; n++) {
      var l = a[n];
      if (!si.call(t, l) || !Xt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Tr(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Zf(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function Jf(e, t) {
    var a = Zf(e);
    e = 0;
    for (var n; a;) {
      if (a.nodeType === 3) {
        if (((n = e + a.textContent.length), e <= t && n >= t))
          return { node: a, offset: t - e };
        e = n;
      }
      e: {
        for (; a;) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Zf(a);
    }
  }
  function Ff(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Ff(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function If(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = Tr(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Tr(e.document);
    }
    return t;
  }
  function Er(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var ry = Ha && "documentMode" in document && 11 >= document.documentMode,
    wl = null,
    Cr = null,
    Ti = null,
    Ar = !1;
  function Wf(e, t, a) {
    var n =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Ar ||
      wl == null ||
      wl !== Tr(n) ||
      ((n = wl),
      "selectionStart" in n && Er(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (Ti && Ni(Ti, n)) ||
        ((Ti = n),
        (n = Ms(Cr, "onSelect")),
        0 < n.length &&
          ((t = new ko("onSelect", "select", null, t, a)),
          e.push({ event: t, listeners: n }),
          (t.target = wl))));
  }
  function qn(e, t) {
    var a = {};
    return (
      (a[e.toLowerCase()] = t.toLowerCase()),
      (a["Webkit" + e] = "webkit" + t),
      (a["Moz" + e] = "moz" + t),
      a
    );
  }
  var Sl = {
      animationend: qn("Animation", "AnimationEnd"),
      animationiteration: qn("Animation", "AnimationIteration"),
      animationstart: qn("Animation", "AnimationStart"),
      transitionrun: qn("Transition", "TransitionRun"),
      transitionstart: qn("Transition", "TransitionStart"),
      transitioncancel: qn("Transition", "TransitionCancel"),
      transitionend: qn("Transition", "TransitionEnd"),
    },
    zr = {},
    $f = {};
  Ha &&
    (($f = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Sl.animationend.animation,
      delete Sl.animationiteration.animation,
      delete Sl.animationstart.animation),
    "TransitionEvent" in window || delete Sl.transitionend.transition);
  function Ln(e) {
    if (zr[e]) return zr[e];
    if (!Sl[e]) return e;
    var t = Sl[e],
      a;
    for (a in t) if (t.hasOwnProperty(a) && a in $f) return (zr[e] = t[a]);
    return e;
  }
  var Pf = Ln("animationend"),
    ed = Ln("animationiteration"),
    td = Ln("animationstart"),
    cy = Ln("transitionrun"),
    uy = Ln("transitionstart"),
    fy = Ln("transitioncancel"),
    ad = Ln("transitionend"),
    nd = new Map(),
    _r =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  _r.push("scrollEnd");
  function da(e, t) {
    (nd.set(e, t), Bn(t, [e]));
  }
  var dy = 0;
  function Ba(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = pa.identifierPrefix;
    var a = dy++;
    return ((e = "_" + e + "t_" + a.toString(32) + "_"), (t.autoName = e));
  }
  function ld(e) {
    if (e == null || typeof e == "string") return e;
    var t = null,
      a = Gl;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var l = e[a[n]];
        if (l != null) {
          if (l === "none") return "none";
          t = t == null ? l : t + (" " + l);
        }
      }
    return t ?? e.default;
  }
  function qa(e, t) {
    return (
      (e = ld(e)),
      (t = ld(t)),
      t == null ? (e === "auto" ? null : e) : t === "auto" ? null : t
    );
  }
  var Do =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    ta = [],
    jl = 0,
    kr = 0;
  function Ro() {
    for (var e = jl, t = (kr = jl = 0); t < e;) {
      var a = ta[t];
      ta[t++] = null;
      var n = ta[t];
      ta[t++] = null;
      var l = ta[t];
      ta[t++] = null;
      var i = ta[t];
      if (((ta[t++] = null), n !== null && l !== null)) {
        var r = n.pending;
        (r === null ? (l.next = l) : ((l.next = r.next), (r.next = l)),
          (n.pending = l));
      }
      i !== 0 && id(a, l, i);
    }
  }
  function Uo(e, t, a, n) {
    ((ta[jl++] = e),
      (ta[jl++] = t),
      (ta[jl++] = a),
      (ta[jl++] = n),
      (kr |= n),
      (e.lanes |= n),
      (e = e.alternate),
      e !== null && (e.lanes |= n));
  }
  function Or(e, t, a, n) {
    return (Uo(e, t, a, n), Ho(e));
  }
  function Yn(e, t) {
    return (Uo(e, null, null, t), Ho(e));
  }
  function id(e, t, a) {
    e.lanes |= a;
    var n = e.alternate;
    n !== null && (n.lanes |= a);
    for (var l = !1, i = e.return; i !== null;)
      ((i.childLanes |= a),
        (n = i.alternate),
        n !== null && (n.childLanes |= a),
        i.tag === 22 &&
          ((e = i.stateNode), e === null || e._visibility & 1 || (l = !0)),
        (e = i),
        (i = i.return));
    return e.tag === 3
      ? ((i = e.stateNode),
        l &&
          t !== null &&
          ((l = 31 - je(a)),
          (e = i.hiddenUpdates),
          (n = e[l]),
          n === null ? (e[l] = [t]) : n.push(t),
          (t.lane = a | 536870912)),
        i)
      : null;
  }
  function Ho(e) {
    if (50 < Zi) throw ((Zi = 0), (Es = null), Error(f(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var Nl = {};
  function my(e, t, a, n) {
    ((this.tag = e),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Rt(e, t, a, n) {
    return new my(e, t, a, n);
  }
  function Mr(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function La(e, t) {
    var a = e.alternate;
    return (
      a === null
        ? ((a = Rt(e.tag, t, e.key, e.mode)),
          (a.elementType = e.elementType),
          (a.type = e.type),
          (a.stateNode = e.stateNode),
          (a.alternate = e),
          (e.alternate = a))
        : ((a.pendingProps = t),
          (a.type = e.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = e.flags & 1206910976),
      (a.childLanes = e.childLanes),
      (a.lanes = e.lanes),
      (a.child = e.child),
      (a.memoizedProps = e.memoizedProps),
      (a.memoizedState = e.memoizedState),
      (a.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (a.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (a.sibling = e.sibling),
      (a.index = e.index),
      (a.ref = e.ref),
      (a.refCleanup = e.refCleanup),
      a
    );
  }
  function od(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return (
      a === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = a.childLanes),
          (e.lanes = a.lanes),
          (e.child = a.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = a.memoizedProps),
          (e.memoizedState = a.memoizedState),
          (e.updateQueue = a.updateQueue),
          (e.type = a.type),
          (t = a.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function Bo(e, t, a, n, l, i) {
    var r = 0;
    if (((n = e), typeof n == "function")) Mr(n) && (r = 1);
    else if (typeof n == "string")
      r = Yv(e, a, $e.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (n) {
        case Be:
          return (
            (e = Rt(31, a, t, l)),
            (e.elementType = Be),
            (e.lanes = i),
            e
          );
        case We:
          return Gn(a.children, l, i, t);
        case He:
          ((r = 8), (l |= 24));
          break;
        case mt:
          return (
            (e = Rt(12, a, t, l | 2)),
            (e.elementType = mt),
            (e.lanes = i),
            e
          );
        case W:
          return ((e = Rt(13, a, t, l)), (e.elementType = W), (e.lanes = i), e);
        case ee:
          return (
            (e = Rt(19, a, t, l)),
            (e.elementType = ee),
            (e.lanes = i),
            e
          );
        case Je:
        case p:
          return (
            (e = l | 32),
            (e = Rt(30, a, t, e)),
            (e.elementType = p),
            (e.lanes = i),
            (e.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
            e
          );
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case Se:
                r = 10;
                break e;
              case Ze:
                r = 9;
                break e;
              case R:
                r = 11;
                break e;
              case se:
                r = 14;
                break e;
              case q:
                ((r = 16), (n = null));
                break e;
            }
          ((r = 29),
            (a = Error(f(130, e === null ? "null" : typeof e, ""))),
            (n = null));
      }
    return (
      (t = Rt(r, a, t, l)),
      (t.elementType = e),
      (t.type = n),
      (t.lanes = i),
      t
    );
  }
  function Gn(e, t, a, n) {
    return ((e = Rt(7, e, n, t)), (e.lanes = a), e);
  }
  function Dr(e, t, a) {
    return ((e = Rt(6, e, null, t)), (e.lanes = a), e);
  }
  function sd(e) {
    var t = Rt(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function Rr(e, t, a) {
    return (
      (t = Rt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = a),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var rd = new WeakMap();
  function aa(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = rd.get(e);
      return a !== void 0
        ? a
        : ((t = { value: e, source: t, stack: Da(t) }), rd.set(e, t), t);
    }
    return { value: e, source: t, stack: Da(t) };
  }
  var Tl = [],
    El = 0,
    qo = null,
    Ei = 0,
    na = [],
    la = 0,
    ln = null,
    wa = 1,
    Sa = "";
  function Ya(e, t) {
    ((Tl[El++] = Ei), (Tl[El++] = qo), (qo = e), (Ei = t));
  }
  function cd(e, t, a) {
    ((na[la++] = wa), (na[la++] = Sa), (na[la++] = ln), (ln = e));
    var n = wa;
    e = Sa;
    var l = 32 - je(n) - 1;
    ((n &= ~(1 << l)), (a += 1));
    var i = 32 - je(t) + l;
    if (30 < i) {
      var r = l - (l % 5);
      ((i = (n & ((1 << r) - 1)).toString(32)),
        (n >>= r),
        (l -= r),
        (wa = (1 << (32 - je(t) + l)) | (a << l) | n),
        (Sa = i + e));
    } else ((wa = (1 << i) | (a << l) | n), (Sa = e));
  }
  function Lo(e) {
    e.return !== null && (Ya(e, 1), cd(e, 1, 0));
  }
  function Ur(e) {
    for (; e === qo;)
      ((qo = Tl[--El]), (Tl[El] = null), (Ei = Tl[--El]), (Tl[El] = null));
    for (; e === ln;)
      ((ln = na[--la]),
        (na[la] = null),
        (Sa = na[--la]),
        (na[la] = null),
        (wa = na[--la]),
        (na[la] = null));
  }
  function ud(e, t) {
    ((na[la++] = wa),
      (na[la++] = Sa),
      (na[la++] = ln),
      (wa = t.id),
      (Sa = t.overflow),
      (ln = e));
  }
  var ut = null,
    De = null,
    me = !1,
    on = null,
    ia = !1,
    Hr = Error(f(519));
  function sn(e) {
    var t = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Ci(aa(t, e)), Hr);
  }
  function fd(e) {
    var t = e.stateNode,
      a = e.type,
      n = e.memoizedProps;
    switch (((t[gt] = e), (t[Dt] = n), a)) {
      case "dialog":
        (ge("cancel", t), ge("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        ge("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Fi.length; a++) ge(Fi[a], t);
        break;
      case "source":
        ge("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (ge("error", t), ge("load", t));
        break;
      case "details":
        ge("toggle", t);
        break;
      case "input":
        (ge("invalid", t),
          jf(
            t,
            n.value,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
            !0,
          ));
        break;
      case "select":
        ge("invalid", t);
        break;
      case "textarea":
        (ge("invalid", t), Tf(t, n.value, n.defaultValue, n.children));
    }
    ((a = n.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      t.textContent === "" + a ||
      n.suppressHydrationWarning === !0 ||
      Oh(t.textContent, a)
        ? (n.popover != null && (ge("beforetoggle", t), ge("toggle", t)),
          n.onScroll != null && ge("scroll", t),
          n.onScrollEnd != null && ge("scrollend", t),
          n.onClick != null && (t.onclick = xa),
          (t = !0))
        : (t = !1),
      t || sn(e, !0));
  }
  function Yo(e) {
    for (ut = e.return; ut;)
      switch (ut.tag) {
        case 5:
        case 31:
        case 13:
          ia = !1;
          return;
        case 27:
        case 3:
          ia = !0;
          return;
        default:
          ut = ut.return;
      }
  }
  function Cl(e) {
    if (e !== ut) return !1;
    if (!me) return (Yo(e), (me = !0), !1);
    var t = e.tag,
      a;
    if (
      ((a = t !== 3 && t !== 27) &&
        ((a = t === 5) &&
          ((a = e.type),
          (a =
            !(a !== "form" && a !== "button") || mu(e.type, e.memoizedProps))),
        (a = !a)),
      a && De && sn(e),
      Yo(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(f(317));
      De = Wh(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(f(317));
      De = Wh(e);
    } else
      t === 27
        ? ((t = De), jn(e.type) ? ((e = Su), (Su = null), (De = e)) : (De = t))
        : (De = ut ? sa(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Vn() {
    ((De = ut = null), (me = !1));
  }
  function Br() {
    var e = on;
    return (
      e !== null &&
        (Bt === null ? (Bt = e) : Bt.push.apply(Bt, e), (on = null)),
      e
    );
  }
  function Ci(e) {
    on === null ? (on = [e]) : on.push(e);
  }
  var qr = Yt(null),
    Xn = null,
    Ga = null;
  function rn(e, t, a) {
    (Ce(qr, t._currentValue), (t._currentValue = a));
  }
  function Va(e) {
    ((e._currentValue = qr.current), Ye(qr));
  }
  function Go(e, t, a) {
    for (; e !== null;) {
      var n = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), n !== null && (n.childLanes |= t))
          : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t),
        e === a)
      )
        break;
      e = e.return;
    }
  }
  function Lr(e, t, a, n) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null;) {
      var i = l.dependencies;
      if (i !== null) {
        var r = l.child;
        i = i.firstContext;
        e: for (; i !== null;) {
          var d = i;
          i = l;
          for (var g = 0; g < t.length; g++)
            if (d.context === t[g]) {
              ((i.lanes |= a),
                (d = i.alternate),
                d !== null && (d.lanes |= a),
                Go(i.return, a, e),
                n || (r = null));
              break e;
            }
          i = d.next;
        }
      } else if (l.tag === 18) {
        if (((r = l.return), r === null)) throw Error(f(341));
        ((r.lanes |= a),
          (i = r.alternate),
          i !== null && (i.lanes |= a),
          Go(r, a, e),
          (r = null));
      } else
        l.tag === 13 &&
        l.memoizedState !== null &&
        l.memoizedState.dehydrated === null
          ? ((l.lanes |= a),
            (r = l.alternate),
            r !== null && (r.lanes |= a),
            Go(l.return, a, e),
            (r = l.child),
            (r = r !== null ? r.sibling : null))
          : (r = l.child);
      if (r !== null) r.return = l;
      else
        for (r = l; r !== null;) {
          if (r === e) {
            r = null;
            break;
          }
          if (((l = r.sibling), l !== null)) {
            ((l.return = r.return), (r = l));
            break;
          }
          r = r.return;
        }
      l = r;
    }
  }
  function Qn(e, t, a, n) {
    e = null;
    for (var l = t, i = !1; l !== null;) {
      if (!i) {
        if ((l.flags & 524288) !== 0) i = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var r = l.alternate;
        if (r === null) throw Error(f(387));
        if (((r = r.memoizedProps), r !== null)) {
          var d = l.type;
          Xt(l.pendingProps.value, r.value) ||
            (e !== null ? e.push(d) : (e = [d]));
        }
      } else if (l === Pe.current) {
        if (((r = l.alternate), r === null)) throw Error(f(387));
        r.memoizedState.memoizedState !== l.memoizedState.memoizedState &&
          (e !== null ? e.push($l) : (e = [$l]));
      }
      l = l.return;
    }
    return (e !== null && Lr(t, e, a, n), (t.flags |= 262144), e !== null);
  }
  function Vo(e) {
    for (e = e.firstContext; e !== null;) {
      if (!Xt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Kn(e) {
    ((Xn = e),
      (Ga = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function pt(e) {
    return dd(Xn, e);
  }
  function Xo(e, t) {
    return (Xn === null && Kn(e), dd(e, t));
  }
  function dd(e, t) {
    var a = t._currentValue;
    if (((t = { context: t, memoizedValue: a, next: null }), Ga === null)) {
      if (e === null) throw Error(f(308));
      ((Ga = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else Ga = Ga.next = t;
    return a;
  }
  var hy =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (a, n) {
                  e.push(n);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (a) {
                  return a();
                }));
            };
          },
    gy = o.unstable_scheduleCallback,
    py = o.unstable_NormalPriority,
    tt = {
      $$typeof: Se,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Yr() {
    return { controller: new hy(), data: new Map(), refCount: 0 };
  }
  function Ai(e) {
    (e.refCount--,
      e.refCount === 0 &&
        gy(py, function () {
          e.controller.abort();
        }));
  }
  function md(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (
        a === null && (a = e.transitionTypes = []), e = 0;
        e < t.length;
        e++
      ) {
        var n = t[e];
        a.indexOf(n) === -1 && a.push(n);
      }
    }
  }
  var zi = null;
  function yy(e) {
    var t = e.transitionTypes;
    return ((e.transitionTypes = null), t);
  }
  var _i = null,
    Gr = 0,
    Zn = 0,
    Al = null;
  function vy(e, t) {
    if (_i === null) {
      var a = (_i = []);
      ((Gr = 0),
        (Zn = lu()),
        (Al = {
          status: "pending",
          value: void 0,
          then: function (n) {
            a.push(n);
          },
        }));
    }
    return (Gr++, t.then(hd, hd), t);
  }
  function hd() {
    if (--Gr === 0 && ((zi = null), _i !== null)) {
      Al !== null && (Al.status = "fulfilled");
      var e = _i;
      ((_i = null), (Zn = 0), (Al = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function by(e, t) {
    var a = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (l) {
          a.push(l);
        },
      };
    return (
      e.then(
        function () {
          ((n.status = "fulfilled"), (n.value = t));
          for (var l = 0; l < a.length; l++) (0, a[l])(t);
        },
        function (l) {
          for (n.status = "rejected", n.reason = l, l = 0; l < a.length; l++)
            (0, a[l])(void 0);
        },
      ),
      n
    );
  }
  var gd = F.S;
  F.S = function (e, t) {
    if (
      ((sh = Nt()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        vy(e, t),
      zi !== null)
    )
      for (var a = Kl; a !== null;) (md(a, zi), (a = a.next));
    if (((a = e.types), a !== null)) {
      for (var n = Kl; n !== null;) (md(n, a), (n = n.next));
      if (Zn !== 0) {
        ((n = zi), n === null && (n = zi = []));
        for (var l = 0; l < a.length; l++) {
          var i = a[l];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    gd !== null && gd(e, t);
  };
  var Jn = Yt(null);
  function Vr() {
    var e = Jn.current;
    return e !== null ? e : Me.pooledCache;
  }
  function Qo(e, t) {
    t === null ? Ce(Jn, Jn.current) : Ce(Jn, t.pool);
  }
  function pd() {
    var e = Vr();
    return e === null ? null : { parent: tt._currentValue, pool: e };
  }
  var zl = Error(f(460)),
    Xr = Error(f(474)),
    Ko = Error(f(542)),
    Zo = { then: function () {} };
  function yd(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function vd(e, t, a) {
    switch (
      ((a = e[a]),
      a === void 0 ? e.push(t) : a !== t && (t.then(xa, xa), (t = a)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw (
          (e = t.reason),
          xd(e),
          e === void 0 && !("reason" in t) ? Error(f(600)) : e
        );
      default:
        if (typeof t.status == "string") t.then(xa, xa);
        else {
          if (((e = Me), e !== null && 100 < e.shellSuspendCounter))
            throw Error(f(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (n) {
                if (t.status === "pending") {
                  var l = t;
                  ((l.status = "fulfilled"), (l.value = n));
                }
              },
              function (n) {
                if (t.status === "pending") {
                  var l = t;
                  ((l.status = "rejected"), (l.reason = n));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), xd(e), e);
        }
        throw ((In = t), zl);
    }
  }
  function Fn(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function"
        ? ((In = a), zl)
        : a;
    }
  }
  var In = null;
  function bd() {
    if (In === null) throw Error(f(459));
    var e = In;
    return ((In = null), e);
  }
  function xd(e) {
    if (e === zl || e === Ko) throw Error(f(483));
  }
  var _l = null,
    ki = 0;
  function Jo(e) {
    var t = ki;
    return ((ki += 1), _l === null && (_l = []), vd(_l, e, t));
  }
  function cn(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Fo(e, t) {
    throw t.$$typeof === U
      ? Error(f(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          f(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function wd(e) {
    function t(S, v) {
      if (e) {
        var T = S.deletions;
        T === null ? ((S.deletions = [v]), (S.flags |= 16)) : T.push(v);
      }
    }
    function a(S, v) {
      if (!e) return null;
      for (; v !== null;) (t(S, v), (v = v.sibling));
      return null;
    }
    function n(S) {
      for (var v = new Map(); S !== null;)
        (S.key === null ? v.set(S.index, S) : v.set(S.key, S), (S = S.sibling));
      return v;
    }
    function l(S, v) {
      return ((S = La(S, v)), (S.index = 0), (S.sibling = null), S);
    }
    function i(S, v, T) {
      return (
        (S.index = T),
        e
          ? ((T = S.alternate),
            T !== null
              ? ((T = T.index), T < v ? ((S.flags |= 2), v) : T)
              : ((S.flags |= 134217730), v))
          : ((S.flags |= 1048576), v)
      );
    }
    function r(S) {
      return (e && S.alternate === null && (S.flags |= 134217730), S);
    }
    function d(S, v, T, O) {
      return v === null || v.tag !== 6
        ? ((v = Dr(T, S.mode, O)), (v.return = S), v)
        : ((v = l(v, T)), (v.return = S), v);
    }
    function g(S, v, T, O) {
      var $ = T.type;
      return $ === We
        ? ((S = A(S, v, T.props.children, O, T.key)), cn(S, T), S)
        : v !== null &&
            (v.elementType === $ ||
              (typeof $ == "object" &&
                $ !== null &&
                $.$$typeof === q &&
                Fn($) === v.type))
          ? ((v = l(v, T.props)), cn(v, T), (v.return = S), v)
          : ((v = Bo(T.type, T.key, T.props, null, S.mode, O)),
            cn(v, T),
            (v.return = S),
            v);
    }
    function j(S, v, T, O) {
      return v === null ||
        v.tag !== 4 ||
        v.stateNode.containerInfo !== T.containerInfo ||
        v.stateNode.implementation !== T.implementation
        ? ((v = Rr(T, S.mode, O)), (v.return = S), v)
        : ((v = l(v, T.children || [])), (v.return = S), v);
    }
    function A(S, v, T, O, $) {
      return v === null || v.tag !== 7
        ? ((v = Gn(T, S.mode, O, $)), (v.return = S), v)
        : ((v = l(v, T)), (v.return = S), v);
    }
    function M(S, v, T) {
      if (
        (typeof v == "string" && v !== "") ||
        typeof v == "number" ||
        typeof v == "bigint"
      )
        return ((v = Dr("" + v, S.mode, T)), (v.return = S), v);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case xe:
            return (
              (T = Bo(v.type, v.key, v.props, null, S.mode, T)),
              cn(T, v),
              (T.return = S),
              T
            );
          case it:
            return ((v = Rr(v, S.mode, T)), (v.return = S), v);
          case q:
            return ((v = Fn(v)), M(S, v, T));
        }
        if (fe(v) || K(v))
          return ((v = Gn(v, S.mode, T, null)), (v.return = S), v);
        if (typeof v.then == "function") return M(S, Jo(v), T);
        if (v.$$typeof === Se) return M(S, Xo(S, v), T);
        Fo(S, v);
      }
      return null;
    }
    function x(S, v, T, O) {
      var $ = v !== null ? v.key : null;
      if (
        (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
      )
        return $ !== null ? null : d(S, v, "" + T, O);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case xe:
            return T.key === $ ? g(S, v, T, O) : null;
          case it:
            return T.key === $ ? j(S, v, T, O) : null;
          case q:
            return ((T = Fn(T)), x(S, v, T, O));
        }
        if (fe(T) || K(T)) return $ !== null ? null : A(S, v, T, O, null);
        if (typeof T.then == "function") return x(S, v, Jo(T), O);
        if (T.$$typeof === Se) return x(S, v, Xo(S, T), O);
        Fo(S, T);
      }
      return null;
    }
    function C(S, v, T, O, $) {
      if (
        (typeof O == "string" && O !== "") ||
        typeof O == "number" ||
        typeof O == "bigint"
      )
        return ((S = S.get(T) || null), d(v, S, "" + O, $));
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case xe:
            return (
              (S = S.get(O.key === null ? T : O.key) || null),
              g(v, S, O, $)
            );
          case it:
            return (
              (S = S.get(O.key === null ? T : O.key) || null),
              j(v, S, O, $)
            );
          case q:
            return ((O = Fn(O)), C(S, v, T, O, $));
        }
        if (fe(O) || K(O)) return ((S = S.get(T) || null), A(v, S, O, $, null));
        if (typeof O.then == "function") return C(S, v, T, Jo(O), $);
        if (O.$$typeof === Se) return C(S, v, T, Xo(v, O), $);
        Fo(v, O);
      }
      return null;
    }
    function G(S, v, T, O) {
      for (
        var $ = null, ye = null, ae = v, le = (v = 0), lt = null;
        ae !== null && le < T.length;
        le++
      ) {
        ae.index > le ? ((lt = ae), (ae = null)) : (lt = ae.sibling);
        var be = x(S, ae, T[le], O);
        if (be === null) {
          ae === null && (ae = lt);
          break;
        }
        (e && ae && be.alternate === null && t(S, ae),
          (v = i(be, v, le)),
          ye === null ? ($ = be) : (ye.sibling = be),
          (ye = be),
          (ae = lt));
      }
      if (le === T.length) return (a(S, ae), me && Ya(S, le), $);
      if (ae === null) {
        for (; le < T.length; le++)
          ((ae = M(S, T[le], O)),
            ae !== null &&
              ((v = i(ae, v, le)),
              ye === null ? ($ = ae) : (ye.sibling = ae),
              (ye = ae)));
        return (me && Ya(S, le), $);
      }
      for (ae = n(ae); le < T.length; le++)
        ((lt = C(ae, S, le, T[le], O)),
          lt !== null &&
            (e &&
              ((be = lt.alternate),
              be !== null && ae.delete(be.key === null ? le : be.key)),
            (v = i(lt, v, le)),
            ye === null ? ($ = lt) : (ye.sibling = lt),
            (ye = lt)));
      return (
        e &&
          ae.forEach(function (An) {
            return t(S, An);
          }),
        me && Ya(S, le),
        $
      );
    }
    function P(S, v, T, O) {
      if (T == null) throw Error(f(151));
      for (
        var $ = null, ye = null, ae = v, le = (v = 0), lt = null, be = T.next();
        ae !== null && !be.done;
        le++, be = T.next()
      ) {
        ae.index > le ? ((lt = ae), (ae = null)) : (lt = ae.sibling);
        var An = x(S, ae, be.value, O);
        if (An === null) {
          ae === null && (ae = lt);
          break;
        }
        (e && ae && An.alternate === null && t(S, ae),
          (v = i(An, v, le)),
          ye === null ? ($ = An) : (ye.sibling = An),
          (ye = An),
          (ae = lt));
      }
      if (be.done) return (a(S, ae), me && Ya(S, le), $);
      if (ae === null) {
        for (; !be.done; le++, be = T.next())
          ((be = M(S, be.value, O)),
            be !== null &&
              ((v = i(be, v, le)),
              ye === null ? ($ = be) : (ye.sibling = be),
              (ye = be)));
        return (me && Ya(S, le), $);
      }
      for (ae = n(ae); !be.done; le++, be = T.next())
        ((be = C(ae, S, le, be.value, O)),
          be !== null &&
            (e &&
              ((lt = be.alternate),
              lt !== null && ae.delete(lt.key === null ? le : lt.key)),
            (v = i(be, v, le)),
            ye === null ? ($ = be) : (ye.sibling = be),
            (ye = be)));
      return (
        e &&
          ae.forEach(function (Pv) {
            return t(S, Pv);
          }),
        me && Ya(S, le),
        $
      );
    }
    function ue(S, v, T, O) {
      if (
        (typeof T == "object" &&
          T !== null &&
          T.type === We &&
          T.key === null &&
          T.props.ref === void 0 &&
          (T = T.props.children),
        typeof T == "object" && T !== null)
      ) {
        switch (T.$$typeof) {
          case xe:
            e: {
              for (var $ = T.key; v !== null;) {
                if (v.key === $) {
                  if ((($ = T.type), $ === We)) {
                    if (v.tag === 7) {
                      (a(S, v.sibling),
                        (O = l(v, T.props.children)),
                        cn(O, T),
                        (O.return = S),
                        (S = O));
                      break e;
                    }
                  } else if (
                    v.elementType === $ ||
                    (typeof $ == "object" &&
                      $ !== null &&
                      $.$$typeof === q &&
                      Fn($) === v.type)
                  ) {
                    (a(S, v.sibling),
                      (O = l(v, T.props)),
                      cn(O, T),
                      (O.return = S),
                      (S = O));
                    break e;
                  }
                  a(S, v);
                  break;
                } else t(S, v);
                v = v.sibling;
              }
              T.type === We
                ? ((O = Gn(T.props.children, S.mode, O, T.key)),
                  cn(O, T),
                  (O.return = S),
                  (S = O))
                : ((O = Bo(T.type, T.key, T.props, null, S.mode, O)),
                  cn(O, T),
                  (O.return = S),
                  (S = O));
            }
            return r(S);
          case it:
            e: {
              for ($ = T.key; v !== null;) {
                if (v.key === $)
                  if (
                    v.tag === 4 &&
                    v.stateNode.containerInfo === T.containerInfo &&
                    v.stateNode.implementation === T.implementation
                  ) {
                    (a(S, v.sibling),
                      (O = l(v, T.children || [])),
                      (O.return = S),
                      (S = O));
                    break e;
                  } else {
                    a(S, v);
                    break;
                  }
                else t(S, v);
                v = v.sibling;
              }
              ((O = Rr(T, S.mode, O)), (O.return = S), (S = O));
            }
            return r(S);
          case q:
            return ((T = Fn(T)), ue(S, v, T, O));
        }
        if (fe(T)) return G(S, v, T, O);
        if (K(T)) {
          if ((($ = K(T)), typeof $ != "function")) throw Error(f(150));
          return ((T = $.call(T)), P(S, v, T, O));
        }
        if (typeof T.then == "function") return ue(S, v, Jo(T), O);
        if (T.$$typeof === Se) return ue(S, v, Xo(S, T), O);
        Fo(S, T);
      }
      return (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
        ? ((T = "" + T),
          v !== null && v.tag === 6
            ? (a(S, v.sibling), (O = l(v, T)), (O.return = S), (S = O))
            : (a(S, v), (O = Dr(T, S.mode, O)), (O.return = S), (S = O)),
          r(S))
        : a(S, v);
    }
    return function (S, v, T, O) {
      try {
        ki = 0;
        var $ = ue(S, v, T, O);
        return ((_l = null), $);
      } catch (ae) {
        if (ae === zl || ae === Ko) throw ae;
        var ye = Rt(29, ae, null, S.mode);
        return ((ye.lanes = O), (ye.return = S), ye);
      }
    };
  }
  var Wn = wd(!0),
    Sd = wd(!1),
    un = !1;
  function Qr(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Kr(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function fn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function dn(e, t, a) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), (Ne & 2) !== 0)) {
      var l = n.pending;
      return (
        l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (n.pending = t),
        (t = Ho(e)),
        id(e, null, a),
        t
      );
    }
    return (Uo(e, n, t, a), Ho(e));
  }
  function Oi(e, t, a) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (a & 4194048) !== 0))
    ) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (a |= n), (t.lanes = a), cf(e, a));
    }
  }
  function Zr(e, t) {
    var a = e.updateQueue,
      n = e.alternate;
    if (n !== null && ((n = n.updateQueue), a === n)) {
      var l = null,
        i = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var r = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          (i === null ? (l = i = r) : (i = i.next = r), (a = a.next));
        } while (a !== null);
        i === null ? (l = i = t) : (i = i.next = t);
      } else l = i = t;
      ((a = {
        baseState: n.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: i,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (e.updateQueue = a));
      return;
    }
    ((e = a.lastBaseUpdate),
      e === null ? (a.firstBaseUpdate = t) : (e.next = t),
      (a.lastBaseUpdate = t));
  }
  var Jr = !1;
  function Mi() {
    if (Jr) {
      var e = Al;
      if (e !== null) throw e;
    }
  }
  function Di(e, t, a, n) {
    Jr = !1;
    var l = e.updateQueue;
    un = !1;
    var i = l.firstBaseUpdate,
      r = l.lastBaseUpdate,
      d = l.shared.pending;
    if (d !== null) {
      l.shared.pending = null;
      var g = d,
        j = g.next;
      ((g.next = null), r === null ? (i = j) : (r.next = j), (r = g));
      var A = e.alternate;
      A !== null &&
        ((A = A.updateQueue),
        (d = A.lastBaseUpdate),
        d !== r &&
          (d === null ? (A.firstBaseUpdate = j) : (d.next = j),
          (A.lastBaseUpdate = g)));
    }
    if (i !== null) {
      var M = l.baseState;
      ((r = 0), (A = j = g = null), (d = i));
      do {
        var x = d.lane & -536870913,
          C = x !== d.lane;
        if (C ? (pe & x) === x : (n & x) === x) {
          (x !== 0 && x === Zn && (Jr = !0),
            A !== null &&
              (A = A.next =
                {
                  lane: 0,
                  tag: d.tag,
                  payload: d.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var G = e,
              P = d;
            x = t;
            var ue = a;
            switch (P.tag) {
              case 1:
                if (((G = P.payload), typeof G == "function")) {
                  M = G.call(ue, M, x);
                  break e;
                }
                M = G;
                break e;
              case 3:
                G.flags = (G.flags & -65537) | 128;
              case 0:
                if (
                  ((G = P.payload),
                  (x = typeof G == "function" ? G.call(ue, M, x) : G),
                  x == null)
                )
                  break e;
                M = ne({}, M, x);
                break e;
              case 2:
                un = !0;
            }
          }
          ((x = d.callback),
            x !== null &&
              ((e.flags |= 64),
              C && (e.flags |= 8192),
              (C = l.callbacks),
              C === null ? (l.callbacks = [x]) : C.push(x)));
        } else
          ((C = {
            lane: x,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null,
          }),
            A === null ? ((j = A = C), (g = M)) : (A = A.next = C),
            (r |= x));
        if (((d = d.next), d === null)) {
          if (((d = l.shared.pending), d === null)) break;
          ((C = d),
            (d = C.next),
            (C.next = null),
            (l.lastBaseUpdate = C),
            (l.shared.pending = null));
        }
      } while (!0);
      (A === null && (g = M),
        (l.baseState = g),
        (l.firstBaseUpdate = j),
        (l.lastBaseUpdate = A),
        i === null && (l.shared.lanes = 0),
        (bn |= r),
        (e.lanes = r),
        (e.memoizedState = M));
    }
  }
  function jd(e, t) {
    if (typeof e != "function") throw Error(f(191, e));
    e.call(t);
  }
  function Nd(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++) jd(a[e], t);
  }
  var mn = Yt(null),
    Io = Yt(0);
  function Td(e, t) {
    ((e = Ja), Ce(Io, e), Ce(mn, t), (Ja = e | t.baseLanes));
  }
  function Fr() {
    (Ce(Io, Ja), Ce(mn, mn.current));
  }
  function Ir() {
    ((Ja = Io.current), Ye(mn), Ye(Io));
  }
  var yt = Yt(null),
    jt = null;
  function hn(e) {
    var t = e.alternate;
    (Ce(vt, vt.current & 1),
      Ce(yt, e),
      jt === null &&
        (t === null || mn.current !== null || t.memoizedState !== null) &&
        (jt = e));
  }
  function Wr(e) {
    (Ce(vt, vt.current), Ce(yt, e), jt === null && (jt = e));
  }
  function Ed(e) {
    e.tag === 22
      ? (Ce(vt, vt.current), Ce(yt, e), jt === null && (jt = e))
      : gn();
  }
  function gn() {
    (Ce(vt, vt.current), Ce(yt, yt.current));
  }
  function Qt(e) {
    (Ye(yt), jt === e && (jt = null), Ye(vt));
  }
  var vt = Yt(0);
  function Ri(e, t) {
    (Ce(yt, yt.current), Ce(vt, t));
  }
  function $r(e) {
    (Ye(vt), Ye(yt), jt === e && (jt = null));
  }
  function Wo(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && ((a = a.dehydrated), a === null || xu(a) || wu(a)))
          return t;
      } else if (
        t.tag === 19 &&
        t.memoizedProps.revealOrder !== "independent"
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Xa = 0,
    ce = null,
    Oe = null,
    at = null,
    $o = !1,
    kl = !1,
    $n = !1,
    Po = 0,
    Ui = 0,
    Ol = null,
    xy = 0;
  function Xe() {
    throw Error(f(321));
  }
  function Pr(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Xt(e[a], t[a])) return !1;
    return !0;
  }
  function ec(e, t, a, n, l, i) {
    return (
      (Xa = i),
      (ce = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (F.H = e === null || e.memoizedState === null ? cm : um),
      ($n = !1),
      (i = a(n, l)),
      ($n = !1),
      kl && (i = Ad(t, a, n, l)),
      Cd(e),
      i
    );
  }
  function Cd(e) {
    F.H = os;
    var t = Oe !== null && Oe.next !== null;
    if (((Xa = 0), (at = Oe = ce = null), ($o = !1), (Ui = 0), (Ol = null), t))
      throw Error(f(300));
    e === null ||
      nt ||
      ((e = e.dependencies), e !== null && Vo(e) && (nt = !0));
  }
  function Ad(e, t, a, n) {
    ce = e;
    var l = 0;
    do {
      if ((kl && (Ol = null), (Ui = 0), (kl = !1), 25 <= l))
        throw Error(f(301));
      if (((l += 1), (at = Oe = null), e.updateQueue != null)) {
        var i = e.updateQueue;
        ((i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0));
      }
      ((F.H = Ay), (i = t(a, n)));
    } while (kl);
    return i;
  }
  function wy() {
    var e = F.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? Hi(t) : t),
      (e = e.useState()[0]),
      (Oe !== null ? Oe.memoizedState : null) !== e && (ce.flags |= 1024),
      t
    );
  }
  function tc() {
    var e = Po !== 0;
    return ((Po = 0), e);
  }
  function ac(e, t, a) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a));
  }
  function nc(e) {
    if ($o) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      $o = !1;
    }
    ((Xa = 0), (at = Oe = ce = null), (kl = !1), (Ui = Po = 0), (Ol = null));
  }
  function Ct() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (at === null ? (ce.memoizedState = at = e) : (at = at.next = e), at);
  }
  function Fe() {
    if (Oe === null) {
      var e = ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Oe.next;
    var t = at === null ? ce.memoizedState : at.next;
    if (t !== null) ((at = t), (Oe = e));
    else {
      if (e === null)
        throw ce.alternate === null ? Error(f(467)) : Error(f(310));
      ((Oe = e),
        (e = {
          memoizedState: Oe.memoizedState,
          baseState: Oe.baseState,
          baseQueue: Oe.baseQueue,
          queue: Oe.queue,
          next: null,
        }),
        at === null ? (ce.memoizedState = at = e) : (at = at.next = e));
    }
    return at;
  }
  function es() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hi(e) {
    var t = Ui;
    return (
      (Ui += 1),
      Ol === null && (Ol = []),
      (e = vd(Ol, e, t)),
      (t = ce),
      (at === null ? t.memoizedState : at.next) === null &&
        ((t = t.alternate),
        (F.H = t === null || t.memoizedState === null ? cm : um)),
      e
    );
  }
  function ts(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Hi(e);
      if (e.$$typeof === z) return;
      if (e.$$typeof === Se) return pt(e);
    }
    throw Error(f(438, String(e)));
  }
  function lc(e) {
    var t = null,
      a = ce.updateQueue;
    if ((a !== null && (t = a.memoCache), t == null)) {
      var n = ce.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (t = {
              data: n.data.map(function (l) {
                return l.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      a === null && ((a = es()), (ce.updateQueue = a)),
      (a.memoCache = t),
      (a = t.data[t.index]),
      a === void 0)
    )
      for (a = t.data[t.index] = Array(e), n = 0; n < e; n++) a[n] = ht;
    return (t.index++, a);
  }
  function Qa(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function as(e) {
    var t = Fe();
    return ic(t, Oe, e);
  }
  function ic(e, t, a) {
    var n = e.queue;
    if (n === null) throw Error(f(311));
    n.lastRenderedReducer = a;
    var l = e.baseQueue,
      i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var r = l.next;
        ((l.next = i.next), (i.next = r));
      }
      ((t.baseQueue = l = i), (n.pending = null));
    }
    if (((i = e.baseState), l === null)) e.memoizedState = i;
    else {
      t = l.next;
      var d = (r = null),
        g = null,
        j = t,
        A = !1;
      do {
        var M = j.lane & -536870913;
        if (M !== j.lane ? (pe & M) === M : (Xa & M) === M) {
          var x = j.revertLane;
          if (x === 0)
            (g !== null &&
              (g = g.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: j.action,
                  hasEagerState: j.hasEagerState,
                  eagerState: j.eagerState,
                  next: null,
                }),
              M === Zn && (A = !0));
          else if ((Xa & x) === x) {
            ((j = j.next), x === Zn && (A = !0));
            continue;
          } else
            ((M = {
              lane: 0,
              revertLane: j.revertLane,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null,
            }),
              g === null ? ((d = g = M), (r = i)) : (g = g.next = M),
              (ce.lanes |= x),
              (bn |= x));
          ((M = j.action),
            $n && a(i, M),
            (i = j.hasEagerState ? j.eagerState : a(i, M)));
        } else
          ((x = {
            lane: M,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null,
          }),
            g === null ? ((d = g = x), (r = i)) : (g = g.next = x),
            (ce.lanes |= M),
            (bn |= M));
        j = j.next;
      } while (j !== null && j !== t);
      if (
        (g === null ? (r = i) : (g.next = d),
        !Xt(i, e.memoizedState) && ((nt = !0), A && ((a = Al), a !== null)))
      )
        throw a;
      ((e.memoizedState = i),
        (e.baseState = r),
        (e.baseQueue = g),
        (n.lastRenderedState = i));
    }
    return (l === null && (n.lanes = 0), [e.memoizedState, n.dispatch]);
  }
  function oc(e) {
    var t = Fe(),
      a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = e;
    var n = a.dispatch,
      l = a.pending,
      i = t.memoizedState;
    if (l !== null) {
      a.pending = null;
      var r = (l = l.next);
      do ((i = e(i, r.action)), (r = r.next));
      while (r !== l);
      (Xt(i, t.memoizedState) || (nt = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (a.lastRenderedState = i));
    }
    return [i, n];
  }
  function zd(e, t, a) {
    var n = ce,
      l = Fe(),
      i = me;
    if (i) {
      if (a === void 0) throw Error(f(407));
      a = a();
    } else a = t();
    var r = !Xt((Oe || l).memoizedState, a);
    if (
      (r && ((l.memoizedState = a), (nt = !0)),
      (l = l.queue),
      cc(Od.bind(null, n, l, e), [e]),
      (e =
        l.getSnapshot !== t ||
        r ||
        (at !== null && (at.memoizedState.tag & 1) !== 0)),
      Ml(e ? 9 : 8, { destroy: void 0 }, kd.bind(null, n, l, a, t), null),
      e)
    ) {
      if (((n.flags |= 2048), Me === null)) throw Error(f(349));
      i || (Xa & 127) !== 0 || _d(n, t, a);
    }
    return a;
  }
  function _d(e, t, a) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: a }),
      (t = ce.updateQueue),
      t === null
        ? ((t = es()), (ce.updateQueue = t), (t.stores = [e]))
        : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e)));
  }
  function kd(e, t, a, n) {
    ((t.value = a), (t.getSnapshot = n), Md(t) && Dd(e));
  }
  function Od(e, t, a) {
    return a(function () {
      Md(t) && Dd(e);
    });
  }
  function Md(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Xt(e, a);
    } catch {
      return !0;
    }
  }
  function Dd(e) {
    var t = Yn(e, 2);
    t !== null && qt(t, e, 2);
  }
  function sc(e) {
    var t = Ct();
    if (typeof e == "function") {
      var a = e;
      if (((e = a()), $n)) {
        Ot(!0);
        try {
          a();
        } finally {
          Ot(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Qa,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Rd(e, t, a, n) {
    return ((e.baseState = a), ic(e, Oe, typeof n == "function" ? n : Qa));
  }
  function Sy(e, t, a, n, l) {
    if (is(e)) throw Error(f(485));
    if (((e = t.action), e !== null)) {
      var i = {
        payload: l,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (r) {
          i.listeners.push(r);
        },
      };
      (F.T !== null ? a(!0) : (i.isTransition = !1),
        n(i),
        (a = t.pending),
        a === null
          ? ((i.next = t.pending = i), Ud(t, i))
          : ((i.next = a.next), (t.pending = a.next = i)));
    }
  }
  function Ud(e, t) {
    var a = t.action,
      n = t.payload,
      l = e.state;
    if (t.isTransition) {
      var i = F.T,
        r = {};
      ((r.types = i !== null ? i.types : null), (F.T = r));
      try {
        var d = a(l, n),
          g = F.S;
        (g !== null && g(r, d), Hd(e, t, d));
      } catch (j) {
        rc(e, t, j);
      } finally {
        (i !== null && r.types !== null && (i.types = r.types), (F.T = i));
      }
    } else
      try {
        ((i = a(l, n)), Hd(e, t, i));
      } catch (j) {
        rc(e, t, j);
      }
  }
  function Hd(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (n) {
            Bd(e, t, n);
          },
          function (n) {
            return rc(e, t, n);
          },
        )
      : Bd(e, t, a);
  }
  function Bd(e, t, a) {
    ((t.status = "fulfilled"),
      (t.value = a),
      qd(t),
      (e.state = a),
      (t = e.pending),
      t !== null &&
        ((a = t.next),
        a === t ? (e.pending = null) : ((a = a.next), (t.next = a), Ud(e, a))));
  }
  function rc(e, t, a) {
    var n = e.pending;
    if (((e.pending = null), n !== null)) {
      n = n.next;
      do ((t.status = "rejected"), (t.reason = a), qd(t), (t = t.next));
      while (t !== n);
    }
    e.action = null;
  }
  function qd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Ld(e, t) {
    return t;
  }
  function Yd(e, t) {
    if (me) {
      var a = Me.formState;
      if (a !== null) {
        e: {
          var n = ce;
          if (me) {
            if (De) {
              t: {
                for (var l = De, i = ia; l.nodeType !== 8;) {
                  if (!i) {
                    l = null;
                    break t;
                  }
                  if (((l = sa(l.nextSibling)), l === null)) {
                    l = null;
                    break t;
                  }
                }
                ((i = l.data), (l = i === "F!" || i === "F" ? l : null));
              }
              if (l) {
                ((De = sa(l.nextSibling)), (n = l.data === "F!"));
                break e;
              }
            }
            sn(n);
          }
          n = !1;
        }
        n && (t = a[0]);
      }
    }
    return (
      (a = Ct()),
      (a.memoizedState = a.baseState = t),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ld,
        lastRenderedState: t,
      }),
      (a.queue = n),
      (a = om.bind(null, ce, n)),
      (n.dispatch = a),
      (n = sc(!1)),
      (i = hc.bind(null, ce, !1, n.queue)),
      (n = Ct()),
      (l = { state: t, dispatch: null, action: e, pending: null }),
      (n.queue = l),
      (a = Sy.bind(null, ce, l, i, a)),
      (l.dispatch = a),
      (n.memoizedState = e),
      [t, a, !1]
    );
  }
  function Gd(e) {
    var t = Fe();
    return Vd(t, Oe, e);
  }
  function Vd(e, t, a) {
    if (
      ((t = ic(e, t, Ld)[0]),
      (e = as(Qa)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var n = Hi(t);
      } catch (r) {
        throw r === zl ? Ko : r;
      }
    else n = t;
    t = Fe();
    var l = t.queue,
      i = l.dispatch;
    return (
      a !== t.memoizedState &&
        ((ce.flags |= 2048),
        Ml(9, { destroy: void 0 }, jy.bind(null, l, a), null)),
      [n, i, e]
    );
  }
  function jy(e, t) {
    e.action = t;
  }
  function Xd(e) {
    var t = Fe(),
      a = Oe;
    if (a !== null) return Vd(t, a, e);
    (Fe(), (t = t.memoizedState), (a = Fe()));
    var n = a.queue.dispatch;
    return ((a.memoizedState = e), [t, n, !1]);
  }
  function Ml(e, t, a, n) {
    return (
      (e = { tag: e, create: a, deps: n, inst: t, next: null }),
      (t = ce.updateQueue),
      t === null && ((t = es()), (ce.updateQueue = t)),
      (a = t.lastEffect),
      a === null
        ? (t.lastEffect = e.next = e)
        : ((n = a.next), (a.next = e), (e.next = n), (t.lastEffect = e)),
      e
    );
  }
  function Qd() {
    return Fe().memoizedState;
  }
  function ns(e, t, a, n) {
    var l = Ct();
    ((ce.flags |= e),
      (l.memoizedState = Ml(
        1 | t,
        { destroy: void 0 },
        a,
        n === void 0 ? null : n,
      )));
  }
  function ls(e, t, a, n) {
    var l = Fe();
    n = n === void 0 ? null : n;
    var i = l.memoizedState.inst;
    Oe !== null && n !== null && Pr(n, Oe.memoizedState.deps)
      ? (l.memoizedState = Ml(t, i, a, n))
      : ((ce.flags |= e), (l.memoizedState = Ml(1 | t, i, a, n)));
  }
  function Kd(e, t) {
    ns(8390656, 8, e, t);
  }
  function cc(e, t) {
    ls(2048, 8, e, t);
  }
  function Ny(e) {
    ce.flags |= 4;
    var t = ce.updateQueue;
    if (t === null) ((t = es()), (ce.updateQueue = t), (t.events = [e]));
    else {
      var a = t.events;
      a === null ? (t.events = [e]) : a.push(e);
    }
  }
  function Zd(e) {
    var t = Fe().memoizedState;
    return (
      Ny({ ref: t, nextImpl: e }),
      function () {
        if ((Ne & 2) !== 0) throw Error(f(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function Jd(e, t) {
    return ls(4, 2, e, t);
  }
  function Fd(e, t) {
    return ls(4, 4, e, t);
  }
  function Id(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function () {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Wd(e, t, a) {
    ((a = a != null ? a.concat([e]) : null), ls(4, 4, Id.bind(null, t, e), a));
  }
  function uc() {}
  function $d(e, t) {
    var a = Fe();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    return t !== null && Pr(t, n[1]) ? n[0] : ((a.memoizedState = [e, t]), e);
  }
  function Pd(e, t) {
    var a = Fe();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    if (t !== null && Pr(t, n[1])) return n[0];
    if (((n = e()), $n)) {
      Ot(!0);
      try {
        e();
      } finally {
        Ot(!1);
      }
    }
    return ((a.memoizedState = [n, t]), n);
  }
  function fc(e, t, a) {
    return a === void 0 || ((Xa & 1073741824) !== 0 && (pe & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = a), (e = ch()), (ce.lanes |= e), (bn |= e), a);
  }
  function em(e, t, a, n) {
    return Xt(a, t)
      ? a
      : mn.current !== null
        ? ((e = fc(e, a, n)), Xt(e, t) || (nt = !0), e)
        : (Xa & 106) === 0 || ((Xa & 1073741824) !== 0 && (pe & 261930) === 0)
          ? ((nt = !0), (e.memoizedState = a))
          : ((e = ch()), (ce.lanes |= e), (bn |= e), t);
  }
  function tm(e, t, a, n, l) {
    var i = te.p;
    te.p = i !== 0 && 8 > i ? i : 8;
    var r = F.T,
      d = {};
    ((d.types = r !== null ? r.types : null), (F.T = d), hc(e, !1, t, a));
    try {
      var g = l(),
        j = F.S;
      if (
        (j !== null && j(d, g),
        g !== null && typeof g == "object" && typeof g.then == "function")
      ) {
        var A = by(g, n);
        Bi(e, t, A, Ft(e));
      } else Bi(e, t, n, Ft(e));
    } catch (M) {
      Bi(e, t, { then: function () {}, status: "rejected", reason: M }, Ft());
    } finally {
      ((te.p = i),
        r !== null && d.types !== null && (r.types = d.types),
        (F.T = r));
    }
  }
  function Ty() {}
  function dc(e, t, a, n) {
    if (e.tag !== 5) throw Error(f(476));
    var l = am(e).queue;
    tm(
      e,
      l,
      t,
      ot,
      a === null
        ? Ty
        : function () {
            return (nm(e), a(n));
          },
    );
  }
  function am(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ot,
      baseState: ot,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Qa,
        lastRenderedState: ot,
      },
      next: null,
    };
    var a = {};
    return (
      (t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Qa,
          lastRenderedState: a,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function nm(e) {
    var t = am(e);
    (t.next === null && (t = e.alternate.memoizedState),
      Bi(e, t.next.queue, {}, Ft()));
  }
  function mc() {
    return pt($l);
  }
  function lm() {
    return Fe().memoizedState;
  }
  function im() {
    return Fe().memoizedState;
  }
  function Ey(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = Ft();
          e = fn(a);
          var n = dn(t, e, a);
          (n !== null && (qt(n, t, a), Oi(n, t, a)),
            (t = { cache: Yr() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function Cy(e, t, a) {
    var n = Ft();
    ((a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      is(e)
        ? sm(t, a)
        : ((a = Or(e, t, a, n)), a !== null && (qt(a, e, n), rm(a, t, n))));
  }
  function om(e, t, a) {
    var n = Ft();
    Bi(e, t, a, n);
  }
  function Bi(e, t, a, n) {
    var l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (is(e)) sm(t, l);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var r = t.lastRenderedState,
            d = i(r, a);
          if (((l.hasEagerState = !0), (l.eagerState = d), Xt(d, r)))
            return (Uo(e, t, l, 0), Me === null && Ro(), !1);
        } catch {}
      if (((a = Or(e, t, l, n)), a !== null))
        return (qt(a, e, n), rm(a, t, n), !0);
    }
    return !1;
  }
  function hc(e, t, a, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: lu(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      is(e))
    ) {
      if (t) throw Error(f(479));
    } else ((t = Or(e, a, n, 2)), t !== null && qt(t, e, 2));
  }
  function is(e) {
    var t = e.alternate;
    return e === ce || (t !== null && t === ce);
  }
  function sm(e, t) {
    kl = $o = !0;
    var a = e.pending;
    (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
      (e.pending = t));
  }
  function rm(e, t, a) {
    if ((a & 4194048) !== 0) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (a |= n), (t.lanes = a), cf(e, a));
    }
  }
  var os = {
      readContext: pt,
      use: ts,
      useCallback: Xe,
      useContext: Xe,
      useEffect: Xe,
      useImperativeHandle: Xe,
      useLayoutEffect: Xe,
      useInsertionEffect: Xe,
      useMemo: Xe,
      useReducer: Xe,
      useRef: Xe,
      useState: Xe,
      useDebugValue: Xe,
      useDeferredValue: Xe,
      useTransition: Xe,
      useSyncExternalStore: Xe,
      useId: Xe,
      useHostTransitionStatus: Xe,
      useFormState: Xe,
      useActionState: Xe,
      useOptimistic: Xe,
      useMemoCache: Xe,
      useCacheRefresh: Xe,
      useEffectEvent: Xe,
    },
    cm = {
      readContext: pt,
      use: ts,
      useCallback: function (e, t) {
        return ((Ct().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: pt,
      useEffect: Kd,
      useImperativeHandle: function (e, t, a) {
        ((a = a != null ? a.concat([e]) : null),
          ns(4194308, 4, Id.bind(null, t, e), a));
      },
      useLayoutEffect: function (e, t) {
        return ns(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        ns(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var a = Ct();
        t = t === void 0 ? null : t;
        var n = e();
        if ($n) {
          Ot(!0);
          try {
            e();
          } finally {
            Ot(!1);
          }
        }
        return ((a.memoizedState = [n, t]), n);
      },
      useReducer: function (e, t, a) {
        var n = Ct();
        if (a !== void 0) {
          var l = a(t);
          if ($n) {
            Ot(!0);
            try {
              a(t);
            } finally {
              Ot(!1);
            }
          }
        } else l = t;
        return (
          (n.memoizedState = n.baseState = l),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: l,
          }),
          (n.queue = e),
          (e = e.dispatch = Cy.bind(null, ce, e)),
          [n.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Ct();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = sc(e);
        var t = e.queue,
          a = om.bind(null, ce, t);
        return ((t.dispatch = a), [e.memoizedState, a]);
      },
      useDebugValue: uc,
      useDeferredValue: function (e, t) {
        var a = Ct();
        return fc(a, e, t);
      },
      useTransition: function () {
        var e = sc(!1);
        return (
          (e = tm.bind(null, ce, e.queue, !0, !1)),
          (Ct().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, a) {
        var n = ce,
          l = Ct();
        if (me) {
          if (a === void 0) throw Error(f(407));
          a = a();
        } else {
          if (((a = t()), Me === null)) throw Error(f(349));
          (pe & 127) !== 0 || _d(n, t, a);
        }
        l.memoizedState = a;
        var i = { value: a, getSnapshot: t };
        return (
          (l.queue = i),
          Kd(Od.bind(null, n, i, e), [e]),
          (n.flags |= 2048),
          Ml(9, { destroy: void 0 }, kd.bind(null, n, i, a, t), null),
          a
        );
      },
      useId: function () {
        var e = Ct(),
          t = Me.identifierPrefix;
        if (me) {
          var a = Sa,
            n = wa;
          ((a = (n & ~(1 << (32 - je(n) - 1))).toString(32) + a),
            (t = "_" + t + "R_" + a),
            (a = Po++),
            0 < a && (t += "H" + a.toString(32)),
            (t += "_"));
        } else ((a = xy++), (t = "_" + t + "r_" + a.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: mc,
      useFormState: Yd,
      useActionState: Yd,
      useOptimistic: function (e) {
        var t = Ct();
        t.memoizedState = t.baseState = e;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = a),
          (t = hc.bind(null, ce, !0, a)),
          (a.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: lc,
      useCacheRefresh: function () {
        return (Ct().memoizedState = Ey.bind(null, ce));
      },
      useEffectEvent: function (e) {
        var t = Ct(),
          a = { impl: e };
        return (
          (t.memoizedState = a),
          function () {
            if ((Ne & 2) !== 0) throw Error(f(440));
            return a.impl.apply(void 0, arguments);
          }
        );
      },
    },
    um = {
      readContext: pt,
      use: ts,
      useCallback: $d,
      useContext: pt,
      useEffect: cc,
      useImperativeHandle: Wd,
      useInsertionEffect: Jd,
      useLayoutEffect: Fd,
      useMemo: Pd,
      useReducer: as,
      useRef: Qd,
      useState: function () {
        return as(Qa);
      },
      useDebugValue: uc,
      useDeferredValue: function (e, t) {
        var a = Fe();
        return em(a, Oe.memoizedState, e, t);
      },
      useTransition: function () {
        var e = as(Qa)[0],
          t = Fe().memoizedState;
        return [typeof e == "boolean" ? e : Hi(e), t];
      },
      useSyncExternalStore: zd,
      useId: lm,
      useHostTransitionStatus: mc,
      useFormState: Gd,
      useActionState: Gd,
      useOptimistic: function (e, t) {
        var a = Fe();
        return Rd(a, Oe, e, t);
      },
      useMemoCache: lc,
      useCacheRefresh: im,
      useEffectEvent: Zd,
    },
    Ay = {
      readContext: pt,
      use: ts,
      useCallback: $d,
      useContext: pt,
      useEffect: cc,
      useImperativeHandle: Wd,
      useInsertionEffect: Jd,
      useLayoutEffect: Fd,
      useMemo: Pd,
      useReducer: oc,
      useRef: Qd,
      useState: function () {
        return oc(Qa);
      },
      useDebugValue: uc,
      useDeferredValue: function (e, t) {
        var a = Fe();
        return Oe === null ? fc(a, e, t) : em(a, Oe.memoizedState, e, t);
      },
      useTransition: function () {
        var e = oc(Qa)[0],
          t = Fe().memoizedState;
        return [typeof e == "boolean" ? e : Hi(e), t];
      },
      useSyncExternalStore: zd,
      useId: lm,
      useHostTransitionStatus: mc,
      useFormState: Xd,
      useActionState: Xd,
      useOptimistic: function (e, t) {
        var a = Fe();
        return Oe !== null
          ? Rd(a, Oe, e, t)
          : ((a.baseState = e), [e, a.queue.dispatch]);
      },
      useMemoCache: lc,
      useCacheRefresh: im,
      useEffectEvent: Zd,
    };
  function gc(e, t, a, n) {
    ((t = e.memoizedState),
      (a = a(n, t)),
      (a = a == null ? t : ne({}, t, a)),
      (e.memoizedState = a),
      e.lanes === 0 && (e.updateQueue.baseState = a));
  }
  var pc = {
    enqueueSetState: function (e, t, a) {
      e = e._reactInternals;
      var n = Ft(),
        l = fn(n);
      ((l.payload = t),
        a != null && (l.callback = a),
        (t = dn(e, l, n)),
        t !== null && (qt(t, e, n), Oi(t, e, n)));
    },
    enqueueReplaceState: function (e, t, a) {
      e = e._reactInternals;
      var n = Ft(),
        l = fn(n);
      ((l.tag = 1),
        (l.payload = t),
        a != null && (l.callback = a),
        (t = dn(e, l, n)),
        t !== null && (qt(t, e, n), Oi(t, e, n)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var a = Ft(),
        n = fn(a);
      ((n.tag = 2),
        t != null && (n.callback = t),
        (t = dn(e, n, a)),
        t !== null && (qt(t, e, a), Oi(t, e, a)));
    },
  };
  function fm(e, t, a, n, l, i, r) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(n, i, r)
        : t.prototype && t.prototype.isPureReactComponent
          ? !Ni(a, n) || !Ni(l, i)
          : !0
    );
  }
  function dm(e, t, a, n) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(a, n),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(a, n),
      t.state !== e && pc.enqueueReplaceState(t, t.state, null));
  }
  function Pn(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var n in t) n !== "ref" && (a[n] = t[n]);
    }
    if ((e = e.defaultProps)) {
      a === t && (a = ne({}, a));
      for (var l in e) a[l] === void 0 && (a[l] = e[l]);
    }
    return a;
  }
  function mm(e) {
    Do(e);
  }
  function hm(e) {
    console.error(e);
  }
  function gm(e) {
    Do(e);
  }
  function ss(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function pm(e, t, a) {
    try {
      var n = e.onCaughtError;
      n(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function yc(e, t, a) {
    return (
      (a = fn(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        ss(e, t);
      }),
      a
    );
  }
  function ym(e) {
    return ((e = fn(e)), (e.tag = 3), e);
  }
  function vm(e, t, a, n) {
    var l = a.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var i = n.value;
      ((e.payload = function () {
        return l(i);
      }),
        (e.callback = function () {
          pm(t, a, n);
        }));
    }
    var r = a.stateNode;
    r !== null &&
      typeof r.componentDidCatch == "function" &&
      (e.callback = function () {
        (pm(t, a, n),
          typeof l != "function" &&
            (xn === null ? (xn = new Set([this])) : xn.add(this)));
        var d = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: d !== null ? d : "",
        });
      });
  }
  function zy(e, t, a, n, l) {
    if (
      ((a.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((t = a.alternate),
        t !== null && Qn(t, a, l, !0),
        (a = yt.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return (
              jt === null ? As() : a.alternate === null && Qe === 0 && (Qe = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = l),
              n === Zo
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null ? (a.updateQueue = new Set([n])) : t.add(n),
                  tu(e, n, l)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              n === Zo
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (a.updateQueue = t))
                    : ((a = t.retryQueue),
                      a === null ? (t.retryQueue = new Set([n])) : a.add(n)),
                  tu(e, n, l)),
              !1
            );
        }
        throw Error(f(435, a.tag));
      }
      return (tu(e, n, l), As(), !1);
    }
    if (me)
      return (
        (t = yt.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = l),
            n !== Hr && ((e = Error(f(422), { cause: n })), Ci(aa(e, a))))
          : (n !== Hr && ((t = Error(f(423), { cause: n })), Ci(aa(t, a))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (l &= -l),
            (e.lanes |= l),
            (n = aa(n, a)),
            (l = yc(e.stateNode, n, l)),
            Zr(e, l),
            Qe !== 4 && (Qe = 2)),
        !1
      );
    var i = Error(f(520), { cause: n });
    if (
      ((i = aa(i, a)),
      Ki === null ? (Ki = [i]) : Ki.push(i),
      Qe !== 4 && (Qe = 2),
      t === null)
    )
      return !0;
    ((n = aa(n, a)), (a = t));
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (e = l & -l),
            (a.lanes |= e),
            (e = yc(a.stateNode, n, e)),
            Zr(a, e),
            !1
          );
        case 1:
          if (
            ((t = a.type),
            (i = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (xn === null || !xn.has(i)))))
          )
            return (
              (a.flags |= 65536),
              (l &= -l),
              (a.lanes |= l),
              (l = ym(l)),
              vm(l, e, a, n),
              Zr(a, l),
              !1
            );
          break;
        case 22:
          if (a.memoizedState !== null) return ((a.flags |= 65536), !1);
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var vc = Error(f(461)),
    nt = !1;
  function st(e, t, a, n) {
    t.child = e === null ? Sd(t, null, a, n) : Wn(t, e.child, a, n);
  }
  function bm(e, t, a, n, l) {
    a = a.render;
    var i = t.ref;
    if ("ref" in n) {
      var r = {};
      for (var d in n) d !== "ref" && (r[d] = n[d]);
    } else r = n;
    return (
      Kn(t),
      (n = ec(e, t, a, r, i, l)),
      (d = tc()),
      e !== null && !nt
        ? (ac(e, t, l), Ka(e, t, l))
        : (me && d && Lo(t), (t.flags |= 1), st(e, t, n, l), t.child)
    );
  }
  function xm(e, t, a, n, l) {
    if (e === null) {
      var i = a.type;
      return typeof i == "function" &&
        !Mr(i) &&
        i.defaultProps === void 0 &&
        a.compare === null
        ? ((t.tag = 15), (t.type = i), wm(e, t, i, n, l))
        : ((e = Bo(a.type, null, n, t, t.mode, l)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), !Ec(e, l))) {
      var r = i.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : Ni), a(r, n) && e.ref === t.ref)
      )
        return Ka(e, t, l);
    }
    return (
      (t.flags |= 1),
      (e = La(i, n)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function wm(e, t, a, n, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Ni(i, n) && e.ref === t.ref)
        if (((nt = !1), (t.pendingProps = n = i), Ec(e, l)))
          (e.flags & 131072) !== 0 && (nt = !0);
        else return ((t.lanes = e.lanes), Ka(e, t, l));
    }
    return bc(e, t, a, n, l);
  }
  function Sm(e, t, a, n) {
    var l = n.children,
      i = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      n.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((i = i !== null ? i.baseLanes | a : a), e !== null)) {
          for (n = t.child = e.child, l = 0; n !== null;)
            ((l = l | n.lanes | n.childLanes), (n = n.sibling));
          n = l & ~i;
        } else ((n = 0), (t.child = null));
        return jm(e, t, i, a, n);
      }
      if ((a & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && Qo(t, i !== null ? i.cachePool : null),
          i !== null ? Td(t, i) : Fr(),
          Ed(t));
      else
        return (
          (n = t.lanes = 536870912),
          jm(e, t, i !== null ? i.baseLanes | a : a, a, n)
        );
    } else
      i !== null
        ? (Qo(t, i.cachePool), Td(t, i), gn(), (t.memoizedState = null))
        : (e !== null && Qo(t, null), Fr(), gn());
    return (st(e, t, l, a), t.child);
  }
  function qi(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function jm(e, t, a, n, l) {
    var i = Vr();
    return (
      (i = i === null ? null : { parent: tt._currentValue, pool: i }),
      (t.memoizedState = { baseLanes: a, cachePool: i }),
      e !== null && Qo(t, null),
      Fr(),
      Ed(t),
      e !== null && Qn(e, t, n, !0),
      (t.childLanes = l),
      null
    );
  }
  function rs(e, t) {
    return (
      (t = cs({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Nm(e, t, a) {
    return (
      Wn(t, e.child, null, a),
      (e = rs(t, t.pendingProps)),
      (e.flags |= 2),
      Qt(t),
      (t.memoizedState = null),
      e
    );
  }
  function _y(e, t, a) {
    var n = t.pendingProps,
      l = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (me) {
        if (n.mode === "hidden")
          return (
            (e = rs(t, n)),
            (t.lanes = 536870912),
            (e.memoizedState = { baseLanes: 0, cachePool: null }),
            qi(null, e)
          );
        if (
          (Wr(t),
          (e = De)
            ? ((e = Ih(e, ia)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: ln !== null ? { id: wa, overflow: Sa } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = sd(e)),
                (a.return = t),
                (t.child = a),
                (ut = t),
                (De = null)))
            : (e = null),
          e === null)
        )
          throw sn(t);
        return ((t.lanes = 536870912), null);
      }
      return rs(t, n);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var r = i.dehydrated;
      if ((Wr(t), l))
        if (t.flags & 256) ((t.flags &= -257), (t = Nm(e, t, a)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(f(558));
      else if (
        (nt || Qn(e, t, a, !1), (l = (a & e.childLanes) !== 0), nt || l)
      ) {
        if (mn.current === null) {
          if (
            ((n = Me),
            n !== null && ((r = uf(n, a)), r !== 0 && r !== i.retryLane))
          )
            throw ((i.retryLane = r), Yn(e, r), qt(n, e, r), vc);
          As();
        }
        t = Nm(e, t, a);
      } else
        ((e = i.treeContext),
          (De = sa(r.nextSibling)),
          (ut = t),
          (me = !0),
          (on = null),
          (ia = !1),
          e !== null && ud(t, e),
          (t = rs(t, n)),
          (t.flags |= 134221824));
      return t;
    }
    return (
      (e = La(e.child, { mode: n.mode, children: n.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function Dl(e, t) {
    var a = t.ref;
    if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(f(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function bc(e, t, a, n, l) {
    return (
      Kn(t),
      (a = ec(e, t, a, n, void 0, l)),
      (n = tc()),
      e !== null && !nt
        ? (ac(e, t, l), Ka(e, t, l))
        : (me && n && Lo(t), (t.flags |= 1), st(e, t, a, l), t.child)
    );
  }
  function Tm(e, t, a, n, l, i) {
    return (
      Kn(t),
      (t.updateQueue = null),
      (a = Ad(t, n, a, l)),
      Cd(e),
      (n = tc()),
      e !== null && !nt
        ? (ac(e, t, i), Ka(e, t, i))
        : (me && n && Lo(t), (t.flags |= 1), st(e, t, a, i), t.child)
    );
  }
  function Em(e, t, a, n, l) {
    if ((Kn(t), t.stateNode === null)) {
      var i = Nl,
        r = a.contextType;
      (typeof r == "object" && r !== null && (i = pt(r)),
        (i = new a(n, i)),
        (t.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = pc),
        (t.stateNode = i),
        (i._reactInternals = t),
        (i = t.stateNode),
        (i.props = n),
        (i.state = t.memoizedState),
        (i.refs = {}),
        Qr(t),
        (r = a.contextType),
        (i.context = typeof r == "object" && r !== null ? pt(r) : Nl),
        (i.state = t.memoizedState),
        (r = a.getDerivedStateFromProps),
        typeof r == "function" && (gc(t, a, r, n), (i.state = t.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((r = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          r !== i.state && pc.enqueueReplaceState(i, i.state, null),
          Di(t, n, i, l),
          Mi(),
          (i.state = t.memoizedState)),
        typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        (n = !0));
    } else if (e === null) {
      i = t.stateNode;
      var d = t.memoizedProps,
        g = Pn(a, d);
      i.props = g;
      var j = i.context,
        A = a.contextType;
      ((r = Nl), typeof A == "object" && A !== null && (r = pt(A)));
      var M = a.getDerivedStateFromProps;
      ((A =
        typeof M == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (d = t.pendingProps !== d),
        A ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((d || j !== r) && dm(t, i, n, r)),
        (un = !1));
      var x = t.memoizedState;
      ((i.state = x),
        Di(t, n, i, l),
        Mi(),
        (j = t.memoizedState),
        d || x !== j || un
          ? (typeof M == "function" && (gc(t, a, M, n), (j = t.memoizedState)),
            (g = un || fm(t, a, g, n, x, j, r))
              ? (A ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = n),
                (t.memoizedState = j)),
            (i.props = n),
            (i.state = j),
            (i.context = r),
            (n = g))
          : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
            (n = !1)));
    } else {
      ((i = t.stateNode),
        Kr(e, t),
        (r = t.memoizedProps),
        (A = Pn(a, r)),
        (i.props = A),
        (M = t.pendingProps),
        (x = i.context),
        (j = a.contextType),
        (g = Nl),
        typeof j == "object" && j !== null && (g = pt(j)),
        (d = a.getDerivedStateFromProps),
        (j =
          typeof d == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((r !== M || x !== g) && dm(t, i, n, g)),
        (un = !1),
        (x = t.memoizedState),
        (i.state = x),
        Di(t, n, i, l),
        Mi());
      var C = t.memoizedState;
      r !== M ||
      x !== C ||
      un ||
      (e !== null && e.dependencies !== null && Vo(e.dependencies))
        ? (typeof d == "function" && (gc(t, a, d, n), (C = t.memoizedState)),
          (A =
            un ||
            fm(t, a, A, n, x, C, g) ||
            (e !== null && e.dependencies !== null && Vo(e.dependencies)))
            ? (j ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(n, C, g),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(n, C, g)),
              typeof i.componentDidUpdate == "function" && (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (r === e.memoizedProps && x === e.memoizedState) ||
                (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (r === e.memoizedProps && x === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = n),
              (t.memoizedState = C)),
          (i.props = n),
          (i.state = C),
          (i.context = g),
          (n = A))
        : (typeof i.componentDidUpdate != "function" ||
            (r === e.memoizedProps && x === e.memoizedState) ||
            (t.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (r === e.memoizedProps && x === e.memoizedState) ||
            (t.flags |= 1024),
          (n = !1));
    }
    return (
      (i = n),
      Dl(e, t),
      (n = (t.flags & 128) !== 0),
      i || n
        ? ((i = t.stateNode),
          (a =
            n && typeof a.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (t.flags |= 1),
          e !== null && n
            ? ((t.child = Wn(t, e.child, null, l)),
              (t.child = Wn(t, null, a, l)))
            : st(e, t, a, l),
          (t.memoizedState = i.state),
          (e = t.child))
        : (e = Ka(e, t, l)),
      e
    );
  }
  function Cm(e, t, a, n) {
    return (Vn(), (t.flags |= 256), st(e, t, a, n), t.child);
  }
  var xc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function wc(e) {
    return { baseLanes: e, cachePool: pd() };
  }
  function Sc(e, t, a) {
    return ((e = e !== null ? e.childLanes & ~a : 0), t && (e |= Jt), e);
  }
  function Am(e, t, a) {
    var n = t.pendingProps,
      l = !1,
      i = (t.flags & 128) !== 0,
      r;
    if (
      ((r = i) ||
        (r =
          e !== null && e.memoizedState === null ? !1 : (vt.current & 2) !== 0),
      r && ((l = !0), (t.flags &= -129)),
      (r = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (me) {
        if (
          (l ? hn(t) : gn(),
          (e = De)
            ? ((e = Ih(e, ia)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: ln !== null ? { id: wa, overflow: Sa } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = sd(e)),
                (a.return = t),
                (t.child = a),
                (ut = t),
                (De = null)))
            : (e = null),
          e === null)
        )
          throw sn(t);
        return (wu(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      return (
        (i = n.children),
        (n = n.fallback),
        l
          ? (gn(),
            (l = t.mode),
            (i = cs({ mode: "hidden", children: i }, l)),
            (n = Gn(n, l, a, null)),
            (i.return = t),
            (n.return = t),
            (i.sibling = n),
            (t.child = i),
            (n = t.child),
            (n.memoizedState = wc(a)),
            (n.childLanes = Sc(e, r, a)),
            (t.memoizedState = xc),
            qi(null, n))
          : (hn(t), jc(t, i))
      );
    }
    var d = e.memoizedState;
    if (d !== null) {
      var g = d.dehydrated;
      if (g !== null) return ky(e, t, i, r, n, g, d, a);
    }
    return l
      ? (gn(),
        (l = n.fallback),
        (i = t.mode),
        (d = e.child),
        (g = d.sibling),
        (n = La(d, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = d.subtreeFlags & 1206910976),
        g !== null ? (l = La(g, l)) : ((l = Gn(l, i, a, null)), (l.flags |= 2)),
        (l.return = t),
        (n.return = t),
        (n.sibling = l),
        (t.child = n),
        qi(null, n),
        (n = t.child),
        (l = e.child.memoizedState),
        l === null
          ? (l = wc(a))
          : ((i = l.cachePool),
            i !== null
              ? ((d = tt._currentValue),
                (i = i.parent !== d ? { parent: d, pool: d } : i))
              : (i = pd()),
            (l = { baseLanes: l.baseLanes | a, cachePool: i })),
        (n.memoizedState = l),
        (n.childLanes = Sc(e, r, a)),
        (t.memoizedState = xc),
        qi(e.child, n))
      : (hn(t),
        (a = e.child),
        (e = a.sibling),
        (a = La(a, { mode: "visible", children: n.children })),
        (a.return = t),
        (a.sibling = null),
        e !== null &&
          ((r = t.deletions),
          r === null ? ((t.deletions = [e]), (t.flags |= 16)) : r.push(e)),
        (t.child = a),
        (t.memoizedState = null),
        a);
  }
  function jc(e, t) {
    return (
      (t = cs({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function cs(e, t) {
    return ((e = Rt(22, e, null, t)), (e.lanes = 0), e);
  }
  function us(e, t, a) {
    return (
      Wn(t, e.child, null, a),
      (e = jc(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function ky(e, t, a, n, l, i, r, d) {
    if (a)
      return t.flags & 256
        ? (hn(t), (t.flags &= -257), us(e, t, d))
        : t.memoizedState !== null
          ? (gn(), (t.child = e.child), (t.flags |= 128), null)
          : (gn(),
            (i = l.fallback),
            (r = t.mode),
            (l = cs({ mode: "visible", children: l.children }, r)),
            (i = Gn(i, r, d, null)),
            (i.flags |= 2),
            (l.return = t),
            (i.return = t),
            (l.sibling = i),
            (t.child = l),
            Wn(t, e.child, null, d),
            (l = t.child),
            (l.memoizedState = wc(d)),
            (l.childLanes = Sc(e, n, d)),
            (t.memoizedState = xc),
            qi(null, l));
    if ((hn(t), wu(i))) {
      if (((n = i.nextSibling && i.nextSibling.dataset), n)) var g = n.dgst;
      return (
        (n = g),
        n !== "" &&
          ((l = Error(f(419))),
          (l.stack = ""),
          (l.digest = n),
          Ci({ value: l, source: null, stack: null })),
        us(e, t, d)
      );
    }
    if ((nt || Qn(e, t, d, !1), (n = (d & e.childLanes) !== 0), nt || n)) {
      if (mn.current !== null) return us(e, t, d);
      if (
        ((n = Me), n !== null && ((l = uf(n, d)), l !== 0 && l !== r.retryLane))
      )
        throw ((r.retryLane = l), Yn(e, l), qt(n, e, l), vc);
      return (xu(i) || As(), us(e, t, d));
    }
    return xu(i)
      ? ((t.flags |= 192), (t.child = e.child), null)
      : ((e = r.treeContext),
        (De = sa(i.nextSibling)),
        (ut = t),
        (me = !0),
        (on = null),
        (ia = !1),
        e !== null && ud(t, e),
        (t = jc(t, l.children)),
        (t.flags |= 134221824),
        t);
  }
  function zm(e, t, a) {
    e.lanes |= t;
    var n = e.alternate;
    (n !== null && (n.lanes |= t), Go(e.return, t, a));
  }
  function _m(e) {
    for (var t = null; e !== null;) {
      var a = e.alternate;
      (a !== null && Wo(a) === null && (t = e), (e = e.sibling));
    }
    return t;
  }
  function fs(e, t, a, n, l, i) {
    var r = e.memoizedState;
    r === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: a,
          tailMode: l,
          treeForkCount: i,
        })
      : ((r.isBackwards = t),
        (r.rendering = null),
        (r.renderingStartTime = 0),
        (r.last = n),
        (r.tail = a),
        (r.tailMode = l),
        (r.treeForkCount = i));
  }
  function Nc(e) {
    var t = e.child;
    for (e.child = null; t !== null;) {
      var a = t.sibling;
      ((t.sibling = e.child), (e.child = t), (t = a));
    }
  }
  function Tc(e, t, a) {
    var n = t.pendingProps,
      l = n.revealOrder,
      i = n.tail;
    n = n.children;
    var r = vt.current;
    if (t.flags & 128) return (Ri(t, r), null);
    var d = (r & 2) !== 0;
    if (
      (d ? ((r = (r & 1) | 2), (t.flags |= 128)) : (r &= 1),
      Ri(t, r),
      l === "backwards" && e !== null
        ? (Nc(e), st(e, t, n, a), Nc(e))
        : st(e, t, n, a),
      (n = me ? Ei : 0),
      !d && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && zm(e, a, t);
        else if (e.tag === 19) zm(e, a, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (l) {
      case "backwards":
        ((a = _m(t.child)),
          a === null
            ? ((l = t.child), (t.child = null))
            : ((l = a.sibling), (a.sibling = null), Nc(t)),
          fs(t, !0, l, null, i, n));
        break;
      case "unstable_legacy-backwards":
        for (a = null, l = t.child, t.child = null; l !== null;) {
          if (((e = l.alternate), e !== null && Wo(e) === null)) {
            t.child = l;
            break;
          }
          ((e = l.sibling), (l.sibling = a), (a = l), (l = e));
        }
        fs(t, !0, a, null, i, n);
        break;
      case "together":
        fs(t, !1, null, null, void 0, n);
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        ((a = _m(t.child)),
          a === null
            ? ((l = t.child), (t.child = null))
            : ((l = a.sibling), (a.sibling = null)),
          fs(t, !1, l, a, i, n));
    }
    return t.child;
  }
  function km(e, t, a) {
    var n = t.pendingProps;
    return (rn(t, t.type, n.value), st(e, t, n.children, a), t.child);
  }
  function Ka(e, t, a) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (bn |= t.lanes),
      (a & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((Qn(e, t, a, !1), (a & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(f(153));
    if (t.child !== null) {
      for (
        e = t.child, a = La(e, e.pendingProps), t.child = a, a.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (a = a.sibling = La(e, e.pendingProps)),
          (a.return = t));
      a.sibling = null;
    }
    return t.child;
  }
  function Ec(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && Vo(e)));
  }
  function Oy(e, t, a) {
    switch (t.tag) {
      case 3:
        (Dn(t, t.stateNode.containerInfo),
          rn(t, tt, e.memoizedState.cache),
          Vn());
        break;
      case 27:
      case 5:
        oi(t);
        break;
      case 4:
        Dn(t, t.stateNode.containerInfo);
        break;
      case 10:
        rn(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), Wr(t), null);
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null) return (hn(t), (t.flags |= 128), null);
          n = Qn(e, t, a, !1);
          var l = t.child.childLanes;
          return n || (a & l) !== 0
            ? Am(e, t, a)
            : (hn(t), (e = Ka(e, t, a)), e !== null ? e.sibling : null);
        }
        hn(t);
        break;
      case 19:
        if (t.flags & 128) return Tc(e, t, a);
        if (
          ((l = (e.flags & 128) !== 0),
          (n = (a & t.childLanes) !== 0),
          n || (Qn(e, t, a, !1), (n = (a & t.childLanes) !== 0)),
          l)
        ) {
          if (n) return Tc(e, t, a);
          t.flags |= 128;
        }
        if (
          ((l = t.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          Ri(t, vt.current),
          n)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), Sm(e, t, a, t.pendingProps));
      case 24:
        rn(t, tt, e.memoizedState.cache);
    }
    return Ka(e, t, a);
  }
  function Om(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) nt = !0;
      else {
        if (!Ec(e, a) && (t.flags & 128) === 0) return ((nt = !1), Oy(e, t, a));
        nt = (e.flags & 131072) !== 0;
      }
    else ((nt = !1), me && (t.flags & 1048576) !== 0 && cd(t, Ei, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (((e = Fn(t.elementType)), (t.type = e), typeof e == "function"))
            Mr(e)
              ? ((n = Pn(e, n)), (t.tag = 1), (t = Em(null, t, e, n, a)))
              : ((t.tag = 0), (t = bc(null, t, e, n, a)));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === R) {
                ((t.tag = 11), (t = bm(null, t, e, n, a)));
                break e;
              } else if (l === se) {
                ((t.tag = 14), (t = xm(null, t, e, n, a)));
                break e;
              } else if (l === Se) {
                ((t.tag = 10), (t.type = e), (t = km(null, t, a)));
                break e;
              }
            }
            throw ((t = Q(e) || e), Error(f(306, t, "")));
          }
        }
        return t;
      case 0:
        return bc(e, t, t.type, t.pendingProps, a);
      case 1:
        return ((n = t.type), (l = Pn(n, t.pendingProps)), Em(e, t, n, l, a));
      case 3:
        e: {
          if ((Dn(t, t.stateNode.containerInfo), e === null))
            throw Error(f(387));
          n = t.pendingProps;
          var i = t.memoizedState;
          ((l = i.element), Kr(e, t), Di(t, n, null, a));
          var r = t.memoizedState;
          if (
            ((n = r.cache),
            rn(t, tt, n),
            n !== i.cache && Lr(t, [tt], a, !0),
            Mi(),
            (n = r.element),
            i.isDehydrated)
          )
            if (
              ((i = { element: n, isDehydrated: !1, cache: r.cache }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              t = Cm(e, t, n, a);
              break e;
            } else if (n !== l) {
              ((l = aa(Error(f(424)), t)), Ci(l), (t = Cm(e, t, n, a)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  De = sa(e.firstChild),
                  ut = t,
                  me = !0,
                  on = null,
                  ia = !0,
                  a = Sd(t, null, n, a),
                  t.child = a;
                a;
              )
                ((a.flags = (a.flags & -3) | 134221824), (a = a.sibling));
          else {
            if ((Vn(), n === l)) {
              t = Ka(e, t, a);
              break e;
            }
            st(e, t, n, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          Dl(e, t),
          e === null
            ? (a = ng(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = a)
              : me || (t.stateNode = Uh(t.type, t.pendingProps, va.current, t))
            : (t.memoizedState = ng(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          oi(t),
          e === null &&
            me &&
            ((n = t.stateNode = Ph(t.type, t.pendingProps, va.current)),
            (ut = t),
            (ia = !0),
            (l = De),
            jn(t.type) ? ((Su = l), (De = sa(n.firstChild))) : (De = l)),
          st(e, t, t.pendingProps.children, a),
          Dl(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            me &&
            ((l = n = De) &&
              ((n = Ev(n, t.type, t.pendingProps, ia)),
              n !== null
                ? ((t.stateNode = n),
                  (ut = t),
                  (De = sa(n.firstChild)),
                  (ia = !1),
                  (l = !0))
                : (l = !1)),
            l || sn(t)),
          oi(t),
          (l = t.type),
          (i = t.pendingProps),
          (r = e !== null ? e.memoizedProps : null),
          (n = i.children),
          mu(l, i) ? (n = null) : r !== null && mu(l, r) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((l = ec(e, t, wy, null, null, a)), ($l._currentValue = l)),
          Dl(e, t),
          st(e, t, n, a),
          t.child
        );
      case 6:
        return (
          e === null &&
            me &&
            ((e = a = De) &&
              ((a = Cv(a, t.pendingProps, ia)),
              a !== null
                ? ((t.stateNode = a), (ut = t), (De = null), (e = !0))
                : (e = !1)),
            e || sn(t)),
          null
        );
      case 13:
        return Am(e, t, a);
      case 4:
        return (
          Dn(t, t.stateNode.containerInfo),
          (n = t.pendingProps),
          e === null ? (t.child = Wn(t, null, n, a)) : st(e, t, n, a),
          t.child
        );
      case 11:
        return bm(e, t, t.type, t.pendingProps, a);
      case 7:
        return ((n = t.pendingProps), Dl(e, t), st(e, t, n, a), t.child);
      case 8:
        return (st(e, t, t.pendingProps.children, a), t.child);
      case 12:
        return (st(e, t, t.pendingProps.children, a), t.child);
      case 10:
        return km(e, t, a);
      case 9:
        return (
          (l = t.type._context),
          (n = t.pendingProps.children),
          Kn(t),
          (l = pt(l)),
          (n = n(l)),
          (t.flags |= 1),
          st(e, t, n, a),
          t.child
        );
      case 14:
        return xm(e, t, t.type, t.pendingProps, a);
      case 15:
        return wm(e, t, t.type, t.pendingProps, a);
      case 19:
        return Tc(e, t, a);
      case 31:
        return _y(e, t, a);
      case 22:
        return Sm(e, t, a, t.pendingProps);
      case 24:
        return (
          Kn(t),
          (n = pt(tt)),
          e === null
            ? ((l = Vr()),
              l === null &&
                ((l = Me),
                (i = Yr()),
                (l.pooledCache = i),
                i.refCount++,
                i !== null && (l.pooledCacheLanes |= a),
                (l = i)),
              (t.memoizedState = { parent: n, cache: l }),
              Qr(t),
              rn(t, tt, l))
            : ((e.lanes & a) !== 0 && (Kr(e, t), Di(t, null, null, a), Mi()),
              (l = e.memoizedState),
              (i = t.memoizedState),
              l.parent !== n
                ? ((l = { parent: n, cache: n }),
                  (t.memoizedState = l),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = l),
                  rn(t, tt, n))
                : ((n = i.cache),
                  rn(t, tt, n),
                  n !== l.cache && Lr(t, [tt], a, !0))),
          st(e, t, t.pendingProps.children, a),
          t.child
        );
      case 30:
        return (
          t.stateNode === null &&
            (t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
          (n = t.pendingProps),
          n.name != null && n.name !== "auto"
            ? (t.flags |= e === null ? 18882560 : 18874368)
            : me && Lo(t),
          e !== null && e.memoizedProps.name !== n.name
            ? (t.flags |= 4194816)
            : Dl(e, t),
          st(e, t, n.children, a),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(f(156, t.tag));
  }
  function Za(e) {
    e.flags |= 4;
  }
  function Cc(e, t, a, n, l) {
    var i;
    if (
      ((i = (e.mode & 32) !== 0) &&
        (i =
          a === null
            ? sg(t, n)
            : sg(t, n) && (n.src !== a.src || n.srcSet !== a.srcSet)),
      i)
    ) {
      if (((e.flags |= 16777216), (l & 335544128) === l))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (mh()) e.flags |= 8192;
        else throw ((In = Zo), Xr);
    } else e.flags &= -16777217;
  }
  function Mm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !rg(t)))
      if (mh()) e.flags |= 8192;
      else throw ((In = Zo), Xr);
  }
  function ds(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? sf() : 536870912), (e.lanes |= t), (ql |= t)));
  }
  function Li(e, t) {
    if (!me)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = e.tail, n = null; a !== null;)
            (a.alternate !== null && (n = a), (a = a.sibling));
          n === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (n.sibling = null);
          break;
        default:
          for (t = e.tail, a = null; t !== null;)
            (t.alternate !== null && (a = t), (t = t.sibling));
          a === null ? (e.tail = null) : (a.sibling = null);
      }
  }
  function Re(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      a = 0,
      n = 0;
    if (t)
      for (var l = e.child; l !== null;)
        ((a |= l.lanes | l.childLanes),
          (n |= l.subtreeFlags & 1206910976),
          (n |= l.flags & 1206910976),
          (l.return = e),
          (l = l.sibling));
    else
      for (l = e.child; l !== null;)
        ((a |= l.lanes | l.childLanes),
          (n |= l.subtreeFlags),
          (n |= l.flags),
          (l.return = e),
          (l = l.sibling));
    return ((e.subtreeFlags |= n), (e.childLanes = a), t);
  }
  function My(e, t, a) {
    var n = t.pendingProps;
    switch ((Ur(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Re(t), null);
      case 1:
        return (Re(t), null);
      case 3:
        return (
          (a = t.stateNode),
          (n = null),
          e !== null && (n = e.memoizedState.cache),
          t.memoizedState.cache !== n && (t.flags |= 2048),
          Va(tt),
          Gt(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (Cl(t)
              ? Za(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Br())),
          Re(t),
          null
        );
      case 26:
        var l = t.type,
          i = t.memoizedState;
        return (
          e === null
            ? (Za(t),
              i !== null ? (Re(t), Mm(t, i)) : (Re(t), Cc(t, l, null, n, a)))
            : i
              ? i !== e.memoizedState
                ? (Za(t), Re(t), Mm(t, i))
                : (Re(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== n && Za(t),
                Re(t),
                Cc(t, l, e, n, a)),
          null
        );
      case 27:
        if (
          (cl(t),
          (a = va.current),
          (l = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== n && Za(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(f(166));
            return (Re(t), (t.subtreeFlags &= -33554433), null);
          }
          ((e = $e.current),
            Cl(t) ? fd(t) : ((e = Ph(l, n, a)), (t.stateNode = e), Za(t)));
        }
        return (Re(t), (t.subtreeFlags &= -33554433), null);
      case 5:
        if ((cl(t), (l = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== n && Za(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(f(166));
            return (Re(t), (t.subtreeFlags &= -33554433), null);
          }
          if (((i = $e.current), Cl(t))) fd(t);
          else {
            var r = Wi(va.current);
            switch (i) {
              case 1:
                i = r.createElementNS("http://www.w3.org/2000/svg", l);
                break;
              case 2:
                i = r.createElementNS("http://www.w3.org/1998/Math/MathML", l);
                break;
              default:
                switch (l) {
                  case "svg":
                    i = r.createElementNS("http://www.w3.org/2000/svg", l);
                    break;
                  case "math":
                    i = r.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l,
                    );
                    break;
                  case "script":
                    ((i = r.createElement("div")),
                      (i.innerHTML = "<script><\/script>"),
                      (i = i.removeChild(i.firstChild)));
                    break;
                  case "select":
                    ((i =
                      typeof n.is == "string"
                        ? r.createElement("select", { is: n.is })
                        : r.createElement("select")),
                      n.multiple
                        ? (i.multiple = !0)
                        : n.size && (i.size = n.size));
                    break;
                  default:
                    i =
                      typeof n.is == "string"
                        ? r.createElement(l, { is: n.is })
                        : r.createElement(l);
                }
            }
            ((i[gt] = t), (i[Dt] = n));
            e: for (r = t.child; r !== null;) {
              if (r.tag === 5 || r.tag === 6) i.appendChild(r.stateNode);
              else if (r.tag !== 4 && r.tag !== 27 && r.child !== null) {
                ((r.child.return = r), (r = r.child));
                continue;
              }
              if (r === t) break e;
              for (; r.sibling === null;) {
                if (r.return === null || r.return === t) break e;
                r = r.return;
              }
              ((r.sibling.return = r.return), (r = r.sibling));
            }
            t.stateNode = i;
            e: switch ((xt(i, l, n), l)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
            n && Za(t);
          }
        }
        return (
          Re(t),
          (t.subtreeFlags &= -33554433),
          Cc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, a),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== n && Za(t);
        else {
          if (typeof n != "string" && t.stateNode === null) throw Error(f(166));
          if (((e = va.current), Cl(t))) {
            if (
              ((e = t.stateNode),
              (a = t.memoizedProps),
              (n = null),
              (l = ut),
              l !== null)
            )
              switch (l.tag) {
                case 27:
                case 5:
                  n = l.memoizedProps;
              }
            ((e[gt] = t),
              (e = !!(
                e.nodeValue === a ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                Oh(e.nodeValue, a)
              )),
              e || sn(t, !0));
          } else
            ((e = Wi(e).createTextNode(n)), (e[gt] = t), (t.stateNode = e));
        }
        return (Re(t), null);
      case 31:
        if (((a = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((n = Cl(t)), a !== null)) {
            if (e === null) {
              if (!n) throw Error(f(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(f(557));
              e[gt] = t;
            } else
              (Vn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Re(t), (e = !1));
          } else
            ((a = Br()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = a),
              (e = !0));
          if (!e) return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
          if ((t.flags & 128) !== 0) throw Error(f(558));
        }
        return (Re(t), null);
      case 13:
        if (
          ((n = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((l = Cl(t)), n !== null && n.dehydrated !== null)) {
            if (e === null) {
              if (!l) throw Error(f(318));
              if (
                ((l = t.memoizedState),
                (l = l !== null ? l.dehydrated : null),
                !l)
              )
                throw Error(f(317));
              l[gt] = t;
            } else
              (Vn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Re(t), (l = !1));
          } else
            ((l = Br()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = l),
              (l = !0));
          if (!l) return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
        }
        return (
          Qt(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = a), t)
            : ((a = n !== null),
              (e = e !== null && e.memoizedState !== null),
              a &&
                ((n = t.child),
                (l = null),
                n.alternate !== null &&
                  n.alternate.memoizedState !== null &&
                  n.alternate.memoizedState.cachePool !== null &&
                  (l = n.alternate.memoizedState.cachePool.pool),
                (i = null),
                n.memoizedState !== null &&
                  n.memoizedState.cachePool !== null &&
                  (i = n.memoizedState.cachePool.pool),
                i !== l && (n.flags |= 2048)),
              a !== e && a && (t.child.flags |= 8192),
              ds(t, t.updateQueue),
              Re(t),
              null)
        );
      case 4:
        return (
          Gt(),
          e === null && ru(t.stateNode.containerInfo),
          (t.flags |= 67108864),
          Re(t),
          null
        );
      case 10:
        return (Va(t.type), Re(t), null);
      case 19:
        if (($r(t), (n = t.memoizedState), n === null)) return (Re(t), null);
        if (((l = (t.flags & 128) !== 0), (i = n.rendering), i === null))
          if (l) Li(n, !1);
          else {
            if (Qe !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((i = Wo(e)), i !== null)) {
                  for (
                    t.flags |= 128,
                      Li(n, !1),
                      e = i.updateQueue,
                      t.updateQueue = e,
                      ds(t, e),
                      t.subtreeFlags = 0,
                      e = a,
                      a = t.child;
                    a !== null;
                  )
                    (od(a, e), (a = a.sibling));
                  return (
                    Ri(t, (vt.current & 1) | 2),
                    me && Ya(t, n.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            n.tail !== null &&
              Nt() > Ns &&
              ((t.flags |= 128), (l = !0), Li(n, !1), (t.lanes = 4194304));
          }
        else {
          if (!l)
            if (((e = Wo(i)), e !== null)) {
              if (
                ((t.flags |= 128),
                (l = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                ds(t, e),
                Li(n, !0),
                n.tail === null &&
                  n.tailMode !== "collapsed" &&
                  n.tailMode !== "visible" &&
                  !i.alternate &&
                  !me)
              )
                return (Re(t), null);
            } else
              2 * Nt() - n.renderingStartTime > Ns &&
                a !== 536870912 &&
                ((t.flags |= 128), (l = !0), Li(n, !1), (t.lanes = 4194304));
          n.isBackwards
            ? ((i.sibling = t.child), (t.child = i))
            : ((e = n.last),
              e !== null ? (e.sibling = i) : (t.child = i),
              (n.last = i));
        }
        if (n.tail !== null) {
          e = n.tail;
          e: {
            for (a = e; a !== null;) {
              if (a.alternate !== null) {
                a = !1;
                break e;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return (
            (n.rendering = e),
            (n.tail = e.sibling),
            (n.renderingStartTime = Nt()),
            (e.sibling = null),
            (i = vt.current),
            (i = l ? (i & 1) | 2 : i & 1),
            n.tailMode === "visible" || n.tailMode === "collapsed" || !a || me
              ? Ri(t, i)
              : ((a = i), Ce(yt, t), Ce(vt, a), jt === null && (jt = t)),
            me && Ya(t, n.treeForkCount),
            e
          );
        }
        return (Re(t), null);
      case 22:
      case 23:
        return (
          Qt(t),
          Ir(),
          (n = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== n && (t.flags |= 8192)
            : n && (t.flags |= 8192),
          n
            ? (a & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Re(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Re(t),
          (a = t.updateQueue),
          a !== null && ds(t, a.retryQueue),
          (a = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          (n = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          n !== a && (t.flags |= 2048),
          e !== null && Ye(Jn),
          null
        );
      case 24:
        return (
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          Va(tt),
          Re(t),
          null
        );
      case 25:
        return null;
      case 30:
        return ((t.flags |= 33554432), Re(t), null);
    }
    throw Error(f(156, t.tag));
  }
  function Dy(e, t) {
    switch ((Ur(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Va(tt),
          Gt(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (cl(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((Qt(t), t.alternate === null)) throw Error(f(340));
          Vn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (Qt(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(f(340));
          Vn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (
          $r(t),
          (e = t.flags),
          e & 65536
            ? ((t.flags = (e & -65537) | 128),
              (e = t.memoizedState),
              e !== null && ((e.rendering = null), (e.tail = null)),
              (t.flags |= 4),
              t)
            : null
        );
      case 4:
        return (Gt(), null);
      case 10:
        return (Va(t.type), null);
      case 22:
      case 23:
        return (
          Qt(t),
          Ir(),
          e !== null && Ye(Jn),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (Va(tt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Dm(e, t) {
    switch ((Ur(t), t.tag)) {
      case 3:
        (Va(tt), Gt());
        break;
      case 26:
      case 27:
      case 5:
        cl(t);
        break;
      case 4:
        Gt();
        break;
      case 31:
        t.memoizedState !== null && Qt(t);
        break;
      case 13:
        Qt(t);
        break;
      case 19:
        $r(t);
        break;
      case 10:
        Va(t.type);
        break;
      case 22:
      case 23:
        (Qt(t), Ir(), e !== null && Ye(Jn));
        break;
      case 24:
        Va(tt);
    }
  }
  function Yi(e, t) {
    try {
      var a = t.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var l = n.next;
        a = l;
        do {
          if ((a.tag & e) === e) {
            n = void 0;
            var i = a.create,
              r = a.inst;
            ((n = i()), (r.destroy = n));
          }
          a = a.next;
        } while (a !== l);
      }
    } catch (d) {
      ze(t, t.return, d);
    }
  }
  function pn(e, t, a) {
    try {
      var n = t.updateQueue,
        l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            var r = n.inst,
              d = r.destroy;
            if (d !== void 0) {
              ((r.destroy = void 0), (l = t));
              var g = a,
                j = d;
              try {
                j();
              } catch (A) {
                ze(l, g, A);
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (A) {
      ze(t, t.return, A);
    }
  }
  function Rm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Nd(t, a);
      } catch (n) {
        ze(e, e.return, n);
      }
    }
  }
  function Um(e, t, a) {
    ((a.props = Pn(e.type, e.memoizedProps)), (a.state = e.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (n) {
      ze(e, t, n);
    }
  }
  function ja(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            var l = e.stateNode,
              i = Ba(e.memoizedProps, l);
            ((l.ref === null || l.ref.name !== i) && (l.ref = Vh(i)),
              (n = l.ref));
            break;
          case 7:
            if (e.stateNode === null) {
              var r = new It(e);
              (m(e.child, !1, Nv, r, void 0, void 0), (e.stateNode = r));
            }
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof a == "function" ? (e.refCleanup = a(n)) : (a.current = n);
      }
    } catch (d) {
      ze(e, t, d);
    }
  }
  function bt(e, t) {
    var a = e.ref,
      n = e.refCleanup;
    if (a !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (l) {
          ze(e, t, l);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (l) {
          ze(e, t, l);
        }
      else a.current = null;
  }
  function ms(e, t) {
    if (
      (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
      e.alternate === null &&
      t !== null
    )
      for (var a = 0; a < t.length; a++) Fh(e.stateNode, t[a]);
  }
  function Hm(e) {
    for (
      var t = e.return;
      t !== null && (zc(t) && Fh(e.stateNode, t.stateNode), !Ac(t));
    )
      t = t.return;
  }
  function Gi(e) {
    for (
      var t = e.return;
      t !== null && (zc(t) && Tv(e.stateNode, t.stateNode), !Ac(t));
    )
      t = t.return;
  }
  function Ac(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function zc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function _c(e) {
    var t = e.type,
      a = e.memoizedProps,
      n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && n.focus();
          break e;
        case "img":
          a.src ? (n.src = a.src) : a.srcSet && (n.srcset = a.srcSet);
      }
    } catch (l) {
      ze(e, e.return, l);
    }
  }
  function kc(e, t, a) {
    try {
      var n = e.stateNode;
      (ov(n, e.type, a, t), (n[Dt] = t));
    } catch (l) {
      ze(e, e.return, l);
    }
  }
  function Bm(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && jn(e.type)) ||
      e.tag === 4
    );
  }
  function Oc(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || Bm(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && jn(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Mc(e, t, a, n) {
    var l = e.tag;
    if (l === 5 || l === 6)
      ((l = e.stateNode),
        t
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(l, t)
          : ((t =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            t.appendChild(l),
            (a = a._reactRootContainer),
            a != null || t.onclick !== null || (t.onclick = xa)),
        ms(e, n),
        (we = !0));
    else if (
      l !== 4 &&
      (l === 27 &&
        (ms(e, n), (n = null), jn(e.type) && ((a = e.stateNode), (t = null))),
      (e = e.child),
      e !== null)
    )
      for (Mc(e, t, a, n), e = e.sibling; e !== null;)
        (Mc(e, t, a, n), (e = e.sibling));
  }
  function hs(e, t, a, n) {
    var l = e.tag;
    if (l === 5 || l === 6)
      ((l = e.stateNode),
        t ? a.insertBefore(l, t) : a.appendChild(l),
        ms(e, n),
        (we = !0));
    else if (
      l !== 4 &&
      (l === 27 && (ms(e, n), (n = null), jn(e.type) && (a = e.stateNode)),
      (e = e.child),
      e !== null)
    )
      for (hs(e, t, a, n), e = e.sibling; e !== null;)
        (hs(e, t, a, n), (e = e.sibling));
  }
  function qm(e) {
    var t = e.stateNode,
      a = e.memoizedProps;
    try {
      for (var n = e.type, l = t.attributes; l.length;)
        t.removeAttributeNode(l[0]);
      (xt(t, n, a), (t[gt] = e), (t[Dt] = a));
    } catch (i) {
      ze(e, e.return, i);
    }
  }
  var gs = !1,
    Kt = null;
  function Lm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (gs = !0);
  }
  var Na = null;
  function Ym() {
    var e = Na;
    return ((Na = null), e);
  }
  var Ut = 0;
  function Rl(e, t, a, n, l) {
    return ((Ut = 0), Gm(e.child, t, a, n, l));
  }
  function Gm(e, t, a, n, l) {
    for (var i = !1; e !== null;) {
      if (e.tag === 5) {
        var r = e.stateNode;
        if (n !== null) {
          var d = pu(r);
          (n.push(d), d.view && (i = !0));
        } else i || (pu(r).view && (i = !0));
        ((gs = !0), Yh(r, Ut === 0 ? t : t + "_" + Ut, a), Ut++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && l) || (Gm(e.child, t, a, n, l) && (i = !0)));
      e = e.sibling;
    }
    return i;
  }
  function Ta(e, t) {
    for (; e !== null;)
      (e.tag === 5
        ? Gh(e.stateNode, e.memoizedProps)
        : (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && t) || Ta(e.child, t)),
        (e = e.sibling));
  }
  function ps(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null;) {
        if (
          (e.tag !== 22 || e.memoizedState === null) &&
          (ps(e),
          e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)
        ) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto") throw Error(f(544));
          var a = t.name;
          ((t = qa(t.default, t.share)),
            t !== "none" && (Rl(e, a, t, null, !1) || Ta(e.child, !1)));
        }
        e = e.sibling;
      }
  }
  function Dc(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode,
        n = e.memoizedProps,
        l = Ba(n, a),
        i = qa(n.default, a.paired ? n.share : n.enter);
      i !== "none"
        ? Rl(e, l, i, null, !1)
          ? (ps(e), a.paired || t || Vl(e, n.onEnter))
          : Ta(e.child, !1)
        : ps(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null;) (Dc(e, t), (e = e.sibling));
    else ps(e);
  }
  function Rc(e) {
    if (Kt !== null && Kt.size !== 0) {
      var t = Kt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null;) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var a = e.memoizedProps,
                n = a.name;
              if (n != null && n !== "auto") {
                var l = t.get(n);
                if (l !== void 0) {
                  var i = qa(a.default, a.share);
                  if (
                    (i !== "none" &&
                      (Rl(e, n, i, null, !1)
                        ? ((i = e.stateNode),
                          (l.paired = i),
                          (i.paired = l),
                          Vl(e, a.onShare))
                        : Ta(e.child, !1)),
                    t.delete(n),
                    t.size === 0)
                  )
                    break;
                }
              }
            }
            Rc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Uc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps,
        a = Ba(t, e.stateNode),
        n = Kt !== null ? Kt.get(a) : void 0,
        l = qa(t.default, n !== void 0 ? t.share : t.exit);
      (l !== "none" &&
        (Rl(e, a, l, null, !1)
          ? n !== void 0
            ? ((l = e.stateNode),
              (n.paired = l),
              (l.paired = n),
              Kt.delete(a),
              Vl(e, t.onShare))
            : Vl(e, t.onExit)
          : Ta(e.child, !1)),
        Kt !== null && Rc(e));
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null;) (Uc(e), (e = e.sibling));
    else Kt !== null && Rc(e);
  }
  function Vm(e) {
    for (e = e.child; e !== null;) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          a = Ba(t, e.stateNode);
        ((t = qa(t.default, t.update)),
          (e.flags &= -5),
          t !== "none" && Rl(e, a, t, (e.memoizedState = []), !1));
      } else (e.subtreeFlags & 33554432) !== 0 && Vm(e);
      e = e.sibling;
    }
  }
  function Hc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null;) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && ((t.paired = null), Ta(e.child, !1));
          }
          Hc(e);
        }
        e = e.sibling;
      }
  }
  function ys(e) {
    if (e.tag === 30) ((e.stateNode.paired = null), Ta(e.child, !1), Hc(e));
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null;) (ys(e), (e = e.sibling));
    else Hc(e);
  }
  function Xm(e) {
    for (e = e.child; e !== null;)
      (e.tag === 30
        ? Ta(e.child, !1)
        : (e.subtreeFlags & 33554432) !== 0 && Xm(e),
        (e = e.sibling));
  }
  function Bc(e, t, a, n, l, i, r) {
    for (var d = !1; t !== null;) {
      if (t.tag === 5) {
        var g = t.stateNode;
        if (i !== null && Ut < i.length) {
          var j = i[Ut],
            A = pu(g);
          (j.view || A.view) && (d = !0);
          var M;
          if ((M = (e.flags & 4) === 0))
            if (A.clip) M = !0;
            else {
              M = j.rect;
              var x = A.rect;
              M =
                M.y !== x.y ||
                M.x !== x.x ||
                M.height !== x.height ||
                M.width !== x.width;
            }
          (M && (e.flags |= 4),
            A.abs
              ? (A = !j.abs)
              : ((j = j.rect),
                (A = A.rect),
                (A = j.height !== A.height || j.width !== A.width)),
            A && (e.flags |= 32));
        } else e.flags |= 32;
        ((e.flags & 4) !== 0 && Yh(g, Ut === 0 ? a : a + "_" + Ut, l),
          (d && (e.flags & 4) !== 0) ||
            (Na === null && (Na = []),
            Na.push(g, Ut === 0 ? n : n + "_" + Ut, t.memoizedProps)),
          Ut++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          (t.tag === 30 && r
            ? (e.flags |= t.flags & 32)
            : Bc(e, t.child, a, n, l, i, r) && (d = !0));
      t = t.sibling;
    }
    return d;
  }
  function Qm(e, t) {
    for (e = e.child; e !== null;) {
      if (e.tag === 30) {
        var a = e.memoizedProps,
          n = e.stateNode,
          l = Ba(a, n),
          i = qa(a.default, a.update),
          r;
        ((r = e.memoizedState), (e.memoizedState = null), (n = e));
        var d = e.child;
        ((Ut = 0),
          (l = Bc(n, d, l, l, i, r, !1)),
          (e.flags & 4) !== 0 && l && Vl(e, a.onUpdate));
      } else (e.subtreeFlags & 33554432) !== 0 && Qm(e);
      e = e.sibling;
    }
  }
  var ft = !1,
    Te = !1,
    Ea = !1,
    qc = !1,
    Km = typeof WeakSet == "function" ? WeakSet : Set,
    dt = null,
    Ca = !1,
    Vi = !1,
    vs = !1,
    Lc = !1;
  function Ry(e, t, a) {
    if (((e = e.containerInfo), (fu = Pl), (e = If(e)), Er(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var l = n.getSelection && n.getSelection();
          if (l && l.rangeCount !== 0) {
            n = l.anchorNode;
            var i = l.anchorOffset,
              r = l.focusNode;
            l = l.focusOffset;
            try {
              (n.nodeType, r.nodeType);
            } catch {
              n = null;
              break e;
            }
            var d = 0,
              g = -1,
              j = -1,
              A = 0,
              M = 0,
              x = e,
              C = null;
            t: for (;;) {
              for (
                var G;
                x !== n || (i !== 0 && x.nodeType !== 3) || (g = d + i),
                  x !== r || (l !== 0 && x.nodeType !== 3) || (j = d + l),
                  x.nodeType === 3 && (d += x.nodeValue.length),
                  (G = x.firstChild) !== null;
              )
                ((C = x), (x = G));
              for (;;) {
                if (x === e) break t;
                if (
                  (C === n && ++A === i && (g = d),
                  C === r && ++M === l && (j = d),
                  (G = x.nextSibling) !== null)
                )
                  break;
                ((x = C), (C = x.parentNode));
              }
              x = G;
            }
            n = g === -1 || j === -1 ? null : { start: g, end: j };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      du = { focusedElem: e, selectionRange: n },
        Pl = !1,
        a = (a & 335544064) === a,
        dt = t,
        t = a ? 9270 : 1024;
      dt !== null;
    ) {
      if (((e = dt), a && ((n = e.deletions), n !== null)))
        for (i = 0; i < n.length; i++) a && Uc(n[i]);
      if (e.alternate === null && (e.flags & 2) !== 0) (a && Lm(e), bs(a));
      else {
        if (e.tag === 22) {
          if (((n = e.alternate), e.memoizedState !== null)) {
            (n !== null && n.memoizedState === null && a && Uc(n), bs(a));
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            (a && Lm(e), bs(a));
            continue;
          }
        }
        ((n = e.child),
          (e.subtreeFlags & t) !== 0 && n !== null
            ? ((n.return = e), (dt = n))
            : (a && Vm(e), bs(a)));
      }
    }
    Kt = null;
  }
  function bs(e) {
    for (; dt !== null;) {
      var t = dt,
        a = e,
        n = t.alternate,
        l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((l & 1024) !== 0 && n !== null) {
            ((a = void 0), (l = n.memoizedProps), (n = n.memoizedState));
            var i = t.stateNode;
            try {
              var r = Pn(t.type, l);
              ((a = i.getSnapshotBeforeUpdate(r, n)),
                (i.__reactInternalSnapshotBeforeUpdate = a));
            } catch (d) {
              ze(t, t.return, d);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (((n = t.stateNode.containerInfo), (a = n.nodeType), a === 9))
              bu(n);
            else if (a === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  bu(n);
                  break;
                default:
                  n.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          a &&
            n !== null &&
            ((a = Ba(n.memoizedProps, n.stateNode)),
            (l = t.memoizedProps),
            (l = qa(l.default, l.update)),
            l !== "none" && Rl(n, a, l, (n.memoizedState = []), !0));
          break;
        default:
          if ((l & 1024) !== 0) throw Error(f(163));
      }
      if (((n = t.sibling), n !== null)) {
        ((n.return = t.return), (dt = n));
        break;
      }
      dt = t.return;
    }
  }
  function Zm(e, t, a) {
    var n = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (Aa(e, a), n & 4 && Yi(5, a));
        break;
      case 1:
        if ((Aa(e, a), n & 4))
          if (((e = a.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (r) {
              ze(a, a.return, r);
            }
          else {
            var l = Pn(a.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(l, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (r) {
              ze(a, a.return, r);
            }
          }
        (n & 64 && Rm(a), n & 512 && ja(a, a.return));
        break;
      case 3:
        if ((Aa(e, a), n & 64 && ((e = a.updateQueue), e !== null))) {
          if (((t = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            Nd(e, t);
          } catch (r) {
            ze(a, a.return, r);
          }
        }
        break;
      case 27:
        t === null && n & 4 && qm(a);
      case 26:
      case 5:
        (Aa(e, a), t === null && n & 4 && _c(a), n & 512 && ja(a, a.return));
        break;
      case 12:
        Aa(e, a);
        break;
      case 31:
        (Aa(e, a), n & 4 && Wm(e, a));
        break;
      case 13:
        (Aa(e, a),
          n & 4 && $m(e, a),
          n & 64 &&
            ((e = a.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((a = Zy.bind(null, a)), Av(e, a)))));
        break;
      case 22:
        if (((n = a.memoizedState !== null || ft), !n)) {
          var i = (t !== null && t.memoizedState !== null) || Te;
          ((t = ft),
            (l = Te),
            (ft = n),
            (Te = i) && !l
              ? ((n = 2),
                (a.subtreeFlags & 8772) !== 0 && (n |= 1),
                ga(e, a, n))
              : Aa(e, a),
            (ft = t),
            (Te = l));
        }
        break;
      case 30:
        (Aa(e, a), n & 512 && ja(a, a.return));
        break;
      case 7:
        n & 512 && ja(a, a.return);
      default:
        Aa(e, a);
    }
  }
  function Yc(e, t) {
    for (e = e.child; e !== null;) (Jm(e, t), (e = e.sibling));
  }
  function Jm(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (t) {
            var n = a.style;
            typeof n.setProperty == "function"
              ? n.setProperty("display", "none", "important")
              : (n.display = "none");
          } else {
            var l = e.stateNode,
              i = e.memoizedProps.style,
              r = i != null && i.hasOwnProperty("display") ? i.display : null;
            l.style.display =
              r == null || typeof r == "boolean" ? "" : ("" + r).trim();
          }
        } catch (g) {
          ze(e, e.return, g);
        }
        Gc(e, t);
        break;
      case 6:
        try {
          ((e.stateNode.nodeValue = t ? "" : e.memoizedProps), (we = !0));
        } catch (g) {
          ze(e, e.return, g);
        }
        break;
      case 18:
        try {
          var d = e.stateNode;
          t ? Lh(d, !0) : Lh(e.stateNode, !1);
        } catch (g) {
          ze(e, e.return, g);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Yc(e, t);
        break;
      default:
        Yc(e, t);
    }
  }
  function Gc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null;) {
        e: {
          var a = e,
            n = t;
          switch (a.tag) {
            case 4:
              Jm(a, n);
              break e;
            case 22:
              a.memoizedState === null && Gc(a, n);
              break e;
            default:
              Gc(a, n);
          }
        }
        e = e.sibling;
      }
  }
  function Fm(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Fm(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && No(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var qe = null,
    Ht = !1;
  function ma(e, t, a) {
    for (a = a.child; a !== null;) (Im(e, t, a), (a = a.sibling));
  }
  function Im(e, t, a) {
    if (ke && typeof ke.onCommitFiberUnmount == "function")
      try {
        ke.onCommitFiberUnmount(Ve, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (Te || bt(a, t),
          ma(e, t, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode &&
              !Te &&
              ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        (Te || bt(a, t), Gi(a));
        var n = qe,
          l = Ht;
        (jn(a.type) && ((qe = a.stateNode), (Ht = !1)),
          ma(e, t, a),
          eg(a.stateNode, a.type, a.memoizedProps),
          (qe = n),
          (Ht = l));
        break;
      case 5:
        (Te || bt(a, t), Gi(a));
      case 6:
        if (
          (a.tag === 6 && Gi(a),
          (n = qe),
          (l = Ht),
          (qe = null),
          ma(e, t, a),
          (qe = n),
          (Ht = l),
          qe !== null)
        )
          if (Ht)
            try {
              ((qe.nodeType === 9
                ? qe.body
                : qe.nodeName === "HTML"
                  ? qe.ownerDocument.body
                  : qe
              ).removeChild(a.stateNode),
                (we = !0));
            } catch (i) {
              ze(a, t, i);
            }
          else
            try {
              (qe.removeChild(a.stateNode), (we = !0));
            } catch (i) {
              ze(a, t, i);
            }
        break;
      case 18:
        qe !== null &&
          (Ht
            ? ((e = qe),
              qh(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                a.stateNode,
              ),
              ei(e))
            : qh(qe, a.stateNode));
        break;
      case 4:
        ((n = qe),
          (l = Ht),
          (qe = a.stateNode.containerInfo),
          (Ht = !0),
          ma(e, t, a),
          (qe = n),
          (Ht = l));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (pn(2, a, t), Te || pn(4, a, t), ma(e, t, a));
        break;
      case 1:
        (Te ||
          (bt(a, t),
          (n = a.stateNode),
          typeof n.componentWillUnmount == "function" && Um(a, t, n)),
          ma(e, t, a));
        break;
      case 21:
        ma(e, t, a);
        break;
      case 22:
        ((Te = (n = Te) || a.memoizedState !== null), ma(e, t, a), (Te = n));
        break;
      case 30:
        (bt(a, t), ma(e, t, a));
        break;
      case 7:
        (Te || bt(a, t), ma(e, t, a));
        break;
      default:
        ma(e, t, a);
    }
  }
  function Wm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        ei(e);
      } catch (a) {
        ze(t, t.return, a);
      }
    }
  }
  function $m(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        ei(e);
      } catch (a) {
        ze(t, t.return, a);
      }
  }
  function Uy(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new Km()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new Km()),
          t
        );
      default:
        throw Error(f(435, e.tag));
    }
  }
  function xs(e, t) {
    var a = Uy(e);
    t.forEach(function (n) {
      if (!a.has(n)) {
        a.add(n);
        var l = Jy.bind(null, e, n);
        n.then(l, l);
      }
    });
  }
  function At(e, t, a) {
    var n = t.deletions;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var i = n[l],
          r = e,
          d = t,
          g = d;
        e: for (; g !== null;) {
          switch (g.tag) {
            case 27:
              if (jn(g.type)) {
                ((qe = g.stateNode), (Ht = !1));
                break e;
              }
              break;
            case 5:
              ((qe = g.stateNode), (Ht = !1));
              break e;
            case 3:
            case 4:
              ((qe = g.stateNode.containerInfo), (Ht = !0));
              break e;
          }
          g = g.return;
        }
        if (qe === null) throw Error(f(160));
        (Im(r, d, i),
          (qe = null),
          (Ht = !1),
          (r = i.alternate),
          r !== null && (r.return = null),
          (i.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null;) (Pm(t, e, a), (t = t.sibling));
  }
  var ha = null;
  function Pm(e, t, a) {
    var n = e.alternate,
      l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          l & 4 &&
          ((n = e.updateQueue), (n = n !== null ? n.events : null), n !== null)
        )
          for (var i = 0; i < n.length; i++) {
            var r = n[i];
            r.ref.impl = r.nextImpl;
          }
        (At(t, e, a),
          zt(e),
          l & 4 && (pn(3, e, e.return), Yi(3, e), pn(5, e, e.return)));
        break;
      case 1:
        (At(t, e, a),
          zt(e),
          l & 512 && (Te || n === null || bt(n, n.return)),
          l & 64 &&
            ft &&
            ((e = e.updateQueue),
            e !== null &&
              ((t = e.callbacks),
              t !== null &&
                ((a = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = a === null ? t : a.concat(t))))));
        break;
      case 26:
        if (
          ((i = ha),
          At(t, e, a),
          zt(e),
          l & 512 && (Te || n === null || bt(n, n.return)),
          l & 4)
        )
          if (
            ((l = n !== null ? n.memoizedState : null),
            (a = e.memoizedState),
            n === null)
          )
            if (a === null)
              if (e.stateNode === null)
                if (ft)
                  e.stateNode = Uh(e.type, e.memoizedProps, t.containerInfo, e);
                else {
                  e: {
                    ((t = e.type),
                      (a = e.memoizedProps),
                      (l = i.ownerDocument || i));
                    t: switch (t) {
                      case "title":
                        ((n = l.getElementsByTagName("title")[0]),
                          (!n ||
                            n[gi] ||
                            n[gt] ||
                            n.namespaceURI === "http://www.w3.org/2000/svg" ||
                            n.hasAttribute("itemprop")) &&
                            ((n = l.createElement(t)),
                            l.head.insertBefore(
                              n,
                              l.querySelector("head > title"),
                            )),
                          xt(n, t, a),
                          (n[gt] = e),
                          ct(n),
                          (t = n));
                        break e;
                      case "link":
                        if (
                          (i = og("link", "href", l).get(t + (a.href || "")))
                        ) {
                          for (r = 0; r < i.length; r++)
                            if (
                              ((n = i[r]),
                              n.getAttribute("href") ===
                                (a.href == null || a.href === ""
                                  ? null
                                  : a.href) &&
                                n.getAttribute("rel") ===
                                  (a.rel == null ? null : a.rel) &&
                                n.getAttribute("title") ===
                                  (a.title == null ? null : a.title) &&
                                n.getAttribute("crossorigin") ===
                                  (a.crossOrigin == null
                                    ? null
                                    : a.crossOrigin))
                            ) {
                              i.splice(r, 1);
                              break t;
                            }
                        }
                        ((n = l.createElement(t)),
                          xt(n, t, a),
                          l.head.appendChild(n));
                        break;
                      case "meta":
                        if (
                          (i = og("meta", "content", l).get(
                            t + (a.content || ""),
                          ))
                        ) {
                          for (r = 0; r < i.length; r++)
                            if (
                              ((n = i[r]),
                              n.getAttribute("content") ===
                                (a.content == null ? null : "" + a.content) &&
                                n.getAttribute("name") ===
                                  (a.name == null ? null : a.name) &&
                                n.getAttribute("property") ===
                                  (a.property == null ? null : a.property) &&
                                n.getAttribute("http-equiv") ===
                                  (a.httpEquiv == null ? null : a.httpEquiv) &&
                                n.getAttribute("charset") ===
                                  (a.charSet == null ? null : a.charSet))
                            ) {
                              i.splice(r, 1);
                              break t;
                            }
                        }
                        ((n = l.createElement(t)),
                          xt(n, t, a),
                          l.head.appendChild(n));
                        break;
                      default:
                        throw Error(f(468, t));
                    }
                    ((n[gt] = e), ct(n), (t = n));
                  }
                  e.stateNode = t;
                }
              else ft || Eu(i, e.type, e.stateNode);
            else e.stateNode = ig(i, a, e.memoizedProps);
          else
            l !== a
              ? (l === null
                  ? ((t = n.stateNode),
                    t === null || Te || t.parentNode.removeChild(t))
                  : l.count--,
                a === null
                  ? ft || Eu(i, e.type, e.stateNode)
                  : ig(i, a, e.memoizedProps))
              : a === null &&
                e.stateNode !== null &&
                kc(e, e.memoizedProps, n.memoizedProps);
        break;
      case 27:
        (At(t, e, a),
          zt(e),
          l & 512 && (Te || n === null || bt(n, n.return)),
          n !== null && l & 4 && kc(e, e.memoizedProps, n.memoizedProps));
        break;
      case 5:
        if (
          ((i = Ea),
          (Ea = !1),
          At(t, e, a),
          (Ea = i),
          zt(e),
          l & 512 && (Te || n === null || bt(n, n.return)),
          e.flags & 32)
        ) {
          t = e.stateNode;
          try {
            (yl(t, ""), (we = !0));
          } catch (A) {
            ze(e, e.return, A);
          }
        }
        (l & 4 &&
          e.stateNode != null &&
          ((t = e.memoizedProps), kc(e, t, n !== null ? n.memoizedProps : t)),
          l & 1024 && (qc = !0));
        break;
      case 6:
        if ((At(t, e, a), zt(e), l & 4)) {
          if (e.stateNode === null) throw Error(f(162));
          ((t = e.memoizedProps), (a = e.stateNode));
          try {
            ((a.nodeValue = t), (we = !0));
          } catch (A) {
            ze(e, e.return, A);
          }
        }
        break;
      case 3:
        if (
          ((we = !1),
          (Rs = null),
          (i = ha),
          (ha = $i(t.containerInfo)),
          At(t, e, a),
          (ha = i),
          zt(e),
          l & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            ei(t.containerInfo);
          } catch (A) {
            ze(e, e.return, A);
          }
        (qc && ((qc = !1), eh(e)), (we = !1));
        break;
      case 4:
        ((l = Ea),
          (Ea = ft),
          (n = xf()),
          (i = ha),
          (ha = $i(e.stateNode.containerInfo)),
          At(t, e, a),
          zt(e),
          (ha = i),
          we && Vi && (vs = !0),
          (we = n),
          (Ea = l));
        break;
      case 12:
        (At(t, e, a), zt(e));
        break;
      case 31:
        (At(t, e, a),
          zt(e),
          l & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), xs(e, t))));
        break;
      case 13:
        (At(t, e, a),
          zt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (js = Nt()),
          l & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), xs(e, t))));
        break;
      case 22:
        ((i = e.memoizedState !== null),
          (r = n !== null && n.memoizedState !== null));
        var d = ft,
          g = Te,
          j = Ea;
        ((ft = d || i),
          (Ea = j || i),
          (Te = g || r),
          At(t, e, a),
          (Te = g),
          (Ea = j),
          (ft = d),
          zt(e),
          l & 8192 &&
            ((t = e.stateNode),
            (t._visibility = i ? t._visibility & -2 : t._visibility | 1),
            !i ||
              n === null ||
              r ||
              ft ||
              Te ||
              ((t = r || Te),
              (a = ft),
              (n = Te),
              (ft = i || ft),
              (Te = t),
              yn(e, 2),
              (ft = a),
              (Te = n)),
            (!i && Ea) || Yc(e, i)),
          l & 4 &&
            ((t = e.updateQueue),
            t !== null &&
              ((a = t.retryQueue),
              a !== null && ((t.retryQueue = null), xs(e, a)))));
        break;
      case 19:
        (At(t, e, a),
          zt(e),
          l & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), xs(e, t))));
        break;
      case 30:
        (l & 512 && (Te || n === null || bt(n, n.return)),
          (l = xf()),
          (i = Vi),
          (r = (a & 335544064) === a),
          (d = e.memoizedProps),
          (Vi = r && qa(d.default, d.update) !== "none"),
          At(t, e, a),
          zt(e),
          r && n !== null && we && (e.flags |= 4),
          (Vi = i),
          (we = l));
        break;
      case 21:
        break;
      case 7:
        (l & 512 && (Te || n === null || bt(n, n.return)),
          n && n.stateNode !== null && (n.stateNode._fragmentFiber = e));
      default:
        (At(t, e, a), zt(e));
    }
  }
  function zt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, n = e.return; n !== null;) {
          if (Bm(n)) {
            a = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var l = e.return; l !== null;) {
          if (zc(l)) {
            var i = l.stateNode;
            n === null ? (n = [i]) : n.push(i);
          }
          if (Ac(l)) break;
          l = l.return;
        }
        var r = n;
        if (a == null) throw Error(f(160));
        switch (a.tag) {
          case 27:
            var d = a.stateNode,
              g = Oc(e);
            hs(e, g, d, r);
            break;
          case 5:
            var j = a.stateNode;
            a.flags & 32 && (yl(j, ""), (a.flags &= -33));
            var A = Oc(e);
            hs(e, A, j, r);
            break;
          case 3:
          case 4:
            var M = a.stateNode.containerInfo,
              x = Oc(e);
            Mc(e, x, M, r);
            break;
          default:
            throw Error(f(161));
        }
      } catch (C) {
        ze(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function eh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (eh(t),
          t.tag === 5 &&
            t.flags & 1024 &&
            ((t = t.stateNode), (Pl = !0), t.reset(), (Pl = !1)),
          (e = e.sibling));
      }
  }
  function Ul(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null;) (th(t, e), (t = t.sibling));
    else Qm(t);
  }
  function th(e, t) {
    var a = e.alternate;
    if (a === null) Dc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (((Lc = Ca = !1), Ym(), Ul(t, e), !Ca && !vs)) {
            if (((e = Na), e !== null))
              for (var n = 0; n < e.length; n += 3) {
                a = e[n];
                var l = e[n + 1];
                (Gh(a, e[n + 2]),
                  (a = a.ownerDocument.documentElement),
                  a !== null &&
                    a.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + l + ")",
                      },
                    ));
              }
            ((e = t.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.documentElement
                  : e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === "" &&
                ((e.style.viewTransitionName = "none"),
                e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)",
                  },
                ),
                e.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition",
                  },
                )),
              (Lc = !0));
          }
          Na = null;
          break;
        case 5:
          Ul(t, e);
          break;
        case 4:
          ((n = Ca), (Ca = !1), Ul(t, e), Ca && (vs = !0), (Ca = n));
          break;
        case 22:
          e.memoizedState === null &&
            (a.memoizedState !== null ? Dc(e, !1) : Ul(t, e));
          break;
        case 30:
          ((n = Ca), (l = Ym()), (Ca = !1), Ul(t, e), Ca && (e.flags |= 4));
          var i = e.memoizedProps,
            r = e.stateNode;
          ((t = Ba(i, r)), (r = Ba(a.memoizedProps, r)));
          var d = qa(i.default, i.update);
          (d === "none"
            ? (t = !1)
            : ((i = a.memoizedState),
              (a.memoizedState = null),
              (a = e.child),
              (Ut = 0),
              (t = Bc(e, a, t, r, d, i, !0)),
              Ut !== (i === null ? 0 : i.length) && (e.flags |= 32)),
            (e.flags & 4) !== 0 && t
              ? (Vl(e, e.memoizedProps.onUpdate), (Na = l))
              : l !== null && (l.push.apply(l, Na), (Na = l)),
            (Ca = (e.flags & 32) !== 0 ? !0 : n));
          break;
        default:
          Ul(t, e);
      }
  }
  function Aa(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (Zm(e, t.alternate, t), (t = t.sibling));
  }
  function yn(e, t) {
    for (e = e.child; e !== null;) {
      var a = e,
        n = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (pn(4, a, a.return), yn(a, n));
          break;
        case 1:
          bt(a, a.return);
          var l = a.stateNode;
          (typeof l.componentWillUnmount == "function" && Um(a, a.return, l),
            yn(a, n));
          break;
        case 27:
          (n & 2) !== 0 && eg(a.stateNode, a.type, a.memoizedProps);
        case 5:
          (bt(a, a.return), (a.tag !== 5 && a.tag !== 27) || Gi(a), yn(a, n));
          break;
        case 6:
          Gi(a);
          break;
        case 26:
          (bt(a, a.return),
            (l = a.stateNode),
            a.memoizedState !== null ||
              l === null ||
              Te ||
              l.parentNode.removeChild(l),
            yn(a, n));
          break;
        case 22:
          a.memoizedState === null && yn(a, n);
          break;
        case 30:
          (bt(a, a.return), yn(a, n));
          break;
        case 7:
          bt(a, a.return);
        default:
          yn(a, n);
      }
      e = e.sibling;
    }
  }
  function ga(e, t, a) {
    for (
      a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child;
      t !== null;
    ) {
      var n = t.alternate,
        l = e,
        i = t,
        r = i.flags,
        d = (a & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (ga(l, i, a), Yi(4, i));
          break;
        case 1:
          if (
            (ga(l, i, a),
            (n = i),
            (l = n.stateNode),
            typeof l.componentDidMount == "function")
          )
            try {
              l.componentDidMount();
            } catch (A) {
              ze(n, n.return, A);
            }
          if (((n = i), (l = n.updateQueue), l !== null)) {
            var g = n.stateNode;
            try {
              var j = l.shared.hiddenCallbacks;
              if (j !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < j.length; l++)
                  jd(j[l], g);
            } catch (A) {
              ze(n, n.return, A);
            }
          }
          (d && r & 64 && Rm(i), ja(i, i.return));
          break;
        case 27:
          (a & 2) !== 0 && qm(i);
        case 5:
          ((i.tag !== 5 && i.tag !== 27) || Hm(i),
            ga(l, i, a),
            d && n === null && r & 4 && _c(i),
            ja(i, i.return));
          break;
        case 6:
          Hm(i);
          break;
        case 26:
          ((g = i.stateNode),
            i.memoizedState !== null ||
              g === null ||
              ft ||
              Eu($i(g.ownerDocument), i.type, g),
            ga(l, i, a),
            d && n === null && r & 4 && _c(i),
            ja(i, i.return));
          break;
        case 12:
          ga(l, i, a);
          break;
        case 31:
          (ga(l, i, a), d && r & 4 && Wm(l, i));
          break;
        case 13:
          (ga(l, i, a), d && r & 4 && $m(l, i));
          break;
        case 22:
          (i.memoizedState === null && ga(l, i, a), ja(i, i.return));
          break;
        case 30:
          (ga(l, i, a), ja(i, i.return));
          break;
        case 7:
          ja(i, i.return);
        default:
          ga(l, i, a);
      }
      t = t.sibling;
    }
  }
  function Vc(e, t) {
    var a = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (a = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== a && (e != null && e.refCount++, a != null && Ai(a)));
  }
  function Xc(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && Ai(e)));
  }
  function oa(e, t, a, n) {
    var l = (a & 335544064) === a;
    if (t.subtreeFlags & (l ? 10262 : 10256))
      for (t = t.child; t !== null;) (ah(e, t, a, n), (t = t.sibling));
    else l && Xm(t);
  }
  function ah(e, t, a, n) {
    var l = (a & 335544064) === a;
    l &&
      t.alternate === null &&
      t.return !== null &&
      t.return.alternate !== null &&
      ys(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (oa(e, t, a, n), i & 2048 && Yi(9, t));
        break;
      case 1:
        oa(e, t, a, n);
        break;
      case 3:
        (oa(e, t, a, n),
          l &&
            Lc &&
            ((e = e.containerInfo),
            (e =
              e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e),
            e.style.viewTransitionName === "root" &&
              (e.style.viewTransitionName = ""),
            (e = e.ownerDocument.documentElement),
            e !== null &&
              e.style.viewTransitionName === "none" &&
              (e.style.viewTransitionName = "")),
          i & 2048 &&
            ((i = null),
            t.alternate !== null && (i = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== i && (t.refCount++, i != null && Ai(i))));
        break;
      case 12:
        if (i & 2048) {
          (oa(e, t, a, n), (i = t.stateNode));
          try {
            var r = t.memoizedProps,
              d = r.id,
              g = r.onPostCommit;
            typeof g == "function" &&
              g(
                d,
                t.alternate === null ? "mount" : "update",
                i.passiveEffectDuration,
                -0,
              );
          } catch (j) {
            ze(t, t.return, j);
          }
        } else oa(e, t, a, n);
        break;
      case 31:
        oa(e, t, a, n);
        break;
      case 13:
        oa(e, t, a, n);
        break;
      case 23:
        break;
      case 22:
        ((r = t.stateNode),
          (d = t.alternate),
          t.memoizedState !== null
            ? (l && d !== null && d.memoizedState === null && ys(d),
              r._visibility & 2 ? oa(e, t, a, n) : Xi(e, t))
            : (l && d !== null && d.memoizedState !== null && ys(t),
              r._visibility & 2
                ? oa(e, t, a, n)
                : ((r._visibility |= 2),
                  Hl(e, t, a, n, (t.subtreeFlags & 10256) !== 0 || !1))),
          i & 2048 && Vc(d, t));
        break;
      case 24:
        (oa(e, t, a, n), i & 2048 && Xc(t.alternate, t));
        break;
      case 30:
        (l &&
          ((i = t.alternate), i !== null && (Ta(i.child, !0), Ta(t.child, !0))),
          oa(e, t, a, n));
        break;
      default:
        oa(e, t, a, n);
    }
  }
  function Hl(e, t, a, n, l) {
    for (
      l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var i = e,
        r = t,
        d = a,
        g = n,
        j = r.flags;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          (Hl(i, r, d, g, l), Yi(8, r));
          break;
        case 23:
          break;
        case 22:
          var A = r.stateNode;
          (r.memoizedState !== null
            ? A._visibility & 2
              ? Hl(i, r, d, g, l)
              : Xi(i, r)
            : ((A._visibility |= 2), Hl(i, r, d, g, l)),
            l && j & 2048 && Vc(r.alternate, r));
          break;
        case 24:
          (Hl(i, r, d, g, l), l && j & 2048 && Xc(r.alternate, r));
          break;
        default:
          Hl(i, r, d, g, l);
      }
      t = t.sibling;
    }
  }
  function Xi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var a = e,
          n = t,
          l = n.flags;
        switch (n.tag) {
          case 22:
            (Xi(a, n), l & 2048 && Vc(n.alternate, n));
            break;
          case 24:
            (Xi(a, n), l & 2048 && Xc(n.alternate, n));
            break;
          default:
            Xi(a, n);
        }
        t = t.sibling;
      }
  }
  var el = 8192;
  function tl(e, t, a) {
    if (e.subtreeFlags & el)
      for (e = e.child; e !== null;) (nh(e, t, a), (e = e.sibling));
  }
  function nh(e, t, a) {
    switch (e.tag) {
      case 26:
        (tl(e, t, a),
          e.flags & el &&
            (e.memoizedState !== null
              ? Gv(a, ha, e.memoizedState, e.memoizedProps)
              : ((e = e.stateNode), (t & 335544128) === t && ug(a, e))));
        break;
      case 5:
        (tl(e, t, a),
          e.flags & el &&
            ((e = e.stateNode), (t & 335544128) === t && ug(a, e)));
        break;
      case 3:
      case 4:
        var n = ha;
        ((ha = $i(e.stateNode.containerInfo)), tl(e, t, a), (ha = n));
        break;
      case 22:
        e.memoizedState === null &&
          ((n = e.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = el), (el = 16777216), tl(e, t, a), (el = n))
            : tl(e, t, a));
        break;
      case 30:
        if (
          (e.flags & el) !== 0 &&
          ((n = e.memoizedProps.name), n != null && n !== "auto")
        ) {
          var l = e.stateNode;
          ((l.paired = null), Kt === null && (Kt = new Map()), Kt.set(n, l));
        }
        tl(e, t, a);
        break;
      default:
        tl(e, t, a);
    }
  }
  function lh(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function Qi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          ((dt = n), oh(n, e));
        }
      lh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (ih(e), (e = e.sibling));
  }
  function ih(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Qi(e), e.flags & 2048 && pn(9, e, e.return));
        break;
      case 3:
        Qi(e);
        break;
      case 12:
        Qi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), ws(e))
          : Qi(e);
        break;
      default:
        Qi(e);
    }
  }
  function ws(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          ((dt = n), oh(n, e));
        }
      lh(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (pn(8, t, t.return), ws(t));
          break;
        case 22:
          ((a = t.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), ws(t)));
          break;
        default:
          ws(t);
      }
      e = e.sibling;
    }
  }
  function oh(e, t) {
    for (; dt !== null;) {
      var a = dt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          pn(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var n = a.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Ai(a.memoizedState.cache);
      }
      if (((n = a.child), n !== null)) ((n.return = a), (dt = n));
      else
        e: for (a = e; dt !== null;) {
          n = dt;
          var l = n.sibling,
            i = n.return;
          if ((Fm(n), n === a)) {
            dt = null;
            break e;
          }
          if (l !== null) {
            ((l.return = i), (dt = l));
            break e;
          }
          dt = i;
        }
    }
  }
  var Hy = {
      getCacheForType: function (e) {
        var t = pt(tt),
          a = t.data.get(e);
        return (a === void 0 && ((a = e()), t.data.set(e, a)), a);
      },
      cacheSignal: function () {
        return pt(tt).controller.signal;
      },
    },
    By = typeof WeakMap == "function" ? WeakMap : Map,
    Ne = 0,
    Me = null,
    he = null,
    pe = 0,
    Ae = 0,
    Zt = null,
    vn = !1,
    Bl = !1,
    Qc = !1,
    Ja = 0,
    Qe = 0,
    bn = 0,
    al = 0,
    Ss = 0,
    Jt = 0,
    ql = 0,
    Ki = null,
    Bt = null,
    Kc = !1,
    js = 0,
    sh = 0,
    Ns = 1 / 0,
    Ts = null,
    xn = null,
    Ge = 0,
    pa = null,
    nl = null,
    za = 0,
    Zc = 0,
    Jc = null,
    rh = null,
    Ll = null,
    Yl = null,
    Gl = null,
    Zi = 0,
    Es = null;
  function Ft() {
    return (Ne & 2) !== 0 && pe !== 0 ? pe & -pe : F.T !== null ? lu() : ff();
  }
  function ch() {
    if (Jt === 0)
      if ((pe & 536870912) === 0 || me) {
        var e = tn;
        ((tn <<= 1), (tn & 3932160) === 0 && (tn = 262144), (Jt = e));
      } else Jt = 536870912;
    return ((e = yt.current), e !== null && (e.flags |= 32), Jt);
  }
  function Vl(e, t) {
    if (t != null) {
      var a = e.stateNode,
        n = a.ref;
      (n === null && (n = a.ref = Vh(Ba(e.memoizedProps, a))),
        Yl === null && (Yl = []),
        Yl.push(t.bind(null, n)));
    }
  }
  function qt(e, t, a) {
    (((e === Me && (Ae === 2 || Ae === 9)) || e.cancelPendingCommit !== null) &&
      (Xl(e, 0), wn(e, pe, Jt, !1)),
      hi(e, a),
      ((Ne & 2) === 0 || e !== Me) &&
        (e === Me &&
          ((Ne & 2) === 0 && (al |= a), Qe === 4 && wn(e, pe, Jt, !1)),
        _a(e)));
  }
  function uh(e, t, a) {
    if ((Ne & 6) !== 0) throw Error(f(327));
    var n = (!a && (t & 127) === 0 && (t & e.expiredLanes) === 0) || mi(e, t),
      l = n ? Yy(e, t) : Ic(e, t, !0),
      i = n;
    do {
      if (l === 0) {
        Bl && !n && wn(e, t, 0, !1);
        break;
      } else {
        if (((a = e.current.alternate), i && !qy(a))) {
          ((l = Ic(e, t, !1)), (i = !1));
          continue;
        }
        if (l === 2) {
          if (((i = t), e.errorRecoveryDisabledLanes & i)) var r = 0;
          else
            ((r = e.pendingLanes & -536870913),
              (r = r !== 0 ? r : r & 536870912 ? 536870912 : 0));
          if (r !== 0) {
            t = r;
            e: {
              var d = e;
              l = Ki;
              var g = d.current.memoizedState.isDehydrated;
              if (
                (g && (Xl(d, r).flags |= 256),
                (r = Ic(d, r, !1)),
                r !== 2 && r !== 6)
              ) {
                if (Qc && !g) {
                  ((d.errorRecoveryDisabledLanes |= i), (al |= i), (l = 4));
                  break e;
                }
                ((i = Bt),
                  (Bt = l),
                  i !== null &&
                    (Bt === null ? (Bt = i) : Bt.push.apply(Bt, i)));
              }
              l = r;
            }
            if (((i = !1), l !== 2)) continue;
          }
        }
        if (l === 1) {
          (Xl(e, 0), wn(e, t, 0, !0));
          break;
        }
        e: {
          switch (((n = e), (i = l), i)) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t) break;
            case 6:
              wn(n, t, Jt, !vn);
              break e;
            case 2:
              Bt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((t & 62914560) === t && ((l = js + 300 - Nt()), 10 < l)) {
            if ((wn(n, t, Jt, !vn), So(n, 0, !0) !== 0)) break e;
            ((za = t),
              (n.timeoutHandle = gu(
                fh.bind(
                  null,
                  n,
                  a,
                  Bt,
                  Ts,
                  Kc,
                  t,
                  Jt,
                  al,
                  ql,
                  vn,
                  i,
                  "Throttled",
                  -0,
                  0,
                ),
                l,
              )));
            break e;
          }
          fh(n, a, Bt, Ts, Kc, t, Jt, al, ql, vn, i, null, -0, 0);
        }
      }
      break;
    } while (!0);
    _a(e);
  }
  function fh(e, t, a, n, l, i, r, d, g, j, A, M, x, C) {
    e.timeoutHandle = -1;
    var G = t.subtreeFlags,
      P = (i & 335544064) === i;
    if (
      ((M = null),
      (P || G & 8192 || (G & 16785408) === 16785408) &&
        ((M = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: xa,
        }),
        (Kt = null),
        nh(t, i, M),
        P &&
          ((G = M),
          (P = e.containerInfo),
          (P = (P.nodeType === 9 ? P : P.ownerDocument).__reactViewTransition),
          P != null &&
            (G.count++,
            (G.waitingForViewTransition = !0),
            (G = to.bind(G)),
            P.finished.then(G, G))),
        (G =
          (i & 62914560) === i
            ? js - Nt()
            : (i & 4194048) === i
              ? sh - Nt()
              : 0),
        (G = Vv(M, G)),
        G !== null))
    ) {
      ((za = i),
        (e.cancelPendingCommit = G(
          bh.bind(null, e, t, i, a, n, l, r, d, g, j, A, M, null, x, C),
        )),
        wn(e, i, r, !j));
      return;
    }
    bh(e, t, i, a, n, l, r, d, g, j, A, M);
  }
  function qy(e) {
    for (var t = e; ;) {
      var a = t.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        t.flags & 16384 &&
        ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var n = 0; n < a.length; n++) {
          var l = a[n],
            i = l.getSnapshot;
          l = l.value;
          try {
            if (!Xt(i(), l)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
        ((a.return = t), (t = a));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function wn(e, t, a, n) {
    ((t = of(e, t)),
      (t &= ~Ss),
      (t &= ~al),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      n && (e.warmLanes |= t),
      (n = e.expirationTimes));
    for (var l = t; 0 < l;) {
      var i = 31 - je(l),
        r = 1 << i;
      ((n[i] = -1), (l &= ~r));
    }
    a !== 0 && rf(e, a, t);
  }
  function Cs() {
    return (Ne & 6) === 0 ? (Ji(0), !1) : !0;
  }
  function Fc() {
    if (he !== null) {
      if (Ae === 0) var e = he.return;
      else ((e = he), (Ga = Xn = null), nc(e), (_l = null), (ki = 0), (e = he));
      for (; e !== null;) (Dm(e.alternate, e), (e = e.return));
      he = null;
    }
  }
  function Xl(e, t) {
    var a = e.timeoutHandle;
    return (
      a !== -1 && ((e.timeoutHandle = -1), cv(a)),
      (a = e.cancelPendingCommit),
      a !== null && ((e.cancelPendingCommit = null), a()),
      (za = 0),
      Fc(),
      (Me = e),
      (he = a = La(e.current, null)),
      (pe = t),
      (Ae = 0),
      (Zt = null),
      (vn = !1),
      (Bl = mi(e, t)),
      (Qc = !1),
      (ql = Jt = Ss = al = bn = Qe = 0),
      (Bt = Ki = null),
      (Kc = !1),
      (Ja = of(e, t)),
      Ro(),
      a
    );
  }
  function dh(e, t) {
    ((ce = null),
      (F.H = os),
      t === zl || t === Ko
        ? ((t = bd()), (Ae = 3))
        : t === Xr
          ? ((t = bd()), (Ae = 4))
          : (Ae =
              t === vc
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (Zt = t),
      he === null && ((Qe = 1), ss(e, aa(t, e.current))));
  }
  function mh() {
    var e = yt.current;
    return e === null
      ? !0
      : (pe & 4194048) === pe
        ? jt === null
        : (pe & 62914560) === pe || (pe & 536870912) !== 0
          ? e === jt
          : !1;
  }
  function hh() {
    var e = F.H;
    return ((F.H = os), e === null ? os : e);
  }
  function gh() {
    var e = F.A;
    return ((F.A = Hy), e);
  }
  function As() {
    ((Qe = 4),
      vn || ((pe & 4194048) !== pe && yt.current !== null) || (Bl = !0),
      ((bn & 134217727) === 0 && (al & 134217727) === 0) ||
        Me === null ||
        wn(Me, pe, Jt, !1));
  }
  function Ic(e, t, a) {
    var n = Ne;
    Ne |= 2;
    var l = hh(),
      i = gh();
    ((Me !== e || pe !== t) && ((Ts = null), Xl(e, t)), (t = !1));
    var r = Qe;
    e: do
      try {
        if (Ae !== 0 && he !== null) {
          var d = he,
            g = Zt;
          switch (Ae) {
            case 8:
              (Fc(), (r = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              yt.current === null && (t = !0);
              var j = Ae;
              if (((Ae = 0), (Zt = null), Ql(e, d, g, j), a && Bl)) {
                r = 0;
                break e;
              }
              break;
            default:
              ((j = Ae), (Ae = 0), (Zt = null), Ql(e, d, g, j));
          }
        }
        (Ly(), (r = Qe));
        break;
      } catch (A) {
        dh(e, A);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Ga = Xn = null),
      (Ne = n),
      (F.H = l),
      (F.A = i),
      he === null && ((Me = null), (pe = 0), Ro()),
      r
    );
  }
  function Ly() {
    for (; he !== null;) ph(he);
  }
  function Yy(e, t) {
    var a = Ne;
    Ne |= 2;
    var n = hh(),
      l = gh();
    Me !== e || pe !== t
      ? ((Ts = null), (Ns = Nt() + 500), Xl(e, t))
      : (Bl = mi(e, t));
    e: do
      try {
        if (Ae !== 0 && he !== null) {
          t = he;
          var i = Zt;
          t: switch (Ae) {
            case 1:
              ((Ae = 0), (Zt = null), Ql(e, t, i, 1));
              break;
            case 2:
            case 9:
              if (yd(i)) {
                ((Ae = 0), (Zt = null), yh(t));
                break;
              }
              ((t = function () {
                ((Ae !== 2 && Ae !== 9) || Me !== e || (Ae = 7), _a(e));
              }),
                i.then(t, t));
              break e;
            case 3:
              Ae = 7;
              break e;
            case 4:
              Ae = 5;
              break e;
            case 7:
              yd(i)
                ? ((Ae = 0), (Zt = null), yh(t))
                : ((Ae = 0), (Zt = null), Ql(e, t, i, 7));
              break;
            case 5:
              var r = null;
              switch (he.tag) {
                case 26:
                  r = he.memoizedState;
                case 5:
                case 27:
                  var d = he;
                  if (r ? rg(r) : d.stateNode.complete) {
                    ((Ae = 0), (Zt = null));
                    var g = d.sibling;
                    if (g !== null) he = g;
                    else {
                      var j = d.return;
                      j !== null ? ((he = j), zs(j)) : (he = null);
                    }
                    break t;
                  }
              }
              ((Ae = 0), (Zt = null), Ql(e, t, i, 5));
              break;
            case 6:
              ((Ae = 0), (Zt = null), Ql(e, t, i, 6));
              break;
            case 8:
              (Fc(), (Qe = 6));
              break e;
            default:
              throw Error(f(462));
          }
        }
        Gy();
        break;
      } catch (A) {
        dh(e, A);
      }
    while (!0);
    return (
      (Ga = Xn = null),
      (F.H = n),
      (F.A = l),
      (Ne = a),
      he !== null ? 0 : ((Me = null), (pe = 0), Ro(), Qe)
    );
  }
  function Gy() {
    for (; he !== null && !bo();) ph(he);
  }
  function ph(e) {
    var t = Om(e.alternate, e, Ja);
    ((e.memoizedProps = e.pendingProps), t === null ? zs(e) : (he = t));
  }
  function yh(e) {
    var t = e,
      a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Tm(a, t, t.pendingProps, t.type, void 0, pe);
        break;
      case 11:
        t = Tm(a, t, t.pendingProps, t.type.render, t.ref, pe);
        break;
      case 5:
        nc(t);
        var n = t;
        n === ut &&
          (me
            ? (Yo(n), n.tag === 5 && n.stateNode != null && (De = n.stateNode))
            : (Yo(n), (me = !0)));
      default:
        (Dm(a, t), (t = he = od(t, Ja)), (t = Om(a, t, Ja)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? zs(e) : (he = t));
  }
  function Ql(e, t, a, n) {
    ((Ga = Xn = null), nc(t), (_l = null), (ki = 0));
    var l = t.return;
    try {
      if (zy(e, l, t, a, pe)) {
        ((Qe = 1), ss(e, aa(a, e.current)), (he = null));
        return;
      }
    } catch (i) {
      if (l !== null) throw ((he = l), i);
      ((Qe = 1), ss(e, aa(a, e.current)), (he = null));
      return;
    }
    t.flags & 32768
      ? (me || n === 1
          ? (e = !0)
          : Bl || (pe & 536870912) !== 0
            ? (e = !1)
            : ((vn = e = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = yt.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        vh(t, e))
      : zs(t);
  }
  function zs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        vh(t, vn);
        return;
      }
      e = t.return;
      var a = My(t.alternate, t, Ja);
      if (a !== null) {
        he = a;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        he = t;
        return;
      }
      he = t = e;
    } while (t !== null);
    Qe === 0 && (Qe = 5);
  }
  function vh(e, t) {
    do {
      var a = Dy(e.alternate, e);
      if (a !== null) {
        ((a.flags &= 32767), (he = a));
        return;
      }
      if (
        ((a = e.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        he = e;
        return;
      }
      he = e = a;
    } while (e !== null);
    ((Qe = 6), (he = null));
  }
  function bh(e, t, a, n, l, i, r, d, g, j, A, M) {
    e.cancelPendingCommit = null;
    do _s();
    while (Ge !== 0);
    if ((Ne & 6) !== 0) throw Error(f(327));
    if (t !== null) {
      if (t === e.current) throw Error(f(177));
      (e === Me && ((he = Me = null), (pe = 0)),
        (nl = t),
        (pa = e),
        (za = a),
        (Jc = l),
        (rh = n),
        Vy(e, t, a, r, d, g, M));
    }
  }
  function Vy(e, t, a, n, l, i, r) {
    var d = t.lanes | t.childLanes;
    if (
      ((Zc = d),
      (d |= kr),
      g0(e, a, d, n, l, i),
      (Yl = null),
      (a & 335544064) === a
        ? ((Gl = yy(e)), (n = 10262))
        : ((Gl = null), (n = 10256)),
      (t.subtreeFlags & n) !== 0 || (t.flags & n) !== 0
        ? ((e.callbackNode = null),
          (e.callbackPriority = 0),
          Fy(fl, function () {
            return (eu(), null);
          }))
        : ((e.callbackNode = null), (e.callbackPriority = 0)),
      (gs = !1),
      (n = (t.flags & 13878) !== 0),
      (t.subtreeFlags & 13878) !== 0 || n)
    ) {
      ((n = F.T), (F.T = null), (l = te.p), (te.p = 2), (i = Ne), (Ne |= 4));
      try {
        Ry(e, t, a);
      } finally {
        ((Ne = i), (te.p = l), (F.T = n));
      }
    }
    ((Ge = 1),
      gs
        ? (Ll = gv(r, e.containerInfo, Gl, Wc, $c, Qy, Pc, eu, Xy))
        : (Wc(), $c(), Pc()));
  }
  function Xy(e) {
    if (Ge !== 0) {
      var t = pa.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Qy() {
    Ge === 3 && ((Ge = 0), th(nl, pa), (Ge = 4));
  }
  function Wc() {
    if (Ge === 1) {
      Ge = 0;
      var e = pa,
        t = nl,
        a = za,
        n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        ((n = F.T), (F.T = null));
        var l = te.p;
        te.p = 2;
        var i = Ne;
        Ne |= 4;
        try {
          ((Vi = vs = !1), Pm(t, e, a), (a = du));
          var r = If(e.containerInfo),
            d = a.focusedElem,
            g = a.selectionRange;
          if (
            r !== d &&
            d &&
            d.ownerDocument &&
            Ff(d.ownerDocument.documentElement, d)
          ) {
            if (g !== null && Er(d)) {
              var j = g.start,
                A = g.end;
              if ((A === void 0 && (A = j), "selectionStart" in d))
                ((d.selectionStart = j),
                  (d.selectionEnd = Math.min(A, d.value.length)));
              else {
                var M = d.ownerDocument || document,
                  x = (M && M.defaultView) || window;
                if (x.getSelection) {
                  var C = x.getSelection(),
                    G = d.textContent.length,
                    P = Math.min(g.start, G),
                    ue = g.end === void 0 ? P : Math.min(g.end, G);
                  !C.extend && P > ue && ((r = ue), (ue = P), (P = r));
                  var S = Jf(d, P),
                    v = Jf(d, ue);
                  if (
                    S &&
                    v &&
                    (C.rangeCount !== 1 ||
                      C.anchorNode !== S.node ||
                      C.anchorOffset !== S.offset ||
                      C.focusNode !== v.node ||
                      C.focusOffset !== v.offset)
                  ) {
                    var T = M.createRange();
                    (T.setStart(S.node, S.offset),
                      C.removeAllRanges(),
                      P > ue
                        ? (C.addRange(T), C.extend(v.node, v.offset))
                        : (T.setEnd(v.node, v.offset), C.addRange(T)));
                  }
                }
              }
            }
            for (M = [], C = d; (C = C.parentNode);)
              C.nodeType === 1 &&
                M.push({ element: C, left: C.scrollLeft, top: C.scrollTop });
            for (
              typeof d.focus == "function" && d.focus(), d = 0;
              d < M.length;
              d++
            ) {
              var O = M[d];
              ((O.element.scrollLeft = O.left), (O.element.scrollTop = O.top));
            }
          }
          ((Pl = !!fu), (du = fu = null));
        } finally {
          ((Ne = i), (te.p = l), (F.T = n));
        }
      }
      ((e.current = t), (Ge = 2));
    }
  }
  function $c() {
    if (Ge === 2) {
      Ge = 0;
      var e = pa,
        t = nl,
        a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        ((a = F.T), (F.T = null));
        var n = te.p;
        te.p = 2;
        var l = Ne;
        Ne |= 4;
        try {
          Zm(e, t.alternate, t);
        } finally {
          ((Ne = l), (te.p = n), (F.T = a));
        }
      }
      Ge = 3;
    }
  }
  function Pc() {
    if (Ge === 4 || Ge === 3) {
      Ge = 0;
      var e = Ll;
      ((Ll = null), $t());
      var t = pa,
        a = nl,
        n = za,
        l = rh,
        i = (n & 335544064) === n ? 10262 : 10256;
      if (
        ((a.subtreeFlags & i) !== 0 || (a.flags & i) !== 0
          ? (Ge = 5)
          : ((Ge = 0), (nl = pa = null), xh(t, t.pendingLanes)),
        (i = t.pendingLanes),
        i === 0 && (xn = null),
        rr(n),
        (a = a.stateNode),
        ke && typeof ke.onCommitFiberRoot == "function")
      )
        try {
          ke.onCommitFiberRoot(Ve, a, void 0, (a.current.flags & 128) === 128);
        } catch {}
      if (l !== null) {
        ((a = F.T), (i = te.p), (te.p = 2), (F.T = null));
        try {
          for (var r = t.onRecoverableError, d = 0; d < l.length; d++) {
            var g = l[d];
            r(g.value, { componentStack: g.stack });
          }
        } finally {
          ((F.T = a), (te.p = i));
        }
      }
      if (
        ((l = Yl),
        (r = Gl),
        (Gl = null),
        l !== null && ((Yl = null), r === null && (r = []), e !== null))
      )
        for (g = 0; g < l.length; g++)
          ((a = (0, l[g])(r)), a !== void 0 && e.finished.finally(a));
      ((za & 3) !== 0 && _s(),
        _a(t),
        (i = t.pendingLanes),
        (n & 261930) !== 0 && (i & 42) !== 0
          ? t === Es
            ? Zi++
            : ((Zi = 0), (Es = t))
          : ((Zi = 0), (Es = null)),
        Ji(0));
    }
  }
  function xh(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), Ai(t)));
  }
  function _s() {
    return (
      Ll !== null && (Ll.skipTransition(), (Ll = null)),
      Wc(),
      $c(),
      Pc(),
      eu()
    );
  }
  function eu() {
    if (Ge !== 5) return !1;
    var e = pa,
      t = Zc;
    Zc = 0;
    var a = rr(za),
      n = F.T,
      l = te.p;
    try {
      ((te.p = 32 > a ? 32 : a), (F.T = null), (a = Jc), (Jc = null));
      var i = pa,
        r = za;
      if (((Ge = 0), (nl = pa = null), (za = 0), (Ne & 6) !== 0))
        throw Error(f(331));
      var d = Ne;
      if (
        ((Ne |= 4),
        ih(i.current),
        ah(i, i.current, r, a),
        (Ne = d),
        Ji(0, !1),
        ke && typeof ke.onPostCommitFiberRoot == "function")
      )
        try {
          ke.onPostCommitFiberRoot(Ve, i);
        } catch {}
      return !0;
    } finally {
      ((te.p = l), (F.T = n), xh(e, t));
    }
  }
  function wh(e, t, a) {
    ((t = aa(a, t)),
      (t = yc(e.stateNode, t, 2)),
      (e = dn(e, t, 2)),
      e !== null && (hi(e, 2), _a(e)));
  }
  function ze(e, t, a) {
    if (e.tag === 3) wh(e, e, a);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          wh(t, e, a);
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (xn === null || !xn.has(n)))
          ) {
            ((e = aa(a, e)),
              (a = ym(2)),
              (n = dn(t, a, 2)),
              n !== null && (vm(a, n, t, e), hi(n, 2), _a(n)));
            break;
          }
        }
        t = t.return;
      }
  }
  function tu(e, t, a) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new By();
      var l = new Set();
      n.set(t, l);
    } else ((l = n.get(t)), l === void 0 && ((l = new Set()), n.set(t, l)));
    l.has(a) ||
      ((Qc = !0), l.add(a), (e = Ky.bind(null, e, t, a)), t.then(e, e));
  }
  function Ky(e, t, a) {
    var n = e.pingCache;
    (n !== null && n.delete(t),
      (e.pingedLanes |= e.suspendedLanes & a),
      (e.warmLanes &= ~a),
      Me === e &&
        (pe & a) === a &&
        ((Qe === 4 ||
          (Qe === 3 && (pe & 62914560) === pe && 300 > Nt() - js)) &&
        (Ne & 2) === 0
          ? Xl(e, 0)
          : (Ss |= a),
        ql === pe && (ql = 0)),
      _a(e));
  }
  function Sh(e, t) {
    (t === 0 && (t = sf()), (e = Yn(e, t)), e !== null && (hi(e, t), _a(e)));
  }
  function Zy(e) {
    var t = e.memoizedState,
      a = 0;
    (t !== null && (a = t.retryLane), Sh(e, a));
  }
  function Jy(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var n = e.stateNode,
          l = e.memoizedState;
        l !== null && (a = l.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    (n !== null && n.delete(t), Sh(e, a));
  }
  function Fy(e, t) {
    return ri(e, t);
  }
  var Kl = null,
    Zl = null,
    au = !1,
    ks = !1,
    nu = !1,
    Sn = 0;
  function _a(e) {
    (e !== Zl &&
      e.next === null &&
      (Zl === null ? (Kl = Zl = e) : (Zl = Zl.next = e)),
      (ks = !0),
      au || ((au = !0), Wy()));
  }
  function Ji(e, t) {
    if (!nu && ks) {
      nu = !0;
      do
        for (var a = !1, n = Kl; n !== null;) {
          if (e !== 0) {
            var l = n.pendingLanes;
            if (l === 0) var i = 0;
            else {
              var r = n.suspendedLanes,
                d = n.pingedLanes;
              ((i = (1 << (31 - je(42 | e) + 1)) - 1),
                (i &= l & ~(r & ~d)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
            }
            i !== 0 && ((a = !0), Eh(n, i));
          } else
            ((i = pe),
              (i = So(
                n,
                n === Me ? i : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (i & 3) === 0 || mi(n, i) || ((a = !0), Eh(n, i)));
          n = n.next;
        }
      while (a);
      nu = !1;
    }
  }
  function Iy() {
    jh();
  }
  function jh() {
    ks = au = !1;
    var e = 0;
    Sn !== 0 && rv() && (e = Sn);
    for (var t = Nt(), a = null, n = Kl; n !== null;) {
      var l = n.next,
        i = Nh(n, t);
      (i === 0
        ? ((n.next = null),
          a === null ? (Kl = l) : (a.next = l),
          l === null && (Zl = a))
        : ((a = n), (e !== 0 || (i & 3) !== 0) && (ks = !0)),
        (n = l));
    }
    ((Ge !== 0 && Ge !== 5) || Ji(e), Sn !== 0 && (Sn = 0));
  }
  function Nh(e, t) {
    for (
      var a = e.suspendedLanes,
        n = e.pingedLanes,
        l = e.expirationTimes,
        i = e.pendingLanes & -62914561;
      0 < i;
    ) {
      var r = 31 - je(i),
        d = 1 << r,
        g = l[r];
      (g === -1
        ? ((d & a) === 0 || (d & n) !== 0) && (l[r] = h0(d, t))
        : g <= t && (e.expiredLanes |= d),
        (i &= ~d));
    }
    if (
      ((t = Me),
      (a = pe),
      (a = So(
        e,
        e === t ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (n = e.callbackNode),
      a === 0 ||
        (e === t && (Ae === 2 || Ae === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && ul(n),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((a & 3) === 0 || mi(e, a)) {
      if (((t = a & -a), t === e.callbackPriority)) return t;
      switch ((n !== null && ul(n), rr(a))) {
        case 2:
        case 8:
          a = ui;
          break;
        case 32:
          a = fl;
          break;
        case 268435456:
          a = fi;
          break;
        default:
          a = fl;
      }
      return (
        (n = Th.bind(null, e)),
        (a = ri(a, n)),
        (e.callbackPriority = t),
        (e.callbackNode = a),
        t
      );
    }
    return (
      n !== null && n !== null && ul(n),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function Th(e, t) {
    if (Ge !== 0 && Ge !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var a = e.callbackNode;
    if (_s() && e.callbackNode !== a) return null;
    var n = pe;
    return (
      (n = So(
        e,
        e === Me ? n : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (uh(e, n, t),
          Nh(e, Nt()),
          e.callbackNode != null && e.callbackNode === a
            ? Th.bind(null, e)
            : null)
    );
  }
  function Eh(e, t) {
    if (_s()) return null;
    uh(e, t, !0);
  }
  function Wy() {
    uv(function () {
      (Ne & 6) !== 0 ? ri(fa, Iy) : jh();
    });
  }
  function lu() {
    if (Sn === 0) {
      var e = Zn;
      (e === 0 && ((e = Tt), (Tt <<= 1), (Tt & 261888) === 0 && (Tt = 256)),
        (Sn = e));
    }
    return Sn;
  }
  function Ch(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : Co(e);
  }
  function $y(e, t, a, n, l) {
    if (t === "submit" && a && a.stateNode === l) {
      var i = Ch((l[Dt] || null).action),
        r = n.submitter;
      r &&
        ((t = (t = r[Dt] || null)
          ? Ch(t.formAction)
          : r.getAttribute("formAction")),
        t !== null && ((i = t), (r = null)));
      var d = new ko("action", "action", null, n, l);
      e.push({
        event: d,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (Sn !== 0) {
                  var g = new FormData(l, r);
                  dc(
                    a,
                    { pending: !0, data: g, method: l.method, action: i },
                    null,
                    g,
                  );
                }
              } else
                typeof i == "function" &&
                  (d.preventDefault(),
                  (g = new FormData(l, r)),
                  dc(
                    a,
                    { pending: !0, data: g, method: l.method, action: i },
                    i,
                    g,
                  ));
            },
            currentTarget: l,
          },
        ],
      });
    }
  }
  for (var iu = 0; iu < _r.length; iu++) {
    var ou = _r[iu],
      Py = ou.toLowerCase(),
      ev = ou[0].toUpperCase() + ou.slice(1);
    da(Py, "on" + ev);
  }
  (da(Pf, "onAnimationEnd"),
    da(ed, "onAnimationIteration"),
    da(td, "onAnimationStart"),
    da("dblclick", "onDoubleClick"),
    da("focusin", "onFocus"),
    da("focusout", "onBlur"),
    da(cy, "onTransitionRun"),
    da(uy, "onTransitionStart"),
    da(fy, "onTransitionCancel"),
    da(ad, "onTransitionEnd"),
    gl("onMouseEnter", ["mouseout", "mouseover"]),
    gl("onMouseLeave", ["mouseout", "mouseover"]),
    gl("onPointerEnter", ["pointerout", "pointerover"]),
    gl("onPointerLeave", ["pointerout", "pointerover"]),
    Bn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Bn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Bn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Bn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Bn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Bn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Fi =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    tv = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Fi),
    );
  function Ah(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var n = e[a],
        l = n.event;
      n = n.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var r = n.length - 1; 0 <= r; r--) {
            var d = n[r],
              g = d.instance,
              j = d.currentTarget;
            if (((d = d.listener), g !== i && l.isPropagationStopped()))
              break e;
            ((i = d), (l.currentTarget = j));
            try {
              i(l);
            } catch (A) {
              Do(A);
            }
            ((l.currentTarget = null), (i = g));
          }
        else
          for (r = 0; r < n.length; r++) {
            if (
              ((d = n[r]),
              (g = d.instance),
              (j = d.currentTarget),
              (d = d.listener),
              g !== i && l.isPropagationStopped())
            )
              break e;
            ((i = d), (l.currentTarget = j));
            try {
              i(l);
            } catch (A) {
              Do(A);
            }
            ((l.currentTarget = null), (i = g));
          }
      }
    }
  }
  function ge(e, t) {
    var a = t[mf];
    a === void 0 && (a = t[mf] = new Set());
    var n = e + "__bubble";
    a.has(n) || (zh(t, e, 2, !1), a.add(n));
  }
  function su(e, t, a) {
    var n = 0;
    (t && (n |= 4), zh(a, e, n, t));
  }
  var Os = "_reactListening" + Math.random().toString(36).slice(2);
  function ru(e) {
    if (!e[Os]) {
      ((e[Os] = !0),
        pf.forEach(function (a) {
          a !== "selectionchange" && (tv.has(a) || su(a, !1, e), su(a, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Os] || ((t[Os] = !0), su("selectionchange", !1, t));
    }
  }
  function zh(e, t, a, n) {
    switch (vg(t)) {
      case 2:
        var l = Zv;
        break;
      case 8:
        l = Jv;
        break;
      default:
        l = Au;
    }
    ((a = l.bind(null, t, a, e)),
      (l = void 0),
      !pr ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (l = !0),
      n
        ? l !== void 0
          ? e.addEventListener(t, a, { capture: !0, passive: l })
          : e.addEventListener(t, a, !0)
        : l !== void 0
          ? e.addEventListener(t, a, { passive: l })
          : e.addEventListener(t, a, !1));
  }
  function cu(e, t, a, n, l) {
    var i = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (;;) {
        if (n === null) return;
        var r = n.tag;
        if (r === 3 || r === 4) {
          var d = n.stateNode.containerInfo;
          if (d === l) break;
          if (r === 4)
            for (r = n.return; r !== null;) {
              var g = r.tag;
              if ((g === 3 || g === 4) && r.stateNode.containerInfo === l)
                return;
              r = r.return;
            }
          for (; d !== null;) {
            if (((r = Hn(d)), r === null)) return;
            if (((g = r.tag), g === 5 || g === 6 || g === 26 || g === 27)) {
              n = i = r;
              continue e;
            }
            d = d.parentNode;
          }
        }
        n = n.return;
      }
    zf(function () {
      var j = i,
        A = hr(a),
        M = [];
      e: {
        var x = nd.get(e);
        if (x !== void 0) {
          var C = ko,
            G = e;
          switch (e) {
            case "keypress":
              if (zo(a) === 0) break e;
            case "keydown":
            case "keyup":
              C = q0;
              break;
            case "focusin":
              ((G = "focus"), (C = xr));
              break;
            case "focusout":
              ((G = "blur"), (C = xr));
              break;
            case "beforeblur":
            case "afterblur":
              C = xr;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              C = Of;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = C0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = X0;
              break;
            case Pf:
            case ed:
            case td:
              C = _0;
              break;
            case ad:
              C = K0;
              break;
            case "scroll":
            case "scrollend":
              C = T0;
              break;
            case "wheel":
              C = J0;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = O0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = Df;
              break;
            case "submit":
              C = G0;
              break;
            case "toggle":
            case "beforetoggle":
              C = I0;
          }
          var P = (t & 4) !== 0,
            ue = !P && (e === "scroll" || e === "scrollend"),
            S = P ? (x !== null ? x + "Capture" : null) : x;
          P = [];
          for (var v = j, T; v !== null;) {
            var O = v;
            if (
              ((T = O.stateNode),
              (O = O.tag),
              (O !== 5 && O !== 26 && O !== 27) ||
                T === null ||
                S === null ||
                ((O = yi(v, S)), O != null && P.push(Ii(v, O, T))),
              ue)
            )
              break;
            v = v.return;
          }
          0 < P.length &&
            ((x = new C(x, G, null, a, A)), M.push({ event: x, listeners: P }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((C = e === "mouseover" || e === "pointerover"),
            (x = e === "mouseout" || e === "pointerout"),
            C &&
              a !== mr &&
              (G = a.relatedTarget || a.fromElement) &&
              (Hn(G) || G[dl]))
          )
            break e;
          (x || C) &&
            ((G =
              A.window === A
                ? A
                : (C = A.ownerDocument)
                  ? C.defaultView || C.parentWindow
                  : window),
            x
              ? ((C = a.relatedTarget || a.toElement),
                (x = j),
                (C = C ? Hn(C) : null),
                C !== null &&
                  ((ue = y(C)),
                  (P = C.tag),
                  C !== ue || (P !== 5 && P !== 27 && P !== 6)) &&
                  (C = null))
              : ((x = null), (C = j)),
            x !== C &&
              ((P = Of),
              (O = "onMouseLeave"),
              (S = "onMouseEnter"),
              (v = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((P = Df),
                (O = "onPointerLeave"),
                (S = "onPointerEnter"),
                (v = "pointer")),
              (ue = x == null ? G : pi(x)),
              (T = C == null ? G : pi(C)),
              (G = new P(O, v + "leave", x, a, A)),
              (G.target = ue),
              (G.relatedTarget = T),
              (O = null),
              Hn(A) === j &&
                ((P = new P(S, v + "enter", C, a, A)),
                (P.target = T),
                (P.relatedTarget = ue),
                (O = P)),
              (ue = O),
              (P = x && C ? Ue(x, C, av) : null),
              x !== null && _h(M, G, x, P, !1),
              C !== null && ue !== null && _h(M, ue, C, P, !0)));
        }
        e: {
          if (
            ((x = j ? pi(j) : window),
            (C = x.nodeName && x.nodeName.toLowerCase()),
            C === "select" || (C === "input" && x.type === "file"))
          )
            var $ = Gf;
          else if (Lf(x))
            if (Vf) $ = oy;
            else {
              $ = ly;
              var ye = ny;
            }
          else
            ((C = x.nodeName),
              !C ||
              C.toLowerCase() !== "input" ||
              (x.type !== "checkbox" && x.type !== "radio")
                ? j && dr(j.elementType) && ($ = Gf)
                : ($ = iy));
          if ($ && ($ = $(e, j))) {
            Yf(M, $, a, A);
            break e;
          }
          ye && ye(e, x, j);
        }
        switch (((ye = j ? pi(j) : window), e)) {
          case "focusin":
            (Lf(ye) || ye.contentEditable === "true") &&
              ((wl = ye), (Cr = j), (Ti = null));
            break;
          case "focusout":
            Ti = Cr = wl = null;
            break;
          case "mousedown":
            Ar = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Ar = !1), Wf(M, a, A));
            break;
          case "selectionchange":
            if (ry) break;
          case "keydown":
          case "keyup":
            Wf(M, a, A);
        }
        var ae;
        if (Sr)
          e: {
            switch (e) {
              case "compositionstart":
                var le = "onCompositionStart";
                break e;
              case "compositionend":
                le = "onCompositionEnd";
                break e;
              case "compositionupdate":
                le = "onCompositionUpdate";
                break e;
            }
            le = void 0;
          }
        else
          xl
            ? Bf(e, a) && (le = "onCompositionEnd")
            : e === "keydown" &&
              a.keyCode === 229 &&
              (le = "onCompositionStart");
        (le &&
          (Rf &&
            a.locale !== "ko" &&
            (xl || le !== "onCompositionStart"
              ? le === "onCompositionEnd" && xl && (ae = _f())
              : ((an = A),
                (yr = "value" in an ? an.value : an.textContent),
                (xl = !0))),
          (ye = Ms(j, le)),
          0 < ye.length &&
            ((le = new Mf(le, e, null, a, A)),
            M.push({ event: le, listeners: ye }),
            ae
              ? (le.data = ae)
              : ((ae = qf(a)), ae !== null && (le.data = ae)))),
          (ae = $0 ? P0(e, a) : ey(e, a)) &&
            ((le = Ms(j, "onBeforeInput")),
            0 < le.length &&
              ((ye = new Mf("onBeforeInput", "beforeinput", null, a, A)),
              M.push({ event: ye, listeners: le }),
              (ye.data = ae))),
          $y(M, e, j, a, A));
      }
      Ah(M, t);
    });
  }
  function Ii(e, t, a) {
    return { instance: e, listener: t, currentTarget: a };
  }
  function Ms(e, t) {
    for (var a = t + "Capture", n = []; e !== null;) {
      var l = e,
        i = l.stateNode;
      if (
        ((l = l.tag),
        (l !== 5 && l !== 26 && l !== 27) ||
          i === null ||
          ((l = yi(e, a)),
          l != null && n.unshift(Ii(e, l, i)),
          (l = yi(e, t)),
          l != null && n.push(Ii(e, l, i))),
        e.tag === 3)
      )
        return n;
      e = e.return;
    }
    return [];
  }
  function av(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function _h(e, t, a, n, l) {
    for (var i = t._reactName, r = []; a !== null && a !== n;) {
      var d = a,
        g = d.alternate,
        j = d.stateNode;
      if (((d = d.tag), g !== null && g === n)) break;
      ((d !== 5 && d !== 26 && d !== 27) ||
        j === null ||
        ((g = j),
        l
          ? ((j = yi(a, i)), j != null && r.unshift(Ii(a, j, g)))
          : l || ((j = yi(a, i)), j != null && r.push(Ii(a, j, g)))),
        (a = a.return));
    }
    r.length !== 0 && e.push({ event: t, listeners: r });
  }
  var nv = /\r\n?/g,
    lv = /\u0000|\uFFFD/g;
  function kh(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        nv,
        `
`,
      )
      .replace(lv, "");
  }
  function Oh(e, t) {
    return ((t = kh(t)), kh(e) === t);
  }
  function _e(e, t, a, n, l, i) {
    switch (a) {
      case "children":
        if (typeof n == "string")
          t === "body" || (t === "textarea" && n === "") || yl(e, n);
        else if (typeof n == "number" || typeof n == "bigint")
          t !== "body" && yl(e, "" + n);
        else return;
        break;
      case "className":
        Eo(e, "class", n);
        break;
      case "tabIndex":
        Eo(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Eo(e, a, n);
        break;
      case "style":
        Cf(e, n, i);
        return;
      case "data":
        if (t !== "object") {
          Eo(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          e.removeAttribute(a);
          break;
        }
        ((n = Co(n)), e.setAttribute(a, n));
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof i == "function" &&
            (a === "formAction"
              ? (t !== "input" && _e(e, t, "name", l.name, l, null),
                _e(e, t, "formEncType", l.formEncType, l, null),
                _e(e, t, "formMethod", l.formMethod, l, null),
                _e(e, t, "formTarget", l.formTarget, l, null))
              : (_e(e, t, "encType", l.encType, l, null),
                _e(e, t, "method", l.method, l, null),
                _e(e, t, "target", l.target, l, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        ((n = Co(n)), e.setAttribute(a, n));
        break;
      case "onClick":
        n != null && (e.onclick = xa);
        return;
      case "onScroll":
        n != null && ge("scroll", e);
        return;
      case "onScrollEnd":
        n != null && ge("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(f(61));
          if (((a = n.__html), a != null)) {
            if (l.children != null) throw Error(f(60));
            i?.__html !== a && (e.innerHTML = a);
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "boolean" ||
          typeof n == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((a = Co(n)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(a, n)
          : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(a, "")
          : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        n === !0
          ? e.setAttribute(a, "")
          : n !== !1 &&
              n != null &&
              typeof n != "function" &&
              typeof n != "symbol"
            ? e.setAttribute(a, n)
            : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        !isNaN(n) &&
        1 <= n
          ? e.setAttribute(a, n)
          : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? e.removeAttribute(a)
          : e.setAttribute(a, n);
        break;
      case "popover":
        (ge("beforetoggle", e), ge("toggle", e), To(e, "popover", n));
        break;
      case "xlinkActuate":
        Ua(e, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        Ua(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        Ua(e, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        Ua(e, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        Ua(e, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        Ua(e, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        Ua(e, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        Ua(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        Ua(e, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        To(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (
          !(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")
        )
          ((a = j0.get(a) || a), To(e, a, n));
        else return;
    }
    we = !0;
  }
  function uu(e, t, a, n, l, i) {
    switch (a) {
      case "style":
        Cf(e, n, i);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(f(61));
          if (((a = n.__html), a != null)) {
            if (l.children != null) throw Error(f(60));
            i?.__html !== a && (e.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof n == "string") yl(e, n);
        else if (typeof n == "number" || typeof n == "bigint") yl(e, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && ge("scroll", e);
        return;
      case "onScrollEnd":
        n != null && ge("scrollend", e);
        return;
      case "onClick":
        n != null && (e.onclick = xa);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!yf.hasOwnProperty(a))
          e: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((l = a.endsWith("Capture")),
              (i = a.slice(2, l ? a.length - 7 : void 0)),
              (t = e[Dt] || null),
              (t = t != null ? t[a] : null),
              typeof t == "function" && e.removeEventListener(i, t, l),
              typeof n == "function")
            ) {
              (typeof t != "function" &&
                t !== null &&
                (a in e
                  ? (e[a] = null)
                  : e.hasAttribute(a) && e.removeAttribute(a)),
                e.addEventListener(i, n, l));
              break e;
            }
            ((we = !0),
              a in e
                ? (e[a] = n)
                : n === !0
                  ? e.setAttribute(a, "")
                  : To(e, a, n));
          }
        return;
    }
    we = !0;
  }
  function xt(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (ge("error", e), ge("load", e));
        var n = !1,
          l = !1,
          i;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var r = a[i];
            if (r != null)
              switch (i) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, t));
                default:
                  _e(e, t, i, r, a, null);
              }
          }
        (l && _e(e, t, "srcSet", a.srcSet, a, null),
          n && _e(e, t, "src", a.src, a, null));
        return;
      case "input":
        ge("invalid", e);
        var d = (i = r = l = null),
          g = null,
          j = null;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var A = a[n];
            if (A != null)
              switch (n) {
                case "name":
                  l = A;
                  break;
                case "type":
                  r = A;
                  break;
                case "checked":
                  g = A;
                  break;
                case "defaultChecked":
                  j = A;
                  break;
                case "value":
                  i = A;
                  break;
                case "defaultValue":
                  d = A;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (A != null) throw Error(f(137, t));
                  break;
                default:
                  _e(e, t, n, A, a, null);
              }
          }
        jf(e, i, d, g, j, r, l, !1);
        return;
      case "select":
        (ge("invalid", e), (n = r = i = null));
        for (l in a)
          if (a.hasOwnProperty(l) && ((d = a[l]), d != null))
            switch (l) {
              case "value":
                i = d;
                break;
              case "defaultValue":
                r = d;
                break;
              case "multiple":
                n = d;
              default:
                _e(e, t, l, d, a, null);
            }
        ((t = i),
          (a = r),
          (e.multiple = !!n),
          t != null ? pl(e, !!n, t, !1) : a != null && pl(e, !!n, a, !0));
        return;
      case "textarea":
        (ge("invalid", e), (i = l = n = null));
        for (r in a)
          if (a.hasOwnProperty(r) && ((d = a[r]), d != null))
            switch (r) {
              case "value":
                n = d;
                break;
              case "defaultValue":
                l = d;
                break;
              case "children":
                i = d;
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(f(91));
                break;
              default:
                _e(e, t, r, d, a, null);
            }
        Tf(e, n, l, i);
        return;
      case "option":
        for (g in a)
          a.hasOwnProperty(g) &&
            ((n = a[g]), n != null) &&
            (g === "selected"
              ? (e.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : _e(e, t, g, n, a, null));
        return;
      case "dialog":
        (ge("beforetoggle", e),
          ge("toggle", e),
          ge("cancel", e),
          ge("close", e));
        break;
      case "iframe":
      case "object":
        ge("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Fi.length; n++) ge(Fi[n], e);
        break;
      case "image":
        (ge("error", e), ge("load", e));
        break;
      case "details":
        ge("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (ge("error", e), ge("load", e));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (j in a)
          if (a.hasOwnProperty(j) && ((n = a[j]), n != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, t));
              default:
                _e(e, t, j, n, a, null);
            }
        return;
      default:
        if (dr(t)) {
          for (A in a)
            a.hasOwnProperty(A) &&
              ((n = a[A]), n !== void 0 && uu(e, t, A, n, a, void 0));
          return;
        }
    }
    for (d in a)
      a.hasOwnProperty(d) && ((n = a[d]), n != null && _e(e, t, d, n, a, null));
  }
  var iv = {};
  function ov(e, t, a, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var l = null,
          i = null,
          r = null,
          d = null,
          g = null,
          j = null,
          A = null;
        for (C in a) {
          var M = a[C];
          if (a.hasOwnProperty(C) && M != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = M;
              default:
                n.hasOwnProperty(C) || _e(e, t, C, null, n, M);
            }
        }
        for (var x in n) {
          var C = n[x];
          if (((M = a[x]), n.hasOwnProperty(x) && (C != null || M != null)))
            switch (x) {
              case "type":
                (C !== M && (we = !0), (i = C));
                break;
              case "name":
                (C !== M && (we = !0), (l = C));
                break;
              case "checked":
                (C !== M && (we = !0), (j = C));
                break;
              case "defaultChecked":
                (C !== M && (we = !0), (A = C));
                break;
              case "value":
                (C !== M && (we = !0), (r = C));
                break;
              case "defaultValue":
                (C !== M && (we = !0), (d = C));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(f(137, t));
                break;
              default:
                C !== M && _e(e, t, x, C, n, M);
            }
        }
        ur(e, r, d, g, j, A, i, l);
        return;
      case "select":
        C = r = d = x = null;
        for (i in a)
          if (((g = a[i]), a.hasOwnProperty(i) && g != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                C = g;
              default:
                n.hasOwnProperty(i) || _e(e, t, i, null, n, g);
            }
        for (l in n)
          if (
            ((i = n[l]),
            (g = a[l]),
            n.hasOwnProperty(l) && (i != null || g != null))
          )
            switch (l) {
              case "value":
                (i !== g && (we = !0), (x = i));
                break;
              case "defaultValue":
                (i !== g && (we = !0), (d = i));
                break;
              case "multiple":
                (i !== g && (we = !0), (r = i));
              default:
                i !== g && _e(e, t, l, i, n, g);
            }
        ((t = d),
          (a = r),
          (n = C),
          x != null
            ? pl(e, !!a, x, !1)
            : !!n != !!a &&
              (t != null ? pl(e, !!a, t, !0) : pl(e, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        C = x = null;
        for (d in a)
          if (
            ((l = a[d]),
            a.hasOwnProperty(d) && l != null && !n.hasOwnProperty(d))
          )
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                _e(e, t, d, null, n, l);
            }
        for (r in n)
          if (
            ((l = n[r]),
            (i = a[r]),
            n.hasOwnProperty(r) && (l != null || i != null))
          )
            switch (r) {
              case "value":
                (l !== i && (we = !0), (x = l));
                break;
              case "defaultValue":
                (l !== i && (we = !0), (C = l));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(f(91));
                break;
              default:
                l !== i && _e(e, t, r, l, n, i);
            }
        Nf(e, x, C);
        return;
      case "option":
        for (var G in a)
          ((x = a[G]),
            a.hasOwnProperty(G) &&
              x != null &&
              !n.hasOwnProperty(G) &&
              (G === "selected" ? (e.selected = !1) : _e(e, t, G, null, n, x)));
        for (g in n)
          ((x = n[g]),
            (C = a[g]),
            n.hasOwnProperty(g) &&
              x !== C &&
              (x != null || C != null) &&
              (g === "selected"
                ? (x !== C && (we = !0),
                  (e.selected =
                    x && typeof x != "function" && typeof x != "symbol"))
                : _e(e, t, g, x, n, C)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var P in a)
          ((x = a[P]),
            a.hasOwnProperty(P) &&
              x != null &&
              !n.hasOwnProperty(P) &&
              _e(e, t, P, null, n, x));
        for (j in n)
          if (
            ((x = n[j]),
            (C = a[j]),
            n.hasOwnProperty(j) && x !== C && (x != null || C != null))
          )
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(f(137, t));
                break;
              default:
                _e(e, t, j, x, n, C);
            }
        return;
      default:
        if (dr(t)) {
          for (var ue in a)
            ((x = a[ue]),
              a.hasOwnProperty(ue) &&
                x !== void 0 &&
                !n.hasOwnProperty(ue) &&
                uu(e, t, ue, void 0, n, x));
          for (A in n)
            ((x = n[A]),
              (C = a[A]),
              !n.hasOwnProperty(A) ||
                x === C ||
                (x === void 0 && C === void 0) ||
                uu(e, t, A, x, n, C));
          return;
        }
    }
    for (var S in a)
      ((x = a[S]),
        a.hasOwnProperty(S) &&
          x != null &&
          !n.hasOwnProperty(S) &&
          _e(e, t, S, null, n, x));
    for (M in n)
      ((x = n[M]),
        (C = a[M]),
        !n.hasOwnProperty(M) ||
          x === C ||
          (x == null && C == null) ||
          _e(e, t, M, x, n, C));
  }
  function Mh(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function sv() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, a = performance.getEntriesByType("resource"), n = 0;
        n < a.length;
        n++
      ) {
        var l = a[n],
          i = l.transferSize,
          r = l.initiatorType,
          d = l.duration;
        if (i && d && Mh(r)) {
          for (r = 0, d = l.responseEnd, n += 1; n < a.length; n++) {
            var g = a[n],
              j = g.startTime;
            if (j > d) break;
            var A = g.transferSize,
              M = g.initiatorType;
            A &&
              Mh(M) &&
              ((g = g.responseEnd), (r += A * (g < d ? 1 : (d - j) / (g - j))));
          }
          if ((--n, (t += (8 * (i + r)) / (l.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var fu = null,
    du = null;
  function Wi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Dh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Rh(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Uh(e, t, a, n) {
    return (
      (a = Wi(a).createElement(e)),
      (a[gt] = n),
      (a[Dt] = t),
      xt(a, e, t),
      ct(a),
      a
    );
  }
  function mu(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var hu = null;
  function rv() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === hu
        ? !1
        : ((hu = e), !0)
      : ((hu = null), !1);
  }
  var gu = typeof setTimeout == "function" ? setTimeout : void 0,
    cv = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Hh = typeof Promise == "function" ? Promise : void 0,
    Bh =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : gu,
    uv =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Hh < "u"
          ? function (e) {
              return Hh.resolve(null).then(e).catch(fv);
            }
          : gu;
  function fv(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function jn(e) {
    return e === "head";
  }
  function qh(e, t) {
    var a = t,
      n = 0;
    do {
      var l = a.nextSibling;
      if ((e.removeChild(a), l && l.nodeType === 8))
        if (((a = l.data), a === "/$" || a === "/&")) {
          if (n === 0) {
            (e.removeChild(l), ei(t));
            return;
          }
          n--;
        } else if (
          a === "$" ||
          a === "$?" ||
          a === "$~" ||
          a === "$!" ||
          a === "&"
        )
          n++;
        else if (a === "html") ju(e.ownerDocument.documentElement);
        else if (a === "head") {
          ((a = e.ownerDocument.head), ju(a));
          for (var i = a.firstChild; i;) {
            var r = i.nextSibling,
              d = i.nodeName;
            (i[gi] ||
              d === "SCRIPT" ||
              d === "STYLE" ||
              (d === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
              a.removeChild(i),
              (i = r));
          }
        } else a === "body" && ju(e.ownerDocument.body);
      a = l;
    } while (a);
    ei(t);
  }
  function Lh(e, t) {
    var a = e;
    e = 0;
    do {
      var n = a.nextSibling;
      if (
        (a.nodeType === 1
          ? t
            ? ((a._stashedDisplay = a.style.display),
              (a.style.display = "none"))
            : ((a.style.display = a._stashedDisplay || ""),
              a.getAttribute("style") === "" && a.removeAttribute("style"))
          : a.nodeType === 3 &&
            (t
              ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
              : (a.nodeValue = a._stashedText || "")),
        n && n.nodeType === 8)
      )
        if (((a = n.data), a === "/$")) {
          if (e === 0) break;
          e--;
        } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || e++;
      a = n;
    } while (a);
  }
  function Yh(e, t, a) {
    if (
      ((t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t),
      (e.style.viewTransitionName = t),
      a != null && (e.style.viewTransitionClass = a),
      (a = getComputedStyle(e)),
      a.display === "inline")
    ) {
      if (((t = e.getClientRects()), t.length === 1)) var n = 1;
      else
        for (var l = (n = 0); l < t.length; l++) {
          var i = t[l];
          0 < i.width && 0 < i.height && n++;
        }
      n === 1 &&
        ((e = e.style),
        (e.display = t.length === 1 ? "inline-block" : "block"),
        (e.marginTop = "-" + a.paddingTop),
        (e.marginBottom = "-" + a.paddingBottom));
    }
  }
  function Gh(e, t) {
    ((e = e.style), (t = t.style));
    var a =
      t != null
        ? t.hasOwnProperty("viewTransitionName")
          ? t.viewTransitionName
          : t.hasOwnProperty("view-transition-name")
            ? t["view-transition-name"]
            : null
        : null;
    ((e.viewTransitionName =
      a == null || typeof a == "boolean" ? "" : ("" + a).trim()),
      (a =
        t != null
          ? t.hasOwnProperty("viewTransitionClass")
            ? t.viewTransitionClass
            : t.hasOwnProperty("view-transition-class")
              ? t["view-transition-class"]
              : null
          : null),
      (e.viewTransitionClass =
        a == null || typeof a == "boolean" ? "" : ("" + a).trim()),
      e.display === "inline-block" &&
        (t == null
          ? (e.display = e.margin = "")
          : ((a = t.display),
            (e.display = a == null || typeof a == "boolean" ? "" : a),
            (a = t.margin),
            a != null
              ? (e.margin = a)
              : ((a = t.hasOwnProperty("marginTop")
                  ? t.marginTop
                  : t["margin-top"]),
                (e.marginTop = a == null || typeof a == "boolean" ? "" : a),
                (t = t.hasOwnProperty("marginBottom")
                  ? t.marginBottom
                  : t["margin-bottom"]),
                (e.marginBottom =
                  t == null || typeof t == "boolean" ? "" : t)))));
  }
  function dv(e, t, a) {
    return (
      (a = a.ownerDocument.defaultView),
      {
        rect: e,
        abs: t.position === "absolute" || t.position === "fixed",
        clip:
          t.clipPath !== "none" ||
          t.overflow !== "visible" ||
          t.filter !== "none" ||
          t.mask !== "none" ||
          t.mask !== "none" ||
          t.borderRadius !== "0px",
        view:
          0 <= e.bottom &&
          0 <= e.right &&
          e.top <= a.innerHeight &&
          e.left <= a.innerWidth,
      }
    );
  }
  function pu(e) {
    var t = e.getBoundingClientRect(),
      a = getComputedStyle(e);
    return dv(t, a, e);
  }
  function mv(e) {
    return e.documentElement.clientHeight;
  }
  function hv(e) {
    (this.addEventListener("load", e), this.addEventListener("error", e));
  }
  function gv(e, t, a, n, l, i, r, d, g) {
    var j = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var A = j.startViewTransition({
        update: function () {
          var x = j.defaultView,
            C = x.navigation && x.navigation.transition,
            G = j.fonts.status;
          n();
          var P = [];
          if (
            (G === "loaded" &&
              (mv(j), j.fonts.status === "loading" && P.push(j.fonts.ready)),
            (G = P.length),
            e !== null)
          )
            for (var ue = e.suspenseyImages, S = 0, v = 0; v < ue.length; v++) {
              var T = ue[v];
              if (!T.complete) {
                var O = T.getBoundingClientRect();
                if (
                  0 < O.bottom &&
                  0 < O.right &&
                  O.top < x.innerHeight &&
                  O.left < x.innerWidth
                ) {
                  if (((S += cg(T)), S > Us)) {
                    P.length = G;
                    break;
                  }
                  ((T = new Promise(hv.bind(T))), P.push(T));
                }
              }
            }
          if (0 < P.length)
            return (
              (x = Promise.race([
                Promise.all(P),
                new Promise(function ($) {
                  return setTimeout($, 500);
                }),
              ]).then(l, l)),
              (C ? Promise.allSettled([C.finished, x]) : x).then(i, i)
            );
          if ((l(), C)) return C.finished.then(i, i);
          i();
        },
        types: a,
      });
      j.__reactViewTransition = A;
      var M = [];
      return (
        A.ready.then(
          function () {
            for (
              var x = j.documentElement.getAnimations({ subtree: !0 }), C = 0;
              C < x.length;
              C++
            ) {
              var G = x[C],
                P = G.effect,
                ue = P.pseudoElement;
              if (ue != null && ue.startsWith("::view-transition")) {
                (M.push(G), (G = P.getKeyframes()));
                for (var S = (ue = void 0), v = !0, T = 0; T < G.length; T++) {
                  var O = G[T],
                    $ = O.width;
                  if (ue === void 0) ue = $;
                  else if (ue !== $) {
                    v = !1;
                    break;
                  }
                  if ((($ = O.height), S === void 0)) S = $;
                  else if (S !== $) {
                    v = !1;
                    break;
                  }
                  (delete O.width,
                    delete O.height,
                    O.transform === "none" && delete O.transform);
                }
                v &&
                  ue !== void 0 &&
                  S !== void 0 &&
                  (P.setKeyframes(G),
                  (v = getComputedStyle(P.target, P.pseudoElement)),
                  v.width !== ue || v.height !== S) &&
                  ((v = G[0]),
                  (v.width = ue),
                  (v.height = S),
                  (v = G[G.length - 1]),
                  (v.width = ue),
                  (v.height = S),
                  P.setKeyframes(G));
              }
            }
            r();
          },
          function (x) {
            j.__reactViewTransition === A && (j.__reactViewTransition = null);
            try {
              (typeof x == "object" &&
                x !== null &&
                x.name === "InvalidStateError" &&
                (x.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  x.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  x.message ===
                    "Skipping view transition because viewport size changed." ||
                  x.message ===
                    "Transition was aborted because of invalid state") &&
                (x = null),
                x !== null && g(x));
            } finally {
              (n(), l(), r());
            }
          },
        ),
        A.finished.finally(function () {
          for (var x = 0; x < M.length; x++) M[x].cancel();
          (j.__reactViewTransition === A && (j.__reactViewTransition = null),
            d());
        }),
        A
      );
    } catch {
      return (n(), l(), r(), null);
    }
  }
  function ll(e, t) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + e + "(" + t + ")"));
  }
  ((ll.prototype.animate = function (e, t) {
    return (
      (t = typeof t == "number" ? { duration: t } : ne({}, t)),
      (t.pseudoElement = this._selector),
      this._scope.animate(e, t)
    );
  }),
    (ll.prototype.getAnimations = function () {
      for (
        var e = this._scope,
          t = this._selector,
          a = e.getAnimations({ subtree: !0 }),
          n = [],
          l = 0;
        l < a.length;
        l++
      ) {
        var i = a[l].effect;
        i !== null && i.target === e && i.pseudoElement === t && n.push(a[l]);
      }
      return n;
    }),
    (ll.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    }));
  function Vh(e) {
    return {
      name: e,
      group: new ll("group", e),
      imagePair: new ll("image-pair", e),
      old: new ll("old", e),
      new: new ll("new", e),
    };
  }
  function It(e) {
    ((this._fragmentFiber = e),
      (this._observers = this._eventListeners = null));
  }
  It.prototype.addEventListener = function (e, t, a) {
    var n = null,
      l = null;
    if (!(
      a != null &&
      typeof a != "boolean" &&
      ((n = a.signal || null), n !== null && n.aborted)
    )) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (Qh(i, e, t, a) === -1) {
        var r = this,
          d = t;
        (a != null &&
          typeof a != "boolean" &&
          a.once === !0 &&
          (d = function (g) {
            (r.removeEventListener(e, t, a),
              typeof t == "function" ? t.call(this, g) : t.handleEvent(g));
          }),
          n !== null &&
            ((l = r.removeEventListener.bind(r, e, t, a)),
            n.addEventListener("abort", l, { once: !0 }),
            (l = n.removeEventListener.bind(n, "abort", l))),
          (n = Jl(a)),
          i.push({
            type: e,
            listener: t,
            optionsOrUseCapture: a,
            attachedListener: d,
            cleanup: l,
          }),
          m(this._fragmentFiber.child, !1, pv, e, d, n));
      }
      this._eventListeners = i;
    }
  };
  function pv(e, t, a, n) {
    return (V(e).addEventListener(t, a, n), !1);
  }
  It.prototype.removeEventListener = function (e, t, a) {
    var n = this._eventListeners;
    if (n !== null && ((t = Qh(n, e, t, a)), t !== -1)) {
      var l = n[t];
      a = l.attachedListener;
      var i = l.cleanup;
      ((l = Jl(l.optionsOrUseCapture)),
        m(this._fragmentFiber.child, !1, yv, e, a, l),
        n.splice(t, 1),
        i !== null && i());
    }
  };
  function yv(e, t, a, n) {
    return (V(e).removeEventListener(t, a, n), !1);
  }
  function Jl(e) {
    return e != null &&
      typeof e != "boolean" &&
      (e.once === !0 || e.signal instanceof AbortSignal)
      ? { capture: e.capture, passive: e.passive }
      : e;
  }
  function Xh(e) {
    return e == null
      ? "c=0"
      : typeof e == "boolean"
        ? "c=" + (e ? "1" : "0")
        : "c=" + (e.capture ? "1" : "0");
  }
  function Qh(e, t, a, n) {
    if (e.length === 0) return -1;
    n = Xh(n);
    for (var l = 0; l < e.length; l++) {
      var i = e[l];
      if (i.type === t && i.listener === a && Xh(i.optionsOrUseCapture) === n)
        return l;
    }
    return -1;
  }
  ((It.prototype.dispatchEvent = function (e) {
    var t = k(this._fragmentFiber);
    if (t === null) return !0;
    t = V(t);
    var a = this._eventListeners;
    if ((a !== null && 0 < a.length) || !e.bubbles) {
      var n =
        t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var l = 0; l < a.length; l++) {
          var i = a[l];
          n.addEventListener(
            i.type,
            i.attachedListener,
            Jl(i.optionsOrUseCapture),
          );
        }
      if ((t.appendChild(n), (e = n.dispatchEvent(e)), a))
        for (l = 0; l < a.length; l++)
          ((i = a[l]),
            n.removeEventListener(
              i.type,
              i.attachedListener,
              Jl(i.optionsOrUseCapture),
            ));
      return (t.removeChild(n), e);
    }
    return t.dispatchEvent(e);
  }),
    (It.prototype.focus = function (e) {
      m(this._fragmentFiber.child, !0, Kh, e, void 0, void 0);
    }));
  function Kh(e, t) {
    return e.tag === 6 ? !1 : ((e = V(e)), zv(e, t));
  }
  It.prototype.focusLast = function (e) {
    var t = [];
    m(this._fragmentFiber.child, !0, yu, t, void 0, void 0);
    for (var a = t.length - 1; 0 <= a && !Kh(t[a], e); a--);
  };
  function yu(e, t) {
    return (t.push(e), !1);
  }
  It.prototype.blur = function () {
    var e = k(this._fragmentFiber);
    e !== null &&
      ((e = V(e)),
      (e = Wi(e).activeElement),
      e !== null && m(this._fragmentFiber.child, !1, vv, e, void 0, void 0));
  };
  function vv(e, t) {
    return e.tag === 6
      ? !1
      : ((e = V(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  It.prototype.observeUsing = function (e) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(e),
      m(this._fragmentFiber.child, !1, bv, e, void 0, void 0));
  };
  function bv(e, t) {
    return (e.tag === 6 || ((e = V(e)), t.observe(e)), !1);
  }
  It.prototype.unobserveUsing = function (e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      (t.delete(e), m(this._fragmentFiber.child, !1, xv, e, void 0, void 0));
      for (var a = (t = 0); a < ya.length; a++) {
        var n = ya[a];
        n.fragmentInstance === this && n.observer === e
          ? e.unobserve(n.instance)
          : (ya[t++] = n);
      }
      ya.length = t;
    }
  };
  function xv(e, t) {
    return (e.tag === 6 || ((e = V(e)), t.unobserve(e)), !1);
  }
  var ya = [],
    vu = !1;
  function wv(e, t, a) {
    (ya.push({ fragmentInstance: e, observer: t, instance: a }),
      vu ||
        ((vu = !0),
        _v(function () {
          vu = !1;
          var n = ya;
          ya = [];
          for (var l = 0; l < n.length; l++) {
            var i = n[l];
            i.observer.unobserve(i.instance);
          }
        })));
  }
  It.prototype.getClientRects = function () {
    var e = [];
    return (m(this._fragmentFiber.child, !1, Sv, e, void 0, void 0), e);
  };
  function Sv(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      (a.selectNodeContents(e), t.push.apply(t, a.getClientRects()));
    } else ((e = V(e)), t.push.apply(t, e.getClientRects()));
    return !1;
  }
  ((It.prototype.getRootNode = function (e) {
    var t = k(this._fragmentFiber);
    return t === null ? this : V(t).getRootNode(e);
  }),
    (It.prototype.compareDocumentPosition = function (e) {
      var t = k(this._fragmentFiber);
      if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var a = [];
      m(this._fragmentFiber.child, !1, yu, a, void 0, void 0);
      var n = V(t);
      if (a.length === 0) {
        if (((a = n), B(this._fragmentFiber))) {
          e: {
            for (t = this._fragmentFiber.return; t !== null;) {
              if (t.tag === 4) {
                t = t.stateNode.containerInfo;
                break e;
              }
              if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
              t = t.return;
            }
            t = null;
          }
          t != null && (a = t);
        }
        t = this._fragmentFiber;
        var l = (n = a.compareDocumentPosition(e));
        return (
          a === e
            ? (l = Node.DOCUMENT_POSITION_CONTAINS)
            : n & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((a = D(t)[1]),
              a === null
                ? (l = Node.DOCUMENT_POSITION_PRECEDING)
                : ((e = V(a).compareDocumentPosition(e)),
                  (l =
                    e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((t = V(a[0])), (l = V(a[a.length - 1])));
      var i = B(this._fragmentFiber) ? t.parentElement : n;
      if (i == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((n = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (i =
          i.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var r = t.compareDocumentPosition(e),
        d = l.compareDocumentPosition(e),
        g =
          r & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          d & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (d =
          n &&
          i &&
          r & Node.DOCUMENT_POSITION_FOLLOWING &&
          d & Node.DOCUMENT_POSITION_PRECEDING),
        (t =
          (n && t === e) || (i && l === e) || g || d
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!n && t === e) || (!i && l === e)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : r),
        t & Node.DOCUMENT_POSITION_DISCONNECTED ||
        t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        jv(t, this._fragmentFiber, a[0], a[a.length - 1], e)
          ? t
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function jv(e, t, a, n, l) {
    var i = Hn(l);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((a = !!i))
        e: {
          for (; i !== null;) {
            if (i.tag === 7 && (i === t || i.alternate === t)) {
              a = !0;
              break e;
            }
            i = i.return;
          }
          a = !1;
        }
      return a;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return (
          (i = l.ownerDocument),
          l === i || l === i.documentElement || l === i.body
        );
      e: {
        for (i = t, t = k(t); i !== null;) {
          if (!(
            (i.tag !== 5 && i.tag !== 3 && i.tag !== 27) ||
            (i !== t && i.alternate !== t)
          )) {
            i = !0;
            break e;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING
      ? ((t = !!i) &&
          !(t = i === a) &&
          ((t = Ue(a, i, Le)),
          t === null
            ? (t = !1)
            : (m(t, !0, Ie, i, a), (i = X), (X = null), (t = i !== null))),
        t)
      : e & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((t = !!i) &&
            !(t = i === n) &&
            ((t = Ue(n, i, Le)),
            t === null
              ? (t = !1)
              : (m(t, !0, Ke, i, n),
                (i = X),
                (ve = X = null),
                (t = i !== null))),
          t)
        : !1;
  }
  function Zh(e, t) {
    var a = e.ownerDocument.createRange();
    (a.selectNodeContents(e),
      (e = a.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + e.left,
        t
          ? window.scrollY + e.top
          : window.scrollY + e.bottom - window.innerHeight,
      ));
  }
  It.prototype.scrollIntoView = function (e) {
    if (typeof e == "object") throw Error(f(566));
    var t = [];
    m(this._fragmentFiber.child, !1, yu, t, void 0, void 0);
    var a = e !== !1;
    if (t.length === 0) {
      var n = D(this._fragmentFiber);
      if (
        ((n = a ? n[1] || n[0] || k(this._fragmentFiber) : n[0] || n[1]),
        n === null)
      )
        return;
      if (n.tag === 6) {
        ((e = V(n)), Zh(e, a));
        return;
      }
      if (((n = V(n)), n.nodeType !== 9)) {
        if (n.nodeType === 11) {
          ((a = "host" in n ? n.host : null),
            a !== null && a.scrollIntoView(e));
          return;
        }
        n.scrollIntoView(e);
      }
    }
    for (n = a ? t.length - 1 : 0; n !== (a ? -1 : t.length);) {
      var l = t[n];
      (l.tag === 6 ? ((l = V(l)), Zh(l, a)) : V(l).scrollIntoView(e),
        (n += a ? -1 : 1));
    }
  };
  function Nv(e, t) {
    return ((e = V(e)), Jh(e, t), !1);
  }
  function Jh(e, t) {
    (e.reactFragments == null && (e.reactFragments = new Set()),
      e.reactFragments.add(t));
  }
  function Fh(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var l = a[n];
        e.addEventListener(
          l.type,
          l.attachedListener,
          Jl(l.optionsOrUseCapture),
        );
      }
    e.nodeType !== 3 &&
      ((a = t._observers),
      a !== null &&
        a.forEach(function (i) {
          for (var r = 0, d = 0; d < ya.length; d++) {
            var g = ya[d];
            (g.fragmentInstance !== t ||
              g.observer !== i ||
              g.instance !== e) &&
              (ya[r++] = g);
          }
          ((ya.length = r), i.observe(e));
        }),
      Jh(e, t));
  }
  function Tv(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var l = a[n];
        e.removeEventListener(
          l.type,
          l.attachedListener,
          Jl(l.optionsOrUseCapture),
        );
      }
    e.nodeType !== 3 &&
      ((a = t._observers),
      a !== null &&
        a.forEach(function (i) {
          typeof i.rootMargin == "string" ? wv(t, i, e) : i.unobserve(e);
        }),
      e.reactFragments != null && e.reactFragments.delete(t));
  }
  function bu(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var a = t;
      switch (((t = t.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (bu(a), No(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function Ev(e, t, a, n) {
    for (; e.nodeType === 1;) {
      var l = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (n) {
        if (!e[gi])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((i = e.getAttribute("rel")),
                i === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== l.rel ||
                e.getAttribute("href") !==
                  (l.href == null || l.href === "" ? null : l.href) ||
                e.getAttribute("crossorigin") !==
                  (l.crossOrigin == null ? null : l.crossOrigin) ||
                e.getAttribute("title") !== (l.title == null ? null : l.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((i = e.getAttribute("src")),
                (i !== (l.src == null ? null : l.src) ||
                  e.getAttribute("type") !== (l.type == null ? null : l.type) ||
                  e.getAttribute("crossorigin") !==
                    (l.crossOrigin == null ? null : l.crossOrigin)) &&
                  i &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && e.getAttribute("name") === i) return e;
      } else return e;
      if (((e = sa(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function Cv(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !a) ||
        ((e = sa(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Ih(e, t) {
    for (; e.nodeType !== 8;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = sa(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function xu(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function wu(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function Av(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading") t();
    else {
      var n = function () {
        (t(), a.removeEventListener("DOMContentLoaded", n));
      };
      (a.addEventListener("DOMContentLoaded", n), (e._reactRetry = n));
    }
  }
  function sa(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Su = null;
  function Wh(e) {
    e = e.nextSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0) return sa(e.nextSibling);
          t--;
        } else
          (a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function $h(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else (a !== "/$" && a !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function zv(e, t) {
    function a() {
      n = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var n = !1;
    try {
      (e.ownerDocument.addEventListener("focus", a, !0),
        (e.focus || HTMLElement.prototype.focus).call(e, t));
    } finally {
      e.ownerDocument.removeEventListener("focus", a, !0);
    }
    return n;
  }
  function _v(e) {
    Bh(function () {
      Bh(function (t) {
        return e(t);
      });
    });
  }
  function Ph(e, t, a) {
    switch (((t = Wi(a)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(f(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(f(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(f(454));
        return e;
      default:
        throw Error(f(451));
    }
  }
  function eg(e, t, a) {
    for (var n in a) {
      var l = a[n];
      a.hasOwnProperty(n) && l != null && _e(e, t, n, null, iv, l);
    }
    (a.dangerouslySetInnerHTML != null && (e.textContent = ""),
      e.onclick === xa && (e.onclick = null),
      No(e));
  }
  function ju(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    No(e);
  }
  var ra = new Map(),
    tg = new Set();
  function $i(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Fa = te.d;
  te.d = { f: kv, r: Ov, D: Mv, C: Dv, L: Rv, m: Uv, X: Bv, S: Hv, M: qv };
  function kv() {
    var e = Fa.f(),
      t = Cs();
    return e || t;
  }
  function Ov(e) {
    var t = ml(e);
    t !== null && t.tag === 5 && t.type === "form" ? nm(t) : Fa.r(e);
  }
  var Fl = typeof document > "u" ? null : document;
  function ag(e, t, a) {
    var n = Fl;
    if (n && typeof t == "string" && t) {
      var l = ea(t);
      ((l = 'link[rel="' + e + '"][href="' + l + '"]'),
        typeof a == "string" && (l += '[crossorigin="' + a + '"]'),
        tg.has(l) ||
          (tg.add(l),
          (e = { rel: e, crossOrigin: a, href: t }),
          n.querySelector(l) === null &&
            ((t = n.createElement("link")),
            xt(t, "link", e),
            ct(t),
            n.head.appendChild(t))));
    }
  }
  function Mv(e) {
    (Fa.D(e), ag("dns-prefetch", e, null));
  }
  function Dv(e, t) {
    (Fa.C(e, t), ag("preconnect", e, t));
  }
  function Rv(e, t, a) {
    Fa.L(e, t, a);
    var n = Fl;
    if (n && e && t) {
      var l = 'link[rel="preload"][as="' + ea(t) + '"]';
      t === "image" && a && a.imageSrcSet
        ? ((l += '[imagesrcset="' + ea(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (l += '[imagesizes="' + ea(a.imageSizes) + '"]'))
        : (l += '[href="' + ea(e) + '"]');
      var i = l;
      switch (t) {
        case "style":
          i = Il(e);
          break;
        case "script":
          i = Wl(e);
      }
      if (!(
        ra.has(i) ||
        ((e = ne(
          {
            rel: "preload",
            href: t === "image" && a && a.imageSrcSet ? void 0 : e,
            as: t,
          },
          a,
        )),
        ra.set(i, e),
        n.querySelector(l) !== null ||
          (t === "style" && n.querySelector(Pi(i))) ||
          (t === "script" && n.querySelector(eo(i))))
      )) {
        var r = n.createElement("link");
        (xt(r, "link", e),
          t === "style" &&
            ((r[jo] = !0),
            (r.onload = r.onerror =
              function () {
                gf(r);
              })),
          ct(r),
          n.head.appendChild(r));
      }
    }
  }
  function Uv(e, t) {
    Fa.m(e, t);
    var a = Fl;
    if (a && e) {
      var n = t && typeof t.as == "string" ? t.as : "script",
        l =
          'link[rel="modulepreload"][as="' + ea(n) + '"][href="' + ea(e) + '"]',
        i = l;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Wl(e);
      }
      if (
        !ra.has(i) &&
        ((e = ne({ rel: "modulepreload", href: e }, t)),
        ra.set(i, e),
        a.querySelector(l) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(eo(i))) return;
        }
        ((n = a.createElement("link")),
          xt(n, "link", e),
          ct(n),
          a.head.appendChild(n));
      }
    }
  }
  function Hv(e, t, a) {
    Fa.S(e, t, a);
    var n = Fl;
    if (n && e) {
      var l = hl(n).hoistableStyles,
        i = Il(e);
      t = t || "default";
      var r = l.get(i);
      if (!r) {
        var d = { loading: 0, preload: null };
        if ((r = n.querySelector(Pi(i)))) d.loading = 5;
        else {
          ((e = ne({ rel: "stylesheet", href: e, "data-precedence": t }, a)),
            (a = ra.get(i)) && Nu(e, a));
          var g = (r = n.createElement("link"));
          (ct(g),
            xt(g, "link", e),
            (g._p = new Promise(function (j, A) {
              ((g.onload = j), (g.onerror = A));
            })),
            g.addEventListener("load", function () {
              d.loading |= 1;
            }),
            g.addEventListener("error", function () {
              d.loading |= 2;
            }),
            (d.loading |= 4),
            Ds(r, t, n));
        }
        ((r = { type: "stylesheet", instance: r, count: 1, state: d }),
          l.set(i, r));
      }
    }
  }
  function Bv(e, t) {
    Fa.X(e, t);
    var a = Fl;
    if (a && e) {
      var n = hl(a).hoistableScripts,
        l = Wl(e),
        i = n.get(l);
      i ||
        ((i = a.querySelector(eo(l))),
        i ||
          ((e = ne({ src: e, async: !0 }, t)),
          (t = ra.get(l)) && Tu(e, t),
          (i = a.createElement("script")),
          ct(i),
          xt(i, "link", e),
          a.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        n.set(l, i));
    }
  }
  function qv(e, t) {
    Fa.M(e, t);
    var a = Fl;
    if (a && e) {
      var n = hl(a).hoistableScripts,
        l = Wl(e),
        i = n.get(l);
      i ||
        ((i = a.querySelector(eo(l))),
        i ||
          ((e = ne({ src: e, async: !0, type: "module" }, t)),
          (t = ra.get(l)) && Tu(e, t),
          (i = a.createElement("script")),
          ct(i),
          xt(i, "link", e),
          a.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        n.set(l, i));
    }
  }
  function ng(e, t, a, n) {
    var l = (l = va.current) ? $i(l) : null;
    if (!l) throw Error(f(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((a = Il(a.href)),
            (t = hl(l).hoistableStyles),
            (n = t.get(a)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              t.set(a, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          e = Il(a.href);
          var i = hl(l).hoistableStyles,
            r = i.get(e);
          if (
            (r ||
              ((l = l.ownerDocument || l),
              (r = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              i.set(e, r),
              (i = l.querySelector(Pi(e)))
                ? i._p || ((r.instance = i), (r.state.loading = 5))
                : ((i = ra.get(e)),
                  i ||
                    ((i = {
                      rel: "preload",
                      as: "style",
                      href: a.href,
                      crossOrigin: a.crossOrigin,
                      integrity: a.integrity,
                      media: a.media,
                      hrefLang: a.hrefLang,
                      referrerPolicy: a.referrerPolicy,
                    }),
                    ra.set(e, i)),
                  Lv(l, e, i, r.state))),
            t && n === null)
          )
            throw Error(f(528, ""));
          return r;
        }
        if (t && n !== null) throw Error(f(529, ""));
        return null;
      case "script":
        return (
          (t = a.async),
          (a = a.src),
          typeof a == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((a = Wl(a)),
              (t = hl(l).hoistableScripts),
              (n = t.get(a)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                t.set(a, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(f(444, e));
    }
  }
  function Il(e) {
    return 'href="' + ea(e) + '"';
  }
  function Pi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function lg(e) {
    return ne({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function Lv(e, t, a, n) {
    if ((t = e.querySelector('link[rel="preload"][as="style"][' + t + "]"))) {
      if (t[jo] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      ((t = e.createElement("link")),
        (t[jo] = !0),
        (t.onload = t.onerror = gf.bind(null, t)),
        xt(t, "link", a),
        ct(t),
        e.head.appendChild(t));
    ((n.preload = t),
      t.addEventListener("load", function () {
        return (n.loading |= 1);
      }),
      t.addEventListener("error", function () {
        return (n.loading |= 2);
      }));
  }
  function Wl(e) {
    return '[src="' + ea(e) + '"]';
  }
  function eo(e) {
    return "script[async]" + e;
  }
  function ig(e, t, a) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var n = e.querySelector('style[data-href~="' + ea(a.href) + '"]');
          if (n) return ((t.instance = n), ct(n), n);
          var l = ne({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (e.ownerDocument || e).createElement("style")),
            ct(n),
            xt(n, "style", l),
            Ds(n, a.precedence, e),
            (t.instance = n)
          );
        case "stylesheet":
          l = Il(a.href);
          var i = e.querySelector(Pi(l));
          if (i) return ((t.state.loading |= 4), (t.instance = i), ct(i), i);
          ((n = lg(a)),
            (l = ra.get(l)) && Nu(n, l),
            (i = (e.ownerDocument || e).createElement("link")),
            ct(i));
          var r = i;
          return (
            (r._p = new Promise(function (d, g) {
              ((r.onload = d), (r.onerror = g));
            })),
            xt(i, "link", n),
            (t.state.loading |= 4),
            Ds(i, a.precedence, e),
            (t.instance = i)
          );
        case "script":
          return (
            (i = Wl(a.src)),
            (l = e.querySelector(eo(i)))
              ? ((t.instance = l), ct(l), l)
              : ((n = a),
                (l = ra.get(i)) && ((n = ne({}, a)), Tu(n, l)),
                (e = e.ownerDocument || e),
                (l = e.createElement("script")),
                ct(l),
                xt(l, "link", n),
                e.head.appendChild(l),
                (t.instance = l))
          );
        case "void":
          return null;
        default:
          throw Error(f(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((n = t.instance), (t.state.loading |= 4), Ds(n, a.precedence, e));
    return t.instance;
  }
  function Ds(e, t, a) {
    for (
      var n = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        l = n.length ? n[n.length - 1] : null,
        i = l,
        r = 0;
      r < n.length;
      r++
    ) {
      var d = n[r];
      if (d.dataset.precedence === t) i = d;
      else if (i !== l) break;
    }
    i
      ? i.parentNode.insertBefore(e, i.nextSibling)
      : ((t = a.nodeType === 9 ? a.head : a), t.insertBefore(e, t.firstChild));
  }
  function Nu(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function Tu(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var Rs = null;
  function og(e, t, a) {
    if (Rs === null) {
      var n = new Map(),
        l = (Rs = new Map());
      l.set(a, n);
    } else ((l = Rs), (n = l.get(a)), n || ((n = new Map()), l.set(a, n)));
    if (n.has(e)) return n;
    for (
      n.set(e, null), a = a.getElementsByTagName(e), l = 0;
      l < a.length;
      l++
    ) {
      var i = a[l];
      if (
        !(
          i[gi] ||
          i[gt] ||
          (e === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var r = i.getAttribute(t) || "";
        r = e + r;
        var d = n.get(r);
        d ? d.push(i) : n.set(r, [i]);
      }
    }
    return n;
  }
  function Eu(e, t, a) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        a,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function Yv(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function sg(e, t) {
    return (
      e === "img" &&
      t.src != null &&
      t.src !== "" &&
      t.onLoad == null &&
      t.loading !== "lazy"
    );
  }
  function rg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function cg(e) {
    return (
      (e.width || 100) *
      (e.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function ug(e, t) {
    typeof t.decode == "function" &&
      (e.imgCount++,
      t.complete || ((e.imgBytes += cg(t)), e.suspenseyImages.push(t)),
      (e = Xv.bind(e)),
      t.decode().then(e, e));
  }
  function Gv(e, t, a, n) {
    if (
      a.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (a.state.loading & 4) === 0
    ) {
      if (a.instance === null) {
        var l = Il(n.href),
          i = t.querySelector(Pi(l));
        if (i) {
          ((t = i._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = to.bind(e)), t.then(e, e)),
            (a.state.loading |= 4),
            (a.instance = i),
            ct(i));
          return;
        }
        ((i = t.ownerDocument || t),
          (n = lg(n)),
          (l = ra.get(l)) && Nu(n, l),
          (i = i.createElement("link")),
          ct(i));
        var r = i;
        ((r._p = new Promise(function (d, g) {
          ((r.onload = d), (r.onerror = g));
        })),
          xt(i, "link", n),
          (a.instance = i));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(a, t),
        (t = a.state.preload) &&
          (a.state.loading & 3) === 0 &&
          (e.count++,
          (a = to.bind(e)),
          t.addEventListener("load", a),
          t.addEventListener("error", a)));
    }
  }
  var Us = 0;
  function Vv(e, t) {
    return (
      e.stylesheets && e.count === 0 && Bs(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (a) {
            var n = setTimeout(function () {
              if ((e.stylesheets && Bs(e, e.stylesheets), e.unsuspend)) {
                var i = e.unsuspend;
                ((e.unsuspend = null), i());
              }
            }, 6e4 + t);
            0 < e.imgBytes && Us === 0 && (Us = 62500 * sv());
            var l = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && Bs(e, e.stylesheets), e.unsuspend))
                ) {
                  var i = e.unsuspend;
                  ((e.unsuspend = null), i());
                }
              },
              (e.imgBytes > Us ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = a),
              function () {
                ((e.unsuspend = null), clearTimeout(n), clearTimeout(l));
              }
            );
          }
        : null
    );
  }
  function fg(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Bs(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        ((e.unsuspend = null), t());
      }
    }
  }
  function to() {
    (this.count--, fg(this));
  }
  function Xv() {
    (this.imgCount--, fg(this));
  }
  var Hs = null;
  function Bs(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (Hs = new Map()),
        t.forEach(Qv, e),
        (Hs = null),
        to.call(e)));
  }
  function Qv(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Hs.get(e);
      if (a) var n = a.get(null);
      else {
        ((a = new Map()), Hs.set(e, a));
        for (
          var l = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            i = 0;
          i < l.length;
          i++
        ) {
          var r = l[i];
          (r.nodeName === "LINK" || r.getAttribute("media") !== "not all") &&
            (a.set(r.dataset.precedence, r), (n = r));
        }
        n && a.set(null, n);
      }
      ((l = t.instance),
        (r = l.getAttribute("data-precedence")),
        (i = a.get(r) || n),
        i === n && a.set(null, l),
        a.set(r, l),
        this.count++,
        (n = to.bind(this)),
        l.addEventListener("load", n),
        l.addEventListener("error", n),
        i
          ? i.parentNode.insertBefore(l, i.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(l, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var $l = {
    $$typeof: Se,
    Provider: null,
    Consumer: null,
    _currentValue: ot,
    _currentValue2: ot,
    _threadCount: 0,
  };
  function Kv(e, t, a, n, l, i, r, d, g) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = or(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = or(0)),
      (this.hiddenUpdates = or(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = l),
      (this.onCaughtError = i),
      (this.onRecoverableError = r),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = g),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function dg(e, t, a, n, l, i, r, d, g, j, A, M) {
    return (
      (e = new Kv(e, t, a, r, g, j, A, M, d)),
      (t = 1),
      i === !0 && (t |= 24),
      (i = Rt(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (t = Yr()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (i.memoizedState = { element: n, isDehydrated: a, cache: t }),
      Qr(i),
      e
    );
  }
  function mg(e) {
    return e ? ((e = Nl), e) : Nl;
  }
  function hg(e, t, a, n, l, i) {
    ((l = mg(l)),
      n.context === null ? (n.context = l) : (n.pendingContext = l),
      (n = fn(t)),
      (n.payload = { element: a }),
      (i = i === void 0 ? null : i),
      i !== null && (n.callback = i),
      (a = dn(e, n, t)),
      a !== null && (qt(a, e, t), Oi(a, e, t)));
  }
  function gg(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Cu(e, t) {
    (gg(e, t), (e = e.alternate) && gg(e, t));
  }
  function pg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Yn(e, 67108864);
      (t !== null && qt(t, e, 67108864), Cu(e, 67108864));
    }
  }
  function yg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ft();
      t = sr(t);
      var a = Yn(e, t);
      (a !== null && qt(a, e, t), Cu(e, t));
    }
  }
  var Pl = !0;
  function Zv(e, t, a, n) {
    var l = F.T;
    F.T = null;
    var i = te.p;
    try {
      ((te.p = 2), Au(e, t, a, n));
    } finally {
      ((te.p = i), (F.T = l));
    }
  }
  function Jv(e, t, a, n) {
    var l = F.T;
    F.T = null;
    var i = te.p;
    try {
      ((te.p = 8), Au(e, t, a, n));
    } finally {
      ((te.p = i), (F.T = l));
    }
  }
  function Au(e, t, a, n) {
    if (Pl) {
      var l = zu(n);
      if (l === null) (cu(e, t, n, qs, a), bg(e, n));
      else if (Iv(l, e, t, a, n)) n.stopPropagation();
      else if ((bg(e, n), t & 4 && -1 < Fv.indexOf(e))) {
        for (; l !== null;) {
          var i = ml(l);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var r = Un(i.pendingLanes);
                  if (r !== 0) {
                    var d = i;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; r;) {
                      var g = 1 << (31 - je(r));
                      ((d.entanglements[1] |= g), (r &= ~g));
                    }
                    (_a(i), (Ne & 6) === 0 && ((Ns = Nt() + 500), Ji(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((d = Yn(i, 2)), d !== null && qt(d, i, 2), Cs(), Cu(i, 2));
            }
          if (((i = zu(n)), i === null && cu(e, t, n, qs, a), i === l)) break;
          l = i;
        }
        l !== null && n.stopPropagation();
      } else cu(e, t, n, null, a);
    }
  }
  function zu(e) {
    return ((e = hr(e)), _u(e));
  }
  var qs = null;
  function _u(e) {
    if (((qs = null), (e = Hn(e)), e !== null)) {
      var t = y(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (((e = b(t)), e !== null)) return e;
          e = null;
        } else if (a === 31) {
          if (((e = w(t)), e !== null)) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((qs = e), null);
  }
  function vg(e) {
    switch (e) {
      case "beforetoggle":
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
      case "seeked":
      case "submit":
      case "toggle":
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
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (ci()) {
          case fa:
            return 2;
          case ui:
            return 8;
          case fl:
          case xo:
            return 32;
          case fi:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ku = !1,
    Nn = null,
    Tn = null,
    En = null,
    ao = new Map(),
    no = new Map(),
    Cn = [],
    Fv =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function bg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Nn = null;
        break;
      case "dragenter":
      case "dragleave":
        Tn = null;
        break;
      case "mouseover":
      case "mouseout":
        En = null;
        break;
      case "pointerover":
      case "pointerout":
        ao.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        no.delete(t.pointerId);
    }
  }
  function lo(e, t, a, n, l, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: a,
          eventSystemFlags: n,
          nativeEvent: i,
          targetContainers: [l],
        }),
        t !== null && ((t = ml(t)), t !== null && pg(t)),
        e)
      : ((e.eventSystemFlags |= n),
        (t = e.targetContainers),
        l !== null && t.indexOf(l) === -1 && t.push(l),
        e);
  }
  function Iv(e, t, a, n, l) {
    switch (t) {
      case "focusin":
        return ((Nn = lo(Nn, e, t, a, n, l)), !0);
      case "dragenter":
        return ((Tn = lo(Tn, e, t, a, n, l)), !0);
      case "mouseover":
        return ((En = lo(En, e, t, a, n, l)), !0);
      case "pointerover":
        var i = l.pointerId;
        return (ao.set(i, lo(ao.get(i) || null, e, t, a, n, l)), !0);
      case "gotpointercapture":
        return (
          (i = l.pointerId),
          no.set(i, lo(no.get(i) || null, e, t, a, n, l)),
          !0
        );
    }
    return !1;
  }
  function xg(e) {
    var t = Hn(e.target);
    if (t !== null) {
      var a = y(t);
      if (a !== null) {
        if (((t = a.tag), t === 13)) {
          if (((t = b(a)), t !== null)) {
            ((e.blockedOn = t),
              df(e.priority, function () {
                yg(a);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = w(a)), t !== null)) {
            ((e.blockedOn = t),
              df(e.priority, function () {
                yg(a);
              }));
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ls(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var a = zu(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var n = new a.constructor(a.type, a);
        ((mr = n), a.target.dispatchEvent(n), (mr = null));
      } else return ((t = ml(a)), t !== null && pg(t), (e.blockedOn = a), !1);
      t.shift();
    }
    return !0;
  }
  function wg(e, t, a) {
    Ls(e) && a.delete(t);
  }
  function Wv() {
    ((ku = !1),
      Nn !== null && Ls(Nn) && (Nn = null),
      Tn !== null && Ls(Tn) && (Tn = null),
      En !== null && Ls(En) && (En = null),
      ao.forEach(wg),
      no.forEach(wg));
  }
  function Ys(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      ku ||
        ((ku = !0),
        o.unstable_scheduleCallback(o.unstable_NormalPriority, Wv)));
  }
  var Gs = null;
  function Sg(e) {
    Gs !== e &&
      ((Gs = e),
      o.unstable_scheduleCallback(o.unstable_NormalPriority, function () {
        Gs === e && (Gs = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t],
            n = e[t + 1],
            l = e[t + 2];
          if (typeof n != "function") {
            if (_u(n || a) === null) continue;
            break;
          }
          var i = ml(a);
          i !== null &&
            (e.splice(t, 3),
            (t -= 3),
            dc(i, { pending: !0, data: l, method: a.method, action: n }, n, l));
        }
      }));
  }
  function ei(e) {
    function t(g) {
      return Ys(g, e);
    }
    (Nn !== null && Ys(Nn, e),
      Tn !== null && Ys(Tn, e),
      En !== null && Ys(En, e),
      ao.forEach(t),
      no.forEach(t));
    for (var a = 0; a < Cn.length; a++) {
      var n = Cn[a];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < Cn.length && ((a = Cn[0]), a.blockedOn === null);)
      (xg(a), a.blockedOn === null && Cn.shift());
    if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
      for (n = 0; n < a.length; n += 3) {
        var l = a[n],
          i = a[n + 1],
          r = l[Dt] || null;
        if (typeof i == "function") r || Sg(a);
        else if (r) {
          var d = null;
          if (i && i.hasAttribute("formAction")) {
            if (((l = i), (r = i[Dt] || null))) d = r.formAction;
            else if (_u(l) !== null) continue;
          } else d = r.action;
          (typeof d == "function" ? (a[n + 1] = d) : (a.splice(n, 3), (n -= 3)),
            Sg(a));
        }
      }
  }
  function jg() {
    function e(i) {
      i.canIntercept &&
        i.info === "react-transition" &&
        i.intercept({
          handler: function () {
            return new Promise(function (r) {
              return (l = r);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (l !== null && (l(), (l = null)), n || setTimeout(a, 20));
    }
    function a() {
      if (!n && !navigation.transition) {
        var i = navigation.currentEntry;
        i &&
          i.url != null &&
          navigation.navigate(i.url, {
            state: i.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        l = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(a, 100),
        function () {
          ((n = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            l !== null && (l(), (l = null)));
        }
      );
    }
  }
  function Ou(e) {
    this._internalRoot = e;
  }
  ((Vs.prototype.render = Ou.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(f(409));
      var a = t.current,
        n = Ft();
      hg(a, n, e, t, null, null);
    }),
    (Vs.prototype.unmount = Ou.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (hg(e.current, 2, null, e, null, null), Cs(), (t[dl] = null));
        }
      }));
  function Vs(e) {
    this._internalRoot = e;
  }
  Vs.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = ff();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Cn.length && t !== 0 && t < Cn[a].priority; a++);
      (Cn.splice(a, 0, e), a === 0 && xg(e));
    }
  };
  var Ng = u.version;
  if (Ng !== "19.3.1") throw Error(f(527, Ng, "19.3.1"));
  te.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(f(188))
        : ((e = Object.keys(e).join(",")), Error(f(268, e)));
    return (
      (e = N(t)),
      (e = e !== null ? _(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var $v = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: F,
    reconcilerVersion: "19.3.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Xs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Xs.isDisabled && Xs.supportsFiber)
      try {
        ((Ve = Xs.inject($v)), (ke = Xs));
      } catch {}
  }
  return (
    (oo.createRoot = function (e, t) {
      if (!h(e)) throw Error(f(299));
      var a = !1,
        n = "",
        l = mm,
        i = hm,
        r = gm;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (n = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (l = t.onUncaughtError),
          t.onCaughtError !== void 0 && (i = t.onCaughtError),
          t.onRecoverableError !== void 0 && (r = t.onRecoverableError)),
        (t = dg(e, 1, !1, null, null, a, n, null, l, i, r, jg)),
        (e[dl] = t.current),
        ru(e),
        new Ou(t)
      );
    }),
    (oo.hydrateRoot = function (e, t, a) {
      if (!h(e)) throw Error(f(299));
      var n = !1,
        l = "",
        i = mm,
        r = hm,
        d = gm,
        g = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (n = !0),
          a.identifierPrefix !== void 0 && (l = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (i = a.onUncaughtError),
          a.onCaughtError !== void 0 && (r = a.onCaughtError),
          a.onRecoverableError !== void 0 && (d = a.onRecoverableError),
          a.formState !== void 0 && (g = a.formState)),
        (t = dg(e, 1, !0, t, a ?? null, n, l, g, i, r, d, jg)),
        (t.context = mg(null)),
        (a = t.current),
        (n = Ft()),
        (n = sr(n)),
        (l = fn(n)),
        (l.callback = null),
        dn(a, l, n),
        (a = n),
        (t.current.lanes = a),
        hi(t, a),
        _a(t),
        (e[dl] = t.current),
        ru(e),
        new Vs(t)
      );
    }),
    (oo.version = "19.3.1"),
    oo
  );
}
var Dg;
function cb() {
  if (Dg) return Du.exports;
  Dg = 1;
  function o() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (u) {
        console.error(u);
      }
  }
  return (o(), (Du.exports = rb()), Du.exports);
}
var ub = cb();
const fb = {"/media/writing.webp": "/responsive/writing.webp.webp 680w, /media/writing.webp 1150w", "/media/event-1.webp": "/responsive/event-1.webp.webp 680w, /media/event-1.webp 1500w", "/media/event-17.webp": "/responsive/event-17.webp.webp 680w, /media/event-17.webp 998w", "/media/first.webp": "/responsive/first.webp.webp 680w, /media/first.webp 1150w", "/media/event-19.webp": "/responsive/event-19.webp.webp 680w, /media/event-19.webp 1500w", "/media/event-13.webp": "/responsive/event-13.webp.webp 680w, /media/event-13.webp 1244w", "/media/dara.webp": "/responsive/dara.webp.webp 680w, /media/dara.webp 1491w", "/media/book-talking.webp": "/responsive/book-talking.webp.webp 680w, /media/book-talking.webp 1380w", "/media/book-audience.webp": "/responsive/book-audience.webp.webp 680w, /media/book-audience.webp 1380w", "/media/bazaar-portrait.jpg": "/responsive/bazaar-portrait.jpg.webp 680w, /media/bazaar-portrait.jpg 1131w", "/media/color-coded-community_77bbbc61.jpg": "/responsive/color-coded-community_77bbbc61.jpg.webp 680w, /media/color-coded-community_77bbbc61.jpg 1080w", "/media/book-group.jpg": "/responsive/book-group.jpg.webp 680w, /media/book-group.jpg 1600w", "/media/event-4.webp": "/responsive/event-4.webp.webp 680w, /media/event-4.webp 1500w", "/media/YRF-2027-3.png": "/responsive/YRF-2027-3.png.webp 680w, /media/YRF-2027-3.png 1080w", "/media/walk.webp": "/responsive/walk.webp.webp 680w, /media/walk.webp 1080w", "/media/event-25.webp": "/responsive/event-25.webp.webp 680w, /media/event-25.webp 1550w", "/media/sparks-misfit.webp": "/responsive/sparks-misfit.webp.webp 680w, /media/sparks-misfit.webp 1380w", "/media/friends.webp": "/responsive/friends.webp.webp 680w, /media/friends.webp 1140w", "/media/event-2.webp": "/responsive/event-2.webp.webp 680w, /media/event-2.webp 1500w", "/media/iyacc-urmila.webp": "/responsive/iyacc-urmila.webp.webp 680w, /media/iyacc-urmila.webp 1000w", "/media/IMG_3183.webp": "/responsive/IMG_3183.webp.webp 680w, /media/IMG_3183.webp 1620w", "/media/event-16.webp": "/responsive/event-16.webp.webp 680w, /media/event-16.webp 1500w", "/media/IMG_3212.webp": "/responsive/IMG_3212.webp.webp 680w, /media/IMG_3212.webp 1620w", "/media/YRF-2027-1.png": "/responsive/YRF-2027-1.png.webp 680w, /media/YRF-2027-1.png 1080w", "/media/green-readers.webp": "/responsive/green-readers.webp.webp 680w, /media/green-readers.webp 1213w", "/media/event-22.webp": "/responsive/event-22.webp.webp 680w, /media/event-22.webp 1550w", "/media/author_photo.jpg": "/responsive/author_photo.jpg.webp 680w, /media/author_photo.jpg 1648w", "/media/sparks-audience.webp": "/responsive/sparks-audience.webp.webp 680w, /media/sparks-audience.webp 1380w", "/media/event-7.webp": "/responsive/event-7.webp.webp 680w, /media/event-7.webp 1303w", "/media/album29.webp": "/responsive/album29.webp.webp 680w, /media/album29.webp 1600w", "/media/YRF-2027-2.png": "/responsive/YRF-2027-2.png.webp 680w, /media/YRF-2027-2.png 1080w", "/media/green-room.webp": "/responsive/green-room.webp.webp 680w, /media/green-room.webp 1220w", "/media/table.webp": "/responsive/table.webp.webp 680w, /media/table.webp 1120w", "/media/book-author.webp": "/responsive/book-author.webp.webp 680w, /media/book-author.webp 916w", "/media/event-5.webp": "/responsive/event-5.webp.webp 680w, /media/event-5.webp 1500w", "/media/event-15.webp": "/responsive/event-15.webp.webp 680w, /media/event-15.webp 1500w"};
function Ee({ src: o, sizes: u, ...c }) {
  const h =
    !(typeof window < "u" && window.location.protocol === "file:") &&
    typeof o == "string"
      ? fb[o]
      : void 0;
  return s.jsx("img", {
    ...c,
    src: o,
    srcSet: h,
    sizes: h ? u || "(min-width: 1024px) 580px, 100vw" : void 0,
  });
}
var L = Ws();
const Y = sp(L),
  Iu = eb({ __proto__: null, default: Y }, [L]);
function db(o, u) {
  if (o instanceof RegExp) return { keys: !1, pattern: o };
  var c,
    f,
    h,
    y,
    b = [],
    w = "",
    E = o.split("/");
  for (E[0] || E.shift(); (h = E.shift());)
    ((c = h[0]),
      c === "*"
        ? (b.push(c), (w += h[1] === "?" ? "(?:/(.*))?" : "/(.*)"))
        : c === ":"
          ? ((f = h.indexOf("?", 1)),
            (y = h.indexOf(".", 1)),
            b.push(h.substring(1, ~f ? f : ~y ? y : h.length)),
            (w += ~f && !~y ? "(?:/([^/]+?))?" : "/([^/]+?)"),
            ~y && (w += (~f ? "?" : "") + "\\" + h.substring(y)))
          : (w += "/" + h));
  return {
    keys: b,
    pattern: new RegExp("^" + w + (u ? "(?=$|/)" : "/?$"), "i"),
  };
}
var qu = { exports: {} },
  Lu = {};
var Rg;
function mb() {
  if (Rg) return Lu;
  Rg = 1;
  var o = Ws();
  function u(m, k) {
    return (m === k && (m !== 0 || 1 / m === 1 / k)) || (m !== m && k !== k);
  }
  var c = typeof Object.is == "function" ? Object.is : u,
    f = o.useState,
    h = o.useEffect,
    y = o.useLayoutEffect,
    b = o.useDebugValue;
  function w(m, k) {
    var B = k(),
      D = f({ inst: { value: B, getSnapshot: k } }),
      I = D[0].inst,
      V = D[1];
    return (
      y(
        function () {
          ((I.value = B), (I.getSnapshot = k), E(I) && V({ inst: I }));
        },
        [m, B, k],
      ),
      h(
        function () {
          return (
            E(I) && V({ inst: I }),
            m(function () {
              E(I) && V({ inst: I });
            })
          );
        },
        [m],
      ),
      b(B),
      B
    );
  }
  function E(m) {
    var k = m.getSnapshot;
    m = m.value;
    try {
      var B = k();
      return !c(m, B);
    } catch {
      return !0;
    }
  }
  function N(m, k) {
    return k();
  }
  var _ =
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
      ? N
      : w;
  return (
    (Lu.useSyncExternalStore =
      o.useSyncExternalStore !== void 0 ? o.useSyncExternalStore : _),
    Lu
  );
}
var Ug;
function hb() {
  return (Ug || ((Ug = 1), (qu.exports = mb())), qu.exports);
}
var gb = hb();
const pb = Iu.useInsertionEffect,
  yb =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  vb = yb ? L.useLayoutEffect : L.useEffect,
  bb = pb || vb,
  cp = (o) => {
    const u = L.useRef([o, (...c) => u[0](...c)]).current;
    return (
      bb(() => {
        u[0] = o;
      }),
      u[1]
    );
  },
  Hg = ["popstate", "pushState", "replaceState", "hashchange"];
let so = [];
const Bg = () => so.forEach((o) => o()),
  xb = (o) => (
    so.push(o) === 1 && Hg.forEach((u) => addEventListener(u, Bg)),
    () => {
      ((so = so.filter((u) => u !== o)),
        so.length || Hg.forEach((u) => removeEventListener(u, Bg)));
    }
  ),
  up = (o, u) => gb.useSyncExternalStore(xb, o, u),
  qg = () => location.search,
  wb = ({ ssrSearch: o } = {}) => up(qg, o != null ? () => o : qg),
  Lg = () => location.pathname,
  Sb = ({ ssrPath: o } = {}) => up(Lg, o != null ? () => o : Lg),
  jb = (o, { replace: u = !1, state: c = null } = {}) =>
    history[u ? "replaceState" : "pushState"](c, "", o),
  Nb = (o) => [Sb(o), jb],
  Yg = Symbol.for("wouter_v3");
if (typeof history < "u" && typeof window[Yg] > "u") {
  for (const o of ["pushState", "replaceState"]) {
    const u = history[o];
    history[o] = function () {
      const c = u.apply(this, arguments),
        f = new Event(o);
      return ((f.arguments = arguments), dispatchEvent(f), c);
    };
  }
  Object.defineProperty(window, Yg, { value: !0 });
}
const fp = (o = "") => (o === "/" ? "" : o),
  Tb = (o, u) => (o[0] === "~" ? o.slice(1) : fp(u) + o),
  dp = (o, u) => (
    (o = Gg(fp(o))),
    (u = Gg(u)),
    !o || (u.toLowerCase() + "/").startsWith(o.toLowerCase() + "/")
      ? u.slice(o.length) || "/"
      : "~" + u
  ),
  Gg = (o) => {
    try {
      return o.includes("%") ? decodeURI(o) : o;
    } catch {
      return o;
    }
  },
  mp = {
    hook: Nb,
    searchHook: wb,
    parser: db,
    base: "",
    ssrPath: void 0,
    ssrSearch: void 0,
    ssrContext: void 0,
    hrefs: (o) => o,
    aroundNav: (o, u, c) => o(u, c),
  },
  hp = L.createContext(mp),
  fo = () => L.useContext(hp),
  gp = {},
  pp = L.createContext(gp),
  Eb = () => L.useContext(pp),
  yp = (o, u = o.base) => dp(u, o.hook(o)[0]),
  vp = (o) => {
    const [u, c] = o.hook(o);
    return [dp(o.base, u), cp((f, h) => o.aroundNav(c, Tb(f, o.base), h))];
  },
  $s = () => vp(fo()),
  bp = (o, u, c, f) => {
    const { pattern: h, keys: y } =
        u instanceof RegExp ? { pattern: u } : o(u || "*", f),
      b = h.exec(c);
    if (!b) return [!1, null];
    const w = {};
    for (let E = 1; E < b.length; E++) w[E - 1] = b[E];
    if (y) for (let E = 0; E < y.length; E++) w[y[E]] = b[E + 1];
    else Object.assign(w, b.groups);
    return f ? [!0, w, b[0]] : [!0, w];
  },
  Cb = ({ children: o, ...u }) => {
    const c = fo(),
      f = u.hook ? mp : c;
    let h = f;
    if (u.ssrPath) {
      const [E, N = u.ssrSearch ?? ""] = u.ssrPath.split("?");
      E && ((u.ssrSearch = N), (u.ssrPath = E));
    }
    ((u.hrefs = u.hrefs ?? u.hook?.hrefs),
      (u.searchHook = u.searchHook ?? u.hook?.searchHook));
    let y = L.useRef(f),
      b = y.current,
      w = b;
    for (let E in f) {
      const N = E === "base" ? f[E] + (u[E] ?? "") : (u[E] ?? f[E]);
      (N !== w[E] && (b === w && (y.current = w = { ...w }), (w[E] = N)),
        (N !== f[E] || N !== h[E]) && (h = w));
    }
    return L.createElement(hp.Provider, { value: h }, o);
  },
  Ab = ({ children: o, component: u }, c) =>
    u ? L.createElement(u, { params: c }) : typeof o == "function" ? o(c) : o,
  zb = (o) => {
    let u = L.useRef(gp);
    const c = u.current,
      f = Object.keys(o);
    return (u.current =
      f.length !== Object.keys(c).length || f.some((h) => o[h] !== c[h])
        ? o
        : c);
  },
  _t = ({ path: o, nest: u, match: c, ...f }) => {
    const h = fo(),
      y = yp(h),
      [b, w, E] = c ?? bp(h.parser, o, y, u),
      N = zb({ ...Eb(), ...w });
    if (!b) return null;
    const _ = Ab(f, N);
    return L.createElement(
      pp.Provider,
      { value: N },
      E ? L.createElement(Cb, { base: E }, _) : _,
    );
  };
L.forwardRef((o, u) => {
  const c = fo(),
    [f, h] = vp(c),
    {
      to: y = "",
      href: b = y,
      onClick: w,
      asChild: E,
      children: N,
      className: _,
      replace: m,
      state: k,
      transition: B,
      ...D
    } = o;
  return (
    (D.onClick = cp((I) => {
      I.ctrlKey ||
        I.metaKey ||
        I.altKey ||
        I.shiftKey ||
        I.button !== 0 ||
        (w?.(I), I.defaultPrevented || (I.preventDefault(), h(b, o)));
    })),
    (D.href = c.hrefs(b[0] === "~" ? b.slice(1) : c.base + b, c)),
    _ !== void 0 && (D.className = _?.call ? _(f === b) : _),
    u && (D.ref = u),
    E && L.isValidElement(N) ? L.cloneElement(N, D) : L.createElement("a", D, N)
  );
});
const xp = (o, u = []) => {
    if (Array.isArray(o))
      for (const c of o)
        xp(c && c.type === L.Fragment ? c.props.children : c, u);
    else u.push(o);
    return u;
  },
  _b = ({ children: o, location: u }) => {
    const c = fo(),
      f = yp(c);
    for (const h of xp(o)) {
      let y = 0;
      if (
        L.isValidElement(h) &&
        (y = bp(c.parser, h.props.path, u || f, h.props.nest))[0]
      )
        return L.cloneElement(h, { match: y });
    }
    return null;
  };
function kb() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1;
}
const wp = () => (kb() ? "auto" : "smooth");
function Ku(o) {
  document.querySelector(o)?.scrollIntoView({ behavior: wp() });
}
function Ob() {
  window.scrollTo({ top: 0, behavior: wp() });
}
const Vg = (o) => (o.startsWith("#") ? `/${o}` : o),
  Yu = (o, u) =>
    !o.startsWith("#") &&
    (u === o ||
      u.startsWith(o + "/") ||
      (o === "/keynotes" && u === "/corporate-workshops")),
  Xg = [
    { href: "/keynotes", label: "Keynotes" },
    { href: "/color-coded-conversations", label: "Experiences" },
    { href: "/schools", label: "Schools" },
    { id:"books", label:"Book & Community", links:[
      {href:"/author",label:"Author & Book"},
      {href:"/community",label:"Color-Coded Community"}]},
    { id:"insights", label:"Insights & Media", links:[
      {href:"/engagements",label:"Engagements"},
      {href:"/insights",label:"Insights"},
      {href:"/media",label:"Media"}]},
    { href: "#about", label: "About" },
  ];
// The build supplies the same metadata used for the standalone HTML pages.
const pageHeads = /* ROUTE_HEADS */ null;
function knownPage(path) {
  return pageHeads && Object.hasOwn(pageHeads,path);
}
function followPage(href) {
  const url=new URL(href,location.href);
  if (!knownPage(location.pathname) || !knownPage(url.pathname) ||
      url.origin!==location.origin || url.pathname===location.pathname) {
    location.assign(href);
    return;
  }
  // The existing router subscribes to history changes.
  Bb.flushSync(()=>history.pushState(null,"",url));
  window.scrollTo({top:0,behavior:"instant"});
}
function enablePageLinks() {
  if (!knownPage(location.pathname)) return;
  document.addEventListener("click",event=>{
    if(event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey ||
       event.shiftKey || event.altKey) return;
    const link=event.target.closest?.("a[href]");
    if(!link || link.target || link.hasAttribute("download") || link.relList.contains("external") ||
       link.origin!==location.origin || link.pathname===location.pathname ||
       !knownPage(link.pathname)) return;
    event.preventDefault();
    followPage(link.href);
  });
}
function syncPageHead(path) {
  if(!knownPage(path) || document.querySelector('link[rel="canonical"]')?.pathname===path) return;
  const template=document.createElement("template");
  template.innerHTML=pageHeads[path];
  document.head.querySelectorAll('title,meta[name="description"],link[rel="canonical"],meta[name="robots"],meta[property^="og:"],meta[name^="twitter:"],script[type="application/ld+json"]').forEach(node=>node.remove());
  document.head.append(template.content);
  const main=document.querySelector("main");
  if(main) {
    main.tabIndex=-1;
    main.focus({preventScroll:true});
  }
}
function MenuLinks({mobile=false,path,close}) {
 const [opened,setOpen]=L.useState(null);
 const prefix=mobile?"mobile-":"desktop-";
 L.useEffect(()=>{
   if(!opened||mobile)return;
   const dismiss=e=>{if(!document.getElementById(prefix+opened)?.contains(e.target))setOpen(null)};
   document.addEventListener("pointerdown",dismiss);
   document.addEventListener("focusin",dismiss);
   return ()=>{document.removeEventListener("pointerdown",dismiss);document.removeEventListener("focusin",dismiss)};
 },[opened]);
 function link(item,nested=false) {
   const active=Yu(item.href,path);
   return s.jsxs("a",{href:Vg(item.href),className:nested?"sub34":"top34",
    "aria-current":active?"page":undefined,onClick:()=>{setOpen(null);close()},
    children:[item.label,mobile&&!nested&&s.jsx("span",{"aria-hidden":true,children:"→"})]},item.href)
 }
 return s.jsx("ul",{className:mobile?"mobile34":"desktop34 hidden xl:flex items-center gap-6",children:Xg.map(item=>{
   const id=prefix+item.id, expanded=opened===item.id;
   return s.jsx("li",{id:item.links?id:undefined,onKeyDown:e=>{
     if(expanded&&e.key==="Escape"){e.preventDefault();e.stopPropagation();setOpen(null);e.currentTarget.querySelector("button").focus()}
   },children:item.links?s.jsxs(s.Fragment,{children:[
     s.jsxs("button",{type:"button",className:"top34", "aria-expanded":expanded,"aria-controls":id+"-links",
       onClick:()=>setOpen(expanded?null:item.id),
       children:[item.label,s.jsx("span",{"aria-hidden":true,children:expanded?"▴":"▾"})]}),
     s.jsx("ul",{id:id+"-links",hidden:!expanded,className:"panel34",children:item.links.map(child=>s.jsx("li",{children:link(child,true)},child.href))})
   ]}):link(item)},item.id||item.href)
 })})
}
function mo() {
  const [o, u] = L.useState(!1),
    [c, f] = L.useState(!1),
    [h] = $s();
  (L.useEffect(() => {
    const w = () => u(window.scrollY > 40);
    return (
      window.addEventListener("scroll", w, { passive: !0 }),
      () => window.removeEventListener("scroll", w)
    );
  }, []),
    L.useEffect(() => {
      if (!c) return;
      const w = document.body.style.overflow,
        E = matchMedia("(min-width: 1280px)"),
        N = () => f(!1),
        _ = (m) => {
          m.key === "Escape" &&
            (N(),
            document.querySelector('[aria-controls="mobile-menu"]')?.focus());
        };
      return (
        E.addEventListener("change", N),
        document.addEventListener("keydown", _),
        (document.body.style.overflow = "hidden"),
        () => {
          (E.removeEventListener("change", N),
            document.removeEventListener("keydown", _),
            (document.body.style.overflow = w));
        }
      );
    }, [c]));
  const y = (w) => {
      if ((f(!1), !w.startsWith("#"))) {
        h !== w && followPage(w);
        return;
      }
      if (h !== "/") {
        w === "#contact" && document.getElementById("contact")
          ? Ku(w)
          : followPage(`/${w}`);
        return;
      }
      Ku(w);
    },
    b = () => {
      if ((f(!1), h !== "/")) {
        followPage("/");
        return;
      }
      Ob();
    };
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("header", {
        className:
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        style: {
          backgroundColor: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(12px)",
          borderBottom: o ? "1px solid #E5E5E5" : "1px solid transparent",
          boxShadow: o ? "0 1px 16px rgba(0,0,0,0.06)" : "none",
        },
        children: s.jsx("div", {
          className: "container",
          children: s.jsxs("nav", {
            className: "flex items-center justify-between h-16 md:h-20",
            children: [
              s.jsxs("a", {
                href: "/",
                onClick: (w) => {
                  if(w.metaKey||w.ctrlKey||w.shiftKey||w.altKey)return;
                  (w.preventDefault(), b());
                },
                className:
                  "flex flex-col leading-none whitespace-nowrap origin-left",
                "aria-label": "Urmila Menon — Home",
                children: [
                  s.jsx("span", {
                    style: {
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontWeight: 600,
                      fontSize: "clamp(16px, 4.8vw, 20px)",
                      letterSpacing: "0.02em",
                      color: "#2D2D2D",
                      lineHeight: 1.1,
                    },
                    children: "Urmila Menon",
                  }),
                  s.jsx("span", {
                    style: {
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: "clamp(11px, 2.85vw, 12px)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#CC0000",
                      marginTop: "3px",
                    },
                    children: "Keynote Speaker · Author",
                  }),
                ],
              }),
              s.jsx(MenuLinks,{path:h,close:()=>f(false)}),
              s.jsx("a", {
                href: ["/community","/privacy","/404"].includes(h) ? "/#contact" : "#contact",
                onClick: (w) => {
                  (w.preventDefault(), y("#contact"));
                },
                className:
                  "inline-flex min-h-11 items-center ml-auto mr-2 xl:mx-0 whitespace-nowrap px-2 sm:px-6 py-2",
                style: {
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  letterSpacing: "0.01em",
                  color: "#FFFFFF",
                  backgroundColor: "#CC0000",
                  transition: "background-color 180ms",
                  textDecoration: "none",
                },
                onMouseEnter: (w) =>
                  (w.currentTarget.style.backgroundColor = "#AA0000"),
                onMouseLeave: (w) =>
                  (w.currentTarget.style.backgroundColor = "#CC0000"),
                children: "Book Urmila",
              }),
              s.jsx("button", {
                onClick: () => f(!c),
                className:
                  "xl:hidden flex flex-col items-center justify-center min-w-11 min-h-11 gap-1.5 p-2",
                "aria-expanded": c,
                "aria-controls": "mobile-menu",
                "aria-label": c ? "Close menu" : "Open menu",
                children: [0, 1, 2].map((w) =>
                  s.jsx(
                    "span",
                    {
                      className: "block w-5 h-0.5 transition-all duration-200",
                      style: {
                        backgroundColor: "#2D2D2D",
                        transform:
                          c && w === 0
                            ? "translateY(8px) rotate(45deg)"
                            : c && w === 2
                              ? "translateY(-8px) rotate(-45deg)"
                              : "none",
                        opacity: c && w === 1 ? 0 : 1,
                      },
                    },
                    w,
                  ),
                ),
              }),
            ],
          }),
        }),
      }),
      c &&
        s.jsx("nav", {
          id: "mobile-menu",
          "aria-label": "Main menu",
          className:
            "fixed inset-x-0 top-16 md:top-20 bottom-0 z-40 xl:hidden bg-white overflow-y-auto overscroll-contain",
          children: s.jsxs("div", {
            className: "max-w-xl mx-auto px-6 pt-5 pb-12",
            children: [
              s.jsx(MenuLinks,{mobile:true,path:h,close:()=>f(false)}),
            ],
          }),
        }),
    ],
  });
}
const Sp = "/community",
  Mb =
    "https://docs.google.com/forms/d/e/1FAIpQLSe9aDwrTcHLocddqT3Y3Yj68p-9DnrMa7vJy1Lx8tP7s-oiuA/viewform";
function Db(o) {
  const { gtag: u } = window;
  u?.("event", "waitlist_click", { placement: o });
}
const Qg =
    "https://www.linkedin.com/in/urmila-menon",
  Rb = [
    {href:"/color-coded-conversations",label:"Experiences"},
    {href:"/corporate-workshops",label:"Corporate workshops"},
    {href:"/keynotes/the-misfit-advantage",label:"The Misfit Advantage"},
    {href:"/keynotes/leadership-communication-in-the-age-of-ai",label:"Leadership Communication in the Age of AI"},
    {href:"/keynotes/storytelling-for-trust-and-influence",label:"Storytelling for Trust and Influence"},
    { href: "/author", label: "Author & Book" },
    { href: Sp, label: "Community" },
    { href: "/keynotes", label: "Keynotes" },
    { href: "/schools", label: "Schools" },
    { href: "/media", label: "Media & Press" },
    { href: "/engagements", label: "Speaking Engagements" },
    { href: "/speaker-reel", label: "Speaker reel" },
    {
      href: "/international-womens-day-speaker-hong-kong",
      label: "International Women’s Day",
    },
    { href: "#about", label: "About" },
    { href: "/insights", label: "Insights" },
    { href: "#contact", label: "Contact" },
    { href: "/privacy", label: "Privacy notice" },
  ],
  Ub = (o) => (o.startsWith("#") ? `/${o}` : o);
function ho() {
  const [o] = $s(),
    u = (c) => {
      if (!c.startsWith("#")) {
        o !== c && followPage(c);
        return;
      }
      if (o !== "/") {
        followPage(`/${c}`);
        return;
      }
      Ku(c);
    };
  return s.jsxs("footer", {
    style: { backgroundColor: "#111111" },
    children: [
      s.jsx("div", {
        className: "container py-14 md:py-16",
        children: s.jsxs("div", {
          className: "grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8",
          children: [
            s.jsxs("div", {
              children: [
                s.jsx("div", {
                  style: {
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    fontSize: "1.25rem",
                    color: "#FFFFFF",
                    marginBottom: "0.375rem",
                    letterSpacing: "0.01em",
                  },
                  children: "Urmila Menon",
                }),
                s.jsx("div", {
                  style: {
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.5625rem",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "#CC0000",
                    marginBottom: "1.25rem",
                  },
                  children:
                    "Keynote speaker · Author · Founder, Menon Advisory",
                }),
                s.jsx("p", {
                  style: {
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.8125rem",
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.75,
                    maxWidth: "240px",
                  },
                  children:
                    "Hong Kong · Keynotes and Color-Coded Conversations",
                }),
                s.jsxs("div", {
                  className: "flex gap-3 mt-6",
                  children: [
                    s.jsx("a", {
                      href: Qg,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": "LinkedIn",
                      style: {
                        width: "2.25rem",
                        height: "2.25rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid #0A66C2",
                        borderRadius: "4px",
                        color: "#0A66C2",
                        backgroundColor: "rgba(10,102,194,0.10)",
                        transition:
                          "color 180ms, border-color 180ms, background-color 180ms",
                      },
                      onMouseEnter: (c) => {
                        ((c.currentTarget.style.color = "#FFFFFF"),
                          (c.currentTarget.style.backgroundColor = "#0A66C2"));
                      },
                      onMouseLeave: (c) => {
                        ((c.currentTarget.style.color = "#0A66C2"),
                          (c.currentTarget.style.backgroundColor =
                            "rgba(10,102,194,0.10)"));
                      },
                      children: s.jsx("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "currentColor",
                        children: s.jsx("path", {
                          d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                        }),
                      }),
                    }),
                    s.jsx("a", {
                      href: "https://www.instagram.com/urmimenon",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": "Instagram",
                      style: {
                        width: "2.25rem",
                        height: "2.25rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid #E1306C",
                        borderRadius: "4px",
                        color: "#E1306C",
                        backgroundColor: "rgba(225,48,108,0.10)",
                        transition:
                          "color 180ms, border-color 180ms, background-color 180ms",
                      },
                      onMouseEnter: (c) => {
                        ((c.currentTarget.style.color = "#FFFFFF"),
                          (c.currentTarget.style.backgroundColor = "#E1306C"));
                      },
                      onMouseLeave: (c) => {
                        ((c.currentTarget.style.color = "#E1306C"),
                          (c.currentTarget.style.backgroundColor =
                            "rgba(225,48,108,0.10)"));
                      },
                      children: s.jsx("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "currentColor",
                        children: s.jsx("path", {
                          d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
                        }),
                      }),
                    }),
                    s.jsx("a", {
                      href: "https://substack.com/@urmilamenon",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": "Substack",
                      style: {
                        width: "2.25rem",
                        height: "2.25rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid #FF6719",
                        borderRadius: "4px",
                        color: "#FF6719",
                        backgroundColor: "rgba(255,103,25,0.10)",
                        transition:
                          "color 180ms, border-color 180ms, background-color 180ms",
                      },
                      onMouseEnter: (c) => {
                        ((c.currentTarget.style.color = "#FFFFFF"),
                          (c.currentTarget.style.backgroundColor = "#FF6719"));
                      },
                      onMouseLeave: (c) => {
                        ((c.currentTarget.style.color = "#FF6719"),
                          (c.currentTarget.style.backgroundColor =
                            "rgba(255,103,25,0.10)"));
                      },
                      children: s.jsx("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "currentColor",
                        children: s.jsx("path", {
                          d: "M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z",
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
            s.jsxs("div", {
              children: [
                s.jsx("div", {
                  style: {
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.625rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#CC0000",
                    marginBottom: "1.25rem",
                  },
                  children: "Navigate",
                }),
                s.jsx("ul", {
                  className: "flex flex-col gap-3",
                  children: Rb.map((c) =>
                    s.jsx(
                      "li",
                      {
                        children: s.jsx("a", {
                          href: Ub(c.href),
                          onClick: (f) => {
                            if(f.metaKey||f.ctrlKey||f.shiftKey||f.altKey)return;
                  (f.preventDefault(), u(c.href));
                          },
                          style: {
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "0.875rem",
                            color: "rgba(255,255,255,0.5)",
                            textDecoration: "none",
                            transition: "color 180ms",
                          },
                          onMouseEnter: (f) =>
                            (f.currentTarget.style.color = "#FFFFFF"),
                          onMouseLeave: (f) =>
                            (f.currentTarget.style.color =
                              "rgba(255,255,255,0.5)"),
                          children: c.label,
                        }),
                      },
                      c.href,
                    ),
                  ),
                }),
              ],
            }),
            s.jsxs("div", {
              children: [
                s.jsx("div", {
                  style: {
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.625rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#CC0000",
                    marginBottom: "1.25rem",
                  },
                  children: "Get in Touch",
                }),
                s.jsx("div", {
                  className: "flex flex-col gap-3 mb-6",
                  children: [
                    { label: "Email", email: "hello@urmilamenon.com" },
                  ].map((c) =>
                    s.jsxs(
                      "div",
                      {
                        children: [
                          s.jsx("div", {
                            style: {
                              fontFamily: "'Inter', sans-serif",
                              fontWeight: 600,
                              fontSize: "0.5625rem",
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "rgba(255,255,255,0.25)",
                              marginBottom: "2px",
                            },
                            children: c.label,
                          }),
                          s.jsx("a", {
                            href: `mailto:${c.email}`,
                            style: {
                              fontFamily: "'Inter', sans-serif",
                              fontSize: "0.8125rem",
                              color: "rgba(255,255,255,0.55)",
                              transition: "color 180ms",
                            },
                            onMouseEnter: (f) =>
                              (f.currentTarget.style.color = "#FFFFFF"),
                            onMouseLeave: (f) =>
                              (f.currentTarget.style.color =
                                "rgba(255,255,255,0.55)"),
                            children: c.email,
                          }),
                        ],
                      },
                      c.label,
                    ),
                  ),
                }),
                s.jsxs("div", {
                  className: "border-t pt-6",
                  style: { borderColor: "rgba(255,255,255,0.08)" },
                  children: [
                    s.jsx("div", {
                      style: {
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.625rem",
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "#CC0000",
                        marginBottom: "0.75rem",
                      },
                      children: "Connect on LinkedIn",
                    }),
                    s.jsxs("a", {
                      href: Qg,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "inline-flex items-center gap-2",
                      style: {
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.625rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        backgroundColor: "#0A66C2",
                        color: "#FFFFFF",
                        textDecoration: "none",
                        padding: "0.5rem 1rem",
                        transition: "background-color 180ms",
                      },
                      onMouseEnter: (c) =>
                        (c.currentTarget.style.backgroundColor = "#084E96"),
                      onMouseLeave: (c) =>
                        (c.currentTarget.style.backgroundColor = "#0A66C2"),
                      children: [
                        s.jsx("svg", {
                          width: "13",
                          height: "13",
                          viewBox: "0 0 24 24",
                          fill: "currentColor",
                          "aria-hidden": "true",
                          style: { flexShrink: 0 },
                          children: s.jsx("path", {
                            d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                          }),
                        }),
                        "Follow Urmila",
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      s.jsx("div", {
        className: "border-t",
        style: { borderColor: "rgba(255,255,255,0.07)" },
        children: s.jsxs("div", {
          className:
            "container py-5 flex flex-col sm:flex-row items-center justify-between gap-3",
          children: [
            s.jsxs("p", {
              style: {
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.75rem",
                color: "rgba(255,255,255,0.25)",
              },
              children: [
                "© ",
                new Date().getFullYear(),
                " Urmila Menon. All rights reserved.",
              ],
            }),
            s.jsx("div", {
              className: "flex gap-5",
              children: [
                {
                  label: "Signature Experience",
                  href: "/color-coded-conversations",
                  external: !0,
                },
                { label: "Join the Community", href: Sp, external: !1 },
              ].map((c) =>
                s.jsx(
                  "a",
                  {
                    href: c.href,
                    ...(c.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {
                          onClick: (f) => {
                            if(f.metaKey||f.ctrlKey||f.shiftKey||f.altKey)return;
                  (f.preventDefault(), u(c.href));
                          },
                        }),
                    style: {
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.25)",
                      textDecoration: "none",
                      transition: "color 180ms",
                    },
                    onMouseEnter: (f) =>
                      (f.currentTarget.style.color = "rgba(255,255,255,0.6)"),
                    onMouseLeave: (f) =>
                      (f.currentTarget.style.color = "rgba(255,255,255,0.25)"),
                    children: c.label,
                  },
                  c.label,
                ),
              ),
            }),
          ],
        }),
      }),
    ],
  });
}
function Gu(o = 0.15) {
  const u = L.useRef(null);
  return (
    L.useEffect(() => {
      const c = u.current;
      if (!c) return;
      const f = new IntersectionObserver(
        (h) => {
          h.forEach((y) => {
            y.isIntersecting &&
              (y.target.classList.add("visible"), f.unobserve(y.target));
          });
        },
        { threshold: o },
      );
      return (c.classList.add("reveal"), f.observe(c), () => f.disconnect());
    }, [o]),
    u
  );
}
var Hb = rp();
const Bb = sp(Hb);
function qb(o) {
  if (typeof document > "u") return;
  let u = document.head || document.getElementsByTagName("head")[0],
    c = document.createElement("style");
  ((c.type = "text/css"),
    u.appendChild(c),
    c.styleSheet
      ? (c.styleSheet.cssText = o)
      : c.appendChild(document.createTextNode(o)));
}
const Lb = (o) => {
    switch (o) {
      case "success":
        return Vb;
      case "info":
        return Qb;
      case "warning":
        return Xb;
      case "error":
        return Kb;
      default:
        return null;
    }
  },
  Yb = Array(12).fill(0),
  Gb = ({ visible: o, className: u }) =>
    Y.createElement(
      "div",
      {
        className: ["sonner-loading-wrapper", u].filter(Boolean).join(" "),
        "data-visible": o,
      },
      Y.createElement(
        "div",
        { className: "sonner-spinner" },
        Yb.map((c, f) =>
          Y.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${f}`,
          }),
        ),
      ),
    ),
  Vb = Y.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
      "aria-hidden": "true",
    },
    Y.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    }),
  ),
  Xb = Y.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
      "aria-hidden": "true",
    },
    Y.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    }),
  ),
  Qb = Y.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
      "aria-hidden": "true",
    },
    Y.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    }),
  ),
  Kb = Y.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
      "aria-hidden": "true",
    },
    Y.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    }),
  ),
  Zb = Y.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
    },
    Y.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    Y.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
  ),
  Jb = () => {
    const [o, u] = Y.useState(document.hidden);
    return (
      Y.useEffect(() => {
        const c = () => {
          u(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", c),
          () => document.removeEventListener("visibilitychange", c)
        );
      }, []),
      o
    );
  };
let Fb = 1;
const Ib = 100,
  Kg = (o) => {
    var u;
    return typeof o?.id == "number" ||
      (o == null || (u = o.id) == null ? void 0 : u.length) > 0
      ? o.id
      : Fb++;
  };
class Wb {
  constructor() {
    ((this.subscribe = (u) => (
      this.subscribers.push(u),
      this.getActiveToasts().forEach((c) => u(c)),
      () => {
        const c = this.subscribers.indexOf(u);
        this.subscribers.splice(c, 1);
      }
    )),
      (this.publish = (u) => {
        this.subscribers.forEach((c) => c(u));
      }),
      (this.addToast = (u) => {
        (this.publish(u),
          (this.toasts = [...this.toasts, u]),
          this.trimHistory());
      }),
      (this.trimHistory = () => {
        let u = this.toasts.length - Ib;
        u <= 0 ||
          (this.toasts = this.toasts.filter((c) =>
            u > 0 && this.dismissedToasts.has(c.id)
              ? (this.dismissedToasts.delete(c.id), u--, !1)
              : !0,
          ));
      }),
      (this.create = (u) => {
        const { message: c, ...f } = u,
          h = Kg(u),
          y = this.pendingDismissals.get(h);
        y !== void 0 &&
          (cancelAnimationFrame(y),
          this.pendingDismissals.delete(h),
          this.dismissedToasts.delete(h));
        const b = this.dismissedToasts.has(h),
          w = u.dismissible === void 0 ? !0 : u.dismissible;
        return (
          b &&
            (this.dismissedToasts.delete(h),
            (this.toasts = this.toasts.filter((N) => N.id !== h))),
          (b ? void 0 : this.toasts.find((N) => N.id === h))
            ? (this.toasts = this.toasts.map((N) =>
                N.id === h
                  ? (this.publish({ ...N, ...u, id: h, title: c }),
                    { ...N, ...u, id: h, dismissible: w, title: c })
                  : N,
              ))
            : this.addToast({ title: c, ...f, dismissible: w, id: h }),
          h
        );
      }),
      (this.dismiss = (u) => {
        if (u == null)
          return (
            this.getActiveToasts().forEach((f) => {
              (this.dismissedToasts.add(f.id),
                this.subscribers.forEach((h) => h({ id: f.id, dismiss: !0 })));
            }),
            u
          );
        this.dismissedToasts.add(u);
        const c = this.pendingDismissals.get(u);
        return (
          c !== void 0 && cancelAnimationFrame(c),
          this.pendingDismissals.set(
            u,
            requestAnimationFrame(() => {
              (this.pendingDismissals.delete(u),
                this.subscribers.forEach((f) => f({ id: u, dismiss: !0 })));
            }),
          ),
          u
        );
      }),
      (this.message = (u, c) =>
        this.create({ ...c, message: u, type: void 0 })),
      (this.error = (u, c) => this.create({ ...c, message: u, type: "error" })),
      (this.success = (u, c) =>
        this.create({ ...c, type: "success", message: u })),
      (this.info = (u, c) => this.create({ ...c, type: "info", message: u })),
      (this.warning = (u, c) =>
        this.create({ ...c, type: "warning", message: u })),
      (this.loading = (u, c) =>
        this.create({ ...c, type: "loading", message: u })),
      (this.promise = (u, c) => {
        if (!c) return;
        let f;
        c.loading !== void 0 &&
          (f = this.create({
            ...c,
            promise: u,
            type: "loading",
            message: c.loading,
            description:
              typeof c.description != "function" ? c.description : void 0,
          }));
        const h = Promise.resolve(u instanceof Function ? u() : u);
        let y = f !== void 0,
          b;
        const w = h
            .then(async (N) => {
              if (((b = ["resolve", N]), Y.isValidElement(N)))
                ((y = !1), this.create({ id: f, type: "default", message: N }));
              else if (Pb(N) && !N.ok) {
                y = !1;
                const m =
                    typeof c.error == "function"
                      ? await c.error(`HTTP error! status: ${N.status}`)
                      : c.error,
                  k =
                    typeof c.description == "function"
                      ? await c.description(`HTTP error! status: ${N.status}`)
                      : c.description,
                  D =
                    typeof m == "object" && !Y.isValidElement(m)
                      ? m
                      : { message: m };
                this.create({ id: f, type: "error", description: k, ...D });
              } else if (N instanceof Error) {
                y = !1;
                const m =
                    typeof c.error == "function" ? await c.error(N) : c.error,
                  k =
                    typeof c.description == "function"
                      ? await c.description(N)
                      : c.description,
                  D =
                    typeof m == "object" && !Y.isValidElement(m)
                      ? m
                      : { message: m };
                this.create({ id: f, type: "error", description: k, ...D });
              } else if (c.success !== void 0) {
                y = !1;
                const m =
                    typeof c.success == "function"
                      ? await c.success(N)
                      : c.success,
                  k =
                    typeof c.description == "function"
                      ? await c.description(N)
                      : c.description,
                  D =
                    typeof m == "object" && !Y.isValidElement(m)
                      ? m
                      : { message: m };
                this.create({ id: f, type: "success", description: k, ...D });
              }
            })
            .catch(async (N) => {
              if (((b = ["reject", N]), c.error !== void 0)) {
                y = !1;
                const _ =
                    typeof c.error == "function" ? await c.error(N) : c.error,
                  m =
                    typeof c.description == "function"
                      ? await c.description(N)
                      : c.description,
                  B =
                    typeof _ == "object" && !Y.isValidElement(_)
                      ? _
                      : { message: _ };
                this.create({ id: f, type: "error", description: m, ...B });
              }
            })
            .finally(() => {
              (y && (this.dismiss(f), (f = void 0)),
                c.finally == null || c.finally.call(c));
            }),
          E = () =>
            new Promise((N, _) =>
              w.then(() => (b[0] === "reject" ? _(b[1]) : N(b[1]))).catch(_),
            );
        return typeof f != "string" && typeof f != "number"
          ? { unwrap: E }
          : Object.assign(f, { unwrap: E });
      }),
      (this.custom = (u, c) => {
        const f = Kg(c);
        return (this.create({ ...c, jsx: u(f), id: f, type: void 0 }), f);
      }),
      (this.getActiveToasts = () =>
        this.toasts.filter((u) => !this.dismissedToasts.has(u.id))),
      (this.subscribers = []),
      (this.toasts = []),
      (this.dismissedToasts = new Set()),
      (this.pendingDismissals = new Map()));
  }
}
const Lt = new Wb(),
  $b = (o, u) => Lt.message(o, u),
  Pb = (o) =>
    o &&
    typeof o == "object" &&
    "ok" in o &&
    typeof o.ok == "boolean" &&
    "status" in o &&
    typeof o.status == "number",
  ex = $b,
  tx = () => Lt.toasts,
  ax = () => Lt.getActiveToasts(),
  Zg = Object.assign(
    ex,
    {
      success: Lt.success,
      info: Lt.info,
      warning: Lt.warning,
      error: Lt.error,
      custom: Lt.custom,
      message: Lt.message,
      promise: Lt.promise,
      dismiss: Lt.dismiss,
      loading: Lt.loading,
    },
    { getHistory: tx, getToasts: ax },
  );
qb(
  "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--normal-text);background:var(--normal-bg);border:1px solid var(--normal-border);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{-webkit-user-select:none;user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}",
);
function Qs(o) {
  return o.label !== void 0;
}
const nx = 3,
  lx = "24px",
  ix = "16px",
  Jg = 4e3,
  ox = 356,
  sx = 14,
  rx = 45,
  cx = 200;
function ka(...o) {
  return o.filter(Boolean).join(" ");
}
function ux(o) {
  const [u, c] = o.split("-"),
    f = [];
  return (u && f.push(u), c && f.push(c), f);
}
const fx = (o) => {
  var u, c, f, h, y, b, w, E, N;
  const {
      invert: _,
      toast: m,
      unstyled: k,
      interacting: B,
      setHeights: D,
      visibleToasts: I,
      heights: V,
      index: X,
      toasts: ve,
      expanded: Ie,
      removeToast: Ke,
      defaultRichColors: Le,
      closeButton: Ue,
      style: ne,
      cancelButtonStyle: U,
      actionButtonStyle: xe,
      className: it = "",
      descriptionClassName: We = "",
      duration: He,
      position: mt,
      gap: Ze,
      expandByDefault: Se,
      classNames: R,
      icons: W,
      closeButtonAriaLabel: ee = "Close toast",
    } = o,
    [se, q] = Y.useState(null),
    [Be, Je] = Y.useState(null),
    [ht, p] = Y.useState(!1),
    [z, H] = Y.useState(!1),
    [K, re] = Y.useState(!1),
    [Q, fe] = Y.useState(!1),
    [F, te] = Y.useState(!1),
    [ot, Wt] = Y.useState(0),
    [Pa, Yt] = Y.useState(0),
    Ye = Y.useRef(m.duration || He || Jg),
    Ce = Y.useRef(null),
    $e = Y.useRef(null),
    Mn = X === 0,
    va = X + 1 <= I,
    Pe = m.type,
    Dn = Pe ?? "default",
    Gt = m.dismissible !== !1,
    oi = m.className || "",
    cl = m.descriptionClassName || "",
    en = Y.useMemo(
      () => V.findIndex((ie) => ie.toastId === m.id) || 0,
      [V, m.id],
    ),
    yo = Y.useMemo(() => {
      var ie;
      return (ie = m.closeButton) != null ? ie : Ue;
    }, [m.closeButton, Ue]),
    ua = Y.useMemo(() => m.duration || He || Jg, [m.duration, He]),
    Rn = Y.useRef(0),
    ba = Y.useRef(0),
    vo = Y.useRef(0),
    Da = Y.useRef(null),
    [si, ri] = mt.split("-"),
    ul = Y.useMemo(
      () => V.reduce((ie, et, Ve) => (Ve >= en ? ie : ie + et.height), 0),
      [V, en],
    ),
    bo = Jb(),
    $t = Y.useMemo(() => {
      var ie;
      return (ie = o.swipeDirections) != null ? ie : ux(mt);
    }, [o.swipeDirections, mt]),
    Nt = m.invert || _,
    ci = Pe === "loading";
  ((ba.current = Y.useMemo(() => en * Ze + ul, [en, ul])),
    Y.useEffect(() => {
      Ye.current = ua;
    }, [ua]),
    Y.useEffect(() => {
      p(!0);
    }, []),
    Y.useEffect(() => {
      const ie = $e.current;
      if (ie) {
        const et = ie.getBoundingClientRect().height;
        return (
          Yt(et),
          D((Ve) => [
            { toastId: m.id, height: et, position: m.position },
            ...Ve,
          ]),
          () => D((Ve) => Ve.filter((ke) => ke.toastId !== m.id))
        );
      }
    }, [D, m.id]),
    Y.useLayoutEffect(() => {
      if (!ht) return;
      const ie = $e.current,
        et = ie.style.height;
      ie.style.height = "auto";
      const Ve = ie.getBoundingClientRect().height;
      ((ie.style.height = et),
        Yt(Ve),
        D((ke) =>
          ke.find((je) => je.toastId === m.id)
            ? ke.map((je) => (je.toastId === m.id ? { ...je, height: Ve } : je))
            : [{ toastId: m.id, height: Ve, position: m.position }, ...ke],
        ));
    }, [ht, m.title, m.description, D, m.id, m.jsx, m.action, m.cancel]));
  const fa = Y.useCallback(() => {
    (H(!0),
      Wt(ba.current),
      D((ie) => ie.filter((et) => et.toastId !== m.id)),
      setTimeout(() => {
        Ke(m);
      }, cx));
  }, [m, Ke, D, ba]);
  (Y.useEffect(() => {
    if (
      (m.promise && Pe === "loading") ||
      m.duration === 1 / 0 ||
      m.type === "loading"
    )
      return;
    let ie;
    return (
      Ie || B || bo
        ? (() => {
            if (vo.current < Rn.current) {
              const ke = new Date().getTime() - Rn.current;
              Ye.current = Ye.current - ke;
            }
            vo.current = new Date().getTime();
          })()
        : Ye.current !== 1 / 0 &&
          ((Rn.current = new Date().getTime()),
          (ie = setTimeout(() => {
            (m.onAutoClose == null || m.onAutoClose.call(m, m), fa());
          }, Ye.current))),
      () => clearTimeout(ie)
    );
  }, [Ie, B, m, Pe, bo, fa]),
    Y.useEffect(() => {
      m.delete && (fa(), m.onDismiss == null || m.onDismiss.call(m, m));
    }, [fa, m.delete]));
  function ui() {
    var ie;
    if (W?.loading) {
      var et;
      return Y.createElement(
        "div",
        {
          className: ka(
            R?.loader,
            m == null || (et = m.classNames) == null ? void 0 : et.loader,
            "sonner-loader",
          ),
          "data-visible": Pe === "loading",
        },
        W.loading,
      );
    }
    return Y.createElement(Gb, {
      className: ka(
        R?.loader,
        m == null || (ie = m.classNames) == null ? void 0 : ie.loader,
      ),
      visible: Pe === "loading",
    });
  }
  const fl = m.icon || W?.[Pe] || Lb(Pe);
  var xo, fi;
  return Y.createElement(
    "li",
    {
      tabIndex: 0,
      ref: $e,
      className: ka(
        it,
        oi,
        R?.toast,
        m == null || (u = m.classNames) == null ? void 0 : u.toast,
        R?.[Dn],
        m == null || (c = m.classNames) == null ? void 0 : c[Dn],
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (xo = m.richColors) != null ? xo : Le,
      "data-styled": !(m.jsx || m.unstyled || k),
      "data-mounted": ht,
      "data-promise": !!m.promise,
      "data-swiped": F,
      "data-removed": z,
      "data-visible": va,
      "data-y-position": si,
      "data-x-position": ri,
      "data-index": X,
      "data-front": Mn,
      "data-swiping": K,
      "data-dismissible": Gt,
      "data-type": Pe,
      "data-invert": Nt,
      "data-swipe-out": Q,
      "data-swipe-direction": Be,
      "data-expanded": !!(Ie || (Se && ht)),
      "data-testid": m.testId,
      style: {
        "--index": X,
        "--toasts-before": X,
        "--z-index": ve.length - X,
        "--offset": `${z ? ot : ba.current}px`,
        "--initial-height": Se ? "auto" : `${Pa}px`,
        ...ne,
        ...m.style,
      },
      onDragEnd: () => {
        (re(!1), q(null), (Da.current = null));
      },
      onPointerDown: (ie) => {
        ie.button !== 2 &&
          (ci ||
            !Gt ||
            ((Ce.current = new Date()),
            Wt(ba.current),
            ie.target.setPointerCapture(ie.pointerId),
            ie.target.tagName !== "BUTTON" &&
              (re(!0), (Da.current = { x: ie.clientX, y: ie.clientY }))));
      },
      onPointerUp: () => {
        var ie, et, Ve;
        if (Q || !Gt) return;
        Da.current = null;
        const ke = Number(
            ((ie = $e.current) == null
              ? void 0
              : ie.style
                  .getPropertyValue("--swipe-amount-x")
                  .replace("px", "")) || 0,
          ),
          Ot = Number(
            ((et = $e.current) == null
              ? void 0
              : et.style
                  .getPropertyValue("--swipe-amount-y")
                  .replace("px", "")) || 0,
          ),
          je =
            new Date().getTime() -
            ((Ve = Ce.current) == null ? void 0 : Ve.getTime()),
          Mt = se === "x" ? ke : Ot,
          Pt = Math.abs(Mt) / je;
        if (
          (se === "x"
            ? $t.includes(ke > 0 ? "right" : "left")
            : $t.includes(Ot > 0 ? "bottom" : "top")) &&
          (Math.abs(Mt) >= rx || Pt > 0.11)
        ) {
          (Wt(ba.current),
            m.onDismiss == null || m.onDismiss.call(m, m),
            Je(
              se === "x" ? (ke > 0 ? "right" : "left") : Ot > 0 ? "down" : "up",
            ),
            fa(),
            fe(!0));
          return;
        } else {
          var Tt, tn;
          ((Tt = $e.current) == null ||
            Tt.style.setProperty("--swipe-amount-x", "0px"),
            (tn = $e.current) == null ||
              tn.style.setProperty("--swipe-amount-y", "0px"));
        }
        (te(!1), re(!1), q(null));
      },
      onPointerMove: (ie) => {
        var et, Ve, ke;
        if (
          !Da.current ||
          !Gt ||
          ((et = window.getSelection()) == null
            ? void 0
            : et.toString().length) > 0
        )
          return;
        const je = ie.clientY - Da.current.y,
          Mt = ie.clientX - Da.current.x;
        !se &&
          (Math.abs(Mt) > 1 || Math.abs(je) > 1) &&
          q(Math.abs(Mt) > Math.abs(je) ? "x" : "y");
        let Pt = { x: 0, y: 0 };
        const di = (Tt) => 1 / (1.5 + Math.abs(Tt) / 20);
        if (se === "y") {
          if ($t.includes("top") || $t.includes("bottom"))
            if (
              ($t.includes("top") && je < 0) ||
              ($t.includes("bottom") && je > 0)
            )
              Pt.y = je;
            else {
              const Tt = je * di(je);
              Pt.y = Math.abs(Tt) < Math.abs(je) ? Tt : je;
            }
        } else if (se === "x" && ($t.includes("left") || $t.includes("right")))
          if (
            ($t.includes("left") && Mt < 0) ||
            ($t.includes("right") && Mt > 0)
          )
            Pt.x = Mt;
          else {
            const Tt = Mt * di(Mt);
            Pt.x = Math.abs(Tt) < Math.abs(Mt) ? Tt : Mt;
          }
        ((Math.abs(Pt.x) > 0 || Math.abs(Pt.y) > 0) && te(!0),
          (Ve = $e.current) == null ||
            Ve.style.setProperty("--swipe-amount-x", `${Pt.x}px`),
          (ke = $e.current) == null ||
            ke.style.setProperty("--swipe-amount-y", `${Pt.y}px`));
      },
    },
    yo && !m.jsx && Pe !== "loading"
      ? Y.createElement(
          "button",
          {
            "aria-label": ee,
            "data-disabled": ci,
            "data-close-button": !0,
            onClick:
              ci || !Gt
                ? () => {}
                : () => {
                    (fa(), m.onDismiss == null || m.onDismiss.call(m, m));
                  },
            className: ka(
              R?.closeButton,
              m == null || (f = m.classNames) == null ? void 0 : f.closeButton,
            ),
          },
          (fi = W?.close) != null ? fi : Zb,
        )
      : null,
    (Pe || m.icon || m.promise) &&
      m.icon !== null &&
      (W?.[Pe] !== null || m.icon)
      ? Y.createElement(
          "div",
          {
            "data-icon": "",
            className: ka(
              R?.icon,
              m == null || (h = m.classNames) == null ? void 0 : h.icon,
            ),
          },
          Pe === "loading" ? m.icon || ui() : m.promise ? ui() : null,
          Pe !== "loading" ? fl : null,
        )
      : null,
    Y.createElement(
      "div",
      {
        "data-content": "",
        className: ka(
          R?.content,
          m == null || (y = m.classNames) == null ? void 0 : y.content,
        ),
      },
      Y.createElement(
        "div",
        {
          "data-title": "",
          className: ka(
            R?.title,
            m == null || (b = m.classNames) == null ? void 0 : b.title,
          ),
        },
        m.jsx ? m.jsx : typeof m.title == "function" ? m.title() : m.title,
      ),
      m.description
        ? Y.createElement(
            "div",
            {
              "data-description": "",
              className: ka(
                We,
                cl,
                R?.description,
                m == null || (w = m.classNames) == null
                  ? void 0
                  : w.description,
              ),
            },
            typeof m.description == "function"
              ? m.description()
              : m.description,
          )
        : null,
    ),
    Y.isValidElement(m.cancel)
      ? m.cancel
      : m.cancel && Qs(m.cancel)
        ? Y.createElement(
            "button",
            {
              "data-button": !0,
              "data-cancel": !0,
              style: m.cancelButtonStyle || U,
              onClick: (ie) => {
                Qs(m.cancel) &&
                  Gt &&
                  (m.cancel.onClick == null ||
                    m.cancel.onClick.call(m.cancel, ie),
                  fa());
              },
              className: ka(
                R?.cancelButton,
                m == null || (E = m.classNames) == null
                  ? void 0
                  : E.cancelButton,
              ),
            },
            m.cancel.label,
          )
        : null,
    Y.isValidElement(m.action)
      ? m.action
      : m.action && Qs(m.action)
        ? Y.createElement(
            "button",
            {
              "data-button": !0,
              "data-action": !0,
              style: m.actionButtonStyle || xe,
              onClick: (ie) => {
                Qs(m.action) &&
                  (m.action.onClick == null ||
                    m.action.onClick.call(m.action, ie),
                  !ie.defaultPrevented && fa());
              },
              className: ka(
                R?.actionButton,
                m == null || (N = m.classNames) == null
                  ? void 0
                  : N.actionButton,
              ),
            },
            m.action.label,
          )
        : null,
  );
};
function Fg() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  const o = document.documentElement.getAttribute("dir");
  return o === "auto" || !o
    ? window.getComputedStyle(document.documentElement).direction
    : o;
}
function dx(o, u) {
  const c = {};
  return (
    [o, u].forEach((f, h) => {
      const y = h === 1,
        b = y ? "--mobile-offset" : "--offset",
        w = y ? ix : lx;
      function E(N) {
        ["top", "right", "bottom", "left"].forEach((_) => {
          c[`${b}-${_}`] = typeof N == "number" ? `${N}px` : N;
        });
      }
      typeof f == "number" || typeof f == "string"
        ? E(f)
        : typeof f == "object"
          ? ["top", "right", "bottom", "left"].forEach((N) => {
              f[N] === void 0
                ? (c[`${b}-${N}`] = w)
                : (c[`${b}-${N}`] =
                    typeof f[N] == "number" ? `${f[N]}px` : f[N]);
            })
          : E(w);
    }),
    c
  );
}
const mx = Y.forwardRef(function (u, c) {
    const {
        id: f,
        invert: h,
        position: y = "bottom-right",
        hotkey: b = ["altKey", "KeyT"],
        expand: w,
        closeButton: E,
        className: N,
        offset: _,
        mobileOffset: m,
        theme: k = "light",
        richColors: B,
        duration: D,
        style: I,
        visibleToasts: V = nx,
        toastOptions: X,
        dir: ve = Fg(),
        gap: Ie = sx,
        icons: Ke,
        customAriaLabel: Le,
        containerAriaLabel: Ue = "Notifications",
      } = u,
      [ne, U] = Y.useState([]),
      xe = Y.useMemo(
        () =>
          f
            ? ne.filter((p) => p.toasterId === f)
            : ne.filter((p) => !p.toasterId),
        [ne, f],
      ),
      it = Y.useMemo(
        () =>
          Array.from(
            new Set(
              [y].concat(xe.filter((p) => p.position).map((p) => p.position)),
            ),
          ),
        [xe, y],
      ),
      [We, He] = Y.useState([]),
      [mt, Ze] = Y.useState(!1),
      [Se, R] = Y.useState(!1),
      [W, ee] = Y.useState(
        k !== "system"
          ? k
          : typeof window < "u" &&
              window.matchMedia &&
              window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light",
      ),
      se = Y.useRef(null),
      q = b.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      Be = Y.useRef(null),
      Je = Y.useRef(!1),
      ht = Y.useCallback((p) => {
        U((z) => {
          var H;
          return (
            ((H = z.find((K) => K.id === p.id)) != null && H.delete) ||
              Lt.dismiss(p.id),
            z.filter(({ id: K }) => K !== p.id)
          );
        });
      }, []);
    return (
      Y.useEffect(
        () =>
          Lt.subscribe((p) => {
            if (p.dismiss) {
              requestAnimationFrame(() => {
                U((z) =>
                  z.map((H) => (H.id === p.id ? { ...H, delete: !0 } : H)),
                );
              });
              return;
            }
            setTimeout(() => {
              Bb.flushSync(() => {
                U((z) => {
                  const H = z.findIndex((K) => K.id === p.id);
                  return H !== -1
                    ? [...z.slice(0, H), { ...z[H], ...p }, ...z.slice(H + 1)]
                    : [p, ...z];
                });
              });
            });
          }),
        [],
      ),
      Y.useEffect(() => {
        if (k !== "system") {
          ee(k);
          return;
        }
        if (
          (k === "system" &&
            (window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
              ? ee("dark")
              : ee("light")),
          typeof window > "u")
        )
          return;
        const p = window.matchMedia("(prefers-color-scheme: dark)");
        try {
          p.addEventListener("change", ({ matches: z }) => {
            ee(z ? "dark" : "light");
          });
        } catch {
          p.addListener(({ matches: H }) => {
            try {
              ee(H ? "dark" : "light");
            } catch (K) {
              console.error(K);
            }
          });
        }
      }, [k]),
      Y.useEffect(() => {
        ne.length <= 1 && Ze(!1);
      }, [ne]),
      Y.useEffect(() => {
        const p = (z) => {
          var H;
          if (b.length > 0 && b.every((Q) => z[Q] || z.code === Q)) {
            var re;
            (Ze(!0), (re = se.current) == null || re.focus());
          }
          z.code === "Escape" &&
            (document.activeElement === se.current ||
              ((H = se.current) != null &&
                H.contains(document.activeElement))) &&
            Ze(!1);
        };
        return (
          document.addEventListener("keydown", p),
          () => document.removeEventListener("keydown", p)
        );
      }, [b]),
      Y.useEffect(() => {
        if (se.current)
          return () => {
            Be.current &&
              (Be.current.focus({ preventScroll: !0 }),
              (Be.current = null),
              (Je.current = !1));
          };
      }, [se.current]),
      Y.createElement(
        "section",
        {
          ref: c,
          "aria-label": Le ?? `${Ue} ${q}`,
          tabIndex: -1,
          "aria-live": "polite",
          "aria-relevant": "additions text",
          "aria-atomic": "false",
          suppressHydrationWarning: !0,
          "data-react-aria-top-layer": !0,
        },
        it.map((p, z) => {
          var H;
          const [K, re] = p.split("-");
          return xe.length
            ? Y.createElement(
                "ol",
                {
                  key: p,
                  dir: ve === "auto" ? Fg() : ve,
                  tabIndex: -1,
                  ref: se,
                  className: N,
                  "data-sonner-toaster": !0,
                  "data-sonner-theme": W,
                  "data-y-position": K,
                  "data-x-position": re,
                  style: {
                    "--front-toast-height": `${((H = We[0]) == null ? void 0 : H.height) || 0}px`,
                    "--width": `${ox}px`,
                    "--gap": `${Ie}px`,
                    ...I,
                    ...dx(_, m),
                  },
                  onBlur: (Q) => {
                    Je.current &&
                      !Q.currentTarget.contains(Q.relatedTarget) &&
                      ((Je.current = !1),
                      Be.current &&
                        (Be.current.focus({ preventScroll: !0 }),
                        (Be.current = null)));
                  },
                  onFocus: (Q) => {
                    (Q.target instanceof HTMLElement &&
                      Q.target.dataset.dismissible === "false") ||
                      Je.current ||
                      ((Je.current = !0), (Be.current = Q.relatedTarget));
                  },
                  onMouseEnter: () => Ze(!0),
                  onMouseMove: () => Ze(!0),
                  onMouseLeave: () => {
                    Se || Ze(!1);
                  },
                  onDragEnd: () => Ze(!1),
                  onPointerDown: (Q) => {
                    (Q.target instanceof HTMLElement &&
                      Q.target.dataset.dismissible === "false") ||
                      R(!0);
                  },
                  onPointerUp: () => R(!1),
                },
                xe
                  .filter((Q) => (!Q.position && z === 0) || Q.position === p)
                  .map((Q, fe) => {
                    var F, te;
                    return Y.createElement(fx, {
                      key: Q.id,
                      icons: Ke,
                      index: fe,
                      toast: Q,
                      defaultRichColors: B,
                      duration: (F = X?.duration) != null ? F : D,
                      className: X?.className,
                      descriptionClassName: X?.descriptionClassName,
                      invert: h,
                      visibleToasts: V,
                      closeButton: (te = X?.closeButton) != null ? te : E,
                      interacting: Se,
                      position: p,
                      style: X?.style,
                      unstyled: X?.unstyled,
                      classNames: X?.classNames,
                      cancelButtonStyle: X?.cancelButtonStyle,
                      actionButtonStyle: X?.actionButtonStyle,
                      closeButtonAriaLabel: X?.closeButtonAriaLabel,
                      removeToast: ht,
                      toasts: xe.filter((ot) => ot.position == Q.position),
                      heights: We.filter((ot) => ot.position == Q.position),
                      setHeights: He,
                      expandByDefault: w,
                      gap: Ie,
                      expanded: mt,
                      swipeDirections: u.swipeDirections,
                    });
                  }),
              )
            : null;
        }),
      )
    );
  }),
  Vu = [
    { value: "iwd", label: "International Women’s Day" },
    { value: "keynote", label: "Keynote Speaking" },
    {
      value: "private",
      label: "Color-Coded Conversations — Private Experience",
    },
    { value: "workshop", label: "Workshop or Masterclass" },
    { value: "schools", label: "Schools & Universities" },
    { value: "education-conference", label: "Education conference" },
    { value: "panel", label: "Conversation or Panel" },
    { value: "author", label: "Book, author visit or literary festival" },
    { value: "other", label: "Other" },
  ];
function Zu(o) {
  window.dispatchEvent(new CustomEvent("select-engagement", { detail: o }));
}
function Ps({ initialType: o = "" }) {
  const u = Gu(0.2),
    c = Gu(0.1),
    f = Gu(0.15),
    [h, y] = L.useState({
      discovery: "",
      venue: "",
      size: "",
      budget: "",
      name: "",
      organisation: "",
      email: "",
      type: o,
      eventDate: "",
      message: "",
      enquiry_check: "",
    });
  L.useEffect(() => {
    const D = (I) => {
      const V = I.detail;
      Vu.some((X) => X.value === V) && y((X) => ({ ...X, type: V }));
    };
    return (
      window.addEventListener("select-engagement", D),
      () => window.removeEventListener("select-engagement", D)
    );
  }, []);
  const [notice,setNotice] = L.useState(null);
  const [b, w] = L.useState(false),
    E = (D) => {
      setNotice(null);
      y((I) => ({ ...I, [D.target.name]: D.target.value }));
    },
    N = async (D) => {
      D.preventDefault();
      if (b) return;
      w(true);
      setNotice(null);
      const fields = Object.fromEntries(new FormData(D.currentTarget));
      const typeLabel = Vu.find(v=>v.value===fields.type)?.label || fields.type;
      const fallback = "We couldn’t confirm your enquiry. Please email hello@urmilamenon.com directly.";
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...fields, typeLabel }),
        });
        const result = await response.json();
        if (!response.ok || result?.ok !== true) {
          setNotice({error:true,text:result?.error || fallback});
          return;
        }
        setNotice({text:"Thank you — your enquiry has been sent. Urmila will be in touch within 48 hours."});
        y({discovery:"",venue:"",size:"",budget:"",name:"",organisation:"",
           email:"",type:o,eventDate:"",message:"",enquiry_check:""});
      } catch {
        setNotice({error:true,text:fallback});
        return;
      } finally {
        w(false);
      }
      window.gtag?.("event","generate_lead",{
        engagement_type: fields.type,
        discovery_source: fields.discovery || "unspecified",
        page_path: window.location.pathname,
      });
    },
    _ = {
      fontFamily: "'Inter', sans-serif",
      backgroundColor: "transparent",
      border: "none",
      borderBottom: "1px solid #E5E5E5",
      color: "#2D2D2D",
      fontSize: "1.0625rem",
      padding: "0.75rem 0",
      width: "100%",
      outline: "none",
      transition: "border-color 200ms",
      borderRadius: 0,
    },
    m = {
      fontFamily: "'Inter', sans-serif",
      fontSize: "0.75rem",
      fontWeight: 600,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "#CC0000",
      display: "block",
      marginBottom: "0.375rem",
    },
    k = (D) => {
      D.target.style.borderBottomColor = "#CC0000";
    },
    B = (D) => {
      D.target.style.borderBottomColor = "#E5E5E5";
    };
  return s.jsx("section", {
    id: "contact",
    className: "py-14 md:py-20",
    style: { backgroundColor: "#FFFFFF", borderTop: "1px solid #E5E5E5" },
    children: s.jsxs("div", {
      className: "container",
      children: [
        s.jsxs("div", {
          ref: u,
          className: "mb-14 md:mb-16",
          children: [
            s.jsx("div", {
              className: "section-label mb-5",
              children: "Contact",
            }),
            s.jsx("h2", {
              style: {
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 600,
                fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
                color: "#2D2D2D",
                lineHeight: 1.1,
                marginBottom: "1rem",
              },
              children: "Check Urmila’s availability",
            }),
            s.jsxs("p", {
              style: {
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.0625rem",
                color: "#555555",
                lineHeight: 1.75,
                maxWidth: "560px",
              },
              children: [
                h.type === "iwd"
                  ? "Tell Urmila who will be in the room and which International Women’s Day format you’re considering."
                  : h.type === "schools"
                    ? "Share your preferred date, location, year groups and class sizes."
                    : h.type === "education-conference"
                      ? "Share your conference theme, location, dates and expected audience."
                      : h.type === "private"
                        ? "Tell Urmila about your guests, the occasion and the setting you have in mind."
                        : "Share your preferred dates, city and audience.",
                " Urmila will reply within 48 hours to discuss availability and format.",
              ],
            }),
          ],
        }),
        s.jsxs("div", {
          className: "grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20",
          children: [
            s.jsx("div", {
              ref: c,
              className: "lg:col-span-7",
              children: s.jsxs("form", {
                onSubmit: N,
                className: "flex flex-col gap-8",
                children: [
                  s.jsx("input", {
                    type: "text",
                    hidden: true,
                    name: "enquiry_check",
                    value: h.enquiry_check,
                    onChange: E,
                    tabIndex: -1,
                    autoComplete: "off",
                    "aria-hidden": "true",
                    style: {
                      position: "absolute",
                      left: "-9999px",
                      width: "1px",
                      height: "1px",
                      opacity: 0,
                    },
                  }),
                  s.jsxs("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-8",
                    children: [
                      s.jsxs("div", {
                        children: [
                          s.jsx("label", {
                            htmlFor: "enquiry-name",
                            style: m,
                            children: "Your Name *",
                          }),
                          s.jsx("input", {
                            type: "text",
                            id: "enquiry-name",
                            name: "name",
                            required: !0,
                            value: h.name,
                            onChange: E,
                            placeholder: "Full name",
                            style: _,
                            onFocus: k,
                            onBlur: B,
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        children: [
                          s.jsx("label", {
                            htmlFor: "enquiry-organisation",
                            style: m,
                            children: "Organisation",
                          }),
                          s.jsx("input", {
                            type: "text",
                            id: "enquiry-organisation",
                            name: "organisation",
                            value: h.organisation,
                            onChange: E,
                            placeholder: "Company or school name",
                            style: _,
                            onFocus: k,
                            onBlur: B,
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-8",
                    children: [
                      s.jsxs("div", {
                        children: [
                          s.jsx("label", {
                            htmlFor: "enquiry-email",
                            style: m,
                            children: "Work email *",
                          }),
                          s.jsx("input", {
                            type: "email",
                            id: "enquiry-email",
                            name: "email",
                            required: !0,
                            value: h.email,
                            onChange: E,
                            placeholder: "your@email.com",
                            style: _,
                            onFocus: k,
                            onBlur: B,
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        children: [
                          s.jsx("label", {
                            htmlFor: "enquiry-eventDate",
                            style: m,
                            children: "Event Date (approx.)",
                          }),
                          s.jsx("input", {
                            type: "text",
                            id: "enquiry-eventDate",
                            name: "eventDate",
                            value: h.eventDate,
                            onChange: E,
                            placeholder: "Month / Year",
                            style: _,
                            onFocus: k,
                            onBlur: B,
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        htmlFor: "enquiry-type",
                        style: m,
                        children: "Type of Engagement *",
                      }),
                      s.jsxs("select", {
                        id: "enquiry-type",
                        name: "type",
                        required: !0,
                        value: h.type,
                        onChange: E,
                        style: {
                          ..._,
                          appearance: "none",
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23CC0000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 0 center",
                          paddingRight: "1.5rem",
                          cursor: "pointer",
                        },
                        onFocus: k,
                        onBlur: B,
                        children: [
                          s.jsx("option", {
                            value: "",
                            disabled: !0,
                            children: "Select type...",
                          }),
                          Vu.map((D) =>
                            s.jsx(
                              "option",
                              { value: D.value, children: D.label },
                              D.value,
                            ),
                          ),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "grid sm:grid-cols-2 gap-5",
                    children: [
                      ["venue", "size", "budget"].map((D, I) =>
                        s.jsxs(
                          "label",
                          {
                            children: [
                              s.jsx("span", {
                                style: m,
                                children: [
                                  "Location or online",
                                  "Audience size",
                                  "Budget (optional)",
                                ][I],
                              }),
                              s.jsx("input", {
                                name: D,
                                style: _,
                                maxLength: 120,
                                value: h[D],
                                onChange: E,
                              }),
                            ],
                          },
                          D,
                        ),
                      ),
                      s.jsxs("label", {
                        children: [
                          s.jsx("span", {
                            style: m,
                            children: "How did you find Urmila?",
                          }),
                          s.jsxs("select", {
                            name: "discovery",
                            value: h.discovery,
                            style: _,
                            onChange: E,
                            children: [
                              s.jsx("option", {
                                value: "",
                                children: "Optional",
                              }),
                              [
                                "Google",
                                "ChatGPT or other AI tools",
                                "LinkedIn",
                                "Referral",
                                "Previous event",
                                "Media coverage",
                                "Other",
                              ].map((D) => s.jsx("option", { children: D }, D)),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        htmlFor: "enquiry-message",
                        style: m,
                        children: "Tell Urmila About Your Event",
                      }),
                      s.jsx("textarea", {
                        id: "enquiry-message",
                        name: "message",
                        value: h.message,
                        onChange: E,
                        placeholder:
                          "Which programme interests you? What would you like guests to take away?",
                        rows: 4,
                        style: { ..._, resize: "none" },
                        onFocus: k,
                        onBlur: B,
                      }),
                    ],
                  }),
                  s.jsxs("p",{className:"text-sm leading-relaxed",children:[
                    "Urmila uses your details to respond to your enquiry. Name, email and engagement type are required. Other fields are optional. ",
                    s.jsx("a",{className:kt,href:"/privacy",target:"_blank",rel:"noopener",children:"Privacy notice (opens in a new tab)"})
                  ]}),
                  notice && s.jsx("p", {
                    role: notice.error ? "alert" : "status",
                    className: "font-semibold",
                    children: notice.text,
                  }),
                  s.jsxs("div", {
                    className: "flex items-center gap-6 pt-2",
                    children: [
                      s.jsx("button", {
                        type: "submit",
                        disabled: b,
                        className:
                          "btn-red disabled:opacity-60 disabled:cursor-not-allowed",
                        style: { minWidth: "160px" },
                        children: b
                          ? s.jsxs("span", {
                              className: "flex items-center gap-2",
                              children: [
                                s.jsxs("svg", {
                                  className: "animate-spin w-3.5 h-3.5",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  children: [
                                    s.jsx("circle", {
                                      className: "opacity-25",
                                      cx: "12",
                                      cy: "12",
                                      r: "10",
                                      stroke: "currentColor",
                                      strokeWidth: "4",
                                    }),
                                    s.jsx("path", {
                                      className: "opacity-75",
                                      fill: "currentColor",
                                      d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z",
                                    }),
                                  ],
                                }),
                                "Sending...",
                              ],
                            })
                          : "Send Enquiry",
                      }),
                      s.jsx("p", {
                        style: {
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.875rem",
                          color: "#666666",
                        },
                        children: "Response within 48 hours",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            s.jsxs("div", {
              ref: f,
              className: "lg:col-span-5 flex flex-col gap-10",
              children: [
                s.jsx("div", {
                  className: "hidden lg:block h-px w-full",
                  style: { backgroundColor: "#E5E5E5" },
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("div", {
                      className: "section-label mb-4",
                      children: "Direct Contact",
                    }),
                    s.jsx("div", {
                      className: "flex flex-col gap-4",
                      children: s.jsxs("div", {
                        children: [
                          s.jsx("div", {
                            style: {
                              fontFamily: "'Inter', sans-serif",
                              fontWeight: 600,
                              fontSize: "0.75rem",
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "#666666",
                              marginBottom: "0.25rem",
                            },
                            children: "Email",
                          }),
                          s.jsx("a", {
                            href: "mailto:hello@urmilamenon.com",
                            style: {
                              fontFamily: "'Inter', sans-serif",
                              fontSize: "1.0625rem",
                              color: "#2D2D2D",
                              textDecoration: "none",
                              transition: "color 180ms",
                            },
                            onMouseEnter: (D) =>
                              (D.currentTarget.style.color = "#CC0000"),
                            onMouseLeave: (D) =>
                              (D.currentTarget.style.color = "#2D2D2D"),
                            children: "hello@urmilamenon.com",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "border-t pt-8",
                  style: { borderColor: "#E5E5E5" },
                  children: [
                    s.jsx("div", {
                      className: "section-label mb-4",
                      children: "Connect",
                    }),
                    s.jsxs("div", {
                      className: "flex gap-3",
                      children: [
                        s.jsx("a", {
                          href: "https://www.linkedin.com/in/urmila-menon",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          "aria-label": "LinkedIn",
                          title: "LinkedIn",
                          style: {
                            width: "2.5rem",
                            height: "2.5rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "1px solid #0A66C2",
                            borderRadius: "4px",
                            color: "#0A66C2",
                            backgroundColor: "rgba(10,102,194,0.08)",
                            transition: "color 180ms, background-color 180ms",
                          },
                          onMouseEnter: (D) => {
                            ((D.currentTarget.style.color = "#FFFFFF"),
                              (D.currentTarget.style.backgroundColor =
                                "#0A66C2"));
                          },
                          onMouseLeave: (D) => {
                            ((D.currentTarget.style.color = "#0A66C2"),
                              (D.currentTarget.style.backgroundColor =
                                "rgba(10,102,194,0.08)"));
                          },
                          children: s.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "currentColor",
                            children: s.jsx("path", {
                              d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                            }),
                          }),
                        }),
                        s.jsx("a", {
                          href: "https://www.instagram.com/urmimenon",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          "aria-label": "Instagram",
                          title: "Instagram",
                          style: {
                            width: "2.5rem",
                            height: "2.5rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "1px solid #E1306C",
                            borderRadius: "4px",
                            color: "#E1306C",
                            backgroundColor: "rgba(225,48,108,0.08)",
                            transition: "color 180ms, background-color 180ms",
                          },
                          onMouseEnter: (D) => {
                            ((D.currentTarget.style.color = "#FFFFFF"),
                              (D.currentTarget.style.backgroundColor =
                                "#E1306C"));
                          },
                          onMouseLeave: (D) => {
                            ((D.currentTarget.style.color = "#E1306C"),
                              (D.currentTarget.style.backgroundColor =
                                "rgba(225,48,108,0.08)"));
                          },
                          children: s.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "currentColor",
                            children: s.jsx("path", {
                              d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
                            }),
                          }),
                        }),
                        s.jsx("a", {
                          href: "https://substack.com/@urmilamenon",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          "aria-label": "Substack",
                          title: "Substack",
                          style: {
                            width: "2.5rem",
                            height: "2.5rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "1px solid #FF6719",
                            borderRadius: "4px",
                            color: "#FF6719",
                            backgroundColor: "rgba(255,103,25,0.08)",
                            transition: "color 180ms, background-color 180ms",
                          },
                          onMouseEnter: (D) => {
                            ((D.currentTarget.style.color = "#FFFFFF"),
                              (D.currentTarget.style.backgroundColor =
                                "#FF6719"));
                          },
                          onMouseLeave: (D) => {
                            ((D.currentTarget.style.color = "#FF6719"),
                              (D.currentTarget.style.backgroundColor =
                                "rgba(255,103,25,0.08)"));
                          },
                          children: s.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "currentColor",
                            children: s.jsx("path", {
                              d: "M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z",
                            }),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "border-t pt-8",
                  style: { borderColor: "#E5E5E5" },
                  children: [
                    s.jsx("div", {
                      className: "section-label mb-4",
                      children: "Available for",
                    }),
                    s.jsx("div", {
                      className: "flex flex-col gap-2",
                      children: [
                        "Keynotes",
                        "Leadership Forums",
                        "Executive Networks",
                        "Employee Engagement",
                        "Conferences",
                        "Panels",
                        "Literacy Week",
                        "Assembly Talks",
                        "Student Workshops",
                        "Private client experiences",
                        "Author talks and festivals",
                      ].map((D) =>
                        s.jsxs(
                          "div",
                          {
                            className: "flex items-center gap-2",
                            style: {
                              fontFamily: "'Inter', sans-serif",
                              fontSize: "1rem",
                              color: "#555555",
                            },
                            children: [
                              s.jsx("span", {
                                style: { color: "#CC0000", fontWeight: 700 },
                                children: "—",
                              }),
                              D,
                            ],
                          },
                          D,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function Js(o) {
  document.querySelectorAll("video").forEach((u) => {
    u !== o && !u.paused && u.pause();
  });
}
function mobileReel() {
  return window.matchMedia("(pointer: coarse) and (max-width: 1024px)").matches;
}
function playSpeakerReel(video, retry) {
  if (!video) return;
  video.play().catch(error => {
    if (error.name === "NotAllowedError" && video.paused) retry?.();
  });
  // Keep the fullscreen request synchronous with the tap. On iPhone the
  // native player takes over on play when playsInline is absent.
  if (!mobileReel() || document.fullscreenElement || video.webkitDisplayingFullscreen) return;
  try {
    if (video.requestFullscreen && document.fullscreenEnabled) {
      video.requestFullscreen().catch(() => {});
    } else if (video.webkitEnterFullscreen && video.readyState >= 1) {
      video.webkitEnterFullscreen();
    }
  } catch { /* Native controls remain available when fullscreen is denied. */ }
}
function er({ src: o, poster: u, label: c, wide: f = !1, hero: h = !1 }) {
  if(!o)return s.jsx("img",{src:u,alt:c,loading:"lazy",className:"w-full aspect-video object-contain"})
  const y = L.useRef(null),
    [b, w] = L.useState(!1),
    E = L.useRef(!1);
  return (
    L.useLayoutEffect(() => {
      if (!h) return;
      const video = y.current;
      let requested = false;
      const release = () => {
        if (!requested) return;
        requested = false;
        try { screen.orientation.unlock(); } catch {}
      };
      const changed = () => {
        if (document.fullscreenElement !== video) return release();
        if (!mobileReel() || !screen.orientation?.lock) return;
        requested = true;
        try { screen.orientation.lock("landscape").catch(() => {}); } catch {}
      };
      document.addEventListener("fullscreenchange", changed);
      return () => {
        document.removeEventListener("fullscreenchange", changed);
        release();
      };
    }, [h]),
    L.useEffect(() => {
      const N = y.current;
      if (!N || !window.IntersectionObserver) return;
      let _ = !1,
        m = !1,
        k = !1;
      const B = () => {
          if (!_ || document.hidden) {
            document.fullscreenElement || N.webkitDisplayingFullscreen || N.pause();
            return;
          }
          (h && E.current) || m ||
            !N.paused ||
            document.querySelector("dialog[open]") ||
            Array.from(document.querySelectorAll("video")).some(
              (X) => X !== N && !X.paused,
            ) ||
            N.play().catch((X) => {
              if(!k && X.name==="NotAllowedError" && N.paused){
 w(true)
}
            });
        },
        D = new IntersectionObserver(
          ([X]) => {
            ((_ = X.intersectionRatio >= 0.45), B());
          },
          { threshold: [0, 0.45] },
        ),
        I = () => {
          _ && !document.hidden && !N.ended && (m = !0);
        },
        V = () => {
          ((m = !1), w(!1), Js(N));
        };
      return (
        D.observe(N),
        N.addEventListener("pause", I),
        N.addEventListener("play", V),
        document.addEventListener("visibilitychange", B),
        () => {
          ((k = !0),
            D.disconnect(),
            N.removeEventListener("pause", I),
            N.removeEventListener("play", V),
            document.removeEventListener("visibilitychange", B));
        }
      );
    }, [o]),
    s.jsxs("div", {
      className: "relative",
      children: [
        s.jsx("video", {
          ref: y,
          "data-native-player":h?"reel":undefined,
          playsInline: !(h && mobileReel()),
          controls: !0,
          loop: !h,
          autoPlay:h,
          preload: "none",
          "aria-label": c,
          poster: u,
          src: o,
          onPlaying: () => {
            h &&
              !E.current &&
              ((E.current = !0), window.gtag?.("event", "speaker_reel_play"));
          },
          className: f
            ? "block w-full aspect-video object-contain"
            : "block w-full mx-auto aspect-[9/16] max-w-[min(420px,45svh)] object-cover",
        }),
        b &&
          s.jsx("button", {
            type: "button",
            className:
              "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-red-700 text-white px-4 py-3 font-semibold text-sm md:text-base cursor-pointer",
            onClick: () => {y.current.muted=false;h ? playSpeakerReel(y.current,()=>w(true)) : y.current.play().catch(()=>w(true))},
            children: "▶ Play with sound",
          }),
      ],
    })
  );
}
const hx = "MQYLZtwzrN4",
  gx = "/media/keynote-2027.mp4";
function Wu() {
  const [started,start]=L.useState(false);
  function watchNow(event) {
    if(event.currentTarget.tagName==="A" && (event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0))return;
    event.preventDefault();
    // Replace only this cover, preserving the current page and the tap gesture.
    Bb.flushSync(()=>start(true));
    playSpeakerReel(document.querySelector('video[data-native-player="reel"]'));
  }
  return s.jsxs("section", {
    id: "home",
    "aria-label": "Urmila Menon on stage",
    className: "pt-16 md:pt-20",
    children: [
      s.jsx("div", {
        className: "bg-black",
        children: started ? s.jsx(er, {
          hero: !0,
          wide: !0,
          label: "Urmila Menon · Keynote Speaker Reel 2027",
          poster: "/media/speaker-reel-cover.webp",
          src: gx,
        }) : s.jsxs(location.pathname==="/speaker-reel"?"button":"a",{...(location.pathname==="/speaker-reel"?{type:"button"}:{href:"/speaker-reel"}),onClick:watchNow,className:"reel-cover",children:[s.jsx("img",{alt:"Urmila Menon · Keynote Speaker Reel",src:"/media/speaker-reel-cover.webp",fetchPriority:"high"}),s.jsxs("b",{className:"title28",children:[s.jsx("em",{children:"Urmila Menon"}),"Keynote",s.jsx("small",{children:"Speaker Reel"})]}),s.jsx("span",{children:"▶ Watch now"})]}),
      }),
    ],
  });
}
const px = {
  book: [
    "Bookazine",
    "Color Coded book launch · 1 min 20 sec",
    "bookazine-launch.mp4",
    "book-launch-community_7ad37e6b.jpeg",
  ],
  interview: [
    "Entrepreneur Stories",
    "On belonging · 42 sec",
    "entrepreneur-clip.mp4",
    "podcast31.webp",
  ],
  bazaar: [
    "Harper’s BAZAAR",
    "The Anniversary Experience",
    "",
    "bazaar-conversation.jpg",
  ],
};
function tr({ kind: o, portrait: u = !1 }) {
  const [c, f, h, y] = px[o],
    [b, w] = L.useState(!1),
    [E, N] = L.useState(!1),
    _ = L.useRef(null),
    m = o === "bazaar",
    k = m ? void 0 : "/media/" + h,
    B = "https://www.youtube.com/shorts/pG1fBaK-ioo",
    D = u && o === "book" ? "/media/book-cover-launch.webp" : "/media/" + y;
  return u && k
    ? s.jsxs("figure", {
        className: "max-w-[320px] mx-auto w-full",
        children: [
          s.jsx(er, { label: c, src: k, poster: D }),
          s.jsx("figcaption", {
            className: "mt-3 font-semibold text-sm text-center",
            children: f,
          }),
        ],
      })
    : s.jsxs("figure", {
        className: "min-w-0 " + (u ? "w-full max-w-[320px] mx-auto" : ""),
        children: [
          s.jsxs("button", {
            type: "button",
            className:
              "relative block w-full overflow-hidden cursor-pointer " +
              (u ? "aspect-[9/16]" : m ? "aspect-[3/2]" : "aspect-video"),
            onClick: () => {
              (N(!1), Js(), w(!0), _.current?.showModal());
            },
            "aria-label": "Play " + c + " reel",
            children: [
              s.jsx(Ee, {
                alt: "",
                loading: "lazy",
                className: "absolute inset-0 w-full h-full object-cover",
                src: D,
              }),
              s.jsxs("span", {
                className:
                  "absolute bottom-4 left-4 bg-white px-4 py-3 font-bold text-xs tracking-wider uppercase",
                children: [
                  s.jsx("span", {
                    className: "text-red-700 mr-2",
                    children: "▶",
                  }),
                  c,
                ],
              }),
            ],
          }),
          s.jsxs("figcaption", {
            className: "mt-3 text-sm font-semibold",
            children: [
              f,
              m &&
                s.jsxs("div", {
                  className: "mt-2 flex gap-4 flex-wrap",
                  children: [
                    s.jsx("a", {
                      className: "underline underline-offset-4 py-2",
                      href: B,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: "Film with voiceover ↗",
                    }),
                    s.jsx("a", {
                      className: "underline underline-offset-4 py-2",
                      href: "https://www.instagram.com/reel/Df1Z4D8SDEu/",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: "Instagram reel ↗",
                    }),
                  ],
                }),
            ],
          }),
          s.jsxs("dialog", {
            className: "m-auto bg-black text-white backdrop:bg-black/80",
            "aria-label": c,
            ref: _,
            onClose: () => w(!1),
            children: [
              s.jsxs("div", {
                className:
                  "flex items-center justify-between gap-3 px-3 text-sm",
                children: [
                  m
                    ? s.jsx("a", {
                        className: "underline",
                        href: B,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: "Open film ↗",
                      })
                    : s.jsx("span", { children: c }),
                  s.jsx("button", {
                    type: "button",
                    className: "min-h-12 cursor-pointer px-2",
                    onClick: () => _.current?.close(),
                    children: "Close ×",
                  }),
                ],
              }),
              b &&
                s.jsx("div", {
                  className: "w-[min(90vw,45dvh)] aspect-[9/16]",
                  children: k
                    ? E
                      ? s.jsx("a", {
                          className: "block p-5 underline",
                          href: k,
                          children: "Open video directly ↗",
                        })
                      : s.jsx("video", {
                          className: "w-full h-full object-contain",
                          controls: !0,
                          playsInline: !0,
                          autoPlay: !0,
                          onPlay: (I) => Js(I.currentTarget),
                          src: k,
                          onError: () => N(!0),
                        })
                    : s.jsx("iframe", {
                        className: "w-full h-full border-0",
                        title: f,
                        src: "https://www.youtube-nocookie.com/embed/pG1fBaK-ioo?playsinline=1&autoplay=1",
                        allowFullScreen: !0,
                        allow: "autoplay; fullscreen",
                      }),
                }),
            ],
          }),
        ],
      });
}
function jp() {
  return s.jsxs("figure", {
    children: [
      s.jsx(er, {
        wide: !0,
        label: "Hong Kong Academy school visit",
        poster: "/media/hka-assembly_adaaf891.jpeg",
        src: "/media/hong-kong-academy.mp4",
      }),
      s.jsx("figcaption", {
        className: "text-sm font-semibold mt-3",
        children: "Hong Kong Academy · School visit",
      }),
    ],
  });
}
const yx = {
  festival: [
    "Green Woman Festival",
    "The Misfit Advantage · Full closing keynote · 27:12",
    "enccJLKQAIw",
    "WhatsAppImage2026-07-05at10.42.45AM_1f052cde.jpeg",
  ],
  interview: [
    "Entrepreneur Stories",
    "In conversation with Urmila Menon",
    "_vNwSqj1SdE",
    "interview-cover.jpg",
  ],
  offbeat: [
    "Offbeat Sparks",
    "Reclaiming Human Agency in the Age of AI",
    "FjkPgpXbURA",
    "offbeat-cover.jpg",
  ],
  tedx: [
    "TEDx HKUST",
    "The Misfit Advantage",
    "YPSGRxD2bZc",
    "tedx-hkust-poster.webp",
  ],
};
function _n({ kind: o }) {
  const [u, c] = L.useState(!1);
  if (o === "bazaar") return s.jsx(tr, { kind: "bazaar" });
  const [f, h, y, b] = yx[o],
    w = "https://www.youtube.com/watch?v=" + y,
    E =
      "https://www.youtube-nocookie.com/embed/" +
      y +
      "?autoplay=1&playsinline=1&rel=0";
  return s.jsxs("figure", {
    className: "min-w-0 print-hide",
    children: [
      s.jsx("div", {
        className: "relative w-full overflow-hidden bg-stone-100 aspect-video",
        children: u
          ? s.jsx("iframe", {
              title: f + " · " + h,
              src: E,
              allowFullScreen: !0,
              allow: "autoplay; fullscreen; picture-in-picture",
              referrerPolicy: "strict-origin-when-cross-origin",
              className: "absolute inset-0 w-full h-full border-0",
            })
          : s.jsx("button", {
              type: "button",
              "aria-label": "Play " + f + " film",
              onClick: () => {
                location.protocol === "file:"
                  ? window.open(w, "_blank", "noopener,noreferrer")
                  : (Js(), c(!0));
              },
              className:
                "group absolute inset-0 w-full h-full cursor-pointer text-left",
              children:
                o === "tedx"
                  ? s.jsxs("span", {
                      className:
                        "flex w-full h-full items-center bg-[#e80028] text-white",
                      children: [
                        s.jsx(Ee, {
                          className: "w-[53%] h-full object-contain",
                          src: "/media/tedx-hkust-poster.webp",
                          alt: "TEDxHKUST poster for Urmila Menon’s The Misfit Advantage",
                          loading: "lazy",
                        }),
                        s.jsxs("span", {
                          className:
                            "flex flex-col items-start gap-2 pl-[5%] pr-3",
                          children: [
                            s.jsx("span", {
                              className:
                                "rounded-full bg-white text-red-700 w-10 h-10 md:w-14 md:h-14 flex items-center justify-center group-hover:scale-105",
                              children: "▶",
                            }),
                            s.jsx("span", {
                              className: "font-semibold text-sm md:text-lg",
                              children: "Watch the talk",
                            }),
                            s.jsx("span", {
                              className: "text-xs uppercase tracking-wider",
                              children: "TEDx HKUST",
                            }),
                          ],
                        }),
                      ],
                    })
                  : s.jsxs(s.Fragment, {
                      children: [
                        s.jsx(Ee, {
                          src: "/media/" + b,
                          alt: "",
                          loading: "lazy",
                          className:
                            "w-full h-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105",
                        }),
                        s.jsxs("span", {
                          className:
                            "absolute bottom-4 left-4 bg-white text-neutral-900 flex items-center gap-3 px-4 py-3 text-xs uppercase font-bold tracking-wider",
                          children: [
                            s.jsx("svg", {
                              "aria-hidden": "true",
                              viewBox: "0 0 16 16",
                              className: "w-4 h-4 fill-red-700",
                              children: s.jsx("path", { d: "M2 1L15 8 2 15Z" }),
                            }),
                            f,
                          ],
                        }),
                      ],
                    }),
            }),
      }),
      s.jsxs("figcaption", {
        className: "mt-3 flex flex-wrap justify-between gap-2 text-sm",
        children: [
          s.jsx("strong", { children: h }),
          s.jsxs("a", {
            className: "underline underline-offset-4",
            href: w,
            target: "_blank",
            rel: "noopener noreferrer",
            children: ["YouTube", " ↗"],
          }),
        ],
      }),
    ],
  });
}
function $u() {
  return s.jsxs("section", {
    className: "container py-12 print-hide",
    "aria-label": "Watch Urmila on stage",
    children: [
      s.jsx("div", {
        className: "section-label mb-6",
        children: "Watch Urmila on stage",
      }),
      s.jsxs("div", {
        className: "grid gap-7 md:grid-cols-2",
        children: [
          s.jsx(_n, { kind: "offbeat" }),
          s.jsx(_n, { kind: "tedx" }),
          s.jsx(_n, { kind: "interview" }),
          s.jsx(_n, { kind: "festival" }),
        ],
      }),
    ],
  });
}
const vx = [{"slug": "egn-peer-network", "organisation": "EGN Peer Network", "title": "Leadership Communication in the Age of AI — Using Storytelling to Build Trust, Connection and Influence", "format": "Cross-functional virtual leadership event", "categories": ["Corporate & Leadership"], "audience": "Senior business leaders", "summary": "A leader has a proposal. Finance wants a cost, operations wants a plan and the people doing the work want to know what will change. Where should the story begin?", "description": "In this cross-functional EGN session, Urmila showed leaders how to turn a complex idea into a story someone in another role can act on. AI can help draft the message. The leader still has to understand what matters to the people hearing it.\n\nHer STORY framework gives that conversation a structure. Situation sets the scene. Tension explains why it matters now. Outcome shows what could change. Relevance connects the change to this audience. Your Ask makes the next step clear.\n\nThe same proposal can open with a different story for each audience. Urmila explored how to make that choice across generations and communication styles while staying true to the message.", "themes": ["Storytelling for influence", "Communicating across generations", "Trust and AI"], "programme": "communication", "image": "egn-poster.jpg", "alt": "EGN virtual leadership event with Urmila Menon, 29 July 2026", "status": "published", "logo": false, "featured": true, "location": "Virtual", "coverage": "https://www.egnpeernetwork.com/insights/leadership-communication-in-the-age-of-ai-using-storytelling-to-build-trust-connection-and-influence", "testimonial": ["I recently had the opportunity to feature her at an EGN Singapore (Executives' Global Network) virtual event for senior business leaders. Urmila spoke on Leadership Communication in the Age of AI, using storytelling to explore trust, connection and influence in leadership. She brought her own experiences and stories into the conversation in a way that felt natural and relatable, while engaging well with the audience and their questions. I look forward to seeing Urmila's speaking journey develop and believe her strength as a storyteller, combined with her focus on authentic communication, can bring an interesting perspective to leadership audiences.", "Binu Balan", "Founder & Director, B.Connected"], "date": "2026-07-29", "poster": true, "gallery": [["egn-recap.webp", "EGN event recap featuring Urmila facilitating Leadership Communication in the Age of AI"]], "also": ["workshops"]}, {"slug": "vodafone-min", "organisation": "Vodafone Group · Multicultural Inclusion Network", "title": "The Misfit Advantage — Identity, Intersectionality and Belonging at Work", "format": "London · Lunch & Learn", "categories": ["Corporate & Leadership", "Women & Inclusion"], "audience": "Multicultural Inclusion Network participants", "summary": "What changes at work when someone feels they have to edit out part of who they are?", "description": "In a Lunch & Learn with Vodafone Group’s Multicultural Inclusion Network, Urmila explored how different parts of a person’s identity intersect at work. The conversation centred on the experience of feeling like a misfit and the conditions that make speaking up possible.", "themes": ["Identity at work", "Intersectionality", "Belonging"], "programme": "misfit", "image": "vodafone.jpeg", "alt": "Urmila in conversation with the Vodafone network", "status": "published", "featured": true, "location": "Virtual", "also": ["iwd", "workshops"], "testimonial": ["Together, we explored identity, intersectionality, and what it means to feel like a ‘misfit’ in the workplace — and how our lived experiences shape the way we show up at work.", "Rosa De Falco", "Multicultural Inclusion Network, Vodafone Group"]}, {"slug": "offbeat-sparks", "organisation": "Offbeat Sparks", "title": "The Misfit Advantage — Reclaiming Human Agency in the Age of AI", "format": "Lightning talk · Learning & development", "categories": ["Talks & Keynotes", "Corporate & Leadership"], "audience": "Hong Kong’s learning and development community", "summary": "“In the age of AI, conformity is just another commodity.”", "description": "When an answer sounds convincing, how do you know whether you agree with it? At Offbeat Sparks Hong Kong, Urmila explored human agency through the choices we make when our judgement differs from the answer in front of us.\n\nShe introduced Unlearn, Unravel, Rebuild. Which rule have I accepted without questioning it? Whose expectations are shaping my response? What would I choose if I trusted what I had noticed?\n\nFor learning and development leaders, the question carries into the next meeting. When someone sees a flaw in a plan everyone else supports, what will help them say so?", "themes": ["Human agency", "Conformity", "Independent judgement"], "programme": "misfit", "image": "offbeat-sparks.jpg", "alt": "Urmila speaking at Offbeat Sparks", "status": "published", "date": "2026-11-14", "featured": true, "film": "offbeat", "coverage": "https://offbeat.works/offbeat-sparks-hk-2026", "video": "https://www.youtube.com/watch?v=FjkPgpXbURA&t=181s", "gallery": [["event-23.webp", "Urmila asks who has ever felt like a misfit"], ["event-22.webp", "Urmila laughing with fellow participants"], ["event-25.webp", "A question from the Offbeat Sparks audience"], ["event-1.webp", "Offbeat Sparks Hong Kong group portrait"]]}, {"slug": "harpers-bazaar", "organisation": "Harper’s BAZAAR Hong Kong × Color Coded Conversations", "title": "The Anniversary Experience", "format": "Hosted brand experience", "categories": ["Brand Experiences", "Women & Inclusion"], "audience": "Invited guests and readers", "summary": "At a sold-out evening at The Hari in Hong Kong, guests celebrated the first anniversary of Color Coded by telling a story of their own.", "description": "See. Each guest chose a colour that felt like them that evening. Others at the table offered their interpretations first. Then the guest revealed the story behind the choice.\n\nUnlearn. On a postcard designed for the anniversary, guests wrote down a label or expectation they were ready to leave behind.\n\nRebuild and reclaim. Urmila led a guided visualisation, inviting each guest to picture what might come next and commit to one action.", "themes": ["Identity", "Personal storytelling", "Human connection"], "programme": "experience", "image": "bazaar-conversation.jpg", "alt": "Guests in conversation at The Hari", "status": "published", "date": "2026-11-11", "location": "The Hari Hong Kong", "coverage": "https://www.harpersbazaar.com.hk/art-and-design/color-coded-conversation-urmila-menon", "gallery": [["bazaar-group.webp", "The anniversary gathering at The Hari"], ["bazaar-portrait.jpg", "Urmila introducing Color Coded"]], "film": "bazaar", "also": ["iwd"], "testimonial": ["I had the pleasure of working with Urmila Menon to cohost a special workshop experience for a diverse group of leaders. She brought thoughtful ideas, careful preparation, and a warm, engaging approach that made the experience meaningful for our participants. Her professionalism and collaborative spirit stood out at every stage, from planning to execution. I look forward to working with her again!", "Bill Chan", "Publisher, Harper’s BAZAAR Hong Kong"]}, {"slug": "tedxhkust", "organisation": "TEDxHKUST", "title": "The MisFit Advantage — Becoming Your Own Signal", "format": "TEDx talk", "categories": ["Talks & Keynotes"], "audience": "TEDx audience", "summary": "What if feeling like a misfit is a signal worth listening to?", "description": "Ten dark pink paper stars and one light pink one. A gift from a student became the opening of Urmila’s TEDxHKUST talk.\n\nThrough stories from her own life, Urmila explores how subtle bias teaches us to edit ourselves. Each time we leave a part of our story out, the people around us lose a perspective they might need. What would change if we let that part of ourselves be seen?", "themes": ["Identity", "Belonging", "The Misfit Advantage"], "programme": "misfit", "image": "tedx-stage-full-body_efe6e3c8.jpeg", "alt": "Urmila on stage at TEDxHKUST", "status": "published", "date": "2026-05-07", "film": "tedx", "gallery": [["event-12.webp", "Urmila on the TEDxHKUST stage"], ["event-11.webp", "Urmila delivering The Misfit Advantage"]]}, {"slug": "green-woman-festival", "organisation": "Green Woman Festival", "title": "The Misfit Advantage — Belonging Without Shrinking", "format": "Festival closing keynote", "categories": ["Talks & Keynotes", "Women & Inclusion"], "audience": "Festival audience", "summary": "What if the light pink star in a room full of dark pink stars could change the room?", "description": "In her closing keynote, Urmila asked the audience to revisit a moment when they felt out of place. Then she asked them to look again. Had they sensed a tension nobody named? Heard something left unsaid? Questioned an idea everyone else accepted?\n\nThrough the story of a student’s paper stars and her own efforts to fit in, Urmila invited women to trust what they notice and consider the kind of space they could create for someone else.\n\n“The more stories we allow into the room, the more space there is for all of us to belong.”", "themes": ["Belonging", "Leadership", "Identity"], "programme": "misfit", "image": "event-15.webp", "alt": "Urmila addressing the Green Woman Festival audience", "status": "published", "film": "festival", "also": ["iwd"], "gallery": [["event-15.webp", "The closing keynote at Green Woman Festival"], ["event-6.webp", "A show of hands during The Misfit Advantage"]]}, {"slug": "cuhk", "organisation": "The Chinese University of Hong Kong", "title": "Your Voice, Your Story", "format": "University guest lecture", "categories": ["Education & Universities"], "audience": "University students", "summary": "Indian Culture and Society · A guest lecture on migration, identity and belonging.", "description": "Urmila shared her experiences of growing up in India and making a home in Hong Kong. Students explored how individual stories can challenge assumptions about Indian women and migration.", "themes": ["Identity", "Belonging", "Everyday anthropology"], "programme": "schools", "image": "cuhk-group.jpeg", "alt": "Urmila seated with the teacher and students after her CUHK guest lecture", "status": "published", "logo": false, "testimonial": ["Thank you for a fabulous guest lecture for Indian Culture and Society! Your story of growing up in India, moving to Hong Kong, and finding yourself amid societal pressures and other people's expectations is exactly the kind of message I hope my students to hear. I strive to give them an opportunity to see beyond stereotypical representation of \"India,\" \"Indian migrants,\" and \"Indian women\" and your guest lecture did a brilliant job of widening their views. Moreover, your positivity and emphasis on being yourself without trying to fit in were deeply moving and relatable for them. The students expressed to me how much they were inspired by your sharing. Thank you!", "Venera R. Khalikova", "Assistant Professor, Department of Anthropology, The Chinese University of Hong Kong"], "gallery": [["event-14.webp", "Students in conversation with Urmila at CUHK"], ["event-13.webp", "Urmila discussing identity in Indian Culture and Society"]]}, {"slug": "hong-kong-academy", "organisation": "Hong Kong Academy", "title": "Literacy Week and IB Language & Literature", "format": "Assembly · Creative workshops · IB author visit", "categories": ["Education & Universities"], "audience": "Students and educators", "summary": "Three Literacy Week sessions brought the same question to the assembly hall and the art room. What makes an ordinary moment worth telling?", "description": "In an assembly for more than 300 secondary students, Urmila shared why she wrote Color Coded and what it meant to grow up rarely seeing stories like hers.\n\nIn workshops for Grades 9 and 10, students practised noticing. Who was there? What small detail stayed with them? They explored how a memory can become a story in words or images.\n\nOn a return visit, Grade 11 IB Language and Literature students explored identity and belonging through Banana Yoshimoto’s Kitchen and Urmila’s Homekong paintings. They considered how a familiar place can hold grief, memory and a sense of home.", "themes": ["Identity", "Student voice", "Storytelling"], "programme": "schools", "image": "hka-assembly_adaaf891.jpeg", "alt": "Urmila with Hong Kong Academy students", "status": "published", "testimonial": ["Our staff and students were engaged by your insights, and your contributions to Literacy Week, particularly your creative workshop and the secondary school assembly, left a lasting impression.", "Jo Crimmins", "Secondary School Principal, Hong Kong Academy"], "film": "school", "coverage": "https://www.linkedin.com/posts/urmila-menon_themisfitadvantage-identity-belonging-activity-7449823232091910145-J1Mv", "gallery": [["event-4.webp", "Urmila taking questions at Hong Kong Academy"], ["event-3.webp", "An observation exercise during Literacy Week"], ["event-5.webp", "Urmila speaking to students in the auditorium"]]}, {"slug": "stamford", "organisation": "Stamford American School Hong Kong", "title": "The Misfit Advantage — An Unconventional Career", "format": "Career Day", "categories": ["Education & Universities", "Talks & Keynotes"], "audience": "Middle school students", "summary": "How do you choose a career when the things you love seem to lead in different directions?", "description": "At Career Day, Urmila traced the connections between her work in technology, professional training, education and the arts. Understanding a problem, holding a room’s attention and helping someone see an idea differently all became part of her work as a speaker and author.\n\nStudents were invited to look for skills they could carry from one interest to the next, even when the job titles seemed unrelated.", "themes": ["Identity", "Student voice", "Storytelling"], "programme": "schools", "image": "stamford.jpeg", "alt": "Urmila at Stamford American School", "status": "published", "testimonial": ["it was more that a talk, it was the opening statement in a conversation, one that I am excited to be a part of. One that our students are lucky to be a part of, and our school is proud ot be the host for.\n\nWhat more can we offer through education than an understanding of identity. The ultimate goal being self-awareness, self-growth, and self-understanding. All off this with the foundational grounding in kindness.\n\nThank you for instigating a conversation that I hope you will be a part of for many years to come.", "Chris Llewellyn", "Middle School Principal, Stamford American School Hong Kong"], "film": null}, {"slug": "bookazine", "organisation": "Bookazine Hong Kong", "title": "Color Coded: Finding Ourselves and Our Stories", "format": "Book launch and author conversation", "categories": ["Literary"], "audience": "Readers", "summary": "At the sold-out launch of Color Coded at Bookazine, Tai Kwun, Urmila told Jeff Andrews and a roomful of readers how the book began with fear.", "description": "Writing about the experiences she had been afraid to share gave Urmila a way to turn pain into purpose. In the bookshop that evening, she heard how far those stories had travelled. Readers recognised parts of their own lives in hers and left feeling seen and heard.\n\nUrmila invited them to pause at the prompts at the end of each chapter, find a story of their own and share it. The more stories we share, the more space there is for all of us to belong.", "themes": ["Authorship", "Creative nonfiction", "Reader reflection"], "programme": "author", "image": "book-group.jpg", "alt": "The Color Coded launch at Bookazine", "status": "published", "date": "2026-01-21", "location": "Tai Kwun, Hong Kong", "film": "book", "gallery": [["book-author.webp", "Urmila holding Color Coded"], ["event-16.webp", "A full house at Bookazine, Tai Kwun"], ["event-19.webp", "Urmila embracing a reader after the conversation"], ["book-talking.webp", "Urmila in conversation at Bookazine"]]}, {"slug": "hong-kong-literary-festival", "organisation": "Hong Kong International Literary Festival", "title": "Young Readers Festival 2027", "format": "Lit Fest · 9–12 March 2027", "categories": ["Literary"], "audience": "Schools and young readers", "summary": "Two school talks and a hands-on workshop invite young readers to explore belonging through stories, colour and drawing.", "description": "The Misfit Advantage · Ages 11+ · 45 minutes\nPaper stars open a conversation about self-doubt, the pressure to blend in and the strengths students might overlook in themselves.\n\nColor Coded · Ages 13+\nStudents trace a label back to a memory and use their own experiences as material for creative writing.\n\nNoticing the World Around You · Ages 13+ · 60 minutes\nStudents draw with their non-dominant hand and use short observation exercises to capture details of everyday life they usually miss.", "themes": ["Identity", "Creative writing", "Visual journaling"], "programme": "author", "image": "YRF-2027-1.png", "poster": true, "alt": "Urmila Menon, Young Readers Festival 2027", "status": "published", "location": "Hong Kong", "gallery": [["YRF-2027-2.png", "School talks and age groups"], ["YRF-2027-3.png", "Creative visual journaling workshop"]], "also": ["schools"]}, {"slug": "women-of-hong-kong", "organisation": "Women of Hong Kong", "title": "Your Authentic Edge — Using Storytelling for Influence", "format": "Community session", "categories": ["Women & Inclusion"], "audience": "Women of Hong Kong community", "summary": "Which personal story belongs in a professional conversation, and how much of it do you tell?", "description": "Urmila showed members how to build a bank of stories from their own experience and decide which ones they felt ready to share. She introduced two ways to shape a story for an audience.\n\nPREP gives a point of view structure through a reason, an example and a return to the point. Moment, Meaning, Mirror starts with a scene, draws out what it taught you and invites the listener to recognise something of themselves.", "themes": ["Storytelling", "Personal branding", "Connection"], "programme": "storytelling", "image": "wohk-stories.webp", "alt": "Women of Hong Kong · Authentic Stories & Influence with Urmila Menon", "status": "published", "logo": false, "also": ["workshops"], "poster": true, "gallery": [["wohk-call.webp", "Women of Hong Kong community session with Urmila"]]}, {"slug": "walk-and-talk", "organisation": "Color Coded Community", "title": "Walk & Talk — What’s Next?", "format": "Sold out · Community meetup", "categories": ["Community"], "audience": "Women in the Color Coded Community", "summary": "A guided 90-minute walk for women weighing a decision, building something new or wondering what comes next.", "description": "The walk began with a chance to say what was taking up space in each person’s head. Walking side by side, partners explored a possibility they were curious about.\n\nEach woman then had a turn to tell the group what she was exploring and what support would help. Everyone chose one small step to take after the walk.", "themes": ["Connection", "Belonging"], "programme": "community", "status": "published", "cta": "Enquire about a gathering", "image": "walk.webp", "poster": true, "alt": "Color Coded Community invitation to Walk & Talk", "gallery": [["steps.webp", "Offload, explore, spotlight and choose one small step"]]}, {"slug": "community-conversations", "organisation": "Color Coded Community", "title": "Color-Coded Conversations", "format": "Community gathering", "categories": ["Community"], "audience": "Women in the Color Coded Community", "summary": "At this sold-out gathering, sixteen women introduced themselves through a colour.", "description": "A colour gave each woman a place to start. What did someone else see in her choice? What did it mean to her? As the stories emerged, women who had just met began to recognise parts of their own lives in each other’s answers.\n\nThrough writing and conversation, guests explored the expectations they had grown up with and chose one intention to carry home.", "themes": ["Identity", "Colour", "Storytelling"], "programme": "community", "image": "IMG_3183.webp", "alt": "The Color Coded Community gathered outside after an evening together", "gallery": [["table.webp", "Sharing stories around the table"], ["writing.webp", "A moment to write"], ["first.webp", "The first gathering"], ["IMG_3212.webp", "After the evening together"]], "testimonial": ["The prompts were thought provoking and sharings that followed were personal and relatable.", "Sneha Gangadharan", "Color Coded Community participant"], "status": "published", "cta": "Enquire about a gathering"}],
  co = [...vx,{"slug": "symbiosis-ssodl", "organisation": "Symbiosis International (Deemed University) · SSODL", "title": "Leadership Communication in the Age of AI: Using Storytelling to Build Trust, Connection and Influence", "format": "MBA guest session", "date": "2026-10-03", "categories": ["Education & Universities"], "audience": "MBA students at Symbiosis School for Online and Digital Learning", "summary": "Urmila returned to Symbiosis, where she once taught, to explore how leaders can use stories to build trust when AI helps draft the message.", "description": "Through practical examples and interactive exercises, MBA students explored how a story can change the way people understand information and what they decide to do next. Students shared their perspectives and asked where a leader’s own judgement and voice matter most.", "themes": ["Leadership communication", "Storytelling", "AI and human connection"], "programme": "communication", "also": ["schools"], "image": "ssodl.webp", "alt": "Symbiosis School for Online and Digital Learning session with Urmila Menon on 3 October 2026", "poster": true, "status": "published", "testimonial": ["I had the pleasure of welcoming Urmila Menon back to the Symbiosis community, this time as a speaker, for an engaging session with our MBA students on Leadership Communication in the Age of AI: Using Storytelling to Build Trust, Connection and Influence.\n\nUrmila brought together the themes of leadership communication, storytelling and AI in a way that was both relevant and thought-provoking. Through practical frameworks, relatable examples and interactive exercises, she demonstrated how effective communication goes beyond sharing information — it is about creating meaning, building trust and influencing how people think and act.\n\nHer delivery was energetic, engaging and highly participatory. The students responded with enthusiasm, asking questions, sharing their perspectives and actively engaging with the ideas throughout the session. The discussion reinforced the importance of developing communication and storytelling skills as essential leadership capabilities in an increasingly AI-driven world.\n\nHaving known Urmila since her days as a faculty member at Symbiosis, it was particularly rewarding to see her return with this evolved perspective and expertise as a TEDx speaker, bestselling author and communications facilitator. Her ability to connect with learners and translate ideas into practical takeaways remains a real strength.\n\nI would recommend Urmila’s sessions to universities looking to equip students with future-ready leadership skills, as well as to organisations seeking to strengthen communication, trust and influence across their teams. Her work offers a valuable reminder that while AI can help us communicate faster, human connection is what makes communication meaningful.", "Dr. Parimala Veluvali", "Director, Symbiosis School for Online and Digital Learning (SSODL), Symbiosis International (Deemed University)"]}],
  Wa = {
    misfit: "/keynotes/the-misfit-advantage",
    communication: "/keynotes/leadership-communication-in-the-age-of-ai",
    workshops: "/corporate-workshops",storytelling:"/keynotes/storytelling-for-trust-and-influence",
    iwd: "/international-womens-day-speaker-hong-kong",
    experience: "/color-coded-conversations",
    schools: "/schools",
    author: "/author", community:"/community",
  },
  ar = [
    {
      key: "misfit",
      title: "The Misfit Advantage",
      tag: "Signature keynote · Leadership summits and employee networks",
      image: "tedx-stage-full-body_efe6e3c8.jpeg",
      alt: "Urmila speaking at TEDxHKUST",
      lead: "How much of yourself do you edit out to fit the room?",
      body: "A joke you decide against. A question you keep to yourself. Drawing on her TEDxHKUST talk, Urmila shows how subtle bias shapes what people feel safe saying and how those small acts of self-editing can cost a team its most original ideas.",
      method:
        "Through Unlearn, Unravel, Rebuild, participants identify an unwritten rule about fitting in, trace its effect on a decision and practise offering another view.",
      take: "Ask for a missing perspective before a vote. Frame a disagreement around the risk the team shares and suggest a way to test it.",
      formats:
        "Conference keynote, leadership summit or employee network conversation with Q&A.",
      film: "tedx",
      cta: "Check availability and request speaking fees",
    },
    {
      key: "communication",
      title: "Leadership Communication in the Age of AI",
      tag: "Keynote · Management development and offsites",
      image: "egn-live.webp",
      alt: "Urmila leading Leadership Communication in the Age of AI with EGN Peer Network",
      lead: "Why do we give an AI prompt three tries, then expect a colleague to understand us the first time?",
      body:"Urmila helps leaders use storytelling to build trust, connection and influence across cultures and generations. Participants work with a real proposal and consider what a colleague, a customer or a senior sponsor needs to hear first.",
      method:"The STORY framework gives the message a shape. Situation sets the scene. Tension explains why it matters now. Outcome describes what could change. Relevance connects it to the listener. Your Ask gives them a next step.",
      take:"Participants practise telling the same story to two different audiences and leave with an opening they can use in their next conversation.",
      formats:
        "Leadership keynote, management development workshop or executive offsite.",
      film: "interview",
      cta: "Check availability and request speaking fees",
    },
    {
      key:"storytelling",title:"Storytelling for Trust and Influence",tag:"Interactive workshop · Teams and employee networks",
      image:"wohk-stories.webp",alt:"Women of Hong Kong · Authentic Stories and Influence",
      lead:"Which story would help someone understand why you care about the work you do?",
      body:"Participants bring a moment from their working lives to the room. Urmila guides them through choosing what to share, finding the detail that makes the story memorable and connecting it to the people listening.",
      method:"Moment, Meaning, Mirror turns an experience into a conversation. Describe a scene, explain why it mattered and give your listener a way to recognise something of themselves in it.",
      take:"Participants practise a short introduction or pitch with a partner. They leave with a story they can tell at their next meeting and a way to collect more stories from everyday work.",
      formats:"Team workshops, emerging leader programmes and women’s networks.",cta:"Book a storytelling workshop"
    },{
      key:"workshops",title:"Corporate workshops",tag:"Hong Kong · Asia Pacific · Virtual teams",
      image:"women.jpeg",alt:"Urmila speaking with an audience",
      lead:"Where does your team need more trust?",
      body:"Choose a session for leaders who need to bring people with them, colleagues who want to tell a more compelling story or teams that need to hear different points of view.",
      method:"Urmila brings over a decade of experience across cultures and age groups to her work in identity, storytelling and leadership communication. Her background spans corporate technology, education, professional training and the creative arts.",
      take:"She draws on that range to design experiential sessions. Participants work with a moment from their own lives, try a technique with someone else and leave with something they can use immediately, from a sharper opening for a pitch to a question that invites a quieter colleague into the conversation.",
      formats:"Team workshops, leadership offsites and Lunch & Learn sessions, in person or online.",
      film:"offbeat",cta:"Plan a workshop",
      options:[
       ["Leadership Communication in the Age of AI","For leaders communicating across cultures and generations. Practise using the STORY framework to make a complex idea relevant to the people you want to reach.","communication"],
       ["Storytelling for Trust and Influence","For teams and emerging leaders. Turn a professional turning point into a short story that helps listeners understand what you stand for.","storytelling"],
       ["The Misfit Advantage","For teams and employee networks. Use Unlearn, Unravel, Rebuild to notice where people hold back and practise bringing a different perspective into the room.","misfit"]]
    },{
      key: "iwd",
      title: "International Women’s Day speaker in Hong Kong",
      tag: "MARCH 2027 · HONG KONG & ASIA PACIFIC",
      image: "bazaar-portrait.jpg",
      alt: "Urmila speaking at The Hari in Hong Kong",
      lead: "International Women’s Day is an opportunity to go beyond celebrating women. How do we create workplaces where women can speak with confidence, contribute their perspectives and influence the decisions that matter?",
      body: "Urmila Menon brings her multidisciplinary experience across corporate, technology, education, professional training and the creative industries to three distinctive formats for International Women’s Day programming.",
      cta:"Request an IWD proposal",
      options:[
       ["Signature keynote","The Misfit Advantage","When a team agrees too quickly, what does it miss? Urmila uses Unlearn, Unravel, Rebuild to explore why people edit themselves to fit in and how that shapes decisions.","Recognise the assumptions that silence different perspectives and explore how leaders can create space for women’s voices and independent judgement."],
       ["Interactive workshop","Storytelling for Trust and Influence","For women’s networks and emerging leaders. Participants choose a professional turning point and use Urmila’s STORY framework to explain what they did, why it mattered and what they want others to do next.","Help emerging and established women leaders articulate their value, communicate with confidence and tell a compelling professional story."],
       ["Premium signature experience","Color-Coded Conversations","A bespoke, intimate experience for private clients, executive networks and invited guests. Urmila tailors each gathering around identity, ambition and the stories women choose to rewrite, as she did at her sold-out collaboration with Harper’s BAZAAR at The Hari.","Through colour, storytelling and guided reflection, guests explore the stories they want to carry forward. Each guest chooses how much to share."]
      ],
    },
  ],
  kt =
    "inline-block py-2 font-semibold text-red-800 underline underline-offset-4",
  ni = "text-4xl md:text-6xl leading-tight max-w-5xl text-balance",
  li = "border-t border-stone-300 py-5",
  Np = "Check availability and request speaking fees",
  Tp = (o) => "/engagements/" + o.slug,
  Fs = (o) =>
    o
      ? new Date(o).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })
      : "",
  go = "/media/";
function ii({ children: o, type: u = "keynote", reel: c = !1 }) {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx(mo, {}),
      s.jsxs("main", {
        className: c ? "" : "pt-16 md:pt-20",
        children: [o, s.jsx(Ps, { initialType: u })],
      }),
      s.jsx(ho, {}),
    ],
  });
}
function po(){return null}
const selectedEngagements = co.filter(event => event.featured).slice(0, 3);
function rl({ topic: o, excludeSlug, featured: u = !1, selectedEvent }) {
  let c = u ? selectedEngagements
    : co.filter(f => f.slug !== excludeSlug && (f.programme === o || f.also?.includes(o)));
  if (selectedEvent && selectedEngagements.includes(selectedEvent)) {
    const index = selectedEngagements.indexOf(selectedEvent);
    const others = selectedEngagements.slice(index + 1).concat(selectedEngagements.slice(0, index));
    // Keep existing programme links after the next featured engagements, without duplicates.
    c = [...new Set([...others, ...c])];
  } else if (selectedEvent && c.length < 3) {
    // Start with the same programme, then connect related audiences and formats.
    const suggestions = {
      communication: ["cuhk", "women-of-hong-kong"],
      experience: ["community-conversations", "bookazine", "women-of-hong-kong"],
      author: ["harpers-bazaar", "community-conversations"],
      storytelling: ["egn-peer-network", "symbiosis-ssodl", "harpers-bazaar"],
      community: ["harpers-bazaar", "bookazine"],
    };
    for (const slug of suggestions[o] || []) {
      const event = co.find(item => item.slug === slug);
      if (event && event !== selectedEvent && !c.includes(event)) c.push(event);
      if (c.length === 3) break;
    }
  }
  return c.length
    ? s.jsxs("section", {
        className: "container py-10",
        children: [
          s.jsxs("div", {
            className: "flex flex-wrap items-center justify-between gap-2 mb-5",
            children: [
              s.jsx("h2", {
                className: "text-3xl md:text-4xl",
                children: u
                  ? "Selected Speaking Engagements"
                  : "Related engagements",
              }),
              s.jsx("a", {
                className: kt,
                href: "/engagements",
                children: "Browse all engagements →",
              }),
            ],
          }),
          s.jsx("div", {
            className: "grid md:grid-cols-3 gap-x-8",
            children: c.map((f) =>
              s.jsxs(
                "a",
                {
                  className: li + " group",
                  href: Tp(f),
                  children: [
                    f.image && s.jsx(Ee,{src:go+f.image,alt:f.alt,loading:"lazy",className:"featured-photo"+(f.poster?" fit":"")}),
                    s.jsx("span", {
                      className: "section-label",
                      children: f.format,
                    }),
                    s.jsxs("h3", {
                      className: "text-2xl mt-2 mb-2 group-hover:text-red-800",
                      children: [f.organisation, " →"],
                    }),
                    o==="schools" && f.slug==="symbiosis-ssodl" && s.jsx("strong",{children:f.title}),
                    s.jsx("p", { children: o==="schools" && f.slug==="symbiosis-ssodl" ? f.description : f.summary }),
                  ],
                },
                f.slug,
              ),
            ),
          }),
        ],
      })
    : null;
}
function bx() {
  const [o, u] = L.useState(()=>{const t=decodeURIComponent(location.hash.slice(1));return co.some(x=>x.categories.includes(t))?t:"All"}),
    c = co.filter((f) => o === "All" || f.categories.includes(o));
  return s.jsxs(ii, {
    children: [
      s.jsx(po, { active: "engagements" }),
      s.jsxs("section", {
        className: "container py-10",
        children: [
          s.jsx("h1", { className: ni, children: "Speaking Engagements" }),
          s.jsx("p", {
            className: "text-xl max-w-3xl my-5",children:"Explore Urmila’s talks, workshops and hosted experiences by audience.",
          }),
          s.jsx("div", {
            role: "group",
            "aria-label": "Filter engagements",
            className: "filters flex flex-wrap gap-x-5 mb-6",
            children: [
              "All",
              "Corporate & Leadership",
              "Talks & Keynotes",
              "Brand Experiences",
              "Women & Inclusion",
              "Education & Universities",
              "Literary", "Community",
            ].map((f) =>
              s.jsx(
                "button",
                {
                  type: "button",
                  id:f==="Literary"?f:undefined,"aria-pressed": f === o,
                  className:
                    "cursor-pointer text-sm py-3 font-semibold " +
                    (o === f
                      ? "underline underline-offset-8 text-red-800"
                      : "text-neutral-700"),
                  onClick: () => {u(f);history.replaceState(null,"",location.pathname+location.search+(f==="All"?"":"#"+encodeURIComponent(f)))},
                  children: f,
                },
                f,
              ),
            ),
          }),
          s.jsxs("p", {
            className: "result-count",
            "aria-live": "polite",
            children: [c.length, " engagements"],
          }),
          c.map((f, h) =>
            s.jsxs(
              "a",
              {
                href: Tp(f),
                className:
                  li + (f.image?" group grid sm:grid-cols-[28%_1fr] gap-5 md:gap-10 items-center":" group block"),
                children: [
                  f.image &&
                    s.jsxs("div",{children:[s.jsx(Ee, {
                      loading: h ? "lazy" : "eager",
                      className:
                        (f.poster||f.portrait?"event-portrait ":"w-full aspect-video ") +
                        (f.logo
                          ? "object-contain bg-stone-50 p-7"
                          : "object-cover"),
                      src: go + f.image,
                      alt: f.alt,
                    }),null]}),
                  s.jsxs("div", {
                    children: [
                      s.jsx("p", {
                        className: "section-label",
                        children: [f.format, Fs(f.date)]
                          .filter(Boolean)
                          .join(" · "),
                      }),
                      s.jsxs("h2", {
                        className: "text-3xl my-2 group-hover:text-red-800",
                        children: [f.programme==="community"?f.title:f.organisation, " →"],
                      }),
                      s.jsx("strong", { children: f.programme==="community"?f.organisation:f.title }),
                      s.jsx("p", { className: "mt-2", children: f.summary }),
                    ],
                  }),
                ],
              },
              f.slug,
            ),
          ),
        ],
      }),
    ],
  });
}
const xx = (o) =>
  ar.find((u) => u.key === o)?.title ||
  {
    experience: "Color-Coded Conversations",
    schools: "School and university visits",
    author: "Author conversations", community:"Explore the Color Coded Community",
  }[o];
function wx({ e: o }) {
  return o.film === "school"
    ? s.jsx(jp, {})
    : o.film === "book"
      ? s.jsx(tr, { portrait: !0, kind: "book" })
      : o.film
        ? s.jsx(_n, { kind: o.film })
        : o.image
          ? s.jsx(Ee, {
              src: go + o.image,
              alt: o.alt,
              className:
                "w-full max-h-[480px] " +
                (o.logo
                  ? "object-contain px-12 py-14 md:px-24 bg-stone-50"
                  : "object-contain"),
            })
          : null;
}
function Egn31(){return s.jsxs("section",{className:"report30",id:"egn-feedback",children:[
 s.jsxs("div",{children:[s.jsx("div",{className:"section-label",children:"EGN · 29 July 2026"}),s.jsx("h2",{className:"text-4xl",children:"Participant feedback"}),s.jsx("dl",{children:["Content rating","Format rating"].map(label=>s.jsxs("div",{children:[s.jsx("dt",{children:label}),s.jsx("dd",{children:"98%"})]},label))})]}),
 s.jsx("a",{target:"_blank",rel:"noopener",href:"/media/egn-feedback.webp",children:s.jsx("img",{src:"/media/egn-feedback.webp",alt:"Open EGN’s original feedback sheet with participant comments",width:1080,height:1080})})
 ]})}
function Sx({ e: o }) {
  const u =
    {
      experience: "private",
      schools: "schools",
      author: "author",
      workshops: "workshop",storytelling:"workshop",
      community:"author",
    }[o.programme] || "keynote";
  return s.jsxs(ii, {
    type: u,
    children: [
      s.jsx(po, { active: "engagements" }),
      s.jsxs("article", {
        className: "container py-10",
        children: [
          s.jsx("a", {
            href: "/engagements",
            className: kt,
            children: "← Back to engagements",
          }),
          s.jsx("div", {
            className: "mt-6 mb-3",
            children: s.jsx("p", {
              className: "section-label",
              children: o.organisation,
            }),
          }),
          s.jsx("h1", { className: ni, children: o.title }),
          s.jsx("p", {
            className: "my-5 font-semibold",
            children: [
              o.format,
              o.location === "Virtual" &&
              o.format.toLowerCase().includes("virtual")
                ? ""
                : o.location,
              Fs(o.date),
            ]
              .filter(Boolean)
              .join(" · "),
          }),
          s.jsxs("div", {
            className: "grid lg:grid-cols-2 gap-9 items-start my-9",
            children: [
              s.jsxs("div", {
                className: "space-y-5 leading-relaxed",
                children: [
                  s.jsx("p", { className: "text-2xl", children: o.summary }),
                  s.jsxs("p", {
                    className: "text-sm font-semibold text-neutral-600",
                    children: ["Audience · ", o.audience],
                  }),
                  o.description
                    .split(
                      `

`,
                    )
                    .map((c) => s.jsx("p", { children: c }, c)),
                  s.jsx("p", {
                    className: "font-semibold",
                    children: o.themes.join(" · "),
                  }),
                  o.outcomes?.map((c) => s.jsx("p", { children: c }, c)),
                  o.coverage &&
                    s.jsx("a", {
                      className: kt,
                      href: o.coverage,
                      children:o.slug==="hong-kong-academy"?"Read Urmila’s Literacy Week post ↗":o.slug==="offbeat-sparks"?"About Offbeat Sparks ↗":"Read the organiser’s feature ↗",
                    }),
                  o.video &&
                    s.jsx("a", {
                      className: kt,
                      href: o.video,
                      children: o.slug==="offbeat-sparks"?"Watch the career story at 3:01 ↗":"Watch the recording ↗",
                    }),
                ],
              }),
              s.jsx(wx, { e: o }),
            ],
          }),
          o.slug==="egn-peer-network" && s.jsx(Egn31,{}),
          o.slug==="hong-kong-literary-festival" && s.jsx("a",{className:kt,href:"https://www.festival.org.hk/programme/2027-young-readers-festival/",children:"Visit the festival programme ↗"}),o.gallery &&
            s.jsx("div", {
              className: ["bookazine","offbeat-sparks","green-woman-festival","tedxhkust","hong-kong-academy","cuhk","hong-kong-literary-festival"].includes(o.slug)?"gallery31":o.slug==="women-of-hong-kong"?"call31":o.slug==="walk-and-talk"?"steps29":"grid sm:grid-cols-2 gap-4 mb-6",
              children: o.gallery.map(([c, f]) =>
                s.jsx(
                  Ee,
                  {
                    className: c==="egn-recap.webp"?"w-full h-auto object-contain":"w-full aspect-[3/2] object-cover",
                    loading: "lazy",
                    src: go + c,
                    alt: f,
                  },
                  c,
                ),
              ),
            }),
          o.slug==="vodafone-min" && s.jsx(uo,{quote:Qu[0][0],name:Qu[0][1],role:Qu[0][2]}),
          o.slug==="bookazine" && s.jsxs("section",{className:"readers29",children:[
          s.jsx("h2",{className:"text-4xl",children:"From Bookazine readers"}),
          s.jsx("div",{className:"readerrow29",children:[
 ["I found myself in many of these pages.","Rekha Menon","Rekha recognised the small slights at work and the childhood interests adults dismissed. The prompts gave her a reason to pause and reconsider her own story."],
 ["I couldn’t put it down","Ankeeta","Reading as an immigrant, Ankeeta recognised the distance from family and the unexpected people who make a new country feel like home."],
 ["a mirror, a conversation, and a quiet call to introspection","Kasturi Kannan Sharma","Kasturi found herself thinking about her own choices, the values she lives by and how she is raising her son."]
 ].map(([q,n,context])=>s.jsxs("figure",{children:[s.jsx("blockquote",{children:"“"+q+"”"}),s.jsx("p",{children:context}),s.jsx("figcaption",{children:n})]},n))}),
          s.jsx("a",{className:kt,href:"https://bookazine.com.hk/products/color-coded-finding-ourselves-and-our-stories",target:"_blank",rel:"noopener",children:"Read the full reviews at Bookazine ↗"})]}),
          o.slug==="community-conversations" && s.jsxs("section",{children:[s.jsx("h2",{className:"text-3xl mt-10",children:"In their words"}),s.jsx(op,{start:0}),s.jsx(op,{start:3})]}),
          o.slug!=="community-conversations" && o.testimonial &&
            s.jsxs("figure", {
              className: "bg-[#eef0f2] p-6 md:p-10 my-6",
              children: [
                s.jsxs("blockquote", {
                  className:
                    "max-w-4xl text-xl md:text-2xl whitespace-pre-line leading-relaxed",
                  style: { fontFamily: "var(--font-display)" },
                  children: ["“", o.testimonial[0], "”"],
                }),
                s.jsxs("figcaption", {
                  className: "mt-4",
                  children: [
                    s.jsx("strong", { children: o.testimonial[1] }),
                    " · ",
                    o.testimonial[2],
                  ],
                }),
              ],
            }),
          s.jsxs("div", {
            className: "flex flex-wrap gap-5 items-center",
            children: [
              s.jsxs("a", {
                className: kt,
                "data-service": !0,
                href: Wa[o.programme],
                children: [xx(o.programme), " →"],
              }),
              s.jsx("a", {
                href: "#contact",
                className: "btn-red",
                children:
                  o.cta ||
                  {
                    private: "Enquire about a private experience",
                    schools: "Enquire about a school visit",
                    author: "Invite Urmila",
                    workshop: "Discuss your team’s objectives",
                  }[u] ||
                  Np,
              }),
            ],
          }),
        ],
      }),
      s.jsx(rl,{topic:o.programme,excludeSlug:o.slug,selectedEvent:o}),
    ],
  });
}
function jx(){
 return s.jsx("nav",{className:"container programme-links","aria-label":"Additional programmes",children:[["/engagements","Speaking engagements"],[Wa.workshops,"Corporate workshops"]].map(([url,label])=>s.jsx("a",{href:url,children:label+" →"},url))})
}
function Nx({ s: o }) {
 L.useEffect(()=>{
 if(location.hash==="#egn-feedback")requestAnimationFrame(()=>document.getElementById("egn-feedback")?.scrollIntoView());

 },[o]);
  const u = o.key === "iwd";
  return s.jsxs(ii, {
    type: u ? "iwd" : ["workshops","storytelling"].includes(o.key) ? "workshop" : "keynote",
    children: [
      s.jsxs("article", {
        className: "container py-12",
        children: [
          s.jsxs("div", {
            className: "grid lg:grid-cols-[1.15fr_1fr] gap-8 items-center",
            children: [
              s.jsxs("div", {
                children: [
                  s.jsx("a",{className:"back-link",href:"/keynotes",children:"← Keynotes & workshops"}),s.jsx("div", {
                    className: "section-label mb-4",
                    children: o.tag,
                  }),
                  s.jsx("h1", { className: ni, children: o.title }),
                  s.jsx("p", {
                    className: "text-xl md:text-2xl my-6",
                    children: o.lead,
                  }),
                  s.jsx("p", { className: "mb-6", children: o.body }),
                  s.jsx("a", {
                    className: "btn-red",
                    href: "#contact",
                    children: o.cta,
                  }),
                ],
              }),
              s.jsx(Ee, {
                className: o.key==="communication"?"egn-view":o.key==="storytelling"?"poster31":"w-full aspect-[5/4] object-cover",
                alt: o.alt,
                src: go + o.image,
              }),
            ],
          }),
          u && s.jsxs("section",{className:"iwd-options",children:[
          s.jsx("h2",{children:"Choose your format"}),
          s.jsx("div",{className:"formats",children:o.options.map(([label,title,body,take],i)=>s.jsxs("article",{children:[
          s.jsx(Ee,{src:go+["tedx-stage-full-body_efe6e3c8.jpeg","wohk-stories.webp","bazaar-conversation.jpg"][i],alt:["Urmila speaking at TEDxHKUST","Authentic Stories & Influence for Women of Hong Kong","Color-Coded Conversations at The Hari"][i],className:i===1?"fit":"",loading:"lazy"}),
          s.jsx("div",{className:"section-label",children:label}),s.jsx("h3",{children:title}),s.jsx("p",{children:body}),s.jsxs("p",{className:"take-home",children:[s.jsx("strong",{children:"What participants take away"}),take]}),
          s.jsx("a",{href:"#contact",className:kt,onClick:()=>Zu("iwd"),children:["Enquire about the keynote →","Discuss a workshop →","Plan a private edition →"][i]})
          ]},title))})]}),
          o.key==="workshops" && s.jsxs("section",{className:"mt-12",children:[
 s.jsx("h2",{className:"text-4xl mb-6",children:"Choose a workshop"}),
 s.jsx("div",{className:"choices31",children:o.options.map(([title,desc,key])=>s.jsxs("a",{href:Wa[key],children:[s.jsx("h3",{children:title}),s.jsx("p",{children:desc}),s.jsx("span",{children:"Explore this session →"})]},key))})]}),
          o.key==="communication" && s.jsx(Egn31,{}),
          !u && s.jsxs("div", {
            className: "grid md:grid-cols-2 gap-9 mt-12 items-center",
            children: [
              s.jsxs("div", {
                className: "space-y-4",
                children: [
                  s.jsx("h2", {
                    className: "text-3xl",
                    children:o.key==="workshops"?"How Urmila works with your team":"What participants take away",
                  }),
                  s.jsx("p", { children: o.method }),
                  s.jsx("p", { children: o.take }),
                  s.jsx("strong", { className: "block", children: o.formats }),
                  s.jsx("a", {
                    href: "/speaker-reel",
                    className: kt,
                    children: "Speaker reel & organiser resources →",
                  }),
                ],
              }),
              o.key==="storytelling"?s.jsxs("figure",{children:[s.jsx("img",{src:go+"wohk-call.webp",alt:"Urmila with the Women of Hong Kong storytelling group",loading:"lazy"}),s.jsx("figcaption",{children:s.jsx("a",{href:"/engagements/women-of-hong-kong",className:kt,children:"Women of Hong Kong · See the session →"})})]}):s.jsx(_n, { kind: o.film }),
            ],
          }),
        ],
      }),
      u && s.jsxs("section",{className:"container max-w-4xl py-10",children:[
        s.jsx("h2",{className:"text-3xl mb-5",children:"Women of Hong Kong · Panel discussion"}),
        s.jsx("video",{"data-native-player":"panel","aria-label":"Urmila Menon on the Women of Hong Kong panel",controls:true,playsInline:true,preload:"none",poster:"/media/wohk-panel.jpeg",src:"/media/wohk-panel.mp4",onPlay:e=>Js(e.currentTarget),className:"block w-full mx-auto aspect-[9/16] max-w-[min(420px,45svh)] object-contain",style:{backgroundColor:"#111"}})
      ]}),
      s.jsx(rl, { topic: o.key }),
      u &&
        s.jsxs("div", {
          className: "container max-w-4xl",
          children: [
            s.jsx("h2", {
              className: "text-3xl",
              children: "Keynote speaker reel",
            }),
            s.jsx(Wu, {}),
          ],
        }),
      s.jsxs("div", {
        className: "container py-8",
        children: [
          s.jsx("p", {
            className: "mb-4",
            children:
              u ? "Sessions are offered throughout March 2027, subject to availability." : "Share your dates, location and audience for availability and fees.",
          }),
          s.jsx("a", {
            href: "#contact",
            className: "btn-red",
            children: o.cta,
          }),
        ],
      }),
    ],
  });
}
function Tx() {
  return s.jsxs(ii, {
    children: [
      s.jsx(po, { active: "media" }),
      s.jsxs("section", {
        className: "container py-12",
        children: [
          s.jsx("h1", { className: ni, children: "Media & Press" }),
          s.jsx("div", {
            className: "grid sm:grid-cols-2 gap-8 mt-8",
            children: co
              .filter((o) => o.coverage && o.slug!=="offbeat-sparks" && o.slug!=="hong-kong-academy")
              .map((o) =>
                s.jsxs(
                  "a",
                  {
                    href: o.coverage,
                    className: li,
                    children: [
                      s.jsx("p", {
                        className: "section-label",
                        children: o.organisation,
                      }),
                      s.jsxs("h2", {
                        className: "text-3xl my-3",
                        children: [o.title, " ↗"],
                      }),
                    ],
                  },
                  o.slug,
                ),
              ),
          }),
          s.jsx("h2",{className:"text-3xl mt-10",children:"In the studio at RTHK"}),s.jsxs("div",{className:"radio32",children:[s.jsx(Ee,{src:go+"event-7.webp",alt:"Urmila at the RTHK microphone",loading:"lazy"}),s.jsx(Ee,{src:go+"event-2.webp",alt:"With the host of RTHK Brunch",loading:"lazy"})]}),s.jsx("a", {
            className: kt,
            href: "https://www.youtube.com/watch?v=FQirBtIUvD0",
            children: "RTHK Brunch · Listen to the interview ↗",
          }),
        ],
      }),
      s.jsxs("section",{className:"container arts31",children:[s.jsx(Ee,{src:go+"iyacc-urmila.webp",alt:"Urmila Menon at IYACC",loading:"lazy"}),s.jsxs("div",{children:[s.jsx("div",{className:"section-label",children:"Adjudicator profile · Youth arts"}),s.jsx("h2",{className:"text-3xl my-3",children:"International Youth Arts & Cultural Centre"}),s.jsx("p",{children:"IYACC profiles Urmila’s work as an internationally exhibited artist, author and returning adjudicator for young artists in Hong Kong."}),s.jsx("a",{className:kt,href:"https://iyacc.org/Urmila%20Menon.html",target:"_blank",rel:"noopener",children:"Read the IYACC profile ↗"})]})]}),
      s.jsxs("section",{className:"container pt-6",children:[s.jsx("div",{className:"section-label",children:"Podcast · Entrepreneur Stories"}),s.jsx("h2",{className:"text-3xl my-3",children:"What we edit out to fit in"}),s.jsxs("div",{className:"grid sm:grid-cols-2 items-center gap-6",children:[s.jsx(tr,{kind:"interview",portrait:true}),s.jsx("p",{children:"Urmila reflects on holding back in a meeting and how writing Color Coded gave her a way to turn a personal experience into a story others could recognise. Watch the 42-second excerpt or find the full interview below."})]})]}),
      s.jsx($u, {}),
      s.jsx("div", {
        className: "container mb-8",
        children: s.jsx("a", {
          className: kt,
          href: "/speaker-reel#resources",
          children: "Press photographs and speaker kit →",
        }),
      }),
    ],
  });
}
const Ep =
  "Urmila Menon is a Hong Kong-based keynote speaker, TEDx speaker, bestselling author and founder of Menon Advisory. She works with organisations on leadership communication, human agency and human connection in the age of AI.";
function SpeakerIntro() {
  return s.jsxs(L.Fragment, {children:[
    s.jsx("h1", {className:sl, children:"Urmila Menon · Hong Kong keynote speaker"}),
    s.jsx("p", {className:"promise32",children:"I help leaders and teams think independently, communicate with confidence and make better decisions in a world increasingly shaped by AI."}),
  ]});
}
function Ex() {
  return s.jsx(L2, { reelResources: true });
}
function ReelResources() {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("div", {
        className: "container py-10",
        children: [
          s.jsxs("details", {
            children: [
              s.jsx("summary", {
                className: "cursor-pointer font-semibold py-4",
                children: "Read the reel transcript",
              }),
              s.jsx("p", {
                className: "whitespace-pre-line",
                children: `By a show of hands, how many of you have felt like a misfit? That’s almost all of us here.

Bill Chan: She wears so many hats. Obviously, she’s the author of this book, but also she runs an advisory firm. She is a keynote, TEDx speaker, and she’s an artist who’s been exhibiting internationally.

Urmila Menon: In the age of AI, conformity is just another commodity. A 15-year-old student once gave me these ten dark pink stars and one light pink star. What if the misfit is a signal?

An organisation can give you a seat at the table, but you need to own that seat once you’re there. Psychological safety can open the door for you, but you need to use your human agency to walk in with authority.

You’re not putting up your hand in the meeting because you’re scared of how you’re being perceived, that you edit yourself to fit in. I feel there is this strange agency that you have. And for me, with this book, it was literally turning my pain into my purpose, which I think was a beautiful ripple effect that has reached so many people.

If you want to move from surviving to thriving, you need to use your human agency. And I’m here to tell you how to do that in three simple steps.

Growth is not about learning new things. It’s about unlearning the survival behaviours that no longer serve you.

The next time you feel like a misfit, instead of thinking, “What’s wrong with me?”, I want you to flip that question on the head and ask, “What’s my difference helping me see?”

If your title disappeared tomorrow, what’s the one thing that you bring to the table that no title, corporate restructuring can take away from you?

One day, I’m going to create a space for everyone to feel seen and heard. And that was the thought behind the Color Coded Community.

The first one is to notice that you are part of the narrative. The second step is to question that narrative. And the third step is the most important one. You rewrite that narrative.

And individuals and organisations that invest in human connections are the ones that are going to go through these uncertain times and have an edge.

So the next time you feel like that light pink star amongst dark pink stars, don’t rush to change your shades. You were never meant to fit in. You were here to show the room what’s possible. Your difference is not disruption. It is direction.`,
              }),
            ],
          }),
          s.jsx("a", { className: "btn-red", href: "#contact", children: Np }),
        ],
      }),
      s.jsxs("section", {
        id: "resources",
        className: "container scroll-mt-24 pb-12",
        children: [
          s.jsx("h2", {
            className: "text-4xl mb-4",
            children: "Event organiser resources",
          }),
          s.jsx("div", {
            className: "flex flex-wrap gap-x-7",
            children: Object.entries({
              "/kit/Urmila-Menon-2027.pdf": "2027 speaker kit (PDF)",
              "/kit/biographies.txt": "Short and full bios",
              "/kit/keynotes.txt": "Keynote descriptions",
              "/kit/introduction.txt": "Stage introduction",
              "/media/author_photo.jpg": "Headshot",
              "/media/bazaar-portrait.jpg": "Stage photograph",
            }).map(([u, c]) =>
              s.jsxs(
                "a",
                { download: !0, href: u, className: kt, children: [c, " ↓"] },
                u,
              ),
            ),
          }),
          s.jsxs("p", {
            className: "mt-4",
            children: [
              "Contact Urmila directly at",
              " ",
              s.jsx("a", {
                className: kt,
                href: "mailto:hello@urmilamenon.com",
                children: "hello@urmilamenon.com",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Cx({ e: o }) {
  const u =
    o.related ||
    { misfit: "misfit", connection: "experience", leadership: "communication" }[
      o.id
    ];
  return s.jsxs(ii, {
    children: [
      s.jsx("a",{className:"container back-link block",href:"/insights",children:"← All insights"}),
      s.jsxs("article", {
        className: "container py-12 max-w-3xl",
        children: [
          s.jsx("div", { className: "section-label mb-4", children: o.topic }),
          s.jsx("h1", { className: ni, children: o.title }),
          s.jsxs("p", {
            className: "my-6",
            children: [
              "By Urmila Menon ",
              o.published && Fs(o.published),
              " ",
              o.updated && "· Updated " + Fs(o.updated),
            ],
          }),
          o.photo &&
            s.jsx(Ee, {
              className: "w-full mb-7",
              src: go + o.photo,
              alt: o.alt,
            }),
          o.paragraphs.map((c) =>
            s.jsx(
              "p",
              { className: "text-lg leading-relaxed mb-6", children: c },
              c,
            ),
          ),
          o.source &&
            s.jsx("a", {
              className: kt,
              href: o.source,
              children: "Original source ↗",
            }),
          s.jsx("p", { className: li, children: Ep }),
          s.jsxs("a", {
            className: kt,
            href: Wa[u] || o.link,
            children: [o.label, " →"],
          }),
          s.jsx("div", {
            children: s.jsx("a", {
              className: "btn-red mt-6",
              href: "#contact",
              children: "Discuss your event",
            }),
          }),
        ],
      }),
      s.jsx(rl, { topic: u, excludeSlug: 'symbiosis-ssodl' }),
    ],
  });
}
const Ju = [
  {
    id: "misfit",
    source: "https://www.youtube.com/watch?v=YPSGRxD2bZc",
    photo: "tedx-stage-full-body_efe6e3c8.jpeg",
    alt: "Urmila on the TEDxHKUST stage",
    topic: "The Misfit Advantage",
    title: "The paper stars I took to TEDx",
    paragraphs: [
      "A 16-year-old student in my English class gave me a note and a few stars she’d made from strips of paper. I kept them.",
      "What I remember most is how seen I felt. I was her teacher, the person in the room who was supposed to notice her. She had noticed me.",
      "A year later, those stars became the opening of my TEDx talk, The Misfit Advantage. I could have started by telling the audience why belonging matters. Instead, I could hold up the moment someone made me feel it.",
      "Think about the last time someone on your team noticed something you had missed. Did they hear from you about the difference it made?",
    ],
    link: "/keynotes#misfit-advantage",
    label: "Explore the keynote",
  },
  {
    id: "leadership",
    source:
      "https://www.egnpeernetwork.com/insights/leadership-communication-in-the-age-of-ai-using-storytelling-to-build-trust-connection-and-influence",
    topic: "Leadership Communication in the Age of AI",
    title: "Are we more patient with AI than with people?",
    paragraphs: [
      "When an AI tool misses the point, we give it more context. We try another prompt. We explain what we meant. How often do we give a colleague that same patience?",
      "AI can help us organise the facts and adjust our tone. Our audience has a different question. Can I trust you to follow through? That credibility comes from what people have seen us do.",
      "In my talk, I use the example of a team asking for $1,200 for a software pilot. Start with the price and you’re talking about a budget. Start with the 15 hours a week spent compiling reports and the two clients lost to slow responses, and people understand why the team is asking.",
      "That’s how I use STORY. Situation sets the scene. Tension explains why it matters now. Outcome describes what could change. Relevance connects it to the people in front of you. Your Ask gives them one clear next step.",
      "Before your next pitch, think of a moment from your work that only you could describe. What do you want the people listening to understand differently because you told them that story?",
    ],
    link: "/keynotes#leadership-communication",
    label: "Plan a leadership session",
  },
  {
    id: "connection",
    photo: "bazaar-conversation.jpg",
    alt: "Guests at The Hari",
    source:
      "https://www.harpersbazaar.com.hk/art-and-design/color-coded-conversation-urmila-menon",
    topic: "Color-Coded Conversations",
    title: "What can a colour tell you that a job title can’t?",
    paragraphs: [
      "At The Hari, I opened our anniversary evening with Harper’s BAZAAR Hong Kong by sharing why I wrote Color Coded. Then it was the guests’ turn to tell their stories.",
      "I asked each guest to choose the colour that felt most like them that evening. Their table companions went first, sharing what they imagined the colour said about them. Then the person who chose it had the floor.",
      "What I love about that moment is the change in who gets to tell the story. A few seconds ago someone else was describing you. Now you get to say what they missed.",
      "We moved from first impressions to a more private question. Which label or expectation were we ready to leave behind? Guests wrote their answers on postcards. At the end of the evening, each person left a word or phrase on a shared board.",
      "When I design a private edition for a luxury brand, I start with the people coming to the table. A colour from a collection or a question inspired by the occasion can open the evening. The stories belong to the guests.",
    ],
    link: "/color-coded-conversations",
    label: "Explore the anniversary experience",
  },
];
function Ax() {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx(mo, {}),
      s.jsxs("main", {
        className: "pt-16 md:pt-20",
        children: [
          s.jsx(po, { active: "insights" }),
          s.jsxs("header", {
            className: "container py-10",
            children: [
              s.jsx("div", {
                className: "section-label mb-3",
                children: "By Urmila Menon",
              }),
              s.jsx("h1", {
                className: "text-5xl md:text-7xl",
                children: "Insights",
              }),
              s.jsx("p", {
                className: "text-xl my-4",
                children:
                  "Short reads on belonging, leadership and human connection.",
              }),
              s.jsx("nav", {
                className: "flex flex-wrap gap-x-6",
                "aria-label": "Jump to an essay",
                children: Ju.map((o, u) =>
                  s.jsxs(
                    "a",
                    {
                      className:
                        "py-3 text-red-800 font-semibold underline underline-offset-4",
                      href: "#" + o.id,
                      children: [
                        [
                          "The Misfit Advantage",
                          "Leading with AI",
                          "Human connection",
                        ][u] || o.topic,
                        " ↓",
                      ],
                    },
                    o.id,
                  ),
                ),
              }),
            ],
          }),
          Ju.map((o, u) =>
            s.jsx(
              "article",
              {
                id: o.id,
                className:
                  "scroll-mt-20 border-t border-stone-200 even:bg-stone-50",
                children: s.jsxs("div", {
                  className:
                    "container py-12 grid gap-8 lg:gap-16 lg:grid-cols-[1.5fr_1fr] items-center",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsx("div", {
                          className: "section-label mb-3",
                          children: o.topic,
                        }),
                        s.jsx("h2", {
                          className: "text-4xl md:text-5xl mb-5",
                          children: s.jsx("a", {
                            href: "/insights/" + o.id,
                            children: o.title,
                          }),
                        }),
                        o.paragraphs.map((c) =>
                          s.jsx(
                            "p",
                            {
                              className: "text-lg mb-4 leading-relaxed",
                              children: c,
                            },
                            c,
                          ),
                        ),
                        s.jsx("a", {
                          href: "/insights/" + o.id,
                          className: "block underline py-2",
                          children: "Read and share this article →",
                        }),
                        s.jsxs("a", {
                          className:
                            "inline-block py-3 font-semibold text-red-800 underline underline-offset-4",
                          href: o.link,
                          children: [o.label, " →"],
                        }),
                      ],
                    }),
                    u === 0
                      ? s.jsx(tr, { kind: "interview", portrait: !0 })
                      : u === 1
                        ? s.jsx(Ee, {
                            className: "w-full aspect-[5/4] object-cover",
                            loading: "lazy",
                            src: "/media/event-22.webp",
                            alt: "Urmila laughing with the audience at Offbeat Sparks",
                          })
                        : s.jsx(Ee, {
                            className: "w-full aspect-[5/4] object-cover",
                            loading: "lazy",
                            src: "/media/bazaar-conversation.jpg",
                            alt: "Guests in conversation at The Hari",
                          }),
                  ],
                }),
              },
              o.id,
            ),
          ),
          s.jsx(Ps, { initialType: "keynote" }),
        ],
      }),
      s.jsx(ho, {}),
    ],
  });
}
var zx = (o, u, c, f, h, y, b, w) => {
    let E = document.documentElement,
      N = ["light", "dark"];
    function _(B) {
      ((Array.isArray(o) ? o : [o]).forEach((D) => {
        let I = D === "class",
          V = I && y ? h.map((X) => y[X] || X) : h;
        I
          ? (E.classList.remove(...V), E.classList.add(y && y[B] ? y[B] : B))
          : E.setAttribute(D, B);
      }),
        m(B));
    }
    function m(B) {
      w && N.includes(B) && (E.style.colorScheme = B);
    }
    function k() {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    if (f) _(f);
    else
      try {
        let B = localStorage.getItem(u) || c,
          D = b && B === "system" ? k() : B;
        _(D);
      } catch {}
  },
  _x = L.createContext(void 0),
  kx = { setTheme: (o) => {}, themes: [] },
  Ox = () => {
    var o;
    return (o = L.useContext(_x)) != null ? o : kx;
  };
L.memo(
  ({
    forcedTheme: o,
    storageKey: u,
    attribute: c,
    enableSystem: f,
    enableColorScheme: h,
    defaultTheme: y,
    value: b,
    themes: w,
    nonce: E,
    scriptProps: N,
  }) => {
    let _ = JSON.stringify([c, u, y, o, w, b, f, h]).slice(1, -1);
    return L.createElement("script", {
      ...N,
      suppressHydrationWarning: !0,
      nonce: typeof window > "u" ? E : "",
      dangerouslySetInnerHTML: { __html: `(${zx.toString()})(${_})` },
    });
  },
);
const Mx = ({ ...o }) => {
  const { theme: u = "system" } = Ox();
  return s.jsx(mx, {
    theme: u,
    className: "toaster group",
    style: {
      "--normal-bg": "var(--popover)",
      "--normal-text": "var(--popover-foreground)",
      "--normal-border": "var(--border)",
    },
    ...o,
  });
};
var Dx = Object.defineProperty,
  Pu = (o, u) => Dx(o, "name", { value: u, configurable: !0 });
function Fu(o, u) {
  if (typeof o == "function") return o(u);
  o != null && (o.current = u);
}
Pu(Fu, "setRef");
function Cp(...o) {
  return (u) => {
    let c = !1;
    const f = o.map((h) => {
      const y = Fu(h, u);
      return (!c && typeof y == "function" && (c = !0), y);
    });
    if (c)
      return () => {
        for (let h = 0; h < f.length; h++) {
          const y = f[h];
          typeof y == "function" ? y() : Fu(o[h], null);
        }
      };
  };
}
Pu(Cp, "composeRefs");
function Ap(...o) {
  return L.useCallback(Cp(...o), o);
}
Pu(Ap, "useComposedRefs");
var Rx = Object.defineProperty,
  ca = (o, u) => Rx(o, "name", { value: u, configurable: !0 });
function Ux(o, u) {
  const c = L.createContext(u);
  c.displayName = o + "Context";
  const f = ca((y) => {
    const { children: b, ...w } = y,
      E = L.useMemo(() => w, Object.values(w));
    return s.jsx(c.Provider, { value: E, children: b });
  }, "Provider");
  f.displayName = o + "Provider";
  function h(y, b = {}) {
    const { optional: w = !1 } = b,
      E = L.useContext(c);
    if (E) return E;
    if (u !== void 0) return u;
    if (!w) throw new Error(`\`${y}\` must be used within \`${o}\``);
  }
  return (ca(h, "useContext"), [f, h]);
}
ca(Ux, "createContext");
function ef(o, u = []) {
  let c = [];
  function f(y, b) {
    const w = L.createContext(b);
    w.displayName = y + "Context";
    const E = c.length;
    c = [...c, b];
    const N = ca((m) => {
      const { scope: k, children: B, ...D } = m,
        I = k?.[o]?.[E] || w,
        V = L.useMemo(() => D, Object.values(D));
      return s.jsx(I.Provider, { value: V, children: B });
    }, "Provider");
    N.displayName = y + "Provider";
    function _(m, k, B = {}) {
      const { optional: D = !1 } = B,
        I = k?.[o]?.[E] || w,
        V = L.useContext(I);
      if (V) return V;
      if (b !== void 0) return b;
      if (!D) throw new Error(`\`${m}\` must be used within \`${y}\``);
    }
    return (ca(_, "useContext"), [N, _]);
  }
  ca(f, "createContext");
  const h = ca(() => {
    const y = c.map((b) => L.createContext(b));
    return ca(function (w) {
      const E = w?.[o] || y;
      return L.useMemo(() => ({ [`__scope${o}`]: { ...w, [o]: E } }), [w, E]);
    }, "useScope");
  }, "createScope");
  return ((h.scopeName = o), [f, zp(h, ...u)]);
}
ca(ef, "createContextScope");
function zp(...o) {
  const u = o[0];
  if (o.length === 1) return u;
  const c = ca(() => {
    const f = o.map((h) => ({ useScope: h(), scopeName: h.scopeName }));
    return ca(function (y) {
      const b = f.reduce((w, { useScope: E, scopeName: N }) => {
        const m = E(y)[`__scope${N}`];
        return { ...w, ...m };
      }, {});
      return L.useMemo(() => ({ [`__scope${u.scopeName}`]: b }), [b]);
    }, "useComposedScopes");
  }, "createScope");
  return ((c.scopeName = u.scopeName), c);
}
ca(zp, "composeContextScopes");
var Hx = Object.defineProperty,
  _p = (o, u) => Hx(o, "name", { value: u, configurable: !0 });
function Bx(o) {
  return !(!o || {}.toString.call(o) !== "[object Function]");
}
_p(Bx, "isFunction");
function kp(o) {
  return typeof o == "object" && o !== null && "then" in o;
}
_p(kp, "isPromiseLike");
var qx = Object.defineProperty,
  Op = (o, u) => qx(o, "name", { value: u, configurable: !0 }),
  Ig = Iu[" use ".trim().toString()],
  Lx = Symbol.for("react.lazy");
function tf(o) {
  return (
    o != null &&
    typeof o == "object" &&
    "$$typeof" in o &&
    o.$$typeof === Lx &&
    "_payload" in o &&
    kp(o._payload)
  );
}
Op(tf, "isLazyComponent");
function Mp(o) {
  let u = o;
  for (; tf(u) && typeof Ig == "function";) u = Ig(u._payload);
  return u;
}
Op(Mp, "useUnwrappedLazy");
var Yx = Object.defineProperty,
  Ma = (o, u) => Yx(o, "name", { value: u, configurable: !0 }),
  Wg = Iu[" use ".trim().toString()];
function Dp(o) {
  const u = L.forwardRef((c, f) => {
    let { children: h, ...y } = c,
      b = null,
      w = !1;
    const E = [];
    ((h = Mp(h)),
      L.Children.forEach(h, (k) => {
        if (Bp(k)) {
          w = !0;
          const B = k;
          let D = "child" in B.props ? B.props.child : B.props.children;
          for (; tf(D) && typeof Wg == "function";) D = Wg(D._payload);
          ((b = Xx(B, D)), E.push(b?.props?.children));
        } else E.push(k);
      }),
      b
        ? (b = L.cloneElement(b, void 0, E))
        : !w && L.Children.count(h) === 1 && L.isValidElement(h) && (b = h));
    const N = b ? Hp(b) : void 0,
      _ = Ap(f, N);
    if (!b) {
      if (h || h === 0) throw new Error(w ? Kx(o) : Qx(o));
      return h;
    }
    const m = Up(y, b.props ?? {});
    return (b.type !== L.Fragment && (m.ref = f ? _ : N), L.cloneElement(b, m));
  });
  return ((u.displayName = `${o}.Slot`), u);
}
Ma(Dp, "createSlot");
var Gx = Dp("Slot"),
  Rp = Symbol.for("radix.slottable");
function Vx(o) {
  const u = Ma(
    (c) => ("child" in c ? c.children(c.child) : c.children),
    "Slottable",
  );
  return ((u.displayName = `${o}.Slottable`), (u.__radixId = Rp), u);
}
Ma(Vx, "createSlottable");
var Xx = Ma(
  (o, u) =>
    "child" in o.props
      ? L.isValidElement(u)
        ? L.cloneElement(u, void 0, o.props.children(u.props.children))
        : null
      : L.isValidElement(u)
        ? u
        : null,
  "getSlottableElementFromSlottable",
);
function Up(o, u) {
  const c = { ...u };
  for (const f in u) {
    const h = o[f],
      y = u[f];
    /^on[A-Z]/.test(f)
      ? h && y
        ? (c[f] = (...w) => {
            const E = y(...w);
            return (h(...w), E);
          })
        : h && (c[f] = h)
      : f === "style"
        ? (c[f] = { ...h, ...y })
        : f === "className"
          ? (c[f] = [h, y].filter(Boolean).join(" "))
          : f === "aria-describedby" && (c[f] = qp(y, h));
  }
  return { ...o, ...c };
}
Ma(Up, "mergeProps");
function Hp(o) {
  let u = Object.getOwnPropertyDescriptor(o.props, "ref")?.get,
    c = u && "isReactWarning" in u && u.isReactWarning;
  return c
    ? o.ref
    : ((u = Object.getOwnPropertyDescriptor(o, "ref")?.get),
      (c = u && "isReactWarning" in u && u.isReactWarning),
      c ? o.props.ref : o.props.ref || o.ref);
}
Ma(Hp, "getElementRef");
function Bp(o) {
  return (
    L.isValidElement(o) &&
    typeof o.type == "function" &&
    "__radixId" in o.type &&
    o.type.__radixId === Rp
  );
}
Ma(Bp, "isSlottable");
function qp(...o) {
  const u = new Set();
  for (const c of o)
    if (typeof c == "string")
      for (const f of String(c).trim().split(/\s+/)) f && u.add(f);
  return u.size > 0 ? Array.from(u).join(" ") : void 0;
}
Ma(qp, "concatAriaDescribedby");
var Qx = Ma(
    (o) =>
      `${o} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    "createSlotError",
  ),
  Kx = Ma(
    (o) =>
      `${o} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    "createSlottableError",
  ),
  Zx = Object.defineProperty,
  Lp = (o, u) => Zx(o, "name", { value: u, configurable: !0 }),
  Yp = "Popper",
  [Gp, Vp] = ef(Yp),
  [Q2, K2] = Gp(Yp),
  Jx = "PopperContent",
  [Z2, J2] = Gp(Jx);
function Fx(o) {
  return o !== null;
}
Lp(Fx, "isNotNull");
function Ix(o) {
  const [u, c = "center"] = o.split("-");
  return [u, c];
}
Lp(Ix, "getSideAndAlignFromPlacement");
var Wx = Object.defineProperty,
  kn = (o, u) => Wx(o, "name", { value: u, configurable: !0 }),
  [af, F2] = ef("Tooltip", [Vp]);
Vp();
var $x = "TooltipProvider",
  Px = 700,
  [e1, I2] = af($x),
  t1 = kn((o) => {
    const {
        __scopeTooltip: u,
        delayDuration: c = Px,
        skipDelayDuration: f = 300,
        disableHoverableContent: h = !1,
        children: y,
      } = o,
      b = L.useRef(!0),
      w = L.useRef(!1),
      E = L.useRef(0);
    return (
      L.useEffect(() => {
        const N = E.current;
        return () => window.clearTimeout(N);
      }, []),
      s.jsx(e1, {
        scope: u,
        isOpenDelayedRef: b,
        delayDuration: c,
        onOpen: L.useCallback(() => {
          f <= 0 || (window.clearTimeout(E.current), (b.current = !1));
        }, [f]),
        onClose: L.useCallback(() => {
          f <= 0 ||
            (window.clearTimeout(E.current),
            (E.current = window.setTimeout(() => (b.current = !0), f)));
        }, [f]),
        isPointerInTransitRef: w,
        onPointerInTransitChange: L.useCallback((N) => {
          w.current = N;
        }, []),
        disableHoverableContent: h,
        children: y,
      })
    );
  }, "TooltipProvider"),
  a1 = "Tooltip",
  [W2, $2] = af(a1),
  n1 = "TooltipPortal",
  [P2, ew] = af(n1, { forceMount: void 0 });
function l1(o, u) {
  const c = Math.abs(u.top - o.y),
    f = Math.abs(u.bottom - o.y),
    h = Math.abs(u.right - o.x),
    y = Math.abs(u.left - o.x);
  switch (Math.min(c, f, h, y)) {
    case y:
      return "left";
    case h:
      return "right";
    case c:
      return "top";
    case f:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
kn(l1, "getExitSideFromRect");
function i1(o, u, c = 5) {
  const f = [];
  switch (u) {
    case "top":
      f.push({ x: o.x - c, y: o.y + c }, { x: o.x + c, y: o.y + c });
      break;
    case "bottom":
      f.push({ x: o.x - c, y: o.y - c }, { x: o.x + c, y: o.y - c });
      break;
    case "left":
      f.push({ x: o.x + c, y: o.y - c }, { x: o.x + c, y: o.y + c });
      break;
    case "right":
      f.push({ x: o.x - c, y: o.y - c }, { x: o.x - c, y: o.y + c });
      break;
  }
  return f;
}
kn(i1, "getPaddedExitPoints");
function o1(o) {
  const { top: u, right: c, bottom: f, left: h } = o;
  return [
    { x: h, y: u },
    { x: c, y: u },
    { x: c, y: f },
    { x: h, y: f },
  ];
}
kn(o1, "getPointsFromRect");
function s1(o, u) {
  const { x: c, y: f } = o;
  let h = !1;
  for (let y = 0, b = u.length - 1; y < u.length; b = y++) {
    const w = u[y],
      E = u[b],
      N = w.x,
      _ = w.y,
      m = E.x,
      k = E.y;
    _ > f != k > f && c < ((m - N) * (f - _)) / (k - _) + N && (h = !h);
  }
  return h;
}
kn(s1, "isPointInPolygon");
function r1(o) {
  const u = o.slice();
  return (
    u.sort((c, f) =>
      c.x < f.x ? -1 : c.x > f.x ? 1 : c.y < f.y ? -1 : c.y > f.y ? 1 : 0,
    ),
    Xp(u)
  );
}
kn(r1, "getHull");
function Xp(o) {
  if (o.length <= 1) return o.slice();
  const u = [];
  for (let f = 0; f < o.length; f++) {
    const h = o[f];
    for (; u.length >= 2;) {
      const y = u[u.length - 1],
        b = u[u.length - 2];
      if ((y.x - b.x) * (h.y - b.y) >= (y.y - b.y) * (h.x - b.x)) u.pop();
      else break;
    }
    u.push(h);
  }
  u.pop();
  const c = [];
  for (let f = o.length - 1; f >= 0; f--) {
    const h = o[f];
    for (; c.length >= 2;) {
      const y = c[c.length - 1],
        b = c[c.length - 2];
      if ((y.x - b.x) * (h.y - b.y) >= (y.y - b.y) * (h.x - b.x)) c.pop();
      else break;
    }
    c.push(h);
  }
  return (
    c.pop(),
    u.length === 1 && c.length === 1 && u[0].x === c[0].x && u[0].y === c[0].y
      ? u
      : u.concat(c)
  );
}
kn(Xp, "getHullPresorted");
function c1(...o) {
  const u = new Set();
  for (const c of o)
    if (typeof c == "string")
      for (const f of String(c).trim().split(/\s+/)) f && u.add(f);
  return u.size > 0 ? Array.from(u).join(" ") : void 0;
}
kn(c1, "concatAriaDescribedby");
function Qp(o) {
  var u,
    c,
    f = "";
  if (typeof o == "string" || typeof o == "number") f += o;
  else if (typeof o == "object")
    if (Array.isArray(o)) {
      var h = o.length;
      for (u = 0; u < h; u++)
        o[u] && (c = Qp(o[u])) && (f && (f += " "), (f += c));
    } else for (c in o) o[c] && (f && (f += " "), (f += c));
  return f;
}
function Kp() {
  for (var o, u, c = 0, f = "", h = arguments.length; c < h; c++)
    (o = arguments[c]) && (u = Qp(o)) && (f && (f += " "), (f += u));
  return f;
}
const u1 = (o, u) => {
    const c = new Array(o.length + u.length);
    for (let f = 0; f < o.length; f++) c[f] = o[f];
    for (let f = 0; f < u.length; f++) c[o.length + f] = u[f];
    return c;
  },
  f1 = (o, u) => ({ classGroupId: o, validator: u }),
  Zp = (o = new Map(), u = null, c) => ({
    nextPart: o,
    validators: u,
    classGroupId: c,
  }),
  Is = "-",
  $g = [],
  d1 = "arbitrary..",
  m1 = (o) => {
    const u = g1(o),
      { conflictingClassGroups: c, conflictingClassGroupModifiers: f } = o;
    return {
      getClassGroupId: (b) => {
        if (b.startsWith("[") && b.endsWith("]")) return h1(b);
        const w = b.split(Is),
          E = w[0] === "" && w.length > 1 ? 1 : 0;
        return Jp(w, E, u);
      },
      getConflictingClassGroupIds: (b, w) => {
        if (w) {
          const E = f[b],
            N = c[b];
          return E ? (N ? u1(N, E) : E) : N || $g;
        }
        return c[b] || $g;
      },
    };
  },
  Jp = (o, u, c) => {
    if (o.length - u === 0) return c.classGroupId;
    const h = o[u],
      y = c.nextPart.get(h);
    if (y) {
      const N = Jp(o, u + 1, y);
      if (N) return N;
    }
    const b = c.validators;
    if (b === null) return;
    const w = u === 0 ? o.join(Is) : o.slice(u).join(Is),
      E = b.length;
    for (let N = 0; N < E; N++) {
      const _ = b[N];
      if (_.validator(w)) return _.classGroupId;
    }
  },
  h1 = (o) =>
    o.slice(1, -1).indexOf(":") === -1
      ? void 0
      : (() => {
          const u = o.slice(1, -1),
            c = u.indexOf(":"),
            f = u.slice(0, c);
          return f ? d1 + f : void 0;
        })(),
  g1 = (o) => {
    const { theme: u, classGroups: c } = o;
    return p1(c, u);
  },
  p1 = (o, u) => {
    const c = Zp();
    for (const f in o) {
      const h = o[f];
      nf(h, c, f, u);
    }
    return c;
  },
  nf = (o, u, c, f) => {
    const h = o.length;
    for (let y = 0; y < h; y++) {
      const b = o[y];
      y1(b, u, c, f);
    }
  },
  y1 = (o, u, c, f) => {
    if (typeof o == "string") {
      v1(o, u, c);
      return;
    }
    if (typeof o == "function") {
      b1(o, u, c, f);
      return;
    }
    x1(o, u, c, f);
  },
  v1 = (o, u, c) => {
    const f = o === "" ? u : Fp(u, o);
    f.classGroupId = c;
  },
  b1 = (o, u, c, f) => {
    if (w1(o)) {
      nf(o(f), u, c, f);
      return;
    }
    (u.validators === null && (u.validators = []), u.validators.push(f1(c, o)));
  },
  x1 = (o, u, c, f) => {
    const h = Object.entries(o),
      y = h.length;
    for (let b = 0; b < y; b++) {
      const [w, E] = h[b];
      nf(E, Fp(u, w), c, f);
    }
  },
  Fp = (o, u) => {
    let c = o;
    const f = u.split(Is),
      h = f.length;
    for (let y = 0; y < h; y++) {
      const b = f[y];
      let w = c.nextPart.get(b);
      (w || ((w = Zp()), c.nextPart.set(b, w)), (c = w));
    }
    return c;
  },
  w1 = (o) => "isThemeGetter" in o && o.isThemeGetter === !0,
  S1 = (o) => {
    if (o < 1) return { get: () => {}, set: () => {} };
    let u = 0,
      c = Object.create(null),
      f = Object.create(null);
    const h = (y, b) => {
      ((c[y] = b), u++, u > o && ((u = 0), (f = c), (c = Object.create(null))));
    };
    return {
      get(y) {
        let b = c[y];
        if (b !== void 0) return b;
        if ((b = f[y]) !== void 0) return (h(y, b), b);
      },
      set(y, b) {
        y in c ? (c[y] = b) : h(y, b);
      },
    };
  },
  ro = "!",
  Pg = ":",
  j1 = [],
  ep = (o, u, c, f, h) => ({
    modifiers: o,
    hasImportantModifier: u,
    baseClassName: c,
    maybePostfixModifierPosition: f,
    isExternal: h,
  }),
  N1 = (o) => {
    const { prefix: u, experimentalParseClassName: c } = o;
    let f = (h) => {
      const y = [];
      let b = 0,
        w = 0,
        E = 0,
        N;
      const _ = h.length;
      for (let V = 0; V < _; V++) {
        const X = h[V];
        if (b === 0 && w === 0) {
          if (X === Pg) {
            (y.push(h.slice(E, V)), (E = V + 1));
            continue;
          }
          if (X === "/") {
            N = V;
            continue;
          }
        }
        if (X === "[") b++;
        else if (X === "]") b--;
        else if (X === "(") w++;
        else if (X === ")") w--;
        else if (X === "\\") V++;
        else if (X === '"' || X === "'")
          for (; ++V < _;) {
            const ve = h[V];
            if (ve === "\\") V++;
            else if (ve === X) break;
          }
      }
      const m = y.length === 0 ? h : h.slice(E);
      let k = m,
        B = !1;
      m.endsWith(ro)
        ? ((k = m.slice(0, -1)), (B = !0))
        : m.startsWith(ro) && ((k = m.slice(1)), (B = !0));
      const D = B && m.startsWith(ro) ? ro.length : 0,
        I = N && N > E ? N - E - D : void 0;
      return ep(y, B, k, I);
    };
    if (u) {
      const h = u + Pg,
        y = f;
      f = (b) =>
        b.startsWith(h) ? y(b.slice(h.length)) : ep(j1, !1, b, void 0, !0);
    }
    if (c) {
      const h = f;
      f = (y) => c({ className: y, parseClassName: h });
    }
    return f;
  },
  T1 = (o) => {
    const u = new Map();
    return (
      o.orderSensitiveModifiers.forEach((c, f) => {
        u.set(c, 1e6 + f);
      }),
      (c) => {
        const f = [];
        let h = [];
        for (let y = 0; y < c.length; y++) {
          const b = c[y],
            w = b[0] === "[",
            E = u.has(b);
          w || E
            ? (h.length > 0 && (h.sort(), f.push(...h), (h = [])), f.push(b))
            : h.push(b);
        }
        return (h.length > 0 && (h.sort(), f.push(...h)), f);
      }
    );
  },
  E1 = (o) => ({
    cache: S1(o.cacheSize),
    parseClassName: N1(o),
    sortModifiers: T1(o),
    postfixLookupClassGroupIds: C1(o),
    ...m1(o),
  }),
  C1 = (o) => {
    const u = Object.create(null),
      c = o.postfixLookupClassGroups;
    if (c) for (let f = 0; f < c.length; f++) u[c[f]] = !0;
    return u;
  },
  A1 = /\s+/,
  z1 = (o, u) => {
    const {
        parseClassName: c,
        getClassGroupId: f,
        getConflictingClassGroupIds: h,
        sortModifiers: y,
        postfixLookupClassGroupIds: b,
      } = u,
      w = [],
      E = o.trim().split(A1);
    let N = "";
    for (let _ = E.length - 1; _ >= 0; _ -= 1) {
      const m = E[_],
        {
          isExternal: k,
          modifiers: B,
          hasImportantModifier: D,
          baseClassName: I,
          maybePostfixModifierPosition: V,
        } = c(m);
      if (k) {
        N = m + (N.length > 0 ? " " + N : N);
        continue;
      }
      let X = !!V,
        ve;
      if (X) {
        const ne = I.substring(0, V);
        ve = f(ne);
        const U = ve && b[ve] ? f(I) : void 0;
        U && U !== ve && ((ve = U), (X = !1));
      } else ve = f(I);
      if (!ve) {
        if (!X) {
          N = m + (N.length > 0 ? " " + N : N);
          continue;
        }
        if (((ve = f(I)), !ve)) {
          N = m + (N.length > 0 ? " " + N : N);
          continue;
        }
        X = !1;
      }
      const Ie = B.length === 0 ? "" : B.length === 1 ? B[0] : y(B).join(":"),
        Ke = D ? Ie + ro : Ie,
        Le = Ke + ve;
      if (w.indexOf(Le) > -1) continue;
      w.push(Le);
      const Ue = h(ve, X);
      for (let ne = 0; ne < Ue.length; ++ne) {
        const U = Ue[ne];
        w.push(Ke + U);
      }
      N = m + (N.length > 0 ? " " + N : N);
    }
    return N;
  },
  _1 = (...o) => {
    let u = 0,
      c,
      f,
      h = "";
    for (; u < o.length;)
      (c = o[u++]) && (f = Ip(c)) && (h && (h += " "), (h += f));
    return h;
  },
  Ip = (o) => {
    if (typeof o == "string") return o;
    let u,
      c = "";
    for (let f = 0; f < o.length; f++)
      o[f] && (u = Ip(o[f])) && (c && (c += " "), (c += u));
    return c;
  },
  k1 = (o, ...u) => {
    let c, f, h, y;
    const b = (E) => {
        const N = u.reduce((_, m) => m(_), o());
        return (
          (c = E1(N)),
          (f = c.cache.get),
          (h = c.cache.set),
          (y = w),
          w(E)
        );
      },
      w = (E) => {
        const N = f(E);
        if (N) return N;
        const _ = z1(E, c);
        return (h(E, _), _);
      };
    return ((y = b), (...E) => y(_1(...E)));
  },
  O1 = [],
  rt = (o) => {
    const u = (c) => c[o] || O1;
    return ((u.isThemeGetter = !0), (u.themeKey = o), u);
  },
  Wp = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  $p = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  M1 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  D1 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  R1 =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,
  U1 = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/,
  Pp =
    /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
  H1 =
    /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,
  B1 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  q1 =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  zn = (o) => M1.test(o),
  de = (o) => !!o && !Number.isNaN(Number(o)),
  Oa = (o) => !!o && Number.isInteger(Number(o)),
  Xu = (o) => o.endsWith("%") && de(o.slice(0, -1)),
  Ia = (o) => D1.test(o),
  e0 = () => !0,
  L1 = (o) => (R1.test(o) || U1.test(o)) && !Pp.test(o),
  Y1 = (o) => H1.test(o) && !Pp.test(o),
  lf = () => !1,
  G1 = (o) => B1.test(o),
  V1 = (o) => q1.test(o),
  X1 = (o) => !Z(o) && !J(o),
  Q1 = (o) =>
    o.startsWith("@container") &&
    ((o[10] === "/" && o[11] !== void 0) ||
      (o[11] === "s" && o[16] !== void 0 && o.startsWith("-size/", 10)) ||
      (o[11] === "n" && o[18] !== void 0 && o.startsWith("-normal/", 10))),
  K1 = (o) => $a(o, n0, lf),
  Z = (o) => Wp.test(o),
  il = (o) => $a(o, l0, L1),
  Z1 = (o) => $a(o, i0, Y1),
  J1 = (o) => $a(o, l2, de),
  F1 = (o) => $a(o, s0, e0),
  I1 = (o) => $a(o, o0, lf),
  W1 = (o) => $a(o, t0, lf),
  $1 = (o) => $a(o, a0, V1),
  Ks = (o) => $a(o, r0, G1),
  J = (o) => $p.test(o),
  ti = (o) => On(o, l0),
  P1 = (o) => On(o, i0, !0),
  e2 = (o) => On(o, o0),
  tp = (o) => On(o, t0),
  t2 = (o) => On(o, n0),
  a2 = (o) => On(o, a0),
  Zs = (o) => On(o, r0, !0),
  n2 = (o) => On(o, s0, !0),
  $a = (o, u, c) => {
    const f = Wp.exec(o);
    return f ? (f[1] ? u(f[1]) : c(f[2])) : !1;
  },
  On = (o, u, c = !1) => {
    const f = $p.exec(o);
    return f ? (f[1] ? u(f[1]) : c) : !1;
  },
  t0 = (o) => o === "position" || o === "percentage",
  a0 = (o) => o === "image" || o === "url",
  n0 = (o) => o === "length" || o === "size" || o === "bg-size",
  l0 = (o) => o === "length",
  i0 = (o) => o !== "color",
  l2 = (o) => o === "number",
  o0 = (o) => o === "family-name",
  s0 = (o) => o === "number" || o === "weight",
  r0 = (o) => o === "shadow",
  i2 = () => {
    const o = rt("color"),
      u = rt("font"),
      c = rt("text"),
      f = rt("font-weight"),
      h = rt("tracking"),
      y = rt("leading"),
      b = rt("breakpoint"),
      w = rt("container"),
      E = rt("spacing"),
      N = rt("radius"),
      _ = rt("shadow"),
      m = rt("inset-shadow"),
      k = rt("text-shadow"),
      B = rt("drop-shadow"),
      D = rt("blur"),
      I = rt("perspective"),
      V = rt("aspect"),
      X = rt("ease"),
      ve = rt("animate"),
      Ie = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      Ke = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      Le = () => [...Ke(), J, Z],
      Ue = () => ["auto", "hidden", "clip", "visible", "scroll"],
      ne = () => ["auto", "contain", "none"],
      U = () => [J, Z, E],
      xe = () => [zn, "full", "auto", ...U()],
      it = () => [Oa, "none", "subgrid", J, Z],
      We = () => ["auto", { span: ["full", Oa, J, Z] }, Oa, J, Z],
      He = () => [Oa, "auto", J, Z],
      mt = () => ["auto", "min", "max", "fr", de, J, Z],
      Ze = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      Se = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      R = () => ["auto", ...U()],
      W = () => [
        zn,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...U(),
      ],
      ee = () => [
        w,
        zn,
        "screen",
        "full",
        "dvw",
        "lvw",
        "svw",
        "min",
        "max",
        "fit",
        ...U(),
      ],
      se = () => [
        zn,
        "screen",
        "full",
        "lh",
        "dvh",
        "lvh",
        "svh",
        "min",
        "max",
        "fit",
        ...U(),
      ],
      q = () => [o, J, Z],
      Be = () => [...Ke(), tp, W1, { position: [J, Z] }],
      Je = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      ht = () => ["auto", "cover", "contain", t2, K1, { size: [J, Z] }],
      p = () => [Xu, ti, il],
      z = () => ["", "none", "full", N, J, Z],
      H = () => ["", de, ti, il],
      K = () => ["solid", "dashed", "dotted", "double"],
      re = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      Q = () => [de, Xu, P1, Z1],
      fe = () => ["", "none", D, J, Z],
      F = () => ["none", de, J, Z],
      te = () => ["none", de, J, Z],
      ot = () => [de, J, Z],
      Wt = () => [zn, "full", ...U()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [Ia],
        breakpoint: [Ia],
        color: [e0],
        container: [Ia],
        "drop-shadow": [Ia],
        ease: ["in", "out", "in-out"],
        font: [X1],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [Ia],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [Ia],
        shadow: [Ia],
        spacing: ["px", de],
        text: [Ia],
        "text-shadow": [Ia],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", zn, Z, J, V] }],
        container: ["container"],
        "container-type": [{ "@container": ["", "normal", "size", J, Z] }],
        "container-named": [Q1],
        columns: [{ columns: [de, "auto", Z, J, w] }],
        "break-after": [{ "break-after": Ie() }],
        "break-before": [{ "break-before": Ie() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only"],
        "not-sr": ["not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        contain: [{ contain: ["none", "content", "strict", J, Z] }],
        "contain-size": [{ contain: ["size", "inline-size"] }],
        "contain-layout": ["contain-layout"],
        "contain-paint": ["contain-paint"],
        "contain-style": ["contain-style"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: Le() }],
        overflow: [{ overflow: Ue() }],
        "overflow-x": [{ "overflow-x": Ue() }],
        "overflow-y": [{ "overflow-y": Ue() }],
        overscroll: [{ overscroll: ne() }],
        "overscroll-x": [{ "overscroll-x": ne() }],
        "overscroll-y": [{ "overscroll-y": ne() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: xe() }],
        "inset-x": [{ "inset-x": xe() }],
        "inset-y": [{ "inset-y": xe() }],
        start: [{ "inset-s": xe(), start: xe() }],
        end: [{ "inset-e": xe(), end: xe() }],
        "inset-bs": [{ "inset-bs": xe() }],
        "inset-be": [{ "inset-be": xe() }],
        top: [{ top: xe() }],
        right: [{ right: xe() }],
        bottom: [{ bottom: xe() }],
        left: [{ left: xe() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [Oa, "auto", J, Z] }],
        basis: [{ basis: [zn, "full", "auto", w, ...U()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [de, zn, "auto", "initial", "none", J, Z] }],
        grow: [{ grow: ["", de, J, Z] }],
        shrink: [{ shrink: ["", de, J, Z] }],
        order: [{ order: [Oa, "first", "last", "none", J, Z] }],
        "grid-cols": [{ "grid-cols": it() }],
        "col-start-end": [{ col: We() }],
        "col-start": [{ "col-start": He() }],
        "col-end": [{ "col-end": He() }],
        "grid-rows": [{ "grid-rows": it() }],
        "row-start-end": [{ row: We() }],
        "row-start": [{ "row-start": He() }],
        "row-end": [{ "row-end": He() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": mt() }],
        "auto-rows": [{ "auto-rows": mt() }],
        gap: [{ gap: U() }],
        "gap-x": [{ "gap-x": U() }],
        "gap-y": [{ "gap-y": U() }],
        "justify-content": [{ justify: [...Ze(), "normal"] }],
        "justify-items": [{ "justify-items": [...Se(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...Se()] }],
        "align-content": [{ content: ["normal", ...Ze()] }],
        "align-items": [{ items: [...Se(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...Se(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": Ze() }],
        "place-items": [{ "place-items": [...Se(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...Se()] }],
        p: [{ p: U() }],
        px: [{ px: U() }],
        py: [{ py: U() }],
        ps: [{ ps: U() }],
        pe: [{ pe: U() }],
        pbs: [{ pbs: U() }],
        pbe: [{ pbe: U() }],
        pt: [{ pt: U() }],
        pr: [{ pr: U() }],
        pb: [{ pb: U() }],
        pl: [{ pl: U() }],
        m: [{ m: R() }],
        mx: [{ mx: R() }],
        my: [{ my: R() }],
        ms: [{ ms: R() }],
        me: [{ me: R() }],
        mbs: [{ mbs: R() }],
        mbe: [{ mbe: R() }],
        mt: [{ mt: R() }],
        mr: [{ mr: R() }],
        mb: [{ mb: R() }],
        ml: [{ ml: R() }],
        "space-x": [{ "space-x": U() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": U() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: W() }],
        "inline-size": [{ inline: ["auto", ...ee()] }],
        "min-inline-size": [{ "min-inline": ["auto", ...ee()] }],
        "max-inline-size": [{ "max-inline": ["none", ...ee()] }],
        "block-size": [{ block: ["auto", ...se()] }],
        "min-block-size": [{ "min-block": ["auto", ...se()] }],
        "max-block-size": [{ "max-block": ["none", ...se()] }],
        w: [{ w: [w, "screen", ...W()] }],
        "min-w": [{ "min-w": [w, "screen", "none", ...W()] }],
        "max-w": [
          { "max-w": [w, "screen", "none", "prose", { screen: [b] }, ...W()] },
        ],
        h: [{ h: ["screen", "lh", ...W()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...W()] }],
        "max-h": [{ "max-h": ["screen", "lh", "none", ...W()] }],
        "font-size": [{ text: ["base", c, ti, il] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [f, n2, F1] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              Xu,
              J,
              Z,
            ],
          },
        ],
        "font-family": [{ font: [e2, I1, u] }],
        "font-features": [{ "font-features": [J, Z] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [h, J, Z] }],
        "line-clamp": [{ "line-clamp": [de, "none", J, Z] }],
        leading: [{ leading: ["none", y, ...U()] }],
        "list-image": [{ "list-image": ["none", J, Z] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", J, Z] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: q() }],
        "text-color": [{ text: q() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...K(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [de, "from-font", "auto", ti, tp, il] },
        ],
        "text-decoration-color": [{ decoration: q() }],
        "underline-offset": [{ "underline-offset": [de, "auto", J, Z] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["text-ellipsis", "text-clip"],
        truncate: ["truncate"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: U() }],
        "tab-size": [{ tab: [Oa, J, Z] }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              J,
              Z,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", J, Z] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: Be() }],
        "bg-repeat": [{ bg: Je() }],
        "bg-size": [{ bg: ht() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  Oa,
                  J,
                  Z,
                ],
                radial: ["", J, Z],
                conic: ["", Oa, J, Z],
              },
              a2,
              $1,
            ],
          },
        ],
        "bg-color": [{ bg: q() }],
        "gradient-from-pos": [{ from: p() }],
        "gradient-via-pos": [{ via: p() }],
        "gradient-to-pos": [{ to: p() }],
        "gradient-from": [{ from: q() }],
        "gradient-via": [{ via: q() }],
        "gradient-to": [{ to: q() }],
        rounded: [{ rounded: z() }],
        "rounded-s": [{ "rounded-s": z() }],
        "rounded-e": [{ "rounded-e": z() }],
        "rounded-t": [{ "rounded-t": z() }],
        "rounded-r": [{ "rounded-r": z() }],
        "rounded-b": [{ "rounded-b": z() }],
        "rounded-l": [{ "rounded-l": z() }],
        "rounded-ss": [{ "rounded-ss": z() }],
        "rounded-se": [{ "rounded-se": z() }],
        "rounded-ee": [{ "rounded-ee": z() }],
        "rounded-es": [{ "rounded-es": z() }],
        "rounded-tl": [{ "rounded-tl": z() }],
        "rounded-tr": [{ "rounded-tr": z() }],
        "rounded-br": [{ "rounded-br": z() }],
        "rounded-bl": [{ "rounded-bl": z() }],
        "border-w": [{ border: H() }],
        "border-w-x": [{ "border-x": H() }],
        "border-w-y": [{ "border-y": H() }],
        "border-w-s": [{ "border-s": H() }],
        "border-w-e": [{ "border-e": H() }],
        "border-w-bs": [{ "border-bs": H() }],
        "border-w-be": [{ "border-be": H() }],
        "border-w-t": [{ "border-t": H() }],
        "border-w-r": [{ "border-r": H() }],
        "border-w-b": [{ "border-b": H() }],
        "border-w-l": [{ "border-l": H() }],
        "divide-x": [{ "divide-x": H() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": H() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...K(), "hidden", "none"] }],
        "divide-style": [{ divide: [...K(), "hidden", "none"] }],
        "border-color": [{ border: q() }],
        "border-color-x": [{ "border-x": q() }],
        "border-color-y": [{ "border-y": q() }],
        "border-color-s": [{ "border-s": q() }],
        "border-color-e": [{ "border-e": q() }],
        "border-color-bs": [{ "border-bs": q() }],
        "border-color-be": [{ "border-be": q() }],
        "border-color-t": [{ "border-t": q() }],
        "border-color-r": [{ "border-r": q() }],
        "border-color-b": [{ "border-b": q() }],
        "border-color-l": [{ "border-l": q() }],
        "divide-color": [{ divide: q() }],
        "outline-style": [{ outline: [...K(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [de, J, Z] }],
        "outline-w": [{ outline: ["", de, ti, il] }],
        "outline-color": [{ outline: q() }],
        shadow: [{ shadow: ["", "inner", "none", _, Zs, Ks] }],
        "shadow-color": [{ shadow: q() }],
        "inset-shadow": [{ "inset-shadow": ["none", m, Zs, Ks] }],
        "inset-shadow-color": [{ "inset-shadow": q() }],
        "ring-w": [{ ring: H() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: q() }],
        "ring-offset-w": [{ "ring-offset": [de, il] }],
        "ring-offset-color": [{ "ring-offset": q() }],
        "inset-ring-w": [{ "inset-ring": H() }],
        "inset-ring-color": [{ "inset-ring": q() }],
        "text-shadow": [{ "text-shadow": ["none", k, Zs, Ks] }],
        "text-shadow-color": [{ "text-shadow": q() }],
        opacity: [{ opacity: [de, J, Z] }],
        "mix-blend": [
          { "mix-blend": [...re(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": re() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [de, J, Z] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": Q() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": Q() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": q() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": q() }],
        "mask-image-t-from-pos": [{ "mask-t-from": Q() }],
        "mask-image-t-to-pos": [{ "mask-t-to": Q() }],
        "mask-image-t-from-color": [{ "mask-t-from": q() }],
        "mask-image-t-to-color": [{ "mask-t-to": q() }],
        "mask-image-r-from-pos": [{ "mask-r-from": Q() }],
        "mask-image-r-to-pos": [{ "mask-r-to": Q() }],
        "mask-image-r-from-color": [{ "mask-r-from": q() }],
        "mask-image-r-to-color": [{ "mask-r-to": q() }],
        "mask-image-b-from-pos": [{ "mask-b-from": Q() }],
        "mask-image-b-to-pos": [{ "mask-b-to": Q() }],
        "mask-image-b-from-color": [{ "mask-b-from": q() }],
        "mask-image-b-to-color": [{ "mask-b-to": q() }],
        "mask-image-l-from-pos": [{ "mask-l-from": Q() }],
        "mask-image-l-to-pos": [{ "mask-l-to": Q() }],
        "mask-image-l-from-color": [{ "mask-l-from": q() }],
        "mask-image-l-to-color": [{ "mask-l-to": q() }],
        "mask-image-x-from-pos": [{ "mask-x-from": Q() }],
        "mask-image-x-to-pos": [{ "mask-x-to": Q() }],
        "mask-image-x-from-color": [{ "mask-x-from": q() }],
        "mask-image-x-to-color": [{ "mask-x-to": q() }],
        "mask-image-y-from-pos": [{ "mask-y-from": Q() }],
        "mask-image-y-to-pos": [{ "mask-y-to": Q() }],
        "mask-image-y-from-color": [{ "mask-y-from": q() }],
        "mask-image-y-to-color": [{ "mask-y-to": q() }],
        "mask-image-radial": [{ "mask-radial": [J, Z] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": Q() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": Q() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": q() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": q() }],
        "mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": Le() }],
        "mask-image-conic-pos": [{ "mask-conic": [de, J, Z] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": Q() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": Q() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": q() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": q() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: Be() }],
        "mask-repeat": [{ mask: Je() }],
        "mask-size": [{ mask: ht() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", J, Z] }],
        filter: [{ filter: ["", "none", J, Z] }],
        blur: [{ blur: fe() }],
        brightness: [{ brightness: [de, J, Z] }],
        contrast: [{ contrast: [de, J, Z] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", B, Zs, Ks] }],
        "drop-shadow-color": [{ "drop-shadow": q() }],
        grayscale: [{ grayscale: ["", de, J, Z] }],
        "hue-rotate": [{ "hue-rotate": [de, J, Z] }],
        invert: [{ invert: ["", de, J, Z] }],
        saturate: [{ saturate: [de, J, Z] }],
        sepia: [{ sepia: ["", de, J, Z] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", J, Z] }],
        "backdrop-blur": [{ "backdrop-blur": fe() }],
        "backdrop-brightness": [{ "backdrop-brightness": [de, J, Z] }],
        "backdrop-contrast": [{ "backdrop-contrast": [de, J, Z] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", de, J, Z] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [de, J, Z] }],
        "backdrop-invert": [{ "backdrop-invert": ["", de, J, Z] }],
        "backdrop-opacity": [{ "backdrop-opacity": [de, J, Z] }],
        "backdrop-saturate": [{ "backdrop-saturate": [de, J, Z] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", de, J, Z] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": U() }],
        "border-spacing-x": [{ "border-spacing-x": U() }],
        "border-spacing-y": [{ "border-spacing-y": U() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              J,
              Z,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [de, "initial", J, Z] }],
        ease: [{ ease: ["linear", "initial", X, J, Z] }],
        delay: [{ delay: [de, J, Z] }],
        animate: [{ animate: ["none", ve, J, Z] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [I, J, Z] }],
        "perspective-origin": [{ "perspective-origin": Le() }],
        rotate: [{ rotate: F() }],
        "rotate-x": [{ "rotate-x": F() }],
        "rotate-y": [{ "rotate-y": F() }],
        "rotate-z": [{ "rotate-z": F() }],
        scale: [{ scale: te() }],
        "scale-x": [{ "scale-x": te() }],
        "scale-y": [{ "scale-y": te() }],
        "scale-z": [{ "scale-z": te() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: ot() }],
        "skew-x": [{ "skew-x": ot() }],
        "skew-y": [{ "skew-y": ot() }],
        transform: [{ transform: [J, Z, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: Le() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        "transform-box": [
          { transform: ["content", "border", "fill", "stroke", "view"] },
        ],
        translate: [{ translate: Wt() }],
        "translate-x": [{ "translate-x": Wt() }],
        "translate-y": [{ "translate-y": Wt() }],
        "translate-z": [{ "translate-z": Wt() }],
        "translate-none": ["translate-none"],
        "translate-3d": ["translate-3d"],
        zoom: [{ zoom: [Oa, J, Z] }],
        accent: [{ accent: q() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: q() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              J,
              Z,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scrollbar-thumb-color": [{ "scrollbar-thumb": q() }],
        "scrollbar-track-color": [{ "scrollbar-track": q() }],
        "scrollbar-gutter": [
          { "scrollbar-gutter": ["auto", "stable", "both"] },
        ],
        "scrollbar-w": [{ scrollbar: ["auto", "thin", "none"] }],
        "scroll-m": [{ "scroll-m": U() }],
        "scroll-mx": [{ "scroll-mx": U() }],
        "scroll-my": [{ "scroll-my": U() }],
        "scroll-ms": [{ "scroll-ms": U() }],
        "scroll-me": [{ "scroll-me": U() }],
        "scroll-mbs": [{ "scroll-mbs": U() }],
        "scroll-mbe": [{ "scroll-mbe": U() }],
        "scroll-mt": [{ "scroll-mt": U() }],
        "scroll-mr": [{ "scroll-mr": U() }],
        "scroll-mb": [{ "scroll-mb": U() }],
        "scroll-ml": [{ "scroll-ml": U() }],
        "scroll-p": [{ "scroll-p": U() }],
        "scroll-px": [{ "scroll-px": U() }],
        "scroll-py": [{ "scroll-py": U() }],
        "scroll-ps": [{ "scroll-ps": U() }],
        "scroll-pe": [{ "scroll-pe": U() }],
        "scroll-pbs": [{ "scroll-pbs": U() }],
        "scroll-pbe": [{ "scroll-pbe": U() }],
        "scroll-pt": [{ "scroll-pt": U() }],
        "scroll-pr": [{ "scroll-pr": U() }],
        "scroll-pb": [{ "scroll-pb": U() }],
        "scroll-pl": [{ "scroll-pl": U() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", J, Z] },
        ],
        fill: [{ fill: ["none", ...q()] }],
        "stroke-w": [{ stroke: [de, ti, il, J1] }],
        stroke: [{ stroke: ["none", ...q()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        "container-named": ["container-type"],
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "inset-bs",
          "inset-be",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["start", "end", "right", "left"],
        "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        "place-content": ["align-content", "justify-content"],
        "place-items": ["align-items", "justify-items"],
        "place-self": ["align-self", "justify-self"],
        p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
        px: ["ps", "pe", "pr", "pl"],
        py: ["pbs", "pbe", "pt", "pb"],
        m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
        mx: ["ms", "me", "mr", "ml"],
        my: ["mbs", "mbe", "mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        truncate: [
          "text-overflow",
          "overflow",
          "overflow-x",
          "overflow-y",
          "whitespace",
        ],
        sr: [
          "not-sr",
          "position",
          "size",
          "w",
          "h",
          "p",
          "px",
          "py",
          "ps",
          "pe",
          "pbs",
          "pbe",
          "pt",
          "pr",
          "pb",
          "pl",
          "m",
          "mx",
          "my",
          "ms",
          "me",
          "mbs",
          "mbe",
          "mt",
          "mr",
          "mb",
          "ml",
          "overflow",
          "overflow-x",
          "overflow-y",
          "whitespace",
        ],
        "not-sr": ["sr"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-bs",
          "border-w-be",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
        "border-w-y": [
          "border-w-bs",
          "border-w-be",
          "border-w-t",
          "border-w-b",
        ],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-bs",
          "border-color-be",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": [
          "border-color-s",
          "border-color-e",
          "border-color-r",
          "border-color-l",
        ],
        "border-color-y": [
          "border-color-bs",
          "border-color-be",
          "border-color-t",
          "border-color-b",
        ],
        "mask-image-x-from-pos": [
          "mask-image-r-from-pos",
          "mask-image-l-from-pos",
        ],
        "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
        "mask-image-x-from-color": [
          "mask-image-r-from-color",
          "mask-image-l-from-color",
        ],
        "mask-image-x-to-color": [
          "mask-image-r-to-color",
          "mask-image-l-to-color",
        ],
        "mask-image-y-from-pos": [
          "mask-image-t-from-pos",
          "mask-image-b-from-pos",
        ],
        "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
        "mask-image-y-from-color": [
          "mask-image-t-from-color",
          "mask-image-b-from-color",
        ],
        "mask-image-y-to-color": [
          "mask-image-t-to-color",
          "mask-image-b-to-color",
        ],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
          "translate-3d",
        ],
        "translate-x": ["translate-none"],
        "translate-y": ["translate-none"],
        "translate-z": ["translate-none"],
        "translate-3d": ["translate-none"],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mbs",
          "scroll-mbe",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pbs",
          "scroll-pbe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
        contain: [
          "contain-size",
          "contain-layout",
          "contain-paint",
          "contain-style",
        ],
        "contain-size": ["contain"],
        "contain-layout": ["contain"],
        "contain-paint": ["contain"],
        "contain-style": ["contain"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      postfixLookupClassGroups: ["container-type"],
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  o2 = k1(i2);
function nr(...o) {
  return o2(Kp(o));
}
function s2({ delayDuration: o = 0, ...u }) {
  return s.jsx(t1, { "data-slot": "tooltip-provider", delayDuration: o, ...u });
}
const ap = (o) => (typeof o == "boolean" ? `${o}` : o === 0 ? "0" : o),
  np = Kp,
  r2 = (o, u) => (c) => {
    var f;
    if (u?.variants == null) return np(o, c?.class, c?.className);
    const { variants: h, defaultVariants: y } = u,
      b = Object.keys(h).map((N) => {
        const _ = c?.[N],
          m = y?.[N];
        if (_ === null) return null;
        const k = ap(_) || ap(m);
        return h[N][k];
      }),
      w =
        c &&
        Object.entries(c).reduce((N, _) => {
          let [m, k] = _;
          return (k === void 0 || (N[m] = k), N);
        }, {}),
      E =
        u == null || (f = u.compoundVariants) === null || f === void 0
          ? void 0
          : f.reduce((N, _) => {
              let { class: m, className: k, ...B } = _;
              return Object.entries(B).every((D) => {
                let [I, V] = D;
                return Array.isArray(V)
                  ? V.includes({ ...y, ...w }[I])
                  : { ...y, ...w }[I] === V;
              })
                ? [...N, m, k]
                : N;
            }, []);
    return np(o, b, E, c?.class, c?.className);
  },
  c2 = r2(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive:
            "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
          outline:
            "border bg-transparent shadow-xs hover:bg-accent dark:bg-transparent dark:border-input dark:hover:bg-input/50",
          secondary:
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          ghost: "hover:bg-accent dark:hover:bg-accent/50",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-9 px-4 py-2 has-[>svg]:px-3",
          sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
          lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
          icon: "size-9",
          "icon-sm": "size-8",
          "icon-lg": "size-10",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    },
  );
function u2({ className: o, variant: u, size: c, asChild: f = !1, ...h }) {
  const y = f ? Gx : "button";
  return s.jsx(y, {
    "data-slot": "button",
    className: nr(c2({ variant: u, size: c, className: o })),
    ...h,
  });
}
function f2({ className: o, ...u }) {
  return s.jsx("div", {
    "data-slot": "card",
    className: nr(
      "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
      o,
    ),
    ...u,
  });
}
function d2({ className: o, ...u }) {
  return s.jsx("div", {
    "data-slot": "card-content",
    className: nr("px-6", o),
    ...u,
  });
}
const m2 = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  c0 = (...o) => o.filter((u, c, f) => !!u && f.indexOf(u) === c).join(" ");
var h2 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const g2 = L.forwardRef(
  (
    {
      color: o = "currentColor",
      size: u = 24,
      strokeWidth: c = 2,
      absoluteStrokeWidth: f,
      className: h = "",
      children: y,
      iconNode: b,
      ...w
    },
    E,
  ) =>
    L.createElement(
      "svg",
      {
        ref: E,
        ...h2,
        width: u,
        height: u,
        stroke: o,
        strokeWidth: f ? (Number(c) * 24) / Number(u) : c,
        className: c0("lucide", h),
        ...w,
      },
      [
        ...b.map(([N, _]) => L.createElement(N, _)),
        ...(Array.isArray(y) ? y : [y]),
      ],
    ),
);
const lr = (o, u) => {
  const c = L.forwardRef(({ className: f, ...h }, y) =>
    L.createElement(g2, {
      ref: y,
      iconNode: u,
      className: c0(`lucide-${m2(o)}`, f),
      ...h,
    }),
  );
  return ((c.displayName = `${o}`), c);
};
const p2 = lr("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
]);
const y2 = lr("House", [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt",
    },
  ],
]);
const v2 = lr("RotateCcw", [
  [
    "path",
    { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
  ],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
]);
const b2 = lr("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq",
    },
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }],
]);
function infoPage(title,content){
  return s.jsxs(s.Fragment,{children:[
    s.jsx(mo,{}),
    s.jsx("main",{className:"container info-page",children:s.jsxs("article",{children:[
      s.jsx("h1",{className:ni,children:title}),...content
    ]})}),
    s.jsx(ho,{})
  ]})
}
function privacyNotice(){
  return infoPage("Privacy notice",[
    s.jsx("p",{children:"Urmila Menon, trading as Menon Advisory in Hong Kong, handles enquiries sent through urmilamenon.com."}),
    s.jsx("h2",{children:"When you enquire"}),
    s.jsx("p",{children:"Your name, email address and engagement type are required so Urmila can respond. If you choose to include your organisation, event date, audience size, venue, budget, referral source or message, Urmila uses those details to discuss and plan your event. Please leave out sensitive personal information."}),
    s.jsx("p",{children:"Cloudflare delivers the form to Urmila’s email inbox. Google provides the email service. Correspondence may be kept in that inbox to follow up on your request and manage any resulting booking."}),
    s.jsx("h2",{children:"Analytics and video"}),
    s.jsx("p",{children:"Google Analytics uses cookies and device identifiers to measure visits, referrals, link clicks, downloads and reel plays. When you enquire, the site reports the engagement type, referral category and page to Google Analytics. It does not send your name, email address or message as analytics events."}),
    s.jsx("p",{children:"Cloudflare provides hosting, security and performance measurement. It processes request information such as IP addresses, browser details and pages visited. Embedded YouTube videos may also send device and playback information to Google. These providers may process information outside Hong Kong."}),
    s.jsxs("p",{children:["You can manage cookies in your browser or use the ",s.jsx("a",{href:"https://tools.google.com/dlpage/gaoptout",children:"Google Analytics opt-out add-on"}),"."]}),
    s.jsx("h2",{children:"Your information"}),
    s.jsxs("p",{children:["For questions or to request access to, correction of or deletion of your personal information, contact Urmila Menon at ",s.jsx("a",{href:"mailto:hello@urmilamenon.com",children:"hello@urmilamenon.com"}),"."]})
  ])
}
function lp(){
  return infoPage("Page not found",[
    s.jsx("p",{children:"The link may be out of date. You can find Urmila’s talks and workshops below or get in touch about your event."}),
    s.jsxs("div",{className:"flex flex-wrap gap-5 items-center",children:[
      s.jsx("a",{href:"/",children:"Home"}),
      s.jsx("a",{href:"/keynotes",children:"Keynotes and workshops"}),
      s.jsx("a",{href:"/speaker-reel",children:"Watch the speaker reel"}),
      s.jsx("a",{href:"/#contact",className:"btn-red",children:"Book Urmila"})
    ]})
  ])
}
class x2 extends L.Component {
  constructor(u) {
    (super(u), (this.state = { hasError: !1, error: null }));
  }
  static getDerivedStateFromError(u) {
    return { hasError: !0, error: u };
  }
  render() {
    return this.state.hasError
      ? s.jsx("div", {
          className:
            "flex items-center justify-center min-h-screen p-8 bg-background",
          children: s.jsxs("div", {
            className: "flex flex-col items-center w-full max-w-2xl p-8",
            children: [
              s.jsx(b2, {
                size: 48,
                className: "text-destructive mb-6 flex-shrink-0",
              }),
              s.jsx("h2", {
                className: "text-xl mb-4",
                children: "An unexpected error occurred.",
              }),
              s.jsx("div", {
                className: "p-4 w-full rounded bg-muted overflow-auto mb-6",
                children: s.jsx("pre", {
                  className:
                    "text-sm text-muted-foreground whitespace-break-spaces",
                  children: this.state.error?.stack,
                }),
              }),
              s.jsxs("button", {
                onClick: () => window.location.reload(),
                className: nr(
                  "flex items-center gap-2 px-4 py-2 rounded-lg",
                  "bg-primary text-primary-foreground",
                  "hover:opacity-90 cursor-pointer",
                ),
                children: [s.jsx(v2, { size: 16 }), "Reload Page"],
              }),
            ],
          }),
        })
      : this.props.children;
  }
}
const w2 = L.createContext(void 0);
function S2({ children: o, defaultTheme: u = "light", switchable: c = !1 }) {
  const [f, h] = L.useState(() => (c && localStorage.getItem("theme")) || u);
  L.useEffect(() => {
    const b = document.documentElement;
    (f === "dark" ? b.classList.add("dark") : b.classList.remove("dark"),
      c && localStorage.setItem("theme", f));
  }, [f, c]);
  const y = c
    ? () => {
        h((b) => (b === "light" ? "dark" : "light"));
      }
    : void 0;
  return s.jsx(w2.Provider, {
    value: { theme: f, toggleTheme: y, switchable: c },
    children: o,
  });
}
function ip({ placement: o, className: u, children: c, style: f }) {
  return s.jsxs("a", {
    href: Mb,
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: () => Db(o),
    className: u,
    style: { textDecoration: "none", ...f },
    children: [
      c,
      s.jsx("svg", {
        width: "13",
        height: "13",
        viewBox: "0 0 16 16",
        fill: "none",
        "aria-hidden": "true",
        style: { flexShrink: 0 },
        children: s.jsx("path", {
          d: "M6 3h7v7M13 3L4 12",
          stroke: "currentColor",
          strokeWidth: "1.6",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
      }),
    ],
  });
}
const j2 = "Color Coded Community — Urmila Menon",
  N2 =
    "A community for women to become the author of their own life. Inspired by Color Coded by Urmila Menon. Join the waitlist for future gatherings.";
function T2(){}
const E2 = [
  [
    "Muskaan S.",
    "You held the space with such quiet authority that people felt safe enough to risk honesty.",
  ],
  [
    "Sneha G.",
    "The prompts were thought provoking and sharings that followed were personal and relatable.",
  ],
  [
    "Huseina M. E.",
    "It was such a beautiful evening where everyone just clicked with each other almost immediately.",
  ],
  [
    "Suchetana M.",
    "From the choice of venue to the thoughtful curation of activities, every aspect of the event was intentional in a way that made us feel seen and valued.",
  ],
  [
    "Maria Henrietta T.",
    "The diverse perspectives and vibrant energy that everyone brought truly made it a memorable experience.",
  ],
  [
    "Suchitra K.",
    "This evening was a reminder that building a strong community begins with honest connection, conversations, vulnerability, and the courage to unlearn old patterns and beliefs.",
  ],
];
function op({ start: o }) {
  return s.jsx("div", {
    className: "grid md:grid-cols-3 gap-7 py-9",
    children: E2.slice(o, o + 3).map(([u, c]) =>
      s.jsxs(
        "figure",
        {
          className:
            "bg-[#e8ebee] border-t-2 border-slate-400 text-neutral-950 p-6",
          children: [
            s.jsxs("blockquote", {
              style: { fontFamily: "var(--font-display)" },
              className: "text-xl leading-snug",
              children: ["“", c, "”"],
            }),
            s.jsx("figcaption", {
              className: "text-slate-700 text-sm font-semibold mt-4",
              children: u,
            }),
          ],
        },
        u,
      ),
    ),
  });
}
function C2() {
  return (
    T2(),
    s.jsxs(s.Fragment, {
      children: [
        s.jsx(mo, {}),
        s.jsxs("main", {
          className: "pt-16 md:pt-20",
          children: [
            s.jsxs("section", {
              className:
                "container py-12 grid lg:grid-cols-[2fr_3fr] gap-8 items-center",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsx("div", {
                      className: "section-label mb-4",
                      children: "Women’s gatherings · Hong Kong",
                    }),
                    s.jsx("h1", {
                      className: "text-5xl md:text-6xl",
                      children: "Color Coded Community",
                    }),
                    s.jsx("p", {
                      className: "text-xl mt-6",
                      children:
                        "When did you last introduce yourself without saying what you do?",
                    }),
                    s.jsxs("p", {
                      className: "mt-4 mb-6",
                      children: [
                        "At a table with women you’ve just met, pick a colour, write for a few minutes and share as much as you like. Urmila hosts these small gatherings around prompts from her book ",
                        s.jsx("a", {
                          href: "/author",
                          className: "underline",
                          children: "Color Coded",
                        }),
                        ".",
                      ],
                    }),
                    s.jsx(ip, {
                      placement: "hero",
                      className: "btn-red gap-2",
                      children: "Join the waitlist",
                    }),
                  ],
                }),
                s.jsx(Ee, {
                  className: "w-full",
                  src: "/media/IMG_3183.webp",
                  alt: "Women gathered outside after a Color Coded evening in Hong Kong",
                }),
              ],
            }),
            s.jsx("section", {
              className: "bg-stone-100 py-12",
              children: s.jsxs("div", {
                className: "container",
                children: [
                  s.jsx("div", {
                    className: "section-label mb-4",
                    children: "Sold out · Sixteen women at one table",
                  }),
                  s.jsx("h2", {
                    className: "text-4xl md:text-5xl mb-7",
                    children: "Color-Coded Conversations",
                  }),
                  s.jsxs("div", {
                    className: "grid md:grid-cols-[1fr_2fr] gap-4 items-center",
                    children: [
                      s.jsxs("figure", {
                        children: [
                          s.jsx(er, {
                            label:
                              "Color Coded Community first gathering recap",
                            poster: "/media/community-table.webp",
                            src: "/media/recap.mp4",
                          }),
                          s.jsx("figcaption", {
                            className: "mt-2 text-sm font-semibold",
                            children:
                              "Watch the first gathering · 1 min 18 sec",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "grid grid-cols-2 gap-4",
                        children: [
                          s.jsx(Ee, {
                            className: "w-full aspect-[5/4] object-cover",
                            loading: "lazy",
                            src: "/media/table.webp",
                            alt: "Guests talking around the table",
                          }),
                          s.jsx(Ee, {
                            className: "w-full aspect-[5/4] object-cover",
                            loading: "lazy",
                            src: "/media/writing.webp",
                            alt: "Writing responses to a prompt",
                          }),
                          s.jsx(Ee, {
                            className: "w-full col-span-2",
                            loading: "lazy",
                            src: "/media/first.webp",
                            alt: "Group portrait from the first gathering",
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsx("h2", {
                    className: "text-3xl mt-10",
                    children: "In their words",
                  }),
                  s.jsx(op, { start: 0 }),
                ],
              }),
            }),
            s.jsxs("section", {
              className: "container pt-12",
              children: [
s.jsx("h2", {
                  className: "text-4xl md:text-5xl mb-7",
                  children: s.jsx("a",{href:"/engagements/community-conversations",children:"From the community album →"}),
                }),
                s.jsxs("div", {
                  className: "grid md:grid-cols-2 gap-6 items-center",
                  children: [
                    s.jsx(Ee, {
                      loading: "lazy",
                      className: "w-full",
                      src: "/media/album29.webp",
                      alt: "Women in conversation at a Color Coded gathering",
                    }),
                    s.jsx(Ee, {
                      loading: "lazy",
                      className: "w-full",
                      src: "/media/IMG_3212.webp",
                      alt: "Five participants laughing together outside Two Taikoo Place",
                    }),
                  ],
                }),
                s.jsx(op, { start: 3 }),s.jsxs("section",{className:"walk28",children:[s.jsx("img",{loading:"lazy",src:"/media/walk.webp",alt:"Walk & Talk invitation"}),s.jsxs("div",{children:[                s.jsx("h2",{className:"text-4xl mb-4",children:"Walk & Talk"}),
s.jsx("p",{children:"What’s taking up space in your head right now? On this sold-out, guided 90-minute walk, women paired up to talk through a decision, ask for support and choose one small step towards it."}),
s.jsx("a",{className:kt+" mb-6",href:"/engagements/walk-and-talk",children:"Explore Walk & Talk →"})]}),
]}),
                s.jsxs("div", {
                  className:
                    "grid md:grid-cols-2 gap-8 items-center bg-stone-100 mb-12",
                  children: [
                    s.jsx(Ee, {
                      loading: "lazy",
                      className: "w-full max-h-96 object-cover",
                      src: "/media/friends.webp",
                      alt: "Guests gathered for a group photo after dinner",
                    }),
                    s.jsxs("div", {
                      className: "px-6 pb-9 md:py-9",
                      children: [
                        s.jsx("h2", {
                          className: "text-4xl mb-4",
                          children: "Join the next gathering",
                        }),
                        s.jsx("p", {
                          className: "mb-5",
                          children:
                            "Leave your details to hear about upcoming evenings in Hong Kong.",
                        }),
                        s.jsx(ip, {
                          placement: "bottom",
                          className: "btn-red gap-2",
                          children: "Join the waitlist",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        s.jsx(ho, {}),
      ],
    })
  );
}
function ai({ children: o }) {
  return s.jsxs("p", {
    className: "my-4 border-l-2 border-red-700 pl-4 leading-relaxed",
    children: [
      s.jsx("strong", {
        className: "block mb-1 text-sm text-red-800",
        children: "What you take away",
      }),
      o,
    ],
  });
}
const A2 = [
  ["TEDx", "logo-tedx_7667f441.png"],
  ["Harper’s BAZAAR", "logo-bazaar_c7cf4a47.png"],
  ["South China Morning Post", "logo-scmp_638446ca.png"],
  ["EGN", "logo-egn_eb2a0b16.png"],
  ["RTHK", "rthk.webp"],
  ["The Chinese University of Hong Kong", "cu-logo.webp"],
  ["Women of Hong Kong", "women-hk.jpg"],
  ["Vodafone Multicultural Inclusion Network", "min.png"],
  ["Hong Kong International Literary Festival", "lit-logo.webp"],
  ["Encompass HK", "logo-encompass-hk_15811d1c.png"],["Mace","mace.png"],["Buro Happold","buro.png"],["Secretariat","sec.png"],
];
function z2() {
  return s.jsxs("section", {
    className: "container py-6 text-center",
    children: [
      s.jsx("h2", {
        className:
          "text-[11px] font-semibold tracking-[.17em] uppercase text-neutral-600",
        style: { fontFamily: "var(--font-body)" },
        children: "Stages, collaborations & media",
      }),
      s.jsx("div", {
        className:"marks33",children:A2.map(([alt,file])=>s.jsx("div",{children:s.jsx("img",{src:go+file,alt})},file))}),
    ],
  });
}
const _2 = [
  [
    "misfit-advantage",
    "Signature keynote · Conferences",
    "The Misfit Advantage",
    "How much of yourself do you edit out to fit the room? Drawing on her TEDxHKUST talk, Urmila explores what teams lose when people silence the very perspectives that make them different.",
    "offbeat-sparks.jpg",
    "Urmila presenting The Misfit Advantage at Offbeat Sparks",
    "keynote",
  ],
  [
    "leadership-communication",
    "Keynote · Leadership offsites",
    "Leadership Communication in the Age of AI",
    "Why do we give an AI prompt three tries, then expect a colleague to understand us the first time? Urmila shows leaders how to use stories from their own work to build trust, connection and influence.",
    "egn-live.webp",
    "Urmila facilitating Leadership Communication in the Age of AI for EGN",
    "keynote",
  ],
  [
    "storytelling",
    "Interactive workshop · Teams",
    "Storytelling for Trust and Influence",
    "Bring a message your team needs to hear. Practise turning a real experience into a story that makes the stakes clear and gives people a reason to act.",
    "women.jpeg",
    "Urmila speaking to an audience of women",
    "workshop",
  ],
  [
    "private-experience",
    "Luxury experience · Private clients",
    "Color-Coded Conversations",
    "An intimate, hosted experience built around colour, identity and storytelling. Urmila tailors the prompts to your brand and occasion so guests can discover unexpected connections over dinner or at a private event.",
    "bazaar-conversation.jpg",
    "A guest in conversation with Urmila at The Hari",
    "private",
  ],
];
function k2() {
  return s.jsx("section", {
    id: "speaking",
    className: "container grid gap-x-10 gap-y-12 md:grid-cols-2 pb-14",
    children: _2.map(([o, u, c, f, h, y, b], w) =>
      s.jsxs(
        "article",
        {
          id: o,
          className: "scroll-mt-28",
          children: [
            s.jsx(Ee, {
              src: "/media/" + h,
              alt: y,
              loading: w < 2 ? "eager" : "lazy",
              className: w===1?"egn-view":"aspect-video object-cover w-full",
            }),
            w===1&&s.jsx("p",{className:"photo-note",children:"Leadership Communication in the Age of AI · EGN Peer Network"}),
            s.jsxs("div", {
              className: "section-label mt-6 mb-3",
              children: ["0", w + 1, " · ", u],
            }),
            s.jsx("h2", {
              className: "text-3xl md:text-4xl leading-tight",
              children: s.jsxs("a", {
                href: Wa[
                  ["misfit", "communication", "storytelling", "experience"][w]
                ],
                children: [c, " →"],
              }),
            }),
            s.jsx("p", { className: "my-4", children: f }),
w===1 && s.jsx("a",{className:kt,href:Wa.communication+"#egn-feedback",children:"EGN participant feedback · 98% for content and format →"}),w===2 && s.jsx("a",{className:kt,href:"/engagements/women-of-hong-kong",children:"See the Women of Hong Kong community session →"}),
            s.jsx(ai, {
              children: [
                "Use Unlearn, Unravel and Rebuild to spot an assumption and make the case for a different decision.",
                "Use the STORY framework to turn a business pitch into a case your audience cares about, with one clear action to take.",
                "Leave with a story you can use in a pitch or team meeting, ending with a clear request.",
                "Guests discover something about each other that a formal introduction would miss. Hosts can build the conversation around a collection or milestone.",
              ][w],
            }),
            s.jsxs("a", {
              href: w === 3 ? "/color-coded-conversations" : "#contact",
              onClick: () => Zu(b),
              className:
                "inline-block py-2 text-red-700 font-semibold underline underline-offset-4",
              children: [
                [
                  "Enquire about The Misfit Advantage",
                  "Plan a leadership keynote",
                  "Book a storytelling workshop",
                  "Explore a private edition",
                ][w],
                " →",
              ],
            }),
          ],
        },
        o,
      ),
    ),
  });
}
function u0() {
  L.useEffect(() => {
    const { hash: o } = window.location;
    if (!o || o === "#") return;
    const u = requestAnimationFrame(() => {
      try {
        document
          .querySelector(o)
          ?.scrollIntoView({ behavior: "instant", block: "start" });
      } catch {}
    });
    return () => cancelAnimationFrame(u);
  }, []);
}
const f0 =
    "I had the pleasure of working with Urmila Menon to cohost a special workshop experience for a diverse group of leaders. She brought thoughtful ideas, careful preparation, and a warm, engaging approach that made the experience meaningful for our participants. Her professionalism and collaborative spirit stood out at every stage, from planning to execution. I look forward to working with her again!",
  d0 =
    "Attending Urmila’s Color Coded Conversations experience was a welcome opportunity to pause, reflect, and connect with others during a particularly busy time. Her warmth and inclusive approach created an environment where meaningful conversations, thoughtful listening, and open sharing came naturally. Her skill as a speaker and facilitator shone through, as did her ability to show how effective communication can help leaders succeed.",
  O2 =
    "I recently had the opportunity to feature her at an EGN Singapore (Executives' Global Network) virtual event for senior business leaders. Urmila spoke on Leadership Communication in the Age of AI, using storytelling to explore trust, connection and influence in leadership. She brought her own experiences and stories into the conversation in a way that felt natural and relatable, while engaging well with the audience and their questions. I look forward to seeing Urmila's speaking journey develop and believe her strength as a storyteller, combined with her focus on authentic communication, can bring an interesting perspective to leadership audiences.";
function uo({ quote: o, name: u, role: c }) {
  return s.jsxs("figure", {
    className:
      "bg-[#eef0f2] text-neutral-900 p-6 md:p-8 border-t-2 border-slate-400 flex flex-col justify-between",
    children: [
      s.jsxs("blockquote", {
        className:
          "whitespace-pre-line text-xl md:text-2xl leading-snug text-neutral-900",
        style: { fontFamily: "var(--font-display)" },
        children: ["“", o, "”"],
      }),
      s.jsxs("figcaption", {
        className: "mt-5 pt-4 border-t border-slate-300 text-sm text-slate-700",
        children: [
          s.jsx("strong", {
            className: "block text-base text-neutral-950",
            children: u,
          }),
          c,
        ],
      }),
    ],
  });
}
function M2({ standalone: o = !1 }) {
  const u = o ? "h1" : "h2";
  return s.jsx("section", {
    id: "experiences",
    className: "bg-white border-y border-stone-200 py-12 lg:py-20",
    children: s.jsxs("div", {
      className: "container",
      children: [
        s.jsxs("div", {
          className:
            "grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 items-center",
          children: [
            s.jsxs("div", {
              className: "contents lg:block lg:col-start-2 lg:row-start-1",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsx("div", {
                      className: "section-label mb-5",
                      children: "Luxury client experiences · Hong Kong",
                    }),
                    s.jsxs(u, {
                      className: sl,
                      children: [
                        "Color-Coded ",
                        s.jsx("br", {}),
                        "Conversations",
                      ],
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "order-3",
                  children: [
                    s.jsx("p", {
                      className: "text-xl lg:mt-5 text-stone-900",
                      children: "Which colour feels most like you today?",
                    }),
                    s.jsx("p", {
                      className: "mt-4",
                      children:
                        "In this intimate experience for luxury brands and private clients, Urmila uses colour, identity and storytelling to bring guests closer. Each person chooses a colour. Their table companions share what they imagine it means before hearing the story behind the choice.",
                    }),
                    s.jsxs("p", {
                      className: "mt-4",
                      children: [
                        "Urmila tailors the theme, stories and reflection prompts to your guests, from a collection launch to a private dinner. Drawing on her bestselling book ",
                        s.jsx("em", { children: "Color Coded" }),
                        ", she invites guests to name a label they’ve outgrown and choose what comes next. Sharing is always optional.",
                      ],
                    }),
                    s.jsx("a", {
                      className: "btn-red mt-6 text-center",
                      href: o ? "#contact" : "/color-coded-conversations",
                      children: o
                        ? "Plan a signature experience"
                        : "Explore the signature experience",
                    }),
                    s.jsxs("div", {
                      className: "mt-8 border-t border-stone-300 pt-6",
                      children: [
                        s.jsx("h2", {
                          className: "text-3xl",
                          children: "Harper’s BAZAAR Hong Kong",
                        }),
                        s.jsx("p", {
                          className: "mt-2 text-sm font-semibold text-red-800",
                          children: "Sold out · The Hari · 11 November 2026",
                        }),
                        s.jsx("p", {
                          className: "mt-3",
                          children:
                            "To mark the book’s first anniversary, Urmila and Harper’s BAZAAR Hong Kong co-hosted an evening of conversation, private writing and guided visualisation.",
                        }),
                        s.jsx("a", {
                          className: St + " mt-3",
                          href: "https://www.harpersbazaar.com.hk/art-and-design/color-coded-conversation-urmila-menon",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: "Read the Harper’s BAZAAR feature ↗",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            s.jsx("div", {
              className: "order-2 lg:col-start-1 lg:row-start-1",
              children: s.jsx(_n, { kind: "bazaar" }),
            }),
          ],
        }),
        s.jsxs("div", {
          className:
            "grid gap-6 md:grid-cols-2 mt-12 lg:mt-16 [&>div]:flex [&>div]:flex-col [&_figure]:grow",
          children: [
            s.jsxs("div", {
              children: [
                s.jsx(Ee, {
                  loading: "lazy",
                  className:
                    "aspect-[3/2] w-full object-cover object-[50%_45%]",
                  src: "/media/bazaar-portrait.jpg",
                  alt: "Urmila introducing Color Coded at The Hari",
                }),
                s.jsx(uo, {
                  quote: f0,
                  name: "Bill Chan",
                  role: "Publisher, Harper’s BAZAAR Hong Kong",
                }),
              ],
            }),
            s.jsxs("div", {
              children: [
                s.jsx(Ee, {
                  loading: "lazy",
                  className: "aspect-[3/2] w-full object-contain",
                  src: "/media/bazaar-group.webp",
                  alt: "Urmila and guests holding Color Coded cards at The Hari",
                }),
                s.jsx(uo, {
                  quote: d0,
                  name: "Joanna Hotung",
                  role: "Director, Hotung Mills Education Foundation",
                }),
              ],
            }),
          ],
        }),
        s.jsxs("figure", {
          className:
            "mt-6 bg-[#eef0f2] border-t-2 border-slate-400 text-neutral-900 text-center p-7 md:p-12",
          children: [
            s.jsx("p", {
              className: "max-w-2xl mx-auto text-slate-700 mb-5",
              children:
                "Eszter came for the book. What stayed with her was Urmila’s welcome and her invitation to look beyond the labels we carry.",
            }),
            s.jsx("blockquote", {
              className: "text-2xl md:text-3xl max-w-3xl mx-auto leading-snug",
              style: { fontFamily: "var(--font-display)" },
              children:
                "“She shared her rule number one in life: dream big. I loved every moment of it.”",
            }),
            s.jsxs("figcaption", {
              className: "mt-5 text-sm",
              children: [
                s.jsx("strong", {
                  className: "block text-lg",
                  children: "Eszter Csillag",
                }),
                "HOKA ultrarunner · Two-time Western States 100 podium finisher",
              ],
            }),
          ],
        }),
        o &&
          s.jsxs("div", {
            className: "mt-14 border-t border-stone-200 pt-10 anniversary",
            children: [
              s.jsx("div", {
                className: "section-label mb-5",
                children: "The Anniversary Experience · The Hari",
              }),
              s.jsx("h2", {
                className: ol,
                children: "See, unlearn and rebuild",
              }),
              s.jsx("div", {
                className: "grid lg:grid-cols-3 gap-8 py-9",
                children: [
                  [
                    "See",
                    "Each guest chose a colour to represent who they were that day. Others at the table guessed what the choice meant. The guest could then tell the story in their own words.",
                  ],
                  [
                    "Unlearn",
                    "On a postcard designed for the collaboration, each guest named a label or an expectation they no longer wanted to live by.",
                  ],
                  [
                    "Rebuild",
                    "Urmila guided guests through a visualisation. They pictured what they were ready to leave behind and chose one action to take next.",
                  ],
                ].map(([c, f], h) =>
                  s.jsxs(
                    "article",
                    {
                      className: "border-t border-red-700 pt-5",
                      children: [
                        s.jsx(Ee, {
                          loading: "lazy",
                          className: "w-full aspect-[4/5] object-cover mb-6",
                          src: [
                            "/media/display.webp",
                            "/media/host.webp",
                            "/media/microphones.webp",
                          ][h],
                          alt: [
                            "Color Coded at the entrance to The Hari",
                            "Urmila guiding the anniversary conversation",
                            "Two microphones beside Color Coded",
                          ][h],
                        }),
                        s.jsxs("div", {
                          className: "section-label mb-3",
                          children: ["0", h + 1],
                        }),
                        s.jsx("h3", { className: ol, children: c }),
                        s.jsx("p", { children: f }),
                      ],
                    },
                    c,
                  ),
                ),
              }),
              s.jsx("p", {
                className: "max-w-3xl",
                children:
                  "To close, guests added a word or short phrase to a shared board. Each contribution captured how someone felt as they left the room.",
              }),
              s.jsxs("div", {
                className: "mt-12 bg-stone-50 p-6 md:p-10",
                children: [
                  s.jsx("h2", {
                    className: ol,
                    children: "Commission a private edition",
                  }),
                  s.jsx(ai, {
                    children:
                      "Guests leave with a personal intention and a story they can return to. Hosts get a shared point of connection for the next conversation with their clients.",
                  }),
                  s.jsx("p", {
                    className: "max-w-3xl",
                    children:
                      "You bring the guest list. Urmila designs the theme, prompts and pace around the occasion, your guests and your brand’s heritage. She hosts it in person as a private gathering or as part of your event.",
                  }),
                  s.jsxs("div", {
                    className: "grid md:grid-cols-2 gap-8 mt-7",
                    children: [
                      s.jsxs("div", {
                        children: [
                          s.jsx("h3", {
                            className: "text-2xl mb-3",
                            children:
                              "Private client dinners and brand partnerships",
                          }),
                          s.jsxs("p", {
                            children: [
                              "For a client dinner, an appreciation evening or a brand anniversary, the theme might be ",
                              s.jsx("em", {
                                children: "The Art of Being Yourself",
                              }),
                              " or ",
                              s.jsx("em", {
                                children: "The Stories Behind What We Treasure",
                              }),
                              ". Signed books, personalised postcards and guest keepsakes are available by arrangement.",
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        children: [
                          s.jsx("h3", {
                            className: "text-2xl mb-3",
                            children: "Leadership teams and conferences",
                          }),
                          s.jsxs("p", {
                            children: [
                              "At an offsite or employee network gathering, colleagues can explore the assumptions they make about one another before job titles enter the conversation. Book it independently or alongside ",
                              s.jsx("a", {
                                className: "underline",
                                href: "/keynotes",
                                children: "either leadership keynote",
                              }),
                              ".",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsx("a", {
                    className: "btn-red mt-8",
                    href: "#contact",
                    children: "Plan a private edition",
                  }),
                ],
              }),
            ],
          }),
      ],
    }),
  });
}
const St = "inline-block underline underline-offset-4 font-semibold py-2",
  sl = "text-4xl md:text-6xl font-semibold tracking-tight",
  ol = "text-2xl md:text-3xl font-semibold mb-4";
function ir({ children: o, type: u }) {
  return (
    u0(),
    s.jsxs(s.Fragment, {
      children: [
        s.jsx(mo, {}),
        s.jsxs("main", {
          className: "pt-16 md:pt-20",
          children: [o, s.jsx(Ps, { initialType: u })],
        }),
        s.jsx(ho, {}),
      ],
    })
  );
}
function D2() {
  return s.jsxs(ir, {
    type: "private",
    children: [
      s.jsx(M2, { standalone: !0 }),
      s.jsxs("section", {
        className: "container py-8 max-w-4xl",
        children: [
          s.jsx("h2", {
            className: "text-4xl mb-4",
            children: "A conversation designed around your guests",
          }),
          s.jsx("p", {
            children:
              "For VIP clients, the starting point might be a colour in a new collection. At a corporate offsite, colleagues can explore the assumptions they make about each other before job titles enter the conversation. In each private edition, guests choose how much to share and leave with a story about someone they might otherwise have known only by name.",
          }),
          s.jsx("a", {
            className: "btn-red mt-5",
            href: "#contact",
            children: "Enquire about a private experience",
          }),
        ],
      }),
      s.jsx(rl, { topic: "experience" }),
    ],
  });
}
function R2() {
  return s.jsxs(ir, {
    type: "keynote",
    children: [
      s.jsxs("header", {
        className: "container py-12",
        children: [
          s.jsx("div", {
            className: "section-label mb-4",
            children: "Hong Kong · Conferences and corporate events",
          }),
          s.jsx("h1", {
            className: sl,
            children: "Keynotes & workshops",
          }),
          s.jsx("a",{className:kt+" mt-4",href:Wa.iwd,children:"Planning International Women’s Day? Compare three options →"}),s.jsx("p", {
            className: "mt-4 text-xl max-w-3xl",
            children:
              "Choose a keynote for your stage, a workshop for your team or a hosted experience for your guests.",
          }),
        ],
      }),
      s.jsx(k2, {}),
      s.jsx(jx, {}),
      s.jsx(rl, { topic: "workshops" }),
      s.jsx(m0, {}),
      s.jsx($u, {}),
    ],
  });
}
const U2 = [
  [
    "student-keynotes",
    "Assembly · Ages 11+ · 45 min with Q&A",
    "The Misfit Advantage",
    "How do you belong without hiding who you are? Students identify a difference they can draw on when they feel out of place.",
    "stamford.jpeg",
    "Urmila addressing a school assembly",
  ],
  [
    "author-talk",
    "Literacy Week · Whole school · 45 min with Q&A",
    "The Power of Stories",
    "From the first painting to a bestselling book, Urmila shares how she wrote Color Coded and answers students’ questions about publishing.",
    "color-coded-book.jpeg",
    "The cover of Color Coded",
  ],
  [
    "workshops",
    "Visual journaling · Ages 13+ · 60–65 min · Up to 30",
    "Noticing the World Around You",
    "Students sketch with their non-dominant hand and turn everyday observations into a visual journal.",
    "journal.jpeg",
    "Urmila leading a visual journaling class",
  ],
  [
    "art",
    "Art workshop · IB Diploma · 65 min · Up to 30",
    "Reading Art with the Artist",
    "Students interpret colour and symbols in five to eight paintings, then compare their readings with the artist’s intentions.",
    "homekong.jpeg",
    "Koi and boats in Urmila’s Homekong series",
  ],
  [
    "curriculum",
    "Bespoke IB English · Grade 11 · 75 min",
    "Finding Your Voice in the Age of AI",
    "Students compare Banana Yoshimoto’s Kitchen with Urmila’s Homekong paintings and write about identity and belonging. Other texts can be selected with your teachers.",
    "urmila-classroom.webp",
    "Urmila guiding a classroom discussion in Hong Kong",
  ],
  [
    "community-experience",
    "Parents, alumni or teachers · 75 min",
    "Color-Coded Conversations",
    "At a welcome evening or alumni gathering, guests use colour and personal stories to find common ground beyond their roles at school.",
    "bazaar-portrait.jpg",
    "Urmila hosting Color-Coded Conversations",
  ],
];
function H2() {
  return s.jsxs(ir, {
    type: "schools",
    children: [
      s.jsxs("section", {
        className: "container py-12",
        children: [
          s.jsxs("div", {
            className: "grid gap-8 lg:grid-cols-2 items-center",
            children: [
              s.jsxs("div", {
                children: [
                  s.jsx("div", {
                    className: "section-label mb-5",
                    children:
                      "Registered teacher in Hong Kong · Former EDB NET",
                  }),
                  s.jsx("h1", {
                    className: sl,
                    children: "School keynotes and author visits",
                  }),
                  s.jsx("p", {
                    className: "my-5 text-lg",
                    children:
                      "A student who stays quiet in an assembly may have plenty to say about a painting. Drawing on her teaching across age groups and cultures, Urmila gives students different ways to find their voice.",
                  }),
                  s.jsx("a", {
                    className: "btn-red",
                    href: "#contact",
                    children: "Enquire about a school visit",
                  }),
                ],
              }),
              s.jsx(jp, {}),
            ],
          }),
          s.jsxs("div", {
            className: "grid gap-4 md:grid-cols-[1.6fr_1fr] mt-8 items-start",
            children: [
              s.jsx(uo, {
                quote: `it was more that a talk, it was the opening statement in a conversation, one that I am excited to be a part of. One that our students are lucky to be a part of, and our school is proud ot be the host for.

What more can we offer through education than an understanding of identity. The ultimate goal being self-awareness, self-growth, and self-understanding. All off this with the foundational grounding in kindness.

Thank you for instigating a conversation that I hope you will be a part of for many years to come.`,
                name: "Chris Llewellyn",
                role: "Middle School Principal, Stamford American School Hong Kong",
              }),
              s.jsx(uo, {
                quote:
                  "Our staff and students were engaged by your insights, and your contributions to Literacy Week, particularly your creative workshop and the secondary school assembly, left a lasting impression.",
                name: "Jo Crimmins",
                role: "Secondary School Principal, Hong Kong Academy",
              }),
            ],
          }),
          s.jsx("div", {
            className:
              "grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 py-12",
            children: U2.map(([o, u, c, f, h, y], b) =>
              s.jsxs(
                "article",
                {
                  id: o,
                  className: "scroll-mt-28",
                  children: [
                    s.jsx(Ee, {
                      src: "/media/" + h,
                      loading: "lazy",
                      alt: y,
                      className:
                        "w-full aspect-[4/3] bg-stone-100 mb-5 " +
                        (b === 1 || b === 3
                          ? "object-contain"
                          : b === 4
                            ? "object-cover object-left"
                            : "object-cover object-[50%_32%]"),
                    }),
                    s.jsx("div", {
                      className:
                        "text-xs font-semibold uppercase tracking-wider text-red-700 mb-3",
                      children: u,
                    }),
                    s.jsx("h2", { className: "text-3xl mb-3", children: c }),
                    s.jsx("p", { children: f }),
                    s.jsx(ai, {
                      children: [
                        "Students name one strength they usually hide and choose where to use it at school.",
                        "Students learn how to turn a personal memory into the opening of a story.",
                        "A first journal entry and a simple observation exercise students can repeat on their own.",
                        "Students can defend an interpretation with visual evidence, even when the artist sees it differently.",
                        "A paragraph in the student’s own voice connecting a literary passage to a work of art.",
                        "A conversation prompt families and educators can reuse to bring new voices into the school community.",
                      ][b],
                    }),
                  ],
                },
                o,
              ),
            ),
          }),
          s.jsxs("div", {
            id: "visit-options",
            className: "grid md:grid-cols-2 gap-5",
            children: [
              s.jsxs("article", {
                className: "flex flex-col bg-stone-100",
                children: [
                  s.jsx(Ee, {
                    loading: "lazy",
                    className: "w-full aspect-[2/1] object-cover",
                    src: "/media/school-stage.webp",
                    alt: "Urmila speaking to students in an auditorium",
                  }),
                  s.jsxs("div", {
                    className: "flex flex-col flex-1 p-6",
                    children: [
                      s.jsx("h2", {
                        className: ol,
                        children: "Build a school visit",
                      }),
                      s.jsx("p", {
                        className: "mb-5",
                        children:
                          "Start with an assembly, take one idea into a classroom workshop and bring families into the conversation that evening.",
                      }),
                      s.jsx("a", {
                        href: "#contact",
                        className: St + " mt-auto text-red-800",
                        onClick: () => Zu("schools"),
                        children: "Discuss dates and year groups →",
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("article", {
                id: "education-conferences",
                className: "flex flex-col bg-stone-100",
                children: [
                  s.jsx(Ee, {
                    loading: "lazy",
                    className: "w-full aspect-[2/1] object-cover",
                    src: "/media/speak.webp",
                    alt: "Urmila presenting a session on how we speak",
                  }),
                  s.jsxs("div", {
                    className: "flex flex-col flex-1 p-6",
                    children: [
                      s.jsx("h2", {
                        className: ol,
                        children: "Education conferences",
                      }),
                      s.jsx("p", {
                        className: "mb-5",
                        children:
                          "Explore belonging with your delegates. Educators leave with a question they can use to invite a quieter student into a discussion.",
                      }),
                      s.jsx("a", {
                        className: St + " mt-auto text-red-800",
                        href: "#contact",
                        onClick: () => Zu("education-conference"),
                        children: "Plan a conference session →",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      s.jsxs("section",{className:"container jury",children:[
s.jsx(Ee,{src:go+"iyacc-urmila.webp",alt:"Urmila Menon beside her IYACC adjudicator banner",loading:"lazy"}),
s.jsxs("div",{children:[s.jsx("div",{className:"section-label",children:"Youth arts · Hong Kong"}),s.jsx("h2",{children:"Adjudicating young artists’ work"}),s.jsx("p",{children:"As a returning adjudicator at the International Youth Arts and Cultural Centre (IYACC), Urmila brings her experience as an internationally exhibited artist to the work of young creators."}),s.jsx("a",{className:kt,href:"https://iyacc.org/Urmila%20Menon.html",target:"_blank",rel:"noopener",children:"Read Urmila’s IYACC profile ↗"})]})]}),
      s.jsx(rl, { topic: "schools" }),
    ],
  });
}
function B2() {
  return s.jsxs(ir, {
    type: "author",
    children: [
      s.jsxs("section", {
        className:
          "container py-14 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center",
        children: [
          s.jsxs("div", {
            children: [
              s.jsx("div", {
                className: "section-label mb-6",
                children: "Author visits · Literary and arts festivals",
              }),
              s.jsx("h1", {
                className: sl,
                children: "Literary festivals and author visits",
              }),
              s.jsx("h2", {
                className: "text-3xl mt-3",
                children: "Color Coded: Finding Ourselves and Our Stories",
              }),
              s.jsxs("p", {
                className: "my-6 text-lg",
                children: [
                  "A painting became a book cover. The questions inside the book brought strangers together in Hong Kong. In ",
                  s.jsx("em", { children: "The Power of Stories" }),
                  ", Urmila traces that journey and takes questions from readers.",
                ],
              }),
              s.jsx(ai, {
                children:
                  "Readers learn how to use an image from their own lives as the starting point for a personal essay.",
              }),
              s.jsxs("div", {
                className: "flex flex-wrap gap-5 items-center",
                children: [
                  s.jsx("a", {
                    className: "btn-red",
                    href: "#contact",
                    children: "Invite Urmila",
                  }),
                  s.jsx("a", {
                    className: St,
                    href: "/media/UrmilaMenonAuthortalk_1eb53d51.pdf",
                    children: "Author profile (PDF)",
                  }),
                ],
              }),
              s.jsxs("div", {
                className: "mt-5 flex flex-wrap gap-5",
                children: [
                  s.jsx("a", {
                    className: St,
                    href: "https://bookazine.com.hk/products/color-coded-finding-ourselves-and-our-stories",
                    children: "Buy at Bookazine ↗",
                  }),
                  s.jsx("a", {
                    className: St,
                    href: "https://a.co/d/069ICFAm",
                    children: "Buy on Amazon ↗",
                  }),
                  s.jsx("a", {
                    className: St,
                    href: "/community",
                    children: "Join the community →",
                  }),
                ],
              }),
            ],
          }),
          s.jsx(Ee, {
            className: "max-h-96 mx-auto",
            src: "/media/color-coded-book.jpeg",
            alt: "Color Coded book cover by Urmila Menon",
          }),
        ],
      }),
      s.jsxs("section", {
        className: "container grid md:grid-cols-2 gap-10 items-center pb-16",
        children: [
          s.jsx(tr, { kind: "book", portrait: !0 }),
          s.jsxs("div", {
            children: [
              s.jsx(Ee, {
                loading: "lazy",
                className: "w-full aspect-video object-cover mb-6",
                src: "/media/book-launch-community_7ad37e6b.jpeg",
                alt: "Readers at the Bookazine launch",
              }),
              s.jsx("div", {
                className: "section-label mb-4",
                children: "From the book launch",
              }),
              s.jsx(uo, {
                quote:
                  "A powerful and reflective read that invites us to examine the stories we tell ourselves about identity, worth, and belonging.",
                name: "Kashish Sakrani",
                role: "Media Lead, Deloitte Asia Pacific",
              }),
            ],
          }),
        ],
      }),
      s.jsx("section", {
        className: "bg-stone-50 py-14",
        children: s.jsxs("div", {
          className: "container",
          children: [
            s.jsxs("section",{className:"fest28",children:[
s.jsx("div",{className:"section-label",children:"Hong Kong International Literary Festival"}),
s.jsx("h2",{className:sl,children:"Young Readers Festival 2027"}),
s.jsx("p",{children:"9–12 March 2027  ·  Two talks and a hands-on workshop for schools"}),
s.jsx("div",{className:"posters28",children:["Urmila Menon · Festival speaker","The Misfit Advantage and Color Coded · School talks","Noticing the World Around You · Creative Visual Journaling"].map((alt,i)=>s.jsxs("a",{href:"/media/YRF-2027-"+(i+1)+".png",target:"_blank",rel:"noopener",children:[s.jsx("img",{src:"/media/YRF-2027-"+(i+1)+".png",loading:"lazy",alt}),s.jsx("strong",{children:alt+" ↗"})]},i))}),
s.jsx("div",{className:"mb-4",children:s.jsx("a",{href:"https://drive.google.com/file/d/1bWWB_6_SML0ZAhmM76rdxYjerspDwuiN/view?usp=sharing",target:"_blank",rel:"noopener",className:kt,children:"Read the festival brochure ↗"})}),s.jsx("a",{href:"https://www.festival.org.hk/programme/2027-young-readers-festival/",className:kt,target:"_blank",rel:"noopener",children:"Festival programme and school bookings ↗"})
]}),s.jsx("h2", { className: sl, children: "Festival sessions" }),
            s.jsxs("div", {
              className: "grid md:grid-cols-2 gap-12 mt-10",
              children: [
                s.jsxs("article", {
                  children: [
                    s.jsx(Ee, {
                      className: "w-full h-80 object-contain mb-6",
                      src: "/media/how-do-you-feel.jpeg",
                      alt: "Painted faces from How Do You Feel Today?",
                    }),
                    s.jsx("h3", {
                      className: ol,
                      children: "How Do You Feel Today?",
                    }),
                    s.jsx("p", {
                      children:
                        "Choose a painting. Write down the first feeling it brings up. Urmila shares how she used coffee, acrylics and markers to celebrate shades of brown in the work that became her book cover. Guests draw a chapter prompt and can swap stories with someone who drew the same question.",
                    }),
                    s.jsx(ai, {
                      children:
                        "A written reflection and a way to begin a conversation through art.",
                    }),
                  ],
                }),
                s.jsxs("article", {
                  children: [
                    s.jsx(Ee, {
                      className: "w-full h-80 object-contain mb-6",
                      src: "/media/homekong-art.jpg",
                      alt: "A boat crossing a painted cityscape in Homekong",
                    }),
                    s.jsx("h3", { className: ol, children: "Homekong" }),
                    s.jsx("p", {
                      children:
                        "What have you seen in Hong Kong that took you straight back to where you grew up? Urmila brings Kerala’s snake boats and Hong Kong’s red-sailed junks into the same waters. A small exhibition opens a conversation about carrying two homes in one story.",
                    }),
                    s.jsx(ai, {
                      children:
                        "Readers identify two places they carry with them and the detail that connects them.",
                    }),
                  ],
                }),
              ],
            }),
            s.jsxs("p", {
              className: "mt-8",
              children: [
                "Both sessions can include an author Q&A and book signing. For a hands-on workshop, ",
                s.jsx("strong", { children: "Noticing the World Around You" }),
                " gives participants a first illustrated journal entry. Festival programmers can also book ",
                s.jsx("strong", { children: "Color-Coded Conversations" }),
                " to help strangers find common ground through personal stories.",
              ],
            }),
            s.jsxs("div", {
              className: "flex gap-6 flex-wrap mt-5",
              children: [
                s.jsx("a", {
                  className: St,
                  href: "/schools",
                  children: "Literacy Week and IB workshops →",
                }),
                s.jsx("a", {
                  className: St,
                  href: "/color-coded-conversations",
                  children: "Host a private conversation →",
                }),
              ],
            }),
          ],
        }),
      }),
      s.jsx(rl, { topic: "author" }),s.jsx("div",{className:"container pb-10",children:s.jsx("a",{className:kt,href:"/engagements#Literary",children:"See literary engagements →"})}),
    ],
  });
}
const Qu = [
  [
    "A powerful session on identity, intersectionality, and belonging that challenged conventional thinking about being a misfit in the workplace and created space for reflection, connection and psychological safety.",
    "Yogesh Gandhi",
    "Multicultural Inclusion Network, Vodafone Group",
  ],
  [O2, "Binu Balan", "Founder & Director, B.Connected"],
  [d0, "Joanna Hotung", "Director, Hotung Mills Education Foundation"],
  [f0, "Bill Chan", "Publisher, Harper’s BAZAAR Hong Kong"],
];
function m0() {
  const [focus,setFocus]=L.useState(0);
  const u = [
    "Together, we explored identity, intersectionality, and what it means to feel like a ‘misfit’ in the workplace — and how our lived experiences shape the way we show up at work.",
    "Rosa De Falco",
    Qu[0][2],
  ];
  const groups=[["All", [Qu[1],Qu[0],u,Qu[2],Qu[3]]],["Leadership",[Qu[1],Qu[0],u]],["Private events",[Qu[2],Qu[3]]]];
  return s.jsxs("section",{className:"voices","aria-label":"Testimonials",children:[
   s.jsxs("div",{className:"container",children:[
    s.jsxs("div",{className:"voices-head",children:[s.jsx("h2",{children:"Testimonials"}),s.jsx("div",{className:"voice-buttons",role:"group","aria-label":"Choose feedback",children:groups.map(([label],i)=>s.jsx("button",{type:"button","aria-pressed":i===focus,onClick:()=>setFocus(i),children:label},label))})]}),
    s.jsx("div",{className:"quote-grid","aria-live":"polite",children:groups[focus][1].map(([quote,name,role])=>{
      const parts=quote.split(/(?<=\.) (?=[A-Z])/);const idx=name==="Binu Balan"?2:name==="Bill Chan"||name==="Joanna Hotung"?1:0;
      return s.jsxs("figure",{className:"voice",children:[
      s.jsxs("figcaption",{children:[s.jsx("b",{children:name}),s.jsx("span",{children:role})]}),
      s.jsx("blockquote",{children:parts.map((v,i)=>s.jsx(i===idx?"strong":"span",{children:(i===0?"“":" ")+v+(i===parts.length-1?"”":"")},i))})]},name)
    })},focus)
   ]})
  ]})
}
const q2 = [
  [
    "/keynotes",
    "Corporate & Conferences",
    "Two keynotes, a storytelling workshop and a private client experience.",
    "tedx-stage-full-body_efe6e3c8.jpeg",
  ],
  [
    "/schools",
    "Schools",
    "Assemblies, Literacy Week, IB workshops and parent evenings.",
    "stamford.jpeg",
  ],
  [
    "/author",
    "Literary Festivals & Author Visits",
    "Author conversations, live art sessions and book signings.",
    "book-launch-community_7ad37e6b.jpeg",
  ],
];
function L2({ reelResources = false }) {
  return (
    u0(),
    s.jsxs(s.Fragment, {
      children: [
        s.jsx(mo, {}),
        s.jsxs("main", {
          children: [
            s.jsx(Wu, {}),
            s.jsx("p",{className:"credentials",children:["#1 Amazon bestselling author",s.jsx("span",{className:"divider",children:" · "}),s.jsx("span",{className:"byline",children:"Founder, Menon Advisory"})]}),
            s.jsx("section", {
              className: "container signature-line",
              "aria-label": "Urmila’s approach",
              children: s.jsx("p", {
                className:
                  "mx-auto text-center max-w-4xl text-2xl md:text-3xl leading-snug",
                style: { fontFamily: "var(--font-display)" },
                children:
                  "“In the age of AI, conformity is just another commodity.”",
              }),
            }),
            s.jsx(z2, {}),
            s.jsxs("section", {
              id: "programs",
              className: "container py-12 md:py-16",
              children: [
                s.jsx("div", {
                  className: "section-label mb-4",
                  children:
                    "Hong Kong · Keynote & TEDx speaker",
                }),
                s.jsx(SpeakerIntro, {}),
                s.jsxs("div",{className:"quick-paths",children:[
 s.jsx("a",{href:"/keynotes",children:"Keynotes & workshops →"}),
 s.jsx("a",{href:Wa.iwd,children:"International Women’s Day →"}),
 s.jsx("a",{href:"/speaker-reel#resources",children:"Speaker kit →"})]}),
              ],
            }),
            s.jsx("section", {
              id: "experiences",
              className: "bg-stone-100 py-12",
              children: s.jsxs("div", {
                className: "container grid gap-9 lg:grid-cols-2 items-center",
                children: [
                  s.jsx(_n, { kind: "bazaar" }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("div", {
                        className: "section-label mb-4",
                        children: "Private client events · Luxury brands",
                      }),
                      s.jsx("h2", {
                        className: "text-4xl lg:text-5xl",
                        children: s.jsx("a", { href: "/engagements/harpers-bazaar", children: "Color-Coded Conversations" }),
                      }),
                      s.jsx("p", {
                        className: "my-5",
                        children:
                          "An intimate experience for luxury brands and their private clients. Urmila weaves together colour, identity and storytelling, giving guests a way to connect beyond introductions. Each edition is tailored to your guests, your theme and the occasion.",
                      }),
                      s.jsx("a", {
                        className: "btn-red",
                        href: "/color-coded-conversations",
                        children: "Host a private edition",
                      }),
                      s.jsx("div", {
                        children: s.jsx("a", {
                          className: St + " mt-3",
                          href: "/engagements/harpers-bazaar",
                          children: "View the Harper’s BAZAAR engagement →",
                        }),
                      }),
                      s.jsx("div", {
                        children: s.jsx("a", {
                          className: St + " mt-3",
                          href: "https://www.harpersbazaar.com.hk/art-and-design/color-coded-conversation-urmila-menon",
                          children: "Read the Harper’s BAZAAR feature ↗",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            s.jsx(m0, {}),s.jsx(rl, { featured: !0 }),
            s.jsxs("section", {
              className: "container pb-10",
              "aria-label": "Programmes by audience",
              children: [
                "    ",
                s.jsx("div", {
                  className: "grid gap-7 md:grid-cols-3 mt-1",
                  children: q2.map(([o, u, c, f], h) =>
                    s.jsxs(
                      "a",
                      {
                        id: ["speaking", "schools", "book"][h],
                        className: "group block scroll-mt-28",
                        href: o,
                        children: [
                          s.jsx(Ee, {
                            className:
                              "w-full aspect-[5/4] object-cover mb-4 " +
                              (h === 1 ? "object-[50%_32%]" : ""),
                            loading: "lazy",
                            alt: [
                              "Urmila at TEDxHKUST",
                              "Urmila presenting to students",
                              "Readers at the Color Coded launch",
                            ][h],
                            src: "/media/" + f,
                          }),
                          s.jsxs("h2", {
                            className: "text-3xl group-hover:text-red-700",
                            children: [
                              u,
                              " ",
                              s.jsx("span", {
                                className: "text-red-700",
                                children: "→",
                              }),
                            ],
                          }),
                          s.jsx("p", { className: "mt-2", children: c }),
                        ],
                      },
                      o,
                    ),
                  ),
                }),
              ],
            }),
            s.jsx("div", { id: "media", children: s.jsx($u, {}) }),
            s.jsx("section", {
              id: "about",
              className:
                "scroll-mt-20 border-y border-stone-200 py-12 md:py-16",
              children: s.jsxs("div", {
                className:
                  "container grid gap-7 lg:gap-x-16 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr]",
                children: [
                  s.jsx("h2", {
                    className: sl + " lg:col-start-2 lg:self-end",
                    children: "About Urmila",
                  }),
                  s.jsx(Ee, {
                    className:
                      "aspect-[4/5] w-full max-w-md mx-auto object-cover object-top lg:row-start-1 lg:row-span-2 lg:self-center",
                    loading: "lazy",
                    src: "/media/urmila-headshot-red_19ae8444.jpeg",
                    alt: "Urmila Menon",
                  }),
                  s.jsxs("div", {
                    className: "space-y-5 leading-relaxed lg:col-start-2",
                    children: [
                      s.jsxs("p", {
                        className: "text-xl text-neutral-900",
                        children: [
                          "Urmila Menon is a Hong Kong–based keynote and TEDx speaker, founder of Menon Advisory and #1 Amazon bestselling author of ",
                          s.jsx("a", {
                            className: "underline underline-offset-4",
                            href: "/author",
                            children:
                              "Color Coded: Finding Ourselves and Our Stories",
                          }),
                          ".",
                        ],
                      }),
                      s.jsx("p", {
                        children:
                          "Put ten people in front of one of Urmila’s paintings and you might hear ten different interpretations. Put those same ten people in a meeting. How many of those perspectives will you hear?",
                      }),
                      s.jsx("p", {
                        children:
                          "The gap between what people see and what they feel free to say is where Urmila’s work with leaders begins. Drawing on more than a decade in corporate technology, education, professional training and the creative arts, she helps leaders build teams where people trust one another enough to challenge an idea before it becomes a decision.",
                      }),
                      s.jsx("p", {
                        children:
                          "Urmila believes that finding the words to tell your own story gives you a sense of agency. You get to decide what happens next. And the more stories we tell, the more room we make for others to belong.",
                      }),
                      s.jsxs("p", {
                        children: [
                          "She wrote ",
                          s.jsx("em", { children: "Color Coded" }),
                          " for the dreamers, for anyone who’s ever felt like a misfit and especially for women who refuse to shrink. The book grew into the ",
                          s.jsx("a", {
                            className: "underline underline-offset-4",
                            href: "/community",
                            children: "Color Coded Community",
                          }),
                          ", where women come together to be the authors of their own lives.",
                        ],
                      }),
                      s.jsxs("p", {
                        children: [
                          "Urmila brings these ideas to conference stages, leadership workshops, school visits and her ",
                          s.jsx("a", {
                            className: "underline underline-offset-4",
                            href: "/color-coded-conversations",
                            children: "signature Color-Coded Experiences",
                          }),
                          ".",
                        ],
                      }),
                      s.jsx("p", {
                        children:
                          "Every engagement begins with three questions. Who’s in the room? What might hold them back? What will they do differently tomorrow?",
                      }),
                      s.jsx("p", {
                        children:
                          "What Urmila loves most about this chapter of her life is that she finally gets to bring all the lives she’s lived into one room. Her hope is that everyone in it leaves feeling seen and heard.",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className:
                      "lg:col-span-2 flex flex-wrap items-center gap-x-8 gap-y-4",
                    children: [
                      s.jsx("div", {
                        children: s.jsx("a", {
                          href: "#contact",
                          className: "btn-red",
                          children: "Discuss your event →",
                        }),
                      }),
                      s.jsxs("div", {
                        className: "flex flex-wrap gap-x-6",
                        children: [
                          s.jsx("a", {
                            className: St,
                            href: "/community",
                            children: "Color Coded Community →",
                          }),
                          s.jsx("a", {
                            className: St,
                            href: "/insights",
                            children: "Read Urmila’s insights →",
                          }),
                          s.jsx("a", {
                            className: St,
                            href: "https://www.youtube.com/watch?v=FQirBtIUvD0",
                            children: "Listen on RTHK Brunch ↗",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
            reelResources && s.jsx(ReelResources, {}),
            s.jsx(Ps, {}),
          ],
        }),
        s.jsx(ho, {}),
      ],
    })
  );
}
function Y2() {
  const [o] = $s();
  L.useLayoutEffect(()=>syncPageHead(o),[o]);
  L.useEffect(() => {
    if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }, [o]);
}
function G2() {
  return (
    Y2(),
    s.jsxs(_b, {
      children: [
        s.jsx(_t, { path: "/", component: L2 }),
        s.jsx(_t, { path: "/speaker-reel", component: Ex }),
        s.jsx(_t, { path: "/engagements", component: bx }),
        s.jsx(_t, { path: "/media", component: Tx }),
        co.map((o) =>
          s.jsx(
            _t,
            { path: "/engagements/" + o.slug, children: s.jsx(Sx, { e: o }) },
            o.slug,
          ),
        ),
        ar.map((o) =>
          s.jsx(_t, { path: Wa[o.key], children: s.jsx(Nx, { s: o }) }, o.key),
        ),
        Ju.map((o) =>
          s.jsx(
            _t,
            { path: "/insights/" + o.id, children: s.jsx(Cx, { e: o }) },
            o.id,
          ),
        ),
        s.jsx(_t, { path: "/color-coded-conversations", component: D2 }),
        s.jsx(_t, { path: "/insights", component: Ax }),
        s.jsx(_t, { path: "/schools", component: H2 }),
        s.jsx(_t, { path: "/keynotes", component: R2 }),
        s.jsx(_t, { path: "/author", component: B2 }),
        s.jsx(_t, { path: "/community", component: C2 }),
        s.jsx(_t, { path: "/privacy", component: privacyNotice }),
        s.jsx(_t, { path: "/404", component: lp }),
        s.jsx(_t, { component: lp }),
      ],
    })
  );
}
function V2() {
  L.useEffect(enablePageLinks,[]);
  return s.jsxs(s2, { children: [s.jsx(Mx, {}), s.jsx(G2, {})] });
}
function X2() {
  return s.jsx(x2, {
    children: s.jsx(S2, { defaultTheme: "light", children: s.jsx(V2, {}) }),
  });
}
ub.createRoot(document.getElementById("root")).render(s.jsx(X2, {}));
nb();
