// Reorganized from the original local reference build; see source/README.md.

var { slice: tn, forEach: nn } = [];

function rn(e) {
  return (
    nn.call(tn.call(arguments, 1), (t) => {
      if (t) for (let n in t) e[n] === void 0 && (e[n] = t[n]);
    }),
    e
  );
}

function an(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}

function on(e) {
  return (
    typeof e == `string` &&
    /^[A-Za-z0-9_@.-]{1,128}$/.test(e) &&
    e.indexOf(`..`) < 0 &&
    [`__proto__`, `constructor`, `prototype`].indexOf(e) < 0
  );
}

var sn = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/;

var cn = (e, t, n = { path: `/` }) => {
  let r = n,
    i = `${e}=${encodeURIComponent(t)}`;
  if (r.maxAge > 0) {
    let e = +r.maxAge;
    if (Number.isNaN(e)) throw Error(`maxAge should be a Number`);
    i += `; Max-Age=${Math.floor(e)}`;
  }
  if (r.domain) {
    if (!sn.test(r.domain)) throw TypeError(`option domain is invalid`);
    i += `; Domain=${r.domain}`;
  }
  if (r.path) {
    if (!sn.test(r.path)) throw TypeError(`option path is invalid`);
    i += `; Path=${r.path}`;
  }
  if (r.expires) {
    if (typeof r.expires.toUTCString != `function`)
      throw TypeError(`option expires is invalid`);
    i += `; Expires=${r.expires.toUTCString()}`;
  }
  if (
    (r.httpOnly && (i += `; HttpOnly`),
    r.secure && (i += `; Secure`),
    r.sameSite)
  )
    switch (
      typeof r.sameSite == `string` ? r.sameSite.toLowerCase() : r.sameSite
    ) {
      case !0:
        i += `; SameSite=Strict`;
        break;
      case `lax`:
        i += `; SameSite=Lax`;
        break;
      case `strict`:
        i += `; SameSite=Strict`;
        break;
      case `none`:
        i += `; SameSite=None`;
        break;
      default:
        throw TypeError(`option sameSite is invalid`);
    }
  return (r.partitioned && (i += `; Partitioned`), i);
};

var ln = {
  create(e, t, n, r, i = { path: `/`, sameSite: `strict` }) {
    let a = { ...i };
    (n && (a.expires = new Date(Date.now() + n * 60 * 1e3)),
      r && (a.domain = r),
      (document.cookie = cn(e, t, a)));
  },
  read(e) {
    let t = `${e}=`,
      n = document.cookie.split(`;`);
    for (let e = 0; e < n.length; e++) {
      let r = n[e];
      for (; r.charAt(0) === ` `; ) r = r.substring(1, r.length);
      if (r.indexOf(t) === 0) return an(r.substring(t.length, r.length));
    }
    return null;
  },
  remove(e, t) {
    this.create(e, ``, -1, t);
  },
};

var un = {
  name: `cookie`,
  lookup({ lookupCookie: e }) {
    if (e && typeof document < `u`) return ln.read(e) || void 0;
  },
  cacheUserLanguage(
    e,
    { lookupCookie: t, cookieMinutes: n, cookieDomain: r, cookieOptions: i },
  ) {
    t && typeof document < `u` && ln.create(t, e, n, r, i);
  },
};

var dn = {
  name: `querystring`,
  lookup({ lookupQuerystring: e }) {
    let t;
    if (typeof window < `u`) {
      let { search: n } = window.location;
      !window.location.search &&
        window.location.hash?.indexOf(`?`) > -1 &&
        (n = window.location.hash.substring(window.location.hash.indexOf(`?`)));
      let r = n.substring(1).split(`&`);
      for (let n = 0; n < r.length; n++) {
        let i = r[n].indexOf(`=`);
        i > 0 && r[n].substring(0, i) === e && (t = an(r[n].substring(i + 1)));
      }
    }
    return t;
  },
};

var fn = {
  name: `hash`,
  lookup({ lookupHash: e, lookupFromHashIndex: t }) {
    let n;
    if (typeof window < `u`) {
      let { hash: r } = window.location;
      if (r && r.length > 2) {
        let i = r.substring(1);
        if (e) {
          let t = i.split(`&`);
          for (let r = 0; r < t.length; r++) {
            let i = t[r].indexOf(`=`);
            i > 0 &&
              t[r].substring(0, i) === e &&
              (n = an(t[r].substring(i + 1)));
          }
        }
        if (n) return n;
        if (!n && t > -1) {
          let e = r.split(`?`, 1)[0].match(/\/([a-zA-Z][a-zA-Z0-9-]*)?/g);
          return Array.isArray(e)
            ? e[typeof t == `number` ? t : 0]?.replace(`/`, ``)
            : void 0;
        }
      }
    }
    return n;
  },
};

var pn = null;

var mn = () => {
  if (pn !== null) return pn;
  try {
    if (!(pn = typeof window < `u` && window.localStorage !== null)) return !1;
    let e = `i18next.translate.boo`;
    (window.localStorage.setItem(e, `foo`), window.localStorage.removeItem(e));
  } catch {
    pn = !1;
  }
  return pn;
};

var hn = {
  name: `localStorage`,
  lookup({ lookupLocalStorage: e }) {
    if (e && mn()) return window.localStorage.getItem(e) || void 0;
  },
  cacheUserLanguage(e, { lookupLocalStorage: t }) {
    t && mn() && window.localStorage.setItem(t, e);
  },
};

var gn = null;

var _n = () => {
  if (gn !== null) return gn;
  try {
    if (!(gn = typeof window < `u` && window.sessionStorage !== null))
      return !1;
    let e = `i18next.translate.boo`;
    (window.sessionStorage.setItem(e, `foo`),
      window.sessionStorage.removeItem(e));
  } catch {
    gn = !1;
  }
  return gn;
};

var er = {
  name: `sessionStorage`,
  lookup({ lookupSessionStorage: e }) {
    if (e && _n()) return window.sessionStorage.getItem(e) || void 0;
  },
  cacheUserLanguage(e, { lookupSessionStorage: t }) {
    t && _n() && window.sessionStorage.setItem(t, e);
  },
};

var tr = {
  name: `navigator`,
  lookup(e) {
    let t = [];
    if (typeof navigator < `u`) {
      let { languages: e, userLanguage: n, language: r } = navigator;
      if (e) for (let n = 0; n < e.length; n++) t.push(e[n]);
      (n && t.push(n), r && t.push(r));
    }
    return t.length > 0 ? t : void 0;
  },
};

var nr = {
  name: `htmlTag`,
  lookup({ htmlTag: e }) {
    let t,
      n = e || (typeof document < `u` ? document.documentElement : null);
    return (
      n && typeof n.getAttribute == `function` && (t = n.getAttribute(`lang`)),
      t
    );
  },
};

var rr = {
  name: `path`,
  lookup({ lookupFromPathIndex: e }) {
    if (typeof window > `u`) return;
    let t = window.location.pathname.match(/\/([a-zA-Z][a-zA-Z0-9-]*)?/g);
    if (Array.isArray(t))
      return t[typeof e == `number` ? e : 0]?.replace(`/`, ``);
  },
};

var ir = {
  name: `subdomain`,
  lookup({ lookupFromSubdomainIndex: e }) {
    let t = typeof e == `number` ? e : 0,
      n =
        typeof window < `u` &&
        window.location?.hostname?.split(`.`).slice(t).join(`.`),
      r =
        n &&
        n.match(
          /^(\w{2,5}(?:-(?:[a-z]{4}|[a-z]{2}|\d{3}))*)\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i,
        );
    if (r) return r[1];
  },
};

var ar = !1;

try {
  (document.cookie, (ar = !0));
} catch {}

var or = [
  `querystring`,
  `cookie`,
  `localStorage`,
  `sessionStorage`,
  `navigator`,
  `htmlTag`,
];

ar || or.splice(1, 1);

var sr = () => ({
  order: or,
  lookupQuerystring: `lng`,
  lookupCookie: `i18next`,
  lookupLocalStorage: `i18nextLng`,
  lookupSessionStorage: `i18nextLng`,
  caches: [`localStorage`],
  excludeCacheFor: [`cimode`],
  convertDetectedLanguage: (e) => e,
});

var cr = class {
  constructor(e, t = {}) {
    ((this.type = `languageDetector`), (this.detectors = {}), this.init(e, t));
  }
  init(e = { languageUtils: {} }, t = {}, n = {}) {
    ((this.services = e),
      (this.options = rn(t, this.options || {}, sr())),
      typeof this.options.convertDetectedLanguage == `string` &&
        this.options.convertDetectedLanguage.indexOf(`15897`) > -1 &&
        (this.options.convertDetectedLanguage = (e) => e.replace(`-`, `_`)),
      this.options.lookupFromUrlIndex &&
        (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex),
      (this.i18nOptions = n),
      this.addDetector(un),
      this.addDetector(dn),
      this.addDetector(hn),
      this.addDetector(er),
      this.addDetector(tr),
      this.addDetector(nr),
      this.addDetector(rr),
      this.addDetector(ir),
      this.addDetector(fn));
  }
  addDetector(e) {
    return ((this.detectors[e.name] = e), this);
  }
  detect(e = this.options.order) {
    let t = [];
    return (
      e.forEach((e) => {
        if (this.detectors[e]) {
          let n = this.detectors[e].lookup(this.options);
          (n && typeof n == `string` && (n = [n]), n && (t = t.concat(n)));
        }
      }),
      (t = t
        .filter((e) => on(e))
        .map((e) => this.options.convertDetectedLanguage(e))),
      this.services &&
      this.services.languageUtils &&
      this.services.languageUtils.getBestMatchFromCodes
        ? t
        : t.length > 0
          ? t[0]
          : null
    );
  }
  cacheUserLanguage(e, t = this.options.caches) {
    t &&
      ((this.options.excludeCacheFor &&
        this.options.excludeCacheFor.indexOf(e) > -1) ||
        t.forEach((t) => {
          this.detectors[t] &&
            this.detectors[t].cacheUserLanguage(e, this.options);
        }));
  }
};

cr.type = `languageDetector`;

export { cr as LanguageDetector };
