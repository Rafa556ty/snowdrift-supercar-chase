import {
    $ as e,
    A as t,
    An as n,
    B as r,
    C as i,
    D as a,
    Dn as o,
    Dt as s,
    E as c,
    Ft as l,
    G as u,
    Gn as d,
    Gt as f,
    H as p,
    Hn as m,
    J as h,
    K as g,
    Kn as _,
    Ln as v,
    M as y,
    Mn as b,
    Mt as x,
    N as S,
    Nt as C,
    O as w,
    On as T,
    on as Lambert,
    Ot as E,
    Pt as D,
    Q as ee,
    Rn as te,
    Rt as O,
    S as k,
    St as ne,
    T as re,
    Tt as ie,
    U as ae,
    V as oe,
    W as se,
    Wn as ce,
    X as le,
    Y as ue,
    Z as de,
    _ as fe,
    _n as pe,
    _t as me,
    a as he,
    an as A,
    at as ge,
    b as _e,
    bn as ve,
    bt as j,
    c as ye,
    cn as M,
    d as N,
    et as be,
    f as xe,
    ft as P,
    g as Se,
    gn as Ce,
    gt as F,
    h as we,
    ht as Te,
    i as Ee,
    in as I,
    it as De,
    j as Oe,
    jn as ke,
    jt as Ae,
    k as je,
    kn as L,
    kt as Me,
    l as Ne,
    m as Pe,
    mn as Fe,
    mt as Ie,
    n as Le,
    nt as Re,
    o as ze,
    ot as Be,
    pt as R,
    q as Ve,
    qt as He,
    r as Ue,
    rn as z,
    rt as We,
    s as Ge,
    st as Ke,
    t as qe,
    tt as Je,
    u as Ye,
    v as Xe,
    vn as B,
    vt as Ze,
    w as Qe,
    wn as V,
    wt as H,
    x as $e,
    y as et,
    yn as U,
    yt as tt,
    z as nt,
    zn as rt
} from "./index-v6.js";
import {
    applyCarCustom as it
} from "./car-paint-v6.js";
import { Winter, snowify, drawSnowGround, paintRoadSnow } from "./winter-v1.js";
import {
    fetchGlb as at,
    i as ot,
    loadCar as st,
    n as ct,
    parseGlb as lt,
    r as ut,
    t as dt,
    trimChironForTrack as ft
} from "./models3d-v6.js";
var pt = 4.6,
    mt = 2.9,
    ht = 1.5,
    gt = .35,
    _t = 3.6,
    vt = -40,
    yt = 26,
    bt = 13,
    xt = 1.4,
    W = {
        inner: u + .3,
        outer: 9.2
    },
    St = {
        inner: u - .3,
        outer: -23
    };

function Ct(e, t, n, r = !0) {
    let i = document.createElement(`canvas`);
    i.width = e, i.height = t;
    let a = i.getContext(`2d`);
    if (!a) throw Error(`Canvas context unavailable`);
    n(a);
    let o = new F(i);
    return r && (o.colorSpace = L), o.wrapS = o.wrapT = T, o.anisotropy = 8, o
}
var wt = e => {
    let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
    return t - Math.floor(t)
};

function Tt(e, t, n, r, i) {
    for (let a = 0; a < r; a++) {
        e.fillStyle = i[a % i.length] ?? `#888`;
        let r = 1 + wt(a * 3.3) * 2;
        e.fillRect(wt(a) * t, wt(a * 1.7) * n, r, r)
    }
}

function Et(e, t, n, r, i) {
    let a = Math.abs(t - e) / 2,
        o = (e + t) / 2,
        s = (a * a + r * r) / (2 * r),
        c = n + r - s,
        l = Math.atan2(n - c, e - o),
        u = Math.atan2(n - c, t - o),
        d = [];
    for (let e = 0; e <= i; e++) {
        let t = l + (u - l) * e / i;
        d.push([o + s * Math.cos(t), c + s * Math.sin(t)])
    }
    return d
}

function Dt(e, t) {
    let n = Math.abs(e.outer - e.inner) / 2,
        r = (e.outer + e.inner) / 2,
        i = (n * n + mt * mt) / (2 * mt);
    return 7.5 - i + Math.sqrt(Math.max(0, i * i - (t - r) ** 2))
}

function Ot(e, t, n, r) {
    let i = e.length,
        a = [],
        o = [],
        s = [],
        c = [0];
    for (let t = 1; t < i; t++) {
        let n = e[t - 1],
            r = e[t];
        c.push((c[t - 1] ?? 0) + Math.hypot(r[0] - n[0], r[1] - n[1]))
    }
    for (let s of [0, 1])
        for (let l = 0; l < i; l++) {
            let i = e[l];
            a.push(i[0], i[1], -s * t), o.push((c[l] ?? 0) / n, s * t / r)
        }
    for (let e = 0; e < i - 1; e++) s.push(e, i + e, e + 1, e + 1, i + e, i + e + 1);
    let l = new Te;
    return l.setAttribute(`position`, new Ae(a, 3)), l.setAttribute(`uv`, new Ae(o, 2)), l.setIndex(s), l.computeVertexNormals(), l
}

function kt(e, t = 512, n = 192) {
    return Ct(t, n, r => e(r, t, n))
}

function At(e, t, n) {
    let r = new O(e, t, Math.max(1, n.length));
    return n.forEach((e, t) => r.setMatrixAt(t, e)), r.count = n.length, r.instanceMatrix.needsUpdate = !0, r.frustumCulled = !1, r
}
var jt = (e, t, n, r = 0) => new z().compose(new _(e, t, n), new V().setFromAxisAngle(new _(0, 1, 0), r), new _(1, 1, 1));

function Mt(e) {
    return [
        [e.outer, -.3],
        [e.outer, pt], ...Et(e.outer, e.inner, pt, mt, 24), [e.inner, -.3]
    ]
}

function Nt(e, t) {
    let n = new b;
    n.moveTo(vt, -.6), n.lineTo(yt, -.6), n.lineTo(yt, bt), n.lineTo(vt, bt), n.closePath();
    for (let e of [W, St]) {
        let t = Mt(e),
            r = new Ce;
        t.forEach(([e, t], n) => n ? r.lineTo(e, t) : r.moveTo(e, t)), r.closePath(), n.holes.push(r)
    }
    let r = new Me(n, {
            depth: xt,
            bevelEnabled: !1,
            curveSegments: 4
        }),
        i = r.attributes.uv;
    for (let e = 0; e < i.count; e++) i.setXY(e, i.getX(e) / 5, i.getY(e) / 5);
    let a = new C;
    for (let [n, i] of [
            [0, 1],
            [-e - xt, -1]
        ]) {
        let e = new I(r, t.facade);
        e.position.z = n, e.receiveShadow = !0;
        let o = new I(new R(67.2, .9, 2.4), t.cornice);
        o.position.set(-7, 13.45, n + xt / 2);
        for (let e of [-39.1, 25.1, u]) {
            let r = new I(new R(e === -7.85 ? .6 : 1.8, bt, .6), t.cornice);
            r.position.set(e, bt / 2, i > 0 ? n + xt + .3 : n - .3), a.add(r)
        }
        a.add(e, o);
        for (let e of [W, St]) {
            let r = Mt(e).map(([e, t]) => new _(e, Math.max(.02, t), 0)),
                o = new me(r, !1, `catmullrom`, .05),
                s = new I(new ce(o, 80, .07, 5, !1), t.frame);
            s.position.z = i > 0 ? n + xt + .05 : n - .05, a.add(s)
        }
    }
    let o = (W.inner + W.outer) / 2,
        s = new I(new U(10.5, 2.6), t.header);
    return s.position.set(o, 10.1, 1.48), a.add(s), a
}

function Pt(e, t, n, r) {
    let i = [];
    for (let a = e; a <= t + 1e-6; a += n) r.some(e => Math.abs(e - a) < n * .35) || i.push(a);
    return i.push(...r.filter(n => n > e && n < t)), i.sort((e, t) => e - t)
}
var Ft = e => {
    let t = Math.max(0, Math.min(1, e));
    return t * t * (3 - 2 * t)
};

function It(e) {
    let t = St.outer - 1,
        n = W.outer + 1.8,
        r = Pt(-277, 263, 5, [vt, yt, t, n]),
        i = [0, xt, 4, 8, 13, 19, 27, 37, 49, 63, 79, 97, 116, 135],
        a = [],
        o = Math.max(8, Math.round(e / 11.5));
    for (let t = 1; t < o; t++) a.push(-(e * t) / o);
    let s = [...i.map(t => -e - t).reverse(), ...a.reverse(), ...i];
    s.sort((e, t) => e - t);
    let c = new j(5073456),
        l = new j(3426346),
        u = new j(8091243),
        d = new j,
        f = [],
        p = [],
        m = 0;
    for (let i of s)
        for (let a of r) {
            let r = Math.abs(a - -7),
                o = i <= 0 && i >= -e,
                s = o ? Math.min(-i, i + e) : 0,
                h = i > 0 ? i : i < -e ? -e - i : 0,
                g = 34 + 22 * Math.sin(i * .0062 + 1.1) + 9 * Math.sin(i * .021 + a * .013),
                _ = 1 - Math.exp(-Math.max(0, r - 32.5) / 42),
                v = (wt(m * .37) - .5) * 2.2,
                y = 14.5 + g * .75 * _,
                b;
            if (o) b = 13.6 + Math.min(s * .55, g * .65) + g * .75 * _ + v * Math.min(1, s / 10);
            else {
                let e = Ft((a < t ? t - a : a > n ? a - n : 0) / 20),
                    r = y * Math.exp(-h / 32) - h * .05 + v * .5 * e;
                b = Math.max(-1.5, -1.5 + (r + 1.5) * e)
            }
            let x = Math.min(1, Math.max(0, (270 - r) / 60));
            b = -2 + (b + 2) * x, f.push(a, b, i);
            let S = Math.min(1, Math.abs(b - bt) / 45);
            d.copy(c).lerp(l, wt(m * 3.1) * .6).lerp(u, S * .55 + (wt(m * 7.3) > .86 ? .35 : 0)), p.push(d.r, d.g, d.b), m++
        }
    let h = r.length,
        g = [];
    for (let t = 0; t < s.length - 1; t++) {
        let n = s[t],
            i = s[t + 1],
            a = n >= 0 && n < xt || i <= -e && i > -e - xt;
        for (let e = 0; e < h - 1; e++) {
            if (a && r[e] >= -40.000001 && r[e + 1] <= 26.000001) continue;
            let n = t * h + e,
                i = n + 1,
                o = n + h,
                s = o + 1;
            g.push(n, o, i, i, o, s)
        }
    }
    let _ = new Te;
    _.setAttribute(`position`, new Ae(f, 3)), _.setAttribute(`color`, new Ae(p, 3)), _.setIndex(g), _.computeVertexNormals();
    let v = new I(_, new M({
        vertexColors: !0,
        roughness: 1,
        flatShading: !0,
        side: 2
    }));
    return v.receiveShadow = !0, v
}

function Lt(e, t = {}) {
    let n = !!t.low,
        r = new C;
    r.name = `twin-tunnel`;
    let i = Ct(512, 512, e => {
            e.fillStyle = `#8f969c`, e.fillRect(0, 0, 512, 512);
            for (let t = 0; t < 8; t++)
                for (let n = 0; n < 4; n++) {
                    let r = 226 + Math.floor(wt(n * 9 + t * 17) * 16);
                    e.fillStyle = `rgb(${r},${r+2},${r+4})`, e.fillRect(n * 128 + 3, t * 64 + 3, 122, 58)
                }
            let t = e.createLinearGradient(0, 0, 512, 0);
            t.addColorStop(0, `rgba(40,34,28,0.35)`), t.addColorStop(.22, `rgba(40,34,28,0)`), e.fillStyle = t, e.fillRect(0, 0, 512, 512)
        }),
        a = Ct(256, 256, e => {
            e.fillStyle = `#5a5e64`, e.fillRect(0, 0, 256, 256), Tt(e, 256, 256, 2600, [`#52565c`, `#666a70`, `#4a4e54`]), e.fillStyle = `rgba(15,16,18,0.7)`, e.fillRect(0, 0, 256, 3), e.fillRect(0, 0, 3, 256)
        }),
        o = Ct(256, 256, e => {
            e.fillStyle = `#b9b5ad`, e.fillRect(0, 0, 256, 256), Tt(e, 256, 256, 5e3, [`#c4c0b8`, `#a9a59d`, `#b0aca4`, `#9d9991`]), e.fillStyle = `rgba(60,55,50,0.35)`, e.fillRect(0, 0, 256, 2), e.fillRect(0, 0, 2, 256)
        }),
        s = Ct(256, 256, e => {
            e.fillStyle = `#c9c5bd`, e.fillRect(0, 0, 256, 256), e.save(), e.beginPath(), e.rect(0, 196, 256, 60), e.clip();
            for (let t = -8; t < 16; t++) e.fillStyle = t % 2 ? `#141414` : `#f2c21b`, e.beginPath(), e.moveTo(t * 32, 256), e.lineTo(t * 32 + 32, 256), e.lineTo(t * 32 + 96, 196), e.lineTo(t * 32 + 64, 196), e.fill();
            e.restore()
        }),
        c = new M({
            map: i,
            roughness: .28,
            metalness: .05,
            emissive: 16777215,
            emissiveMap: i,
            emissiveIntensity: .14,
            side: 2
        }),
        l = new M({
            map: a,
            roughness: .85,
            side: 2,
            emissive: 16777215,
            emissiveMap: a,
            emissiveIntensity: .12
        }),
        d = new M({
            map: o,
            roughness: .9,
            side: 2
        }),
        f = new M({
            map: s,
            roughness: .8,
            emissive: 16777215,
            emissiveMap: s,
            emissiveIntensity: .08
        }),
        p = new A({
            color: 16773590,
            toneMapped: !1
        }),
        m = new A({
            color: 3816516
        }),
        h = new A({
            color: 16753178,
            toneMapped: !1
        }),
        v = new M({
            color: 10133670,
            metalness: .8,
            roughness: .35
        }),
        y = new A({
            color: 789775
        }),
        b = new M({
            color: 1382170,
            roughness: .6
        }),
        x = kt((e, t, n) => {
            e.fillStyle = `#0e8a45`, e.fillRect(0, 0, t, n), e.strokeStyle = `#e9fff2`, e.lineWidth = 8, e.strokeRect(10, 10, t - 20, n - 20), e.fillStyle = `#f4fff8`, e.font = `bold 54px Arial, sans-serif`, e.textBaseline = `middle`, e.fillText(`SAÍDA DE`, 140, 66), e.fillText(`EMERGÊNCIA`, 140, 128), e.beginPath(), e.arc(74, 52, 16, 0, Math.PI * 2), e.fill(), e.lineWidth = 14, e.lineCap = `round`, e.strokeStyle = `#f4fff8`, e.beginPath(), e.moveTo(70, 74), e.lineTo(60, 120), e.lineTo(36, 150), e.moveTo(60, 120), e.lineTo(92, 146), e.moveTo(68, 86), e.lineTo(102, 98), e.moveTo(68, 86), e.lineTo(40, 104), e.stroke()
        }),
        S = kt((e, t, n) => {
            e.fillStyle = `#f07b12`, e.fillRect(0, 0, t, n), e.fillStyle = `#fff`, e.font = `bold 120px Arial, sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`SOS`, t / 2, n / 2 + 6)
        }, 256, 192),
        w = kt((e, t, n) => {
            e.fillStyle = `#050607`, e.fillRect(0, 0, t, n), e.fillStyle = `#3dff7a`, e.beginPath(), e.moveTo(t / 2 - 34, 40), e.lineTo(t / 2 + 34, 40), e.lineTo(t / 2 + 34, 130), e.lineTo(t / 2 + 80, 130), e.lineTo(t / 2, 220), e.lineTo(t / 2 - 80, 130), e.lineTo(t / 2 - 34, 130), e.closePath(), e.fill()
        }, 256, 256),
        T = kt((t, n, r) => {
            t.fillStyle = `#0d3b78`, t.fillRect(0, 0, n, r), t.strokeStyle = `#ffffff`, t.lineWidth = 10, t.strokeRect(14, 14, n - 28, r - 28), t.fillStyle = `#ffffff`, t.textAlign = `center`, t.textBaseline = `middle`, t.font = `bold 112px Arial, sans-serif`, t.fillText(`TÚNEL DA SERRA`, n / 2, 108), t.font = `bold 66px Arial, sans-serif`, t.fillText(`EXTENSÃO ${e.toLocaleString(`pt-BR`)} m  ·  ACENDA OS FARÓIS`, n / 2, 200)
        }, 1024, 256),
        E = e => new A({
            map: e,
            toneMapped: !1
        }),
        D = [],
        ee = [],
        te = [],
        O = [],
        k = [],
        ne = [],
        re = [],
        ie = n ? 8 : 5;
    for (let t of [W, St]) {
        let n = Math.sign(t.outer - t.inner),
            i = (t.inner + t.outer) / 2,
            a = t.outer - n * ht;
        r.add(new I(Ot([
            [a, 0],
            [a, gt],
            [t.outer, gt]
        ], e, 3, 3), d), new I(Ot([
            [t.outer, gt],
            [t.outer, _t]
        ], e, 3.25, 2), c), new I(Ot([
            [t.outer, _t],
            [t.outer, pt], ...Et(t.outer, t.inner, pt, mt, 28)
        ], e, 4, 4), l));
        let o = new I(new R(.06, .07, e), m);
        o.position.set(t.outer - n * .04, _t, -e / 2), r.add(o);
        for (let n of [-3, 3]) {
            let r = i + n,
                a = Dt(t, r) - .06;
            for (let t = 2.5; t < e; t += ie) D.push(jt(r, a, -t))
        }
        for (let t = 6; t < e; t += 12) ee.push(jt(a - n * .03, .2, -t));
        for (let n = 140; n < e - 60; n += 170)
            for (let e of [-2.4, 2.4]) te.push(jt(i + e, Dt(t, i + e) - 1, -n));
        for (let r = 75; r < e; r += 150) {
            let e = n > 0 ? -Math.PI / 2 : Math.PI / 2;
            O.push(jt(t.outer - n * .03, 2.55, -r, e)), k.push(jt(t.outer - n * .03, 1.6, -r - 3.5, e))
        }
        let s = t === W ? [-ae, 0, ae] : [g - ae, g, g + ae];
        for (let n = 30; n < e; n += 220)
            for (let e of s)(t === W ? ne : re).push(jt(e, Dt(t, e) - 1.15, -n, t === W ? 0 : Math.PI))
    }
    r.add(At(new R(.34, .06, 3), p, D)), r.add(At(new R(.04, .12, .12), h, ee));
    let oe = new H(.55, .55, 3.1, n ? 10 : 18, 1, !1).rotateX(Math.PI / 2);
    r.add(At(oe, [v, y, y], te)), r.add(At(new U(1.7, .64), E(x), O)), r.add(At(new U(.8, .6), E(S), k));
    let se = new R(.95, .95, .22),
        ce = [b, b, b, b, E(w), b];
    r.add(At(se, ce, [...ne, ...re]));
    let le = new I(new R(.6, .6, e), d);
    le.position.set(u, 4.3, -e / 2), r.add(le);
    let ue = [];
    for (let t = 4; t < e; t += 12) {
        let e = new z().compose(new _(u, 3.9999999999999996 / 2, -t), new V, new _(1, 1, 1));
        ue.push(e)
    }
    r.add(At(new R(.62, 3.9999999999999996, .9), f, ue));
    let de = Ct(256, 256, e => {
        e.fillStyle = `#a9a49a`, e.fillRect(0, 0, 256, 256), Tt(e, 256, 256, 6e3, [`#b3aea4`, `#9c978d`, `#a39e94`, `#8f8a80`]), e.fillStyle = `rgba(50,45,40,0.45)`;
        for (let t = 0; t < 256; t += 64) e.fillRect(0, t, 256, 3);
        for (let t = 0; t < 256; t += 64)
            for (let n = t / 64 % 2 ? 64 : 0; n < 256; n += 128) e.fillRect(n, t, 3, 64)
    });
    return r.add(Nt(e, {
        facade: new M({
            map: de,
            roughness: .9
        }),
        cornice: new M({
            color: 5593181,
            roughness: .7,
            metalness: .2
        }),
        frame: new A({
            color: 16769704,
            toneMapped: !1
        }),
        header: E(T)
    })), r.add(It(e)), r
}

function Rt(e, t = !1) {
    let n = e[0].index !== null,
        r = new Set(Object.keys(e[0].attributes)),
        i = new Set(Object.keys(e[0].morphAttributes)),
        a = {},
        o = {},
        s = e[0].morphTargetsRelative,
        c = new Te,
        l = 0;
    for (let u = 0; u < e.length; ++u) {
        let d = e[u],
            f = 0;
        if (n !== (d.index !== null)) return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` + u + `. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`), null;
        for (let e in d.attributes) {
            if (!r.has(e)) return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` + u + `. All geometries must have compatible attributes; make sure "` + e + `" attribute exists among all geometries, or in none of them.`), null;
            a[e] === void 0 && (a[e] = []), a[e].push(d.attributes[e]), f++
        }
        if (f !== r.size) return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` + u + `. Make sure all geometries have the same number of attributes.`), null;
        if (s !== d.morphTargetsRelative) return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` + u + `. .morphTargetsRelative must be consistent throughout all geometries.`), null;
        for (let e in d.morphAttributes) {
            if (!i.has(e)) return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` + u + `.  .morphAttributes must be consistent throughout all geometries.`), null;
            o[e] === void 0 && (o[e] = []), o[e].push(d.morphAttributes[e])
        }
        if (t) {
            let e;
            if (n) e = d.index.count;
            else if (d.attributes.position !== void 0) e = d.attributes.position.count;
            else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` + u + `. The geometry must have either an index or a position attribute`), null;
            c.addGroup(l, e, u), l += e
        }
    }
    if (n) {
        let t = 0,
            n = [];
        for (let r = 0; r < e.length; ++r) {
            let i = e[r].index;
            for (let e = 0; e < i.count; ++e) n.push(i.getX(e) + t);
            t += e[r].attributes.position.count
        }
        c.setIndex(n)
    }
    for (let e in a) {
        let t = zt(a[e]);
        if (!t) return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` + e + ` attribute.`), null;
        c.setAttribute(e, t)
    }
    for (let e in o) {
        let t = o[e][0].length;
        if (t !== 0) {
            c.morphAttributes = c.morphAttributes || {}, c.morphAttributes[e] = [];
            for (let n = 0; n < t; ++n) {
                let t = [];
                for (let r = 0; r < o[e].length; ++r) t.push(o[e][r][n]);
                let r = zt(t);
                if (!r) return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` + e + ` morphAttribute.`), null;
                c.morphAttributes[e].push(r)
            }
        }
    }
    return c
}

function zt(e) {
    let t, n, r, i = -1,
        a = 0;
    for (let o = 0; o < e.length; ++o) {
        let s = e[o];
        if (t === void 0 && (t = s.array.constructor), t !== s.array.constructor) return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`), null;
        if (n === void 0 && (n = s.itemSize), n !== s.itemSize) return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`), null;
        if (r === void 0 && (r = s.normalized), r !== s.normalized) return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`), null;
        if (i === -1 && (i = s.gpuType), i !== s.gpuType) return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`), null;
        a += s.count * n
    }
    let o = new t(a),
        s = new Ie(o, n, r),
        c = 0;
    for (let t = 0; t < e.length; ++t) {
        let r = e[t];
        if (r.isInterleavedBufferAttribute) {
            let e = c / n;
            for (let t = 0, i = r.count; t < i; t++)
                for (let i = 0; i < n; i++) {
                    let n = r.getComponent(t, i);
                    s.setComponent(t + e, i, n)
                }
        } else o.set(r.array, c);
        c += r.count * n
    }
    return i !== void 0 && (s.gpuType = i), s
}

function Bt(e, t = 1e-4) {
    t = Math.max(t, 2 ** -52);
    let n = {},
        r = e.getIndex(),
        i = e.getAttribute(`position`),
        a = r ? r.count : i.count,
        o = 0,
        s = Object.keys(e.attributes),
        c = {},
        l = {},
        u = [],
        d = [`getX`, `getY`, `getZ`, `getW`],
        f = [`setX`, `setY`, `setZ`, `setW`];
    for (let t = 0, n = s.length; t < n; t++) {
        let n = s[t],
            r = e.attributes[n];
        c[n] = new r.constructor(new r.array.constructor(r.count * r.itemSize), r.itemSize, r.normalized);
        let i = e.morphAttributes[n];
        i && (l[n] || (l[n] = []), i.forEach((e, t) => {
            let r = new e.array.constructor(e.count * e.itemSize);
            l[n][t] = new e.constructor(r, e.itemSize, e.normalized)
        }))
    }
    let p = t * .5,
        m = 10 ** Math.log10(1 / t),
        h = p * m;
    for (let t = 0; t < a; t++) {
        let i = r ? r.getX(t) : t,
            a = ``;
        for (let t = 0, n = s.length; t < n; t++) {
            let n = s[t],
                r = e.getAttribute(n),
                o = r.itemSize;
            for (let e = 0; e < o; e++) a += `${Math.trunc(r[d[e]](i)*m+h)},`
        }
        if (a in n) u.push(n[a]);
        else {
            for (let t = 0, n = s.length; t < n; t++) {
                let n = s[t],
                    r = e.getAttribute(n),
                    a = e.morphAttributes[n],
                    u = r.itemSize,
                    p = c[n],
                    m = l[n];
                for (let e = 0; e < u; e++) {
                    let t = d[e],
                        n = f[e];
                    if (p[n](o, r[t](i)), a)
                        for (let e = 0, r = a.length; e < r; e++) m[e][n](o, a[e][t](i))
                }
            }
            n[a] = o, u.push(o), o++
        }
    }
    let g = e.clone();
    for (let t in e.attributes) {
        let e = c[t];
        if (g.setAttribute(t, new e.constructor(e.array.slice(0, o * e.itemSize), e.itemSize, e.normalized)), t in l)
            for (let e = 0; e < l[t].length; e++) {
                let n = l[t][e];
                g.morphAttributes[t][e] = new n.constructor(n.array.slice(0, o * n.itemSize), n.itemSize, n.normalized)
            }
    }
    return g.setIndex(u), g
}
var Vt = {
    chiron: /^ChironMI_(Light1|Glass_Light1)$/,
    "chiron-ss300": /^(CSR2_Light|headlight|Park_light)$/
};

function Ht(e, t, n) {
    return n ? .55 : e ? t ? .2 : .4 : .12
}
var Ut = null,
    Wt = null;

function Gt(e, t, n) {
    let r = document.createElement(`canvas`);
    r.width = e, r.height = t;
    let i = r.getContext(`2d`);
    if (!i) throw Error(`Canvas context unavailable`);
    n(i);
    let a = new F(r);
    return a.colorSpace = L, a
}

function Kt(e, t, n, r, i, a) {
    e.beginPath(), e.moveTo(t + a, n), e.arcTo(t + r, n, t + r, n + i, a), e.arcTo(t + r, n + i, t, n + i, a), e.arcTo(t, n + i, t, n, a), e.arcTo(t, n, t + r, n, a), e.closePath()
}

function qt() {
    return Ut ??= Gt(128, 96, e => {
        e.clearRect(0, 0, 128, 96), Kt(e, 6, 8, 116, 80, 20), e.fillStyle = `rgba(22,26,32,0.95)`, e.fill();
        let t = e.createRadialGradient(64, 48, 4, 64, 48, 56);
        t.addColorStop(0, `#ffffff`), t.addColorStop(.55, `#f4f9ff`), t.addColorStop(1, `#bcd8ff`), Kt(e, 16, 18, 96, 60, 13), e.fillStyle = t, e.fill(), e.strokeStyle = `rgba(150,180,215,0.65)`, e.lineWidth = 3, Kt(e, 22, 24, 84, 48, 10), e.stroke()
    })
}

function Jt() {
    return Wt ??= Gt(64, 64, e => {
        let t = e.createRadialGradient(32, 32, 0, 32, 32, 32);
        t.addColorStop(0, `rgba(255,255,255,0.9)`), t.addColorStop(.3, `rgba(225,238,255,0.35)`), t.addColorStop(1, `rgba(200,220,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 64, 64)
    })
}

function Yt(e, t) {
    e.updateMatrixWorld(!0);
    let n = new z().copy(e.matrixWorld).invert(),
        r = new P;
    e.traverse(e => {
        let t = e;
        t.isMesh && !t.isInstancedMesh && t.material?.type?.startsWith(`MeshStandard`) && r.union(new P().setFromObject(t).applyMatrix4(n))
    });
    let i = r.max.z - r.min.z,
        a = r.max.y - r.min.y,
        o = [new P, new P],
        s = [],
        c = new _;
    return e.traverse(e => {
        let l = e;
        if (!l.isMesh || /mirror/i.test(l.name) || !(Array.isArray(l.material) ? l.material : [l.material]).some(e => t.test(e?.name ?? ``))) return;
        let u = new z().multiplyMatrices(n, l.matrixWorld),
            d = l.geometry.getAttribute(`position`),
            f = !1;
        for (let e = 0; e < d.count; e++) c.fromBufferAttribute(d, e).applyMatrix4(u), c.z > r.min.z + i * .22 || Math.abs(c.x) < .22 || c.y < r.min.y + a * .2 || c.y > r.min.y + a * .7 || (o[c.x < 0 ? 0 : 1].expandByPoint(c), f = !0);
        f && s.push(l)
    }), {
        sides: o,
        meshes: s,
        inv: n
    }
}

function Xt(e, t) {
    let n = Vt[t];
    if (!n) return null;
    let {
        sides: r,
        meshes: i,
        inv: a
    } = Yt(e, n);
    if (r.some(e => e.isEmpty())) return null;
    let s = new o,
        c = [],
        l = [],
        u = new z;
    for (let t of r) {
        let n = Math.sign(t.min.x + t.max.x) || 1,
            r = n > 0 ? t.min.x : t.max.x,
            o = n > 0 ? t.max.x : t.min.x,
            d = Math.abs(o - r),
            f = t.min.y + (t.max.y - t.min.y) * .5,
            p = d / 4 * .74,
            m = Math.min((t.max.y - t.min.y) * .6, p * .78);
        for (let n = 0; n < 4; n++) {
            let d = .08 + (n + .5) / 4 * .86,
                h = r + (o - r) * d,
                g = f + (d - .5) * .03,
                v = new _(h, g, t.min.z - 1).applyMatrix4(e.matrixWorld),
                y = new _(0, 0, 1).transformDirection(e.matrixWorld);
            s.set(v, y);
            let b = s.intersectObjects(i, !1)[0],
                x = t.min.z + .02,
                S = new _(0, 0, -1);
            b && (u.copy(a), x = b.point.clone().applyMatrix4(u).z, b.face && (S.copy(b.face.normal).transformDirection(b.object.matrixWorld).transformDirection(a), S.z > 0 && S.negate(), S.lerp(new _(0, 0, -1), .5).normalize()));
            let C = new V().setFromUnitVectors(new _(0, 0, 1), S),
                w = new _(h, g, x).addScaledVector(S, .006),
                T = new z().compose(w, C, new _(1, 1, 1));
            c.push(new U(p, m).applyMatrix4(T));
            let E = new z().compose(w.clone().addScaledVector(S, .01), C, new _(1, 1, 1));
            l.push(new U(p * 2.6, m * 2.6).applyMatrix4(E))
        }
    }
    let d = Rt(c),
        f = Rt(l);
    if (c.forEach(e => e.dispose()), l.forEach(e => e.dispose()), !d || !f) return null;
    let p = new A({
            map: qt(),
            transparent: !0,
            toneMapped: !1,
            depthWrite: !1,
            polygonOffset: !0,
            polygonOffsetFactor: -4,
            polygonOffsetUnits: -4,
            side: 2
        }),
        m = new A({
            map: Jt(),
            color: 15134975,
            transparent: !0,
            opacity: .12,
            depthWrite: !1,
            blending: 2,
            toneMapped: !1,
            side: 2
        }),
        h = new C;
    h.name = `quad-led-headlights`, h.userData.noDamage = !0;
    let g = new I(d, p),
        v = new I(f, m);
    return g.renderOrder = 3, v.renderOrder = 4, g.userData.noDamage = v.userData.noDamage = !0, h.add(g, v), e.add(h), {
        group: h,
        sides: r,
        setGlow(e) {
            m.opacity = e, v.visible = e > .01
        }
    }
}
var Zt = 9.8,
    Qt = .32,
    $t = e => e < .2 ? 0 : Math.round(5 + e * 13);

function en(e, t) {
    if (e.resting) return;
    e.vy -= Zt * t, e.x += e.vx * t, e.y += e.vy * t, e.w += e.vw * t;
    let n = e.spin * t;
    e.rx += n, e.rz += n * .7;
    let r = Math.min(e.sx, e.sy, e.sz) / 2 + .01,
        i = nt - .1;
    if (Math.abs(e.x) > i && (e.x = Math.sign(e.x) * i, e.vx = -e.vx * .4), e.y <= r) {
        e.y = r, e.vy = Math.abs(e.vy) > 1.1 ? -e.vy * Qt : 0;
        let n = Math.exp(-3.2 * t);
        e.vx *= n, e.vw *= n, e.spin *= Math.exp(-5 * t), e.vy === 0 && Math.abs(e.vx) < .25 && Math.abs(e.vw) < .4 && (e.vx = e.vw = e.spin = 0, e.rx = Math.round(e.rx / Math.PI) * Math.PI, e.rz = Math.round(e.rz / Math.PI) * Math.PI, e.resting = !0)
    }
}

function tn(e, t) {
    let n = (e - t) % se;
    return n > 3200 && (n -= se), n < -3200 && (n += se), n
}
var nn = e => {
        let t = Array.isArray(e) ? e[0] : e;
        return !!t && t.transparent !== !0 && t.depthWrite !== !1
    },
    rn = (e, t, n, r) => Math.sin(e * 9.1 + r) * Math.cos(t * 11.3 - r * 1.7) + Math.sin(n * 7.7 + t * 5.1 + r * .6) * .6,
    G = (e, t) => e + Math.random() * (t - e),
    an = class {
        scene;
        car = null;
        originals = new Map;
        pieces = [];
        next = 0;
        mesh;
        colors = [];
        paint = new j(8947848);
        bumper = null;
        bumperSide = 0;
        swing = 0;
        swingV = 0;
        droop = 0;
        half = {
            x: 1,
            front: -2.3,
            back: 2.3
        };
        lastHit = 0;
        lastRun = -1;
        total = 0;
        m = new z;
        mi = new z;
        v = new _;
        q = new V;
        s = new _;
        dummy = new Fe;
        constructor(e) {
            this.scene = e, this.mesh = new O(new R(1, 1, 1), new M({
                roughness: .55,
                metalness: .35
            }), 96), this.mesh.instanceMatrix.setUsage(s), this.mesh.count = 0, this.mesh.frustumCulled = !1, this.mesh.castShadow = !1, e.add(this.mesh)
        }
        attach(e) {
            this.repair(), this.car = e, e.updateMatrixWorld(!0);
            let t = this.mi.copy(e.matrixWorld).invert(),
                n = 0,
                r = 0,
                i = 0,
                a = 0,
                o = 0;
            e.traverse(e => {
                let s = e;
                if (!this.deformable(s)) return;
                let c = s.geometry;
                c.boundingBox || c.computeBoundingBox();
                let l = c.boundingBox;
                if (!l) return;
                this.m.multiplyMatrices(t, s.matrixWorld);
                let u = 1 / 0,
                    d = -1 / 0,
                    f = 1 / 0,
                    p = -1 / 0,
                    m = 1 / 0,
                    h = -1 / 0;
                for (let e = 0; e < 8; e++) this.v.set(e & 1 ? l.max.x : l.min.x, e & 2 ? l.max.y : l.min.y, e & 4 ? l.max.z : l.min.z).applyMatrix4(this.m), u = Math.min(u, this.v.x), d = Math.max(d, this.v.x), f = Math.min(f, this.v.y), p = Math.max(p, this.v.y), m = Math.min(m, this.v.z), h = Math.max(h, this.v.z);
                if (d - u > 2.6 || h - m > 6) return;
                n = Math.min(n, u), r = Math.max(r, d), i = Math.min(i, m), a = Math.max(a, h);
                let g = Array.isArray(s.material) ? s.material[0] : s.material,
                    _ = (d - u) * (h - m) * (p - f + .2),
                    v = g?.color;
                v && _ > o && /paint|body|car|coach/i.test(`${g.name??``} ${s.name}`) && (o = _, this.paint.copy(v))
            }), this.half = {
                x: Math.min(1.15, Math.max(.85, (r - n) / 2 || 1)),
                front: Math.max(-2.8, Math.min(-1.8, i || -2.3)),
                back: Math.min(2.8, Math.max(1.8, a || 2.3))
            }
        }
        deformable(e) {
            if (!e.isMesh || e.isInstancedMesh || e.isSkinnedMesh || e.userData.noDamage || e.userData.wheel || e.userData.cabinOnly) return !1;
            let t = e.parent;
            for (; t && t !== this.car;) {
                if (t.userData.noDamage || t.userData.wheel) return !1;
                t = t.parent
            }
            let __m = Array.isArray(e.material) ? e.material : [e.material];
            if (__m.some(m => m && (m.transparent || (m.transmission ?? 0) > 0 || (m.emissive && m.emissive.getHex() !== 0) || /light|lamp|led|glass|lens|drl|emiss|signal|indicator|window|vidro|farol/i.test(`${m.name ?? ``} ${e.name}`)))) return !1;
            return nn(e.material) && !!e.geometry?.attributes.position
        }
        update(e, t, n, r, i) {
            e !== this.lastRun && (this.lastRun = e, this.repair(), this.lastHit = t?.id ?? 0), t && t.id !== this.lastHit && (this.lastHit = t.id, this.impact(t.side, t.severity, n, r)), this.stepPieces(n, i), this.stepBumper(r, i)
        }
        impact(e, t, n, r) {
            let i = this.car;
            if (!i || t <= 0) return;
            this.total = Math.min(1, this.total + t * .6), this.dent(e, t);
            let a = $t(t),
                o = r / 3.6,
                s = i.position.x + e * this.half.x;
            for (let r = 0; r < a; r++) {
                let i = r < 2 && t > .35,
                    a = Math.random(),
                    c = i || a < .5 ? this.paint.clone() : a < .8 ? new j(789517) : new j(12174540);
                (a < .5 || i) && c.multiplyScalar(G(.75, 1)), this.addPiece({
                    x: s - e * G(0, .25),
                    y: G(.3, .8),
                    w: n + G(.6, 2.2),
                    vx: -e * G(.5, 4.5) * (.6 + t),
                    vy: G(1.5, 4.5) * (.6 + t * .7),
                    vw: o * G(.45, .92),
                    sx: i ? G(.12, .24) : G(.04, .14),
                    sy: i ? G(.02, .04) : G(.015, .05),
                    sz: i ? G(.08, .16) : G(.03, .1),
                    rx: G(0, 6.28),
                    ry: G(0, 6.28),
                    rz: G(0, 6.28),
                    spin: G(6, 18),
                    resting: !1
                }, c)
            }
            void 0
        }
        dent(e, t) {
            let n = this.car;
            if (!n) return;
            n.updateMatrixWorld(!0);
            let r = new z().copy(n.matrixWorld).invert(),
                i = .1 + t * .22,
                a = 1 + t * .9,
                o = Math.random() * 40,
                s = [
                    [e * this.half.x, .5, this.half.front * .72, 1],
                    [e * this.half.x, .5, this.half.back * .25, .6]
                ],
                c = new _,
                l = new z;
            n.traverse(n => {
                let u = n;
                if (!this.deformable(u)) return;
                let d = u.geometry;
                d.boundingSphere || d.computeBoundingSphere();
                let f = d.boundingSphere;
                if (!f) return;
                this.m.multiplyMatrices(r, u.matrixWorld), this.m.decompose(this.v, this.q, this.s);
                let p = Math.max(Math.abs(this.s.x), Math.abs(this.s.y), Math.abs(this.s.z));
                c.copy(f.center).applyMatrix4(this.m);
                let m = f.radius * p + a;
                if (!s.some(e => c.distanceToSquared(this.v.set(e[0], e[1], e[2])) < m * m)) return;
                this.originals.has(u) || (this.originals.set(u, d), u.geometry = d.clone());
                let h = u.geometry.attributes.position,
                    g = u.geometry.attributes.normal;
                if (!h) return;
                l.copy(this.m).invert();
                let _ = !1;
                for (let n = 0; n < h.count; n++) {
                    c.set(h.getX(n), h.getY(n), h.getZ(n)).applyMatrix4(this.m);
                    let r = 0;
                    for (let e of s) {
                        let t = c.x - e[0],
                            n = (c.y - e[1]) * .8,
                            i = c.z - e[2],
                            o = Math.sqrt(t * t + n * n + i * i);
                        if (o < a) {
                            let t = 1 - o / a;
                            r = Math.max(r, t * t * e[3])
                        }
                    }
                    if (r <= .001) continue;
                    _ = !0;
                    let u = rn(c.x, c.y, c.z, o),
                        d = Math.min(.16, i * r * (.75 + .45 * u));
                    if (c.x -= e * d, c.y -= d * .12 * (.5 + u), c.z += d * .25 * rn(c.z, c.x, c.y, o + 3), c.applyMatrix4(l), h.setXYZ(n, c.x, c.y, c.z), g) {
                        let e = r * (.35 + t * .5);
                        this.v.set(g.getX(n) + e * rn(c.y * 3, c.z * 3, c.x * 3, o + 1), g.getY(n) + e * rn(c.z * 3, c.x * 3, c.y * 3, o + 2), g.getZ(n) + e * rn(c.x * 3, c.y * 3, c.z * 3, o + 5)).normalize(), g.setXYZ(n, this.v.x, this.v.y, this.v.z)
                    }
                }
                _ && (h.needsUpdate = !0, g && (g.needsUpdate = !0))
            })
        }
        hangBumper(e) {
            let t = this.car;
            if (!t) return;
            let n = this.half.x * 1.9,
                r = new C;
            r.position.set(-e * this.half.x * .92, .42, this.half.front + .12);
            let i = new M({
                color: this.paint.clone().multiplyScalar(.9),
                roughness: .45,
                metalness: .5
            });
            for (let t = 0; t < 6; t++) {
                let a = (t + .5) / 6,
                    o = new I(new R(n / 6 + .01, .2 - Math.abs(a - .5) * .06, .06), i);
                o.position.set(e * n * a, a > .7 ? -(a - .7) * .12 : 0, (Math.abs(a - .5) * 2) ** 2 * .22), o.rotation.y = e * (a - .5) * -.5, o.rotation.z = a > .7 ? -e * .18 : 0, r.add(o)
            }
            let a = new I(new R(n * .6, .05, .1), new M({
                color: 723724,
                roughness: .8
            }));
            a.position.set(e * n * .4, -.12, .02), r.add(a), r.userData.noDamage = !0, t.add(r), this.bumper = r, this.bumperSide = e, this.droop = Math.asin(Math.min(.9, .3 / n)), this.swing = 0, this.swingV = 3
        }
        get hanging() {
            return this.bumper ? this.bumperSide : 0
        }
        stepBumper(e, t) {
            let n = this.bumper;
            if (!n) return;
            let r = Math.min(1, e / 200);
            this.swingV += (-34 * this.swing - 3.2 * this.swingV + (Math.random() - .5) * 60 * r) * t, this.swing += this.swingV * t;
            let i = this.bumperSide;
            n.rotation.z = -i * (this.droop + this.swing * .12), n.rotation.y = -i * (.16 + r * .1 + this.swing * .2)
        }
        addPiece(e, t) {
            let n = this.next;
            this.next = (this.next + 1) % 96, this.pieces[n] = e, this.colors[n] = t, this.mesh.setColorAt(n, t), this.mesh.instanceColor && (this.mesh.instanceColor.needsUpdate = !0), this.mesh.count = Math.max(this.mesh.count, n + 1)
        }
        stepPieces(e, t) {
            let n = this.mesh.count;
            if (!n) return;
            let r = this.dummy;
            for (let i = 0; i < n; i++) {
                let n = this.pieces[i];
                n && (en(n, t), r.position.set(n.x, n.y, tn(e, n.w)), r.rotation.set(n.rx, n.ry, n.rz), r.scale.set(n.sx, n.sy, n.sz), r.updateMatrix(), this.mesh.setMatrixAt(i, r.matrix))
            }
            this.mesh.instanceMatrix.needsUpdate = !0
        }
        repair() {
            for (let [e, t] of this.originals) e.geometry.dispose(), e.geometry = t;
            this.originals.clear(), this.bumper &&= (this.bumper.removeFromParent(), this.bumper.traverse(e => {
                let t = e;
                t.isMesh && t.geometry.dispose()
            }), null), this.bumperSide = 0, this.pieces = [], this.next = 0, this.mesh.count = 0, this.total = 0
        }
        dispose() {
            this.repair(), this.mesh.removeFromParent(), this.mesh.geometry.dispose(), this.mesh.material.dispose()
        }
    },
    on = .34;

function sn() {
    let e = new C;
    e.name = `BridgeDeck`;
    let t = Ve - on / 2,
        n = nt + on,
        L = 490,
        W = n - t,
        cx = (n + t) / 2,
        concrete = new M({ color: 9934743, roughness: .9 }),
        darkConcrete = new M({ color: 6118749, roughness: .95 }),
        steel = new M({ color: 13029575, roughness: .35, metalness: .75 }),
        darkSteel = new M({ color: 3355443, roughness: .5, metalness: .6 }),
        cableMat = new M({ color: 15263976, roughness: .3, metalness: .85 }),
        lampMat = new M({ color: 16777215, emissive: 16772812, emissiveIntensity: 1.2, roughness: .4 }),
        r = new I(new R(W, .94, L), new M({ color: 5592666, roughness: .94 }));
    r.name = `BridgeSlab`, r.position.set(cx, -.5, -L / 2), r.receiveShadow = !0, e.add(r);
    let girder = new I(new R(W + .6, 1.9, L), darkConcrete);
    girder.position.set(cx, -1.9, -L / 2), e.add(girder);
    for (let [nm, x] of [[`BridgeRightParapet`, nt + on / 2], [`BridgeLeftParapet`, Ve]]) {
        let p = new I(new R(on, .9, L), concrete);
        p.name = nm, p.position.set(x, .42, -L / 2), p.receiveShadow = !0, e.add(p);
        let rail = new I(new R(.08, .08, L), steel);
        rail.position.set(x, 1.32, -L / 2), e.add(rail);
        let rail2 = new I(new R(.06, .06, L), steel);
        rail2.position.set(x, 1.05, -L / 2), e.add(rail2);
        let fascia = new I(new R(.12, .5, L), steel);
        fascia.position.set(x + Math.sign(x - cx) * (on / 2 + .32), -.95, -L / 2), e.add(fascia)
    }
    let d = new Fe,
        inst = (geo, mat, list) => {
            let m = new O(geo, mat, list.length);
            list.forEach((f, i) => { f(d), d.updateMatrix(), m.setMatrixAt(i, d.matrix) });
            m.instanceMatrix.needsUpdate = !0, m.frustumCulled = !1, e.add(m);
            return m
        },
        reset = () => { d.position.set(0, 0, 0), d.rotation.set(0, 0, 0), d.scale.set(1, 1, 1) },
        posts = [], piers = [], caps = [], lamps = [], heads = [], cables = [];
    for (let z = 1; z < L; z += 2.5)
        for (let x of [Ve, nt + on / 2]) posts.push(o => { reset(), o.position.set(x, 1.05, -z) });
    inst(new R(.07, .5, .07), steel, posts);
    for (let z = 35; z < L; z += 70) {
        for (let x of [t + 2.2, n - 2.2]) piers.push(o => { reset(), o.position.set(x, -9, -z) });
        caps.push(o => { reset(), o.position.set(cx, -3.3, -z), o.scale.set(W + 1.5, 1, 1) })
    }
    inst(new H(1.3, 1.6, 13, 14), concrete, piers);
    inst(new R(1, 1.1, 3), concrete, caps);
    for (let z = 18; z < L; z += 36)
        for (let [x, sgn] of [[Ve - .1, 1], [nt + on / 2 + .1, -1]]) {
            lamps.push(o => { reset(), o.position.set(x, 1 + 4.5, -z) });
            heads.push(o => { reset(), o.position.set(x + sgn * 1.1, 9.9, -z) })
        }
    inst(new H(.09, .14, 9, 8), darkSteel, lamps);
    inst(new R(.9, .16, .45), lampMat, heads);
    let pylonZ = [-L * .25, -L * .75], H2 = 46;
    for (let pz of pylonZ) {
        for (let x of [t - 1.6, n + 1.6]) {
            let leg = new I(new R(1.5, H2 + 14, 2.6), concrete);
            leg.position.set(x, (H2 - 14) / 2, pz), leg.castShadow = !0, e.add(leg)
        }
        for (let y of [H2 - 2, 12]) {
            let beam = new I(new R(W + 4.7, 1.6, 2.2), concrete);
            beam.position.set(cx, y, pz), e.add(beam)
        }
        let foot = new I(new R(W + 9, 3, 8), darkConcrete);
        foot.position.set(cx, -12.5, pz), e.add(foot);
        for (let x of [t - 1.6, n + 1.6])
            for (let k = 1; k <= 9; k++)
                for (let dir of [-1, 1]) {
                    let top = new _(x, H2 - 4 - k * 2.6, pz),
                        end = new _(x + (x < cx ? 1.3 : -1.3), .2, pz + dir * (8 + k * 11)),
                        len = top.distanceTo(end);
                    cables.push(o => { reset(), o.position.copy(top).add(end).multiplyScalar(.5), o.lookAt(end), o.scale.set(1, 1, len) })
                }
    }
    inst(new R(.09, .09, 1), cableMat, cables);
    return e
}

function cn(e) {
    let t = e.getObjectByName(`road_Road_0`);
    if (!t) return !1;
    let n = new P().setFromObject(t);
    if (n.isEmpty() || n.max.z <= n.min.z) return !1;
    let r = 490 / (n.max.z - n.min.z);
    return e.scale.z *= r, e.position.z -= n.max.z * r, t.visible = !1, e.traverse(e => {
        e.name.startsWith(`sidewalk_`) && (e.visible = !1)
    }), !0
}
var K = e => {
        let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
        return t - Math.floor(t)
    },
    ln = (e, t, n) => Math.sin(e * 1.7 + t * 2.3) * Math.sin(t * 1.3 + n * 2.9) * Math.sin(n * 1.9 + e * 1.1) + .5 * Math.sin(e * 4.1 - n * 3.7 + t * 2.2);

function un(e, t) {
    let n = e.attributes.position,
        r = [];
    for (let e = 0; e < n.count; e++) {
        let i = t(n.getX(e), n.getY(e), n.getZ(e), e);
        r.push(i, i, i)
    }
    return e.setAttribute(`color`, new Ae(r, 3)), e
}

function dn(e) {
    return e.deleteAttribute(`uv`), e.deleteAttribute(`normal`), Bt(e)
}

function fn(e, t, n, r, i) {
    let a = dn(new l(e, 2)),
        o = a.attributes.position,
        s = new _;
    for (let a = 0; a < o.count; a++) {
        s.fromBufferAttribute(o, a);
        let c = ln(s.x * 1.3 + i, s.y * 1.3, s.z * 1.3 - i);
        s.multiplyScalar(1 + c * .2), s.y < -e * .35 && (s.y = -e * .35 + (s.y + e * .35) * .45), o.setXYZ(a, s.x + t, s.y + n, s.z + r)
    }
    return a
}

function pn() {
    let e = Rt([new H(.16, .3, 3.6, 8).translate(0, 1.8, 0), new H(.07, .13, 2, 6).rotateZ(.75).translate(.6, 3.3, 0), new H(.06, .12, 1.8, 6).rotateZ(-.7).rotateY(2.1).translate(-.3, 3.1, .45)].map(e => e.toNonIndexed())),
        t = Rt([
            [2, 0, 5, 0],
            [1.55, 1.25, 4.4, .4],
            [1.5, -1.15, 4.6, -.5],
            [1.4, .2, 4.3, 1.3],
            [1.35, -.3, 4.5, -1.25],
            [1.3, .35, 6.2, .2]
        ].map(([e, t, n, r], i) => fn(e, t, n, r, i * 2.7)));
    return un(t, (e, t, n, r) => .42 + Math.min(1, Math.max(0, (t - 3.2) / 4)) * .62 + (K(r * .73) - .5) * .14 + ln(e * 2, t * 2, n * 2) * .05), t.computeVertexNormals(), {
        trunk: e ?? new Te,
        foliage: t
    }
}

function mn() {
    let e = new H(.12, .26, 3.4, 7).translate(0, 1.7, 0),
        t = [];
    for (let e = 0; e < 7; e++) {
        let n = 2.5 * (1 - e / 7.6) + .25,
            r = 2.3 - e * .12,
            i = dn(new ne(n, r, 14, 3, !0)),
            a = i.attributes.position;
        for (let t = 0; t < a.count; t++) {
            let n = a.getX(t),
                i = a.getY(t),
                o = a.getZ(t);
            if (i < -r / 2 + .01) {
                let t = Math.atan2(o, n),
                    r = 1 + .16 * Math.sin(t * 7 + e * 1.3);
                n *= r, o *= r, i -= .22 * (.5 + .5 * Math.sin(t * 7 + e))
            }
            let s = 1 + ln(n * 2 + e, i * 2, o * 2) * .05;
            a.setXYZ(t, n * s, i + 1.7 + e * 1.02 + r / 2, o * s)
        }
        t.push(i)
    }
    let n = Rt(t);
    return un(n, (e, t, n, r) => .38 + Math.min(1, Math.hypot(e, n) / 2.4) * .5 + Math.min(.25, (t - 1.7) / 30) + (K(r * 1.37) - .5) * .12), n.computeVertexNormals(), {
        trunk: e,
        foliage: n
    }
}
var hn = [4160044, 5212723, 3500841, 6131514, 7182911, 3104293],
    gn = [2379818, 2906672, 2049574, 3367738];

function _n(e, t) {
    let n = new M({
            color: 5981235,
            roughness: .95
        }),
        r = new M({
            vertexColors: !0,
            envMapIntensity: .25,
            roughness: .94,
            side: 2
        }),
        i = (snowify(n, { lo: .45, hi: .8, freq: 3 }), snowify(r, { lo: .2, hi: .62, freq: 1.9, spread: .55, frost: .55 }), [pn(), mn()]).map(i => {
            let a = new O(i.trunk, n, t),
                o = new O(i.foliage, r, t);
            for (let e of [a, o]) e.frustumCulled = !1, e.count = 0, e.castShadow = !0, e.instanceMatrix.setUsage(s);
            return o.setColorAt(0, new j), e.add(a, o), {
                trunk: a,
                foliage: o,
                n: 0
            }
        }),
        a = new j;
    return {
        kinds: i,
        add(e, n, r) {
            let o = i[e];
            if (!o || o.n >= t) return;
            o.trunk.setMatrixAt(o.n, n), o.foliage.setMatrixAt(o.n, n);
            let s = e === 0 ? hn : gn;
            a.setHex(s[Math.floor(K(r) * s.length)] ?? 4160044).multiplyScalar(.94 + K(r * 3.1) * .36), o.foliage.setColorAt(o.n, a), o.n++
        },
        commit() {
            for (let e of i) e.trunk.count = e.foliage.count = e.n, e.trunk.instanceMatrix.needsUpdate = e.foliage.instanceMatrix.needsUpdate = !0, e.foliage.instanceColor && (e.foliage.instanceColor.needsUpdate = !0), e.n = 0
        }
    }
}
var vn = 12,
    yn = 13.2;

function bn(e, t, n, r = !0) {
    let i = document.createElement(`canvas`);
    i.width = e, i.height = t;
    let a = i.getContext(`2d`);
    if (!a) throw Error(`Canvas context unavailable`);
    n(a);
    let o = new F(i);
    return r && (o.colorSpace = L), o.wrapS = o.wrapT = T, o.anisotropy = 8, o
}
var xn = [{
    wall: `#2d3b46`,
    wallVar: [`#33424e`, `#2a3741`],
    glass: [`#5d86a3`, `#9fc3d8`],
    cols: 6,
    frame: (e, t, n, r, i) => {
        e.fillStyle = `#c9d3da`, e.fillRect(t, n + i - 6, r, 6)
    },
    win: [.04, .06, .92, .82],
    roughness: .12,
    metalness: .65
}, {
    wall: `#e4e1da`,
    wallVar: [`#ebe8e1`, `#d9d6cf`],
    glass: [`#30465a`, `#5c7b93`],
    cols: 4,
    frame: (e, t, n, r, i) => {
        e.fillStyle = `rgba(0,0,0,0.12)`, e.fillRect(t, n + i * .62, r, 3)
    },
    win: [0, .12, 1, .5],
    roughness: .55,
    metalness: .15
}, {
    wall: `#d9c3a0`,
    wallVar: [`#e0cba9`, `#cdb692`, `#d4bd98`],
    glass: [`#263646`, `#4a6378`],
    cols: 4,
    frame: (e, t, n, r, i) => {
        e.fillStyle = `#f1ede6`, e.fillRect(t + r * .08, n + i * .74, r * .84, i * .07), e.strokeStyle = `rgba(70,70,70,0.9)`, e.lineWidth = 2, e.beginPath(), e.moveTo(t + r * .08, n + i * .6), e.lineTo(t + r * .92, n + i * .6);
        for (let a = 0; a <= 8; a++) {
            let o = t + r * (.08 + .84 * a / 8);
            e.moveTo(o, n + i * .6), e.lineTo(o, n + i * .74)
        }
        e.stroke()
    },
    win: [.2, .18, .6, .5],
    roughness: .85,
    metalness: .02
}, {
    wall: `#9a5a43`,
    wallVar: [`#a4624a`, `#8c4f3a`, `#955841`],
    glass: [`#1f2b36`, `#405567`],
    cols: 4,
    frame: (e, t, n, r, i) => {
        e.fillStyle = `#d8d0c4`, e.fillRect(t + r * .18, n + i * .7, r * .64, i * .05), e.fillRect(t + r * .18, n + i * .14, r * .64, i * .04)
    },
    win: [.24, .18, .52, .52],
    roughness: .9,
    metalness: .02
}];

function Sn(e, t) {
    let n = 512 / e.cols,
        r = [];
    return {
        map: bn(512, 512, i => {
            i.fillStyle = e.wall, i.fillRect(0, 0, 512, 512);
            for (let n = 0; n < 7e3; n++) i.fillStyle = e.wallVar[n % e.wallVar.length] ?? e.wall, i.fillRect(K(n + t) * 512, K(n * 1.9 + t) * 512, 1 + K(n * 3.1) * 2, 1 + K(n * 4.3) * 2);
            if (e === xn[3])
                for (let e = 0; e < 512; e += 8)
                    for (let t = e / 8 % 2 ? 0 : 10; t < 512; t += 20) i.fillStyle = `rgba(40,20,14,0.25)`, i.fillRect(t, e, 1.5, 8), i.fillRect(0, e, 512, 1.2);
            for (let a = 0; a < 4; a++)
                for (let o = 0; o < e.cols; o++) {
                    let s = o * n,
                        c = a * 128,
                        [l, u, d, f] = e.win,
                        p = s + n * l,
                        m = c + 128 * u,
                        h = n * d,
                        g = 128 * f,
                        _ = i.createLinearGradient(p, m, p + h * .4, m + g),
                        v = K(a * 13 + o * 7 + t);
                    _.addColorStop(0, e.glass[1]), _.addColorStop(1, e.glass[0]), i.fillStyle = _, i.fillRect(p, m, h, g), i.fillStyle = `rgba(0,0,0,${.1+v*.25})`, i.fillRect(p, m, h, g), i.fillStyle = `rgba(25,28,32,0.85)`, i.fillRect(p, m, h, 2), i.fillRect(p + h / 2 - 1, m, 2, g), v > .6 && (i.fillStyle = `rgba(235,228,210,0.55)`, i.fillRect(p + 3, m + 3, h * .22, g - 6)), e.frame(i, s, c, n, 128), K(a * 5.3 + o * 11.1 + t * 2) > .58 && r.push([p, m, h, g])
                }
        }),
        emissive: bn(512, 512, e => {
            e.fillStyle = `#000`, e.fillRect(0, 0, 512, 512), r.forEach(([n, r, i, a], o) => {
                e.fillStyle = K(o * 2.2 + t) > .3 ? `#ffd59a` : `#cfe6ff`, e.globalAlpha = .55 + K(o * 4.4) * .45, e.fillRect(n + 2, r + 2, i - 4, a - 4)
            }), e.globalAlpha = 1
        })
    }
}

function Cn(e) {
    e.onBeforeCompile = e => {
        e.vertexShader = e.vertexShader.replace(`#include <uv_vertex>`, `#include <uv_vertex>
#ifdef USE_INSTANCING
  vec3 bScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vec2 faceM = abs(normal.x) > 0.5 ? vec2(bScale.z, bScale.y) : (abs(normal.z) > 0.5 ? vec2(bScale.x, bScale.y) : vec2(0.0));
  float bayShift = floor(fract(sin(instanceMatrix[3].x * 12.9898) * 43758.5453) * 4.0) * 0.25;
  vec2 facadeUv = uv * faceM / vec2(${vn.toFixed(1)}, ${yn.toFixed(1)}) + vec2(bayShift, 0.0);
  #ifdef USE_MAP
    vMapUv = facadeUv;
  #endif
  #ifdef USE_EMISSIVEMAP
    vEmissiveMapUv = facadeUv;
  #endif
#endif`)
    }, e.customProgramCacheKey = () => `metric-facade`
}

function wn(e, t) {
    let n = new R(1, 1, 1).translate(0, .5, 0),
        r = xn.map((r, i) => {
            let {
                map: a,
                emissive: o
            } = Sn(r, i * 17.3), s = new M({
                map: a,
                emissiveMap: o,
                emissive: 16777215,
                emissiveIntensity: 0,
                roughness: r.roughness,
                metalness: r.metalness
            });
            Cn(s), snowify(s, { lo: .55, hi: .85, freq: 4, spread: .2 });
            let c = new O(n, s, t * 2);
            return c.frustumCulled = !1, c.count = 0, c.castShadow = c.receiveShadow = !0, e.add(c), {
                mesh: c,
                mat: s,
                n: 0
            }
        }),
        i = (t, n, r) => {
            let i = new O(t, n, r);
            return i.frustumCulled = !1, i.count = 0, e.add(i), {
                mesh: i,
                n: 0
            }
        },
        a = new M({
            color: 1910060,
            roughness: .15,
            metalness: .7,
            emissive: 16763274,
            emissiveIntensity: 0
        }),
        o = new M({
            color: 7040626,
            roughness: .85
        }),
        s = new M({
            color: 10988720,
            roughness: .5,
            metalness: .5
        }),
        c = new A({
            color: 16722458,
            toneMapped: !1
        }),
        l = (snowify(o, { lo: .5, hi: .8, freq: 5, spread: .25 }), snowify(s, { lo: .5, hi: .8, freq: 5, spread: .25 }), i(n, a, t)),
        u = i(new R(1, 1, 1), o, t * 2),
        d = i(n, s, t * 3),
        f = i(new R(.5, .5, .5), c, t),
        p = new z,
        m = new V,
        h = new _,
        g = new _,
        v = (e, t, n, r, i, a, o) => {
            e.n >= e.mesh.instanceMatrix.count || (p.compose(h.set(t, n, r), m, g.set(i, a, o)), e.mesh.setMatrixAt(e.n++, p))
        },
        y = 0;
    return {
        place(e, t, n, i, a, o) {
            let s = r[Math.floor(K(o * 1.7) * r.length)] ?? r[0];
            if (!s) return;
            let c = 4.2;
            v(l, e, 0, t, n + .6, c, a + .6), v(s, e, c, t, n, i - c, a);
            let p = i,
                m = n,
                h = a;
            if (i > 36 && K(o * 5.1) > .35) {
                m = n * .68, h = a * .7;
                let r = 6.6 + K(o * 2.3) * 13.2;
                v(s, e, i, t, m, r, h), v(u, e, i + .2, t, n + .3, .4, a + .3), p = i + r
            }
            v(u, e, p + .3, t, m + .4, .6, h + .4), v(d, e - m * .2, p + .6, t + h * .15, 2.6, 1.8, 2.2), v(d, e + m * .22, p + .6, t - h * .2, 1.8, 2.6, 1.8), v(d, e + m * .05, p + .6, t + h * .28, 3.4, 1, 1.4), p > 40 && v(f, e, p + 3.6, t, 1, 1, 1)
        },
        commit(e) {
            y += 1 / 60;
            for (let t of r) t.mesh.count = t.n, t.mesh.instanceMatrix.needsUpdate = !0, t.mat.emissiveIntensity = e * 1.35, t.n = 0;
            for (let e of [l, u, d, f]) e.mesh.count = e.n, e.mesh.instanceMatrix.needsUpdate = !0, e.n = 0;
            a.emissiveIntensity = .05 + e * .9, f.mesh.visible = Math.sin(y * 4) > -.2
        }
    }
}
var Tn = () => ({
        roll: 0,
        rollV: 0,
        pitch: 0,
        pitchV: 0,
        lastRot: 0,
        lastSpeed: 0
    }),
    En = .55,
    Dn = .045,
    On = .03,
    kn = 90,
    An = 13;

function jn(e, t, n, r, i) {
    let a = Math.min(i, .05);
    if (a <= 0) return e;
    let o = (n - e.lastSpeed) / a,
        s = Math.min(1, n / 120),
        c = Mn(t * En * s, -.045, Dn),
        l = Mn((r ? -.022 : 0) + Mn(o / 60, -1, 1) * .008, -.03, On),
        u = e.rollV + (kn * (c - e.roll) - An * e.rollV) * a,
        d = e.pitchV + (kn * (l - e.pitch) - An * e.pitchV) * a;
    return {
        roll: Mn(e.roll + u * a, -.045 * 1.3, Dn * 1.3),
        rollV: u,
        pitch: Mn(e.pitch + d * a, -.039, On * 1.3),
        pitchV: d,
        lastRot: t,
        lastSpeed: n
    }
}

function Mn(e, t, n) {
    return e < t ? t : e > n ? n : e
}
var Nn = () => ({
        x: 0,
        vx: 0,
        z: 0,
        vz: 0,
        y: 0,
        vy: 0,
        yaw: 0,
        roll: 0,
        pitch: 0,
        lastRot: 0,
        lastSpeed: 0,
        t: 0
    }),
    q = {
        STIFF: 55,
        DAMP: 11,
        LAT_PER_G: .045,
        LONG_PER_G: .045,
        MAX_LAT: .07,
        MAX_LONG: .06,
        MAX_BACK: .012,
        LOOK_INTO_TURN: .16,
        LOOK_RATE: 4.5,
        TILT_PER_M: .9,
        NOD_PER_M: .55,
        BUZZ: .0028,
        BUMP: .012
    },
    Pn = 9.81,
    Fn = 1 / 240;

function In(e, t) {
    let n = Math.min(t.dt, .05);
    if (n <= 0) return e;
    let r = t.speedKmh / 3.6,
        i = Ln((t.speedKmh - e.lastSpeed) / 3.6 / n / Pn + (t.braking ? -.35 : 0), -1.6, 1.4),
        a = Ln(-Ln(r * ((t.rot - e.lastRot) / n) / Pn + t.rot * Math.min(1, t.speedKmh / 140) * 1.2, -1.5, 1.5) * q.LAT_PER_G, -q.MAX_LAT, q.MAX_LAT),
        o = Ln(i * q.LONG_PER_G, -q.MAX_LONG, q.MAX_BACK),
        s = Math.ceil(n / Fn),
        c = n / s,
        {
            x: l,
            vx: u,
            z: d,
            vz: f,
            y: p,
            vy: m,
            t: h
        } = e,
        g = Math.min(1, t.speedKmh / 320);
    for (let e = 0; e < s; e++) {
        u += (q.STIFF * (a - l) - q.DAMP * u) * c, f += (q.STIFF * (o - d) - q.DAMP * f) * c, l += u * c, d = Math.min(q.MAX_BACK, d + f * c), d >= q.MAX_BACK && f > 0 && (f = 0), h += c;
        let e = q.BUZZ * g * (Math.sin(h * 37.1) * .6 + Math.sin(h * 23.3 + 1.3) * .4),
            n = q.BUMP * t.shake * Math.sin(h * 61.7);
        m += (420 * (e + n - p) - 30 * m) * c, p += m * c
    }
    let _ = -Ln(t.steer, -1, 1) * q.LOOK_INTO_TURN * (.35 + .65 * Math.min(1, t.speedKmh / 60)),
        v = e.yaw + (_ - e.yaw) * (1 - Math.exp(-q.LOOK_RATE * n)),
        y = -l * q.TILT_PER_M,
        b = d * q.NOD_PER_M;
    return {
        x: l,
        vx: u,
        z: d,
        vz: f,
        y: p,
        vy: m,
        yaw: v,
        roll: y,
        pitch: b,
        lastRot: t.rot,
        lastSpeed: t.speedKmh,
        t: h
    }
}

function Ln(e, t, n) {
    return e < t ? t : e > n ? n : e
}
var Rn = `/__l5e/assets-v1/17d82917-8b4b-47a9-bd6a-2bf7416ac6b4/highway-sky-BGIxHKeS.jpg`,
    zn = `/__l5e/assets-v1/4f9e77f3-b34a-4c0f-941c-4961860e6062/highway-asphalt-CTjUyYqg.jpg`;
async function Bn(e, software) {
    let t = new m,
        [n, r] = await Promise.all([t.loadAsync(Rn), t.loadAsync(zn)]);
    n.colorSpace = r.colorSpace = L, n.mapping = 303;
    const probeWidth = software ? 256 : 512;
    let i = new Be(e),
        dayCanvas = document.createElement(`canvas`),
        dayContext = (dayCanvas.width = probeWidth, dayCanvas.height = probeWidth / 2, dayCanvas.getContext(`2d`)),
        dayProbe = new F(dayCanvas),
        a = (dayContext.drawImage(n.image, 0, 0, probeWidth, probeWidth / 2), dayProbe.colorSpace = L, dayProbe.mapping = 303, i.fromEquirectangular(dayProbe)),
        o = e => {
            let t = document.createElement(`canvas`);
            t.width = probeWidth, t.height = probeWidth / 2;
            let n = t.getContext(`2d`);
            if (!n) throw Error(`Reflection canvas unavailable`);
            n.scale(probeWidth / 512, probeWidth / 512);
            let r = n.createLinearGradient(0, 0, 0, 256);
            if (r.addColorStop(0, e ? `#292724` : `#101c30`), r.addColorStop(.5, e ? `#4a4236` : `#344255`), r.addColorStop(.65, `#17191c`), r.addColorStop(1, `#080a0d`), n.fillStyle = r, n.fillRect(0, 0, 512, 256), e) {
                n.fillStyle = `#e6c69d`;
                for (let e = 20; e < 512; e += 64) n.fillRect(e, 55, 28, 6)
            }
            let a = new F(t);
            a.colorSpace = L, a.mapping = 303;
            let o = i.fromEquirectangular(a);
            return a.dispose(), o
        },
        s = o(!1),
        c = o(!0);
    return dayProbe.dispose(), i.dispose(), {
        sky: n,
        asphalt: r,
        day: a,
        night: s,
        tunnel: c
    }
}

function Vn() {
    let e = document.createElement(`canvas`);
    e.width = 128, e.height = 256;
    let t = e.getContext(`2d`);
    if (!t) throw Error(`Contact canvas unavailable`);
    let n = t.createImageData(128, 256);
    for (let e = 0; e < 256; e++)
        for (let t = 0; t < 128; t++) {
            let r = (t - 64) / 64,
                i = (e - 128) / 128,
                a = Math.exp(-3.4 * ((r / .82) ** 4 + (i / .82) ** 4)),
                o = 0;
            for (let e of [-.77, .77])
                for (let t of [-.62, .62]) o += Math.exp(-((r - e) ** 2 / .022 + (i - t) ** 2 / .015));
            n.data[(e * 128 + t) * 4 + 3] = Math.min(230, a * 170 + o * 150)
        }
    t.putImageData(n, 0, 0);
    let r = new F(e);
    return r.colorSpace = L, r
}
var J = e => e.flatMap(e => [e, {
        ...e,
        x: -e.x
    }]),
    Hn = {
        bugatti: {
            front: J([.42, .52, .62, .72].map((e, t) => ({
                x: e,
                y: .5 + t * .012,
                w: .07,
                h: .06
            }))),
            rear: [{
                x: 0,
                y: .66,
                w: 1.7,
                h: .035
            }, ...J([{
                x: .85,
                y: .6,
                w: .035,
                h: .16
            }])]
        },
        ferrari: {
            front: J([{
                x: .66,
                y: .52,
                w: .42,
                h: .035,
                tilt: .18
            }]),
            rear: J([{
                x: .55,
                y: .6,
                w: .17,
                h: .06
            }, {
                x: .76,
                y: .6,
                w: .17,
                h: .06
            }])
        },
        porsche: {
            front: J([{
                x: .66,
                y: .58,
                w: .2,
                h: .2,
                round: !0
            }]),
            rear: [{
                x: 0,
                y: .7,
                w: 1.6,
                h: .035
            }]
        },
        mustang: {
            front: J([{
                x: .68,
                y: .6,
                w: .3,
                h: .05,
                tilt: .12
            }, ...[.6, .68, .76].map(e => ({
                x: e,
                y: .52,
                w: .03,
                h: .07,
                tilt: .4
            }))]),
            rear: J([.5, .6, .7].map(e => ({
                x: e,
                y: .6,
                w: .05,
                h: .14
            })))
        },
        bmw: {
            front: J([{
                x: .66,
                y: .58,
                w: .28,
                h: .035
            }, {
                x: .66,
                y: .53,
                w: .24,
                h: .03
            }]),
            rear: J([{
                x: .7,
                y: .66,
                w: .32,
                h: .04
            }, {
                x: .84,
                y: .61,
                w: .04,
                h: .12
            }])
        }
    },
    Un = {
        front: J([{
            x: .7,
            y: .5,
            w: .3,
            h: .12
        }]),
        rear: J([{
            x: .75,
            y: .55,
            w: .22,
            h: .12
        }])
    },
    Wn = e => Hn[e] ?? Un;

function Gn(e) {
    return {
        front: e ? 1 : .18,
        rear: +!!e,
        glow: +!!e
    }
}

function Kn(e, t, n = 0) {
    if (t < .08) return 0;
    let r = t > .55 ? 2.4 : 1.4;
    return (Math.sin((e + n) * r * Math.PI) + 1) / 2 * 1.75
}
var qn = null;

function Jn() {
    if (qn) return qn;
    let e = document.createElement(`canvas`);
    e.width = e.height = 64;
    let t = e.getContext(`2d`),
        n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
    return n.addColorStop(0, `rgba(255,255,255,1)`), n.addColorStop(.35, `rgba(255,255,255,0.45)`), n.addColorStop(1, `rgba(255,255,255,0)`), t.fillStyle = n, t.fillRect(0, 0, 64, 64), qn = new F(e), qn
}

function Yn(e, t) {
    e.updateMatrixWorld(!0);
    let n = [];
    return e.traverse(e => {
        let r = e;
        if (!r.isMesh || e.parent?.name === `active-wing`) return;
        let i = Array.isArray(r.material) ? r.material : [r.material];
        if (!t(`${r.name} ${i.map(e=>e.name).join(` `)}`.toLowerCase())) return;
        let a = r.geometry.getAttribute(`position`),
            o = r.geometry.getIndex(),
            s = o ? o.count : a.count,
            c = e => new _().fromBufferAttribute(a, o ? o.getX(e) : e).applyMatrix4(r.matrixWorld);
        for (let e = 0; e + 2 < s; e += 3) {
            let t = c(e),
                r = c(e + 1),
                i = c(e + 2),
                a = new _().subVectors(r, t).cross(new _().subVectors(i, t)),
                o = a.length() / 2;
            o < 1e-7 || n.push({
                a: t,
                b: r,
                c: i,
                n: a.normalize(),
                area: o,
                center: t.clone().add(r).add(i).divideScalar(3)
            })
        }
    }), n
}
var Xn = e => /window|windshield|windscreen|glass/.test(e) && !/light|red|lamp|mirror/.test(e),
    Zn = e => /light|lamp|red_glass|redglass/.test(e) && !/amber|beacon|window/.test(e);

function Qn(e, t) {
    let n = t.getSize(new _),
        r = n.x / 2,
        i = (t.min.z + t.max.z) / 2,
        a = Yn(e, Xn).filter(e => {
            let t = e.n.z > 0 ? e.n.clone().negate() : e.n;
            return e.center.z < i && t.z < -.3 && Math.abs(e.center.x) < r * .55 && e.center.y > n.y * .35
        });
    if (a.length) {
        let e = new _,
            t = 1 / 0,
            n = 0,
            i = 0;
        for (let o of a) {
            let a = o.n.z > 0 ? o.n.clone().negate() : o.n;
            e.addScaledVector(a, o.area);
            for (let e of [o.a, o.b, o.c]) i = Math.max(i, Math.abs(e.x)), Math.abs(e.x) < r * .4 && e.y < t && (t = e.y, n = e.z)
        }
        if (!Number.isFinite(t))
            for (let e of a)
                for (let r of [e.a, e.b, e.c]) r.y < t && (t = r.y, n = r.z);
        e.normalize(), console.log(`WSDBG`, t, n, e.toArray(), a.length);
        let o = Math.atan2(Math.max(e.y, 0), -e.z),
            s = new _(0, Math.cos(o), Math.sin(o)),
            c = new _(0, t, n).addScaledVector(s, .035).addScaledVector(e, .018);
        return {
            baseZ: c.z,
            baseY: c.y,
            halfW: Math.min(i, r),
            tilt: o,
            found: !0
        }
    }
    let s = new o,
        c = new _(0, -1, 0),
        l = n.x * .12,
        u = n => {
            s.set(new _(l, t.max.y + 1, n), c);
            let r = s.intersectObject(e, !0)[0];
            return r ? r.point.y : null
        };
    for (let e = t.min.z + n.z * .12; e < i + n.z * .1; e += .04) {
        let t = u(e),
            i = u(e + .12);
        if (t === null || i === null) continue;
        let a = (i - t) / .12;
        if (console.log(`WSP`, e.toFixed(2), t.toFixed(3), a.toFixed(2)), a > .7 && t > n.y * .45) {
            let n = Math.atan2(1, a),
                i = new _(0, Math.sin(n), -Math.cos(n)),
                o = new _(0, Math.cos(n), Math.sin(n)),
                s = new _(0, t, e).addScaledVector(o, .06).addScaledVector(i, .018);
            return {
                baseZ: s.z,
                baseY: s.y,
                halfW: r * .62,
                tilt: n,
                found: !0
            }
        }
    }
    return {
        baseZ: t.min.z + n.z * .3,
        baseY: n.y * .66,
        halfW: r,
        tilt: 1.05,
        found: !1
    }
}

function $n(e, t, n) {
    let r = t.max.z - t.min.z,
        i = Math.min(r * .25, 1.4),
        a = Yn(e, Zn).filter(e => n ? e.center.z > t.max.z - i : e.center.z < t.min.z + i);
    if (a.length < 4) return null;
    let o = new Float32Array(a.length * 9);
    a.forEach((e, t) => {
        let n = e.n.clone().multiplyScalar(.004);
        [e.a, e.b, e.c].forEach((e, r) => e.clone().add(n).toArray(o, t * 9 + r * 3))
    });
    let s = new Te;
    return s.setAttribute(`position`, new Ie(o, 3)), {
        geo: s,
        sides: [-1, 1].map(e => {
            let t = new _,
                n = new P,
                r = 0;
            for (let i of a) Math.sign(i.center.x || 1) === e && (t.addScaledVector(i.center, i.area), r += i.area, n.expandByPoint(i.a).expandByPoint(i.b).expandByPoint(i.c));
            return r ? {
                c: t.divideScalar(r),
                size: n.getSize(new _)
            } : null
        }).filter(e => !!e)
    }
}

function er(e, t, n, r, i, a, s = 1) {
    let c = new o,
        l = new _(0, 0, a ? -1 : 1),
        u = e.map(e => {
            let o = e.round ? new Ze(e.w / 2 * s, 20) : new U(e.w * s, e.h * s);
            e.tilt && o.rotateZ(e.tilt * Math.sign(e.x || 1));
            let u = e.x * r,
                d = e.y * i;
            c.set(new _(u, d, a ? n.max.z + 1 : n.min.z - 1), l);
            let f = c.intersectObject(t, !0)[0],
                p = f ? f.point.z + (a ? .01 : -.01) : a ? n.max.z - .05 : n.min.z + .05;
            return o.translate(u, d, p), o
        });
    return ot(u) ?? u[0]
}

function tr(e, t, n, r) {
    let i = new P().setFromObject(t),
        a = (i.max.x - i.min.x) / 2,
        o = r ? Math.min(i.max.y, 1.35) : i.max.y,
        c = Wn(e),
        l = (e, t, r = n) => {
            let i = new O(e, t, r);
            return i.instanceMatrix.setUsage(s), i.frustumCulled = !1, i.count = 0, i.renderOrder = 2, i
        };
    t.updateMatrixWorld(!0);
    let u = $n(t, i, !1),
        d = $n(t, i, !0),
        f = e => new A({
            color: e,
            toneMapped: !1,
            transparent: !0,
            side: 2,
            polygonOffset: !0,
            polygonOffsetFactor: -2,
            polygonOffsetUnits: -2
        }),
        p = l(u?.geo ?? er(c.front, t, i, a, o, !1), f(15922943)),
        m = l(d?.geo ?? er(c.rear, t, i, a, o, !0), f(16716294)),
        h = e => new A({
            color: e,
            map: Jn(),
            transparent: !0,
            depthWrite: !1,
            blending: 2,
            toneMapped: !1,
            side: 2
        }),
        g = (e, n, r) => {
            if (e?.sides.length) {
                let t = e.sides.map(({
                    c: e,
                    size: t
                }) => {
                    let n = Math.min(Math.max(t.x, .15) * 2.2 + .3, 1.4),
                        i = Math.min(Math.max(t.y, .1) * 2.6 + .3, .9);
                    return new U(n, i).translate(e.x, e.y, e.z + (r ? .06 : -.06))
                });
                return ot(t) ?? t[0]
            }
            return er(n.map(e => ({
                ...e,
                w: Math.max(e.w, .12) * 2.6 + .3,
                h: Math.max(e.h, .12) * 2.6 + .3,
                round: !1,
                tilt: 0
            })), t, i, a, o, r)
        },
        v = l(g(u, c.front, !1), h(14674175)),
        y = l(g(d, c.rear, !0), h(16719888)),
        b = Qn(t, i);
    console.log(`WS`, e, JSON.stringify(b), JSON.stringify(i.min.toArray()), JSON.stringify(i.max.toArray()));
    let x = Math.min(.62, b.halfW * .6) * (r ? 1.4 : 1),
        S = l(new R(x, .018, .025).translate(x / 2, .012, 0), new M({
            color: 723724,
            roughness: .5,
            metalness: .3
        }), n * 2),
        C = [new _(-b.halfW * .62, b.baseY, b.baseZ), new _(b.halfW * .02, b.baseY, b.baseZ)],
        w = [p, m, v, y, S];
    return {
        front: p,
        rear: m,
        frontGlow: v,
        rearGlow: y,
        wipers: S,
        wiper: {
            pivots: C,
            tilt: b.found ? b.tilt : r ? .15 : b.tilt,
            length: x
        },
        all: w
    }
}
var nr = new z,
    rr = new V,
    ir = new V,
    ar = new E,
    or = new _(1, 1, 1),
    sr = new z;

function cr(e, t, n, r, i = sr) {
    return ar.set(n, 0, 0), rr.setFromEuler(ar), ir.setFromAxisAngle(new _(0, 0, 1), r * .95), rr.multiply(ir), nr.compose(t, rr, or), i.multiplyMatrices(e, nr)
}
var lr = {
    "mustang-rtr": {
        lamp: /LightB_Material1$/,
        tail: /^red_glass$/
    },
    m2: {
        lamp: /LightD_Material1$/,
        tail: /^red_glass$/
    },
    laferrari: {
        lamp: /^uv1MAT_Light1$|^glass_lishgt$/,
        tail: /^red_glass$/
    },
    "huracan-evo": {
        lamp: /LightA_Material1$|^glass_light$|^emiss$/,
        tail: /^red_glass$/
    },
    tourbillon: {
        lamp: /LightA_Material1$/,
        tail: /^red_glass$/
    },
    "utopia-roadster": {
        lamp: /LightA_Material1$/,
        tail: /^utopiared_glass$/
    },
    huayra: {
        lamp: /^pag_lights$|^pag_runninglight$/,
        tail: /^pag_taillight_L$/,
        brake: /^pag_brakelight$/
    },
    demon: {
        lamp: /^lightglass$/,
        tail: /^redglass$/
    },
    "chiron-ss300": {
        lamp: /^CSR2_Light$|^headlight$|^Park_light$/,
        tail: /^GlassRed$|^brake_park_light$/,
        brake: /^brake_light$/
    },
    "m8-competition": {
        lamp: /^m8f92_lowbeam$|^m8f92_runninglight3$/,
        tail: /^m8f92_taillight$|^m8f92_glass_red$/
    },
    "m4-competition": {
        lamp: /^m4car_emissive1$/,
        tail: /$^/
    },
    jesko: {
        lamp: /^Lights$|^light_ref$/,
        tail: /^GlassRedMtl$/
    },
    "voiture-noire": {
        lamp: /2019LightA_Material$/,
        tail: /^RED_GLASS$/
    },
    revuelto: {
        lamp: /2024LightA_Material$/,
        tail: /^RED_GLASS$/
    },
    urus: {
        lamp: /2024LightA_Material1$/,
        tail: /^Red_Glass$/
    },
    veneno: {
        lamp: /2013LightA_Material1$/,
        tail: /$^/
    },
    valhalla: {
        lamp: /^AMAT_Light1$/,
        tail: /$^/
    },
    valkyrie: {
        lamp: /2020LightA_Material\d*$/,
        tail: /$^/
    },
    svj: {
        lamp: /^svj_glow_pos$/,
        tail: /^svj_glow_back$/,
        brake: /^svj_glow_brake$/
    }
};

function ur(e, t) {
    let n = lr[e];
    return n ? n.brake?.test(t) ? `brake` : n.tail.test(t) ? `tail` : n.lamp.test(t) ? `lamp` : null : null
}
var dr = new Set([`svj`, `mustang-rtr`, `m2`, `revuelto`, `urus`, `veneno`, `valhalla`, `valkyrie`]);
// Cars whose lamp atlas mixes LEDs, lenses and dark housings: only the bright
// texels emit, so the lamp reads as LED strips instead of one glowing block.
var ledLamps = {
    urus: [.35, .7],
    veneno: [.3, .65],
    valhalla: [.35, .7],
    valkyrie: [.12, .4]
};

function ledMask(e, t, [n, r]) {
    e.onBeforeCompile = i => {
        i.fragmentShader = i.fragmentShader.replace(`#include <emissivemap_fragment>`, `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	float ledPeak = max( emissiveColor.r, max( emissiveColor.g, emissiveColor.b ) );
	totalEmissiveRadiance *= ${t === `head` ? `emissiveColor.rgb * ` : ``}smoothstep( ${n.toFixed(3)}, ${r.toFixed(3)}, ledPeak );
#endif`)
    }, e.customProgramCacheKey = () => `led-${t}-${n}-${r}`
}

function fr(e, t, n = !1) {
    return {
        head: e ? 3.2 : n ? 0 : .5,
        tail: t ? 3 : e ? 1.6 : n ? 0 : .15,
        brake: t ? 4 : 0
    }
}
var pr = [`chase`, `hood`, `cockpit`, `left`, `right`, `reverse`],
    mr = {
        hood: {
            pos: {
                dx: 0,
                y: 1.06,
                z: -1.95
            },
            look: {
                dx: 0,
                y: .85,
                z: -32
            }
        },
        left: {
            pos: {
                dx: -4.6,
                y: 1.35,
                z: 2.4
            },
            look: {
                dx: .9,
                y: .75,
                z: -7
            }
        },
        right: {
            pos: {
                dx: 4.6,
                y: 1.35,
                z: 2.4
            },
            look: {
                dx: -.9,
                y: .75,
                z: -7
            }
        },
        reverse: {
            pos: {
                dx: 0,
                y: 1.75,
                z: -8.2
            },
            look: {
                dx: 0,
                y: .9,
                z: 26
            }
        }
    };

function hr(e, t = !0) {
    let n = t ? pr : pr.filter(e => e !== `cockpit`);
    return n[(n.indexOf(e) + 1) % n.length] ?? `chase`
}
var gr = new _(-.4, .98, .1),
    _r = `#f5c400`;

function vr(e, t, n, r) {
    let i = document.createElement(`canvas`);
    i.width = n, i.height = r;
    let a = new F(i);
    a.colorSpace = L;
    let o = new I(new U(e, t), new A({
        map: a,
        toneMapped: !1
    }));
    return o.userData.cabinOnly = !0, {
        canvas: i,
        ctx: i.getContext(`2d`),
        tex: a,
        mesh: o
    }
}
var yr = class {
    group = new C;
    cluster = vr(.3, .1, 768, 256);
    center = vr(.2, .125, 512, 320);
    gear = 0;
    acc = 1;
    rpm = k;
    t = 0;
    constructor() {
        this.cluster.mesh.position.set(-.4, .83, -.6), this.center.mesh.position.set(-.08, .64, -.46);
        for (let e of [this.cluster.mesh, this.center.mesh]) e.lookAt(gr), this.group.add(e);
        this.group.name = `revuelto-dash`
    }
    update(e, t, n) {
        this.t += n, this.acc += n, this.gear = i(this.gear, e, t);
        let r = Math.max(k, Math.min(Ye, Oe(this.gear, e))) + (t && e < 5 ? 2500 : 0);
        this.rpm += (r - this.rpm) * Math.min(1, n * 10), !(this.acc < 1 / 20) && (this.acc = 0, this.drawCluster(e, t), this.drawCenter(e))
    }
    drawCluster(e, t) {
        let {
            ctx: n,
            tex: r
        } = this.cluster;
        n.fillStyle = `#050505`, n.fillRect(0, 0, 768, 256);
        let i = Math.PI * .8,
            a = Math.PI * 2.2,
            o = this.rpm / Ye;
        for (let e = 0; e < 40; e++) {
            let t = e / 40,
                r = i + (a - i) * t;
            n.strokeStyle = t < o ? t > .85 ? `#ff2a1a` : _r : `#2a2a2a`, n.lineWidth = 16, n.beginPath(), n.arc(384, 150, 120, r, r + (a - i) / 40 * .7), n.stroke()
        }
        n.fillStyle = `#888`, n.font = `bold 16px sans-serif`, n.textAlign = `center`;
        for (let e = 0; e <= 9; e++) {
            let t = i + (a - i) * (e * 1e3 / Ye);
            if (e * 1e3 > 9500) break;
            n.fillText(String(e), 384 + Math.cos(t) * 92, 150 + Math.sin(t) * 92 + 6)
        }
        n.fillStyle = `#fff`, n.font = `bold 72px sans-serif`, n.fillText(String(Math.round(e)), 384, 160), n.font = `16px sans-serif`, n.fillStyle = `#aaa`, n.fillText(`km/h`, 384, 184), n.fillStyle = _r, n.font = `bold 40px sans-serif`, n.fillText(String(this.gear + 1), 384, 92), n.textAlign = `left`, n.fillStyle = _r, n.font = `bold 22px sans-serif`, n.fillText(`CORSA`, 30, 50), n.fillStyle = `#aaa`, n.font = `16px sans-serif`, n.fillText(`V12 + HPEV`, 30, 78);
        let s = .55 + .4 * Math.sin(this.t * .2);
        n.strokeStyle = `#555`, n.lineWidth = 2, n.strokeRect(30, 100, 160, 16), n.fillStyle = `#29c46a`, n.fillRect(32, 102, 156 * s, 12), n.fillStyle = `#aaa`, n.fillText(`BATTERY ` + Math.round(s * 100) + `%`, 30, 140), n.textAlign = `right`, n.fillStyle = t ? _r : `#666`, n.font = `bold 22px sans-serif`, n.fillText(Math.round(this.rpm) + ` RPM`, 738, 50), n.fillStyle = `#aaa`, n.font = `16px sans-serif`, n.fillText(`OIL 108°C`, 738, 78), n.fillText(`TYRES OK`, 738, 104);
        let c = Math.min(1, Math.abs(e) / 350);
        n.strokeStyle = `#555`, n.strokeRect(578, 120, 160, 16), n.fillStyle = _r, n.fillRect(580, 122, 156 * c, 12), r.needsUpdate = !0
    }
    drawCenter(e) {
        let {
            ctx: t,
            tex: n
        } = this.center;
        t.fillStyle = `#0a0a0c`, t.fillRect(0, 0, 512, 320), t.fillStyle = `#16161a`, t.fillRect(0, 0, 512, 40), t.fillStyle = _r, t.font = `bold 20px sans-serif`, t.textAlign = `left`, t.fillText(`LAMBORGHINI`, 16, 27);
        let r = new Date;
        t.textAlign = `right`, t.fillStyle = `#ddd`, t.fillText(r.getHours().toString().padStart(2, `0`) + `:` + r.getMinutes().toString().padStart(2, `0`), 496, 27), t.fillStyle = `#1b2128`, t.fillRect(16, 56, 300, 248), t.strokeStyle = `#2f3a46`, t.lineWidth = 6;
        for (let e = 0; e < 6; e++) t.beginPath(), t.moveTo(16, 70 + e * 45), t.lineTo(316, 40 + e * 50), t.stroke();
        let i = this.t * e * .05 % 40;
        t.strokeStyle = _r, t.lineWidth = 8, t.setLineDash([24, 16]), t.lineDashOffset = -i, t.beginPath(), t.moveTo(166, 304), t.bezierCurveTo(170, 220, 120, 160, 200, 56), t.stroke(), t.setLineDash([]), t.fillStyle = `#fff`, t.beginPath(), t.moveTo(166, 250), t.lineTo(154, 276), t.lineTo(178, 276), t.fill(), t.textAlign = `left`, t.fillStyle = `#aaa`, t.font = `15px sans-serif`, t.fillText(`ENERGY FLOW`, 332, 76), t.fillStyle = `rgba(41,196,106,${.4+.6*((Math.sin(this.t*3)+1)/2)})`, t.fillRect(332, 88, 164, 10), t.fillStyle = `#aaa`, t.fillText(`G-FORCE`, 332, 140), t.strokeStyle = `#444`, t.lineWidth = 2, t.beginPath(), t.arc(414, 200, 44, 0, Math.PI * 2), t.stroke(), t.fillStyle = _r, t.beginPath(), t.arc(414 + Math.sin(this.t) * 10, 200 - Math.min(30, e / 12), 6, 0, Math.PI * 2), t.fill(), t.fillStyle = `#ddd`, t.font = `bold 22px sans-serif`, t.fillText(`♪ RADIO 98.1`, 332, 290), n.needsUpdate = !0
    }
};

function br(e, t, n, r) {
    let i = t > 120 ? 1 : t < 65 ? 0 : e.lift,
        a = e.lift + (i - e.lift) * (1 - Math.exp(-1.2 * r)),
        o = n && t > 15 ? -.18 : 0;
    return {
        lift: a,
        tilt: e.tilt + (o - e.tilt) * (1 - Math.exp(-2 * r))
    }
}
var xr = .05;

function Sr(e, t, n, r, i) {
    let a = n && !r && t > 5 ? 1 : 0,
        o = a > e.lift ? 2.2 : 1.1,
        s = e.lift + (a - e.lift) * (1 - Math.exp(-o * i)),
        c = r && t > 15 ? -.18 : -.05 * s;
    return {
        lift: s,
        tilt: e.tilt + (c - e.tilt) * (1 - Math.exp(-2 * i))
    }
}
var Cr = .2,
    wr = -.16;

function Tr(e, t, n) {
    return e + (+!!t - e) * (1 - Math.exp(-(t ? 1.6 : 1.1) * n))
}

function Er(e, t, n) {
    return t ? 0 : e / 3.6 / Math.max(.05, n)
}
var Dr = .49;

function Or(e) {
    return -Math.max(-1, Math.min(1, e)) * Dr
}
var kr = {
        version: 1,
        asset_id: `90e17746-bc92-40db-a754-db536fbe312f`,
        project_id: `6c4d8497-bdfb-463f-a832-2a55460f42eb`,
        url: `/__l5e/assets-v1/75fcc3eb-7460-4dba-942b-954a404b80fc/bridge.glb`,
        r2_key: `a/v1/6c4d8497-bdfb-463f-a832-2a55460f42eb/90e17746-bc92-40db-a754-db536fbe312f/bridge.glb`,
        original_filename: `bridge.glb`,
        size: 253460,
        content_type: `model/gltf-binary`,
        created_at: `2026-11-19T03:11:44Z`
    },
    Ar = {
        version: 1,
        asset_id: `aa06a3ef-31d8-4999-a9bd-b1fe7bf2bcd4`,
        project_id: `6c4d8497-bdfb-463f-a832-2a55460f42eb`,
        url: `/__l5e/assets-v1/02dd9456-a7eb-49af-bde7-06f1e2bc196b/highway-kit.glb`,
        r2_key: `a/v1/6c4d8497-bdfb-463f-a832-2a55460f42eb/aa06a3ef-31d8-4999-a9bd-b1fe7bf2bcd4/highway-kit.glb`,
        original_filename: `highway-kit.glb`,
        size: 557412,
        content_type: `model/gltf-binary`,
        created_at: `2026-11-19T03:11:49Z`
    },
    Y = e => {
        let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
        return t - Math.floor(t)
    },
    jr = -.15,
    Mr = class {
        meshes;
        n = 0;
        constructor(e) {
            this.meshes = e
        }
        add(e) {
            if (!(this.n >= (this.meshes[0]?.instanceMatrix.count ?? 0))) {
                for (let t of this.meshes) t.setMatrixAt(this.n, e);
                this.n++
            }
        }
        commit() {
            for (let e of this.meshes) e.count = this.n, e.visible = this.n > 0, e.instanceMatrix.needsUpdate = !0;
            this.n = 0
        }
    };

function Nr(e) {
    let t = [];
    return e.traverse(e => {
        e.isMesh && t.push(e)
    }), t
}

function Pr(e, t, n, r) {
    return e.updateMatrixWorld(!0), new Mr(Nr(e).map(e => {
        let i = e.geometry.clone();
        for (let e of Object.keys(i.attributes)) {
            let t = i.getAttribute(e);
            if (t.array instanceof Float32Array && !t.isInterleavedBufferAttribute) continue;
            let n = new Float32Array(t.count * t.itemSize);
            for (let e = 0; e < t.count; e++)
                for (let r = 0; r < t.itemSize; r++) n[e * t.itemSize + r] = t.getComponent(e, r);
            i.setAttribute(e, new Ie(n, t.itemSize))
        }
        i.applyMatrix4(e.matrixWorld);
        let a = e.material;
        /glow/i.test(a.name) && !r.includes(a) && r.push(a);
        let o = new O(i, a, t);
        return o.frustumCulled = !1, o.count = 0, o.visible = !1, n.add(o), o
    }))
}

function Fr(e, t, n) {
    let r = document.createElement(`canvas`);
    r.width = e, r.height = t, n(r.getContext(`2d`));
    let i = new F(r);
    return i.colorSpace = L, i.wrapS = i.wrapT = T, i
}
var Ir = class {
    low;
    ahead;
    behind;
    loaded = !1;
    hasPines = !1;
    root = new C;
    glow = [];
    tunnelTiles = null;
    bridge = sn();
    water;
    waterTex;
    banks = [];
    mountain = null;
    pines = null;
    bgTrees = null;
    store = null;
    m = new z;
    q = new V;
    p = new _;
    s = new _(1, 1, 1);
    up = new _(0, 1, 0);
    constructor(e, t, n, r) {
        this.low = t, this.ahead = n, this.behind = r, e.add(this.root), this.root.add(this.bridge), this.bridge.visible = !1, this.waterTex = Fr(256, 256, e => {
            e.fillStyle = `#808080`, e.fillRect(0, 0, 256, 256);
            for (let t = 0; t < 900; t++) {
                let n = 110 + Math.floor(Y(t) * 40);
                e.fillStyle = `rgb(${n},${n},255)`, e.fillRect(Y(t * 3) * 256, Y(t * 5) * 256, 6 + Y(t * 7) * 20, 1 + Y(t * 9) * 2)
            }
        }), this.waterTex.colorSpace = ``, this.waterTex.repeat.set(40, 40);
        let i = new M({
            color: 2050652,
            roughness: .12,
            metalness: .35,
            normalMap: this.waterTex,
            normalScale: new d(.35, .35)
        });
        this.water = new I(new U(1400, et - je + 160), i), this.water.rotation.x = -Math.PI / 2, this.water.visible = !1, this.root.add(this.water);
        let a = Fr(256, 256, e => {
            e.fillStyle = `#4e5a33`, e.fillRect(0, 0, 256, 256);
            for (let t = 0; t < 5e3; t++) e.fillStyle = [`#5d6b3a`, `#3f4a29`, `#6d6650`, `#7a7462`][t % 4], e.fillRect(Y(t) * 256, Y(t * 2) * 256, 2 + Y(t * 3) * 4, 2)
        });
        a.repeat.set(60, 3);
        let o = new M({
            map: a,
            roughness: 1
        });
        for (let e = 0; e < 2; e++) {
            let e = new I(new U(1400, Math.hypot(28, 14)), o);
            e.visible = !1, this.banks.push(e), this.root.add(e)
        }
    }
    async load() {
        let e = async e => lt(await at(e)), [t, n, r] = await Promise.all([Promise.resolve(null), Promise.resolve(null), e(Ar.url).catch(e => (console.error(`highway model`, e), null))]);
        if (t) {
            this.tunnelTiles = Pr(t, 4, this.root, this.glow);
            let e = new P().setFromObject(t);
            this.mountain = Lr(e.min.x, e.max.x, e.max.y + jr), this.mountain.visible = !1, this.root.add(this.mountain)
        }
        if (n && cn(n) && this.bridge.add(n), r) {
            let e = r.getObjectByName(`pine`),
                t = r.getObjectByName(`bgtree`);
            for (let n of [e, t]) n?.traverse(e => {
                let t = e.material;
                t && (t.alphaTest = Math.max(t.alphaTest, .4), t.transparent = !1, t.side = 2)
            });
            e && (this.pines = Pr(e, this.low ? 32 : 64, this.root, this.glow), this.hasPines = !0), t && (this.bgTrees = Pr(t, this.low ? 25 : 54, this.root, this.glow));
            let n = r.getObjectByName(`store`);
            n && (this.store = n, n.visible = !1, this.root.add(n))
        }
        return this.loaded = !0, this.root
    }
    zOf(e, t, n = 0) {
        let r = e - Ne(e) + t;
        return r + n < e - this.behind - 60 && (r += 6400), r - 6400 + n >= e - this.behind - 60 && (r -= 6400), -(r - e)
    }
    visible(e, t = 0, n = 0) {
        return e > -this.ahead - n && e - t < this.behind + n
    }
    update(e, t, n) {
        let {
            m: r,
            q: i,
            p: a,
            s: o,
            up: s
        } = this;
        if (this.tunnelTiles) {
            for (let t = 0; t < 8; t++) {
                let n = this.zOf(e, N + t * xe, xe);
                this.visible(n, 126.9, 10) && (r.makeTranslation(0, jr, n), this.tunnelTiles.add(r))
            }
            this.tunnelTiles.commit()
        }
        if (this.mountain) {
            let t = _e - N,
                n = this.zOf(e, N, t);
            this.mountain.visible = this.visible(n, t, 260), this.mountain.position.z = n
        }
        let c = this.zOf(e, oe, 490),
            l = this.visible(c, 490, 120);
        this.bridge.visible = l, this.bridge.position.z = c;
        let u = this.zOf(e, je, et - je),
            d = u - (et - je);
        if (this.water.visible = this.banks[0].visible = this.banks[1].visible = l, l) {
            this.water.position.set(0, -12, (u + d) / 2), this.waterTex.offset.set(n * .01, n * .02);
            let e = Math.atan2(14, 28),
                [t, r] = this.banks;
            t.rotation.set(-Math.PI / 2 - e, 0, 0), t.position.set(0, -7, u - 14), r.rotation.set(-Math.PI / 2 + e, 0, 0), r.position.set(0, -7, d + 14)
        }
        let f = this.low ? 150 : this.ahead;
        if (this.pines) {
            let t = Math.floor((e - this.behind) / 9);
            for (let n = t; n * 9 < e + f; n++) {
                let t = n * 9;
                if (re(t) === `night-highway` && !(Qe(t) || Pe(t + 40) || Pe(t - 40)))
                    for (let c of [-1, 1]) {
                        let l = Y(n * 2 + +(c > 0));
                        if (l < .15 || c > 0 && Math.abs(Ne(t) - 4200) < 30) continue;
                        let u = .75 + Y(n * 7.3 + c) * .5;
                        i.setFromAxisAngle(s, l * 6.28), a.set(c * (12 + l * 22), 0, -(t - e)), r.compose(a, i, o.set(u, u * (.85 + l * .3), u)), this.pines.add(r)
                    }
            }
            this.pines.commit()
        }
        if (this.bgTrees) {
            let t = Math.floor((e - this.behind) / 6);
            for (let n = t; n * 6 < e + this.ahead; n++) {
                let t = n * 6;
                if (re(t) === `night-highway` && !(Qe(t) || Pe(t + 60) || Pe(t - 60)))
                    for (let c of [-1, 1]) {
                        let l = Y(n * 5 + c * 3);
                        if (c > 0 && Math.abs(Ne(t) - 4200) < 40) continue;
                        let u = 1 + Y(n * 3.3 + c) * .6;
                        i.setFromAxisAngle(s, l * 6.28), a.set(c * (38 + l * 30), 0, -(t - e)), r.compose(a, i, o.set(u, u, u)), this.bgTrees.add(r)
                    }
            }
            this.bgTrees.commit()
        }
        if (this.store) {
            let t = this.zOf(e, y);
            this.store.visible = this.visible(t, 0, 30), this.store.position.set(25.4, 0, t), this.store.rotation.y = Math.PI
        }
        for (let e of this.glow) e.emissiveIntensity = .25 + t * 1.6
    }
    dispose() {
        this.root.traverse(e => {
            let t = e;
            t.isMesh && t.geometry.dispose()
        }), this.root.removeFromParent()
    }
};

function Lr(e, t, n) {
    let r = _e - N,
        i = (e + t) / 2,
        a = (t - e) / 2 + 16,
        o = n + 7,
        s = n - .75,
        c = o - .6,
        l = new U(560, r + 160, 112, 64).rotateX(-Math.PI / 2),
        u = l.attributes.position,
        d = [],
        f = new j(5201201),
        p = new j(7762026),
        m = new j(6247488),
        h = new j;
    for (let e = 0; e < u.count; e++) {
        let t = u.getX(e) + i,
            n = Math.round(((r + 160) / 2 - u.getZ(e)) / ((r + 160) / 64)),
            o = n <= 6 ? 80 - n * 80 / 6 : n <= 58 ? -(n - 6) * r / 52 : -r - (n - 64 + 6) * 80 / 6,
            s = Math.max(0, o, -r - o),
            l = Math.abs(t - i),
            g = 34 + 30 * Math.sin(o * .006 + 1.3) + 14 * Math.sin(o * .021),
            _ = Math.max(0, l - a),
            v = Math.max(0, Math.min(-o, o + r)),
            y = (Y(e) - .5) * 2.4,
            b = Math.min(28, v * .55) * (.75 + .25 * Math.sin(t * .045 + o * .01)),
            x = c + g * (1 - Math.exp(-_ / 50)) + b + (v > 2 ? y : 0),
            S = o;
        s > 0 && (l < a ? (S = o > 0 ? 0 : -r, x = c) : x = Math.max(-.6, x * Math.exp(-s / (24 + _ * .4)) - 1.2) + y * .4), u.setXYZ(e, t, x, S);
        let C = Math.min(1, Math.abs(x - c) / 40);
        h.copy(f).lerp(m, Y(e * 3) * .5).lerp(p, C * .8 + (Y(e * 7) > .85 ? .3 : 0)), d.push(h.r, h.g, h.b)
    }
    l.setAttribute(`color`, new Ae(d, 3)), l.computeVertexNormals();
    let g = new M({
            vertexColors: !0,
            roughness: 1,
            flatShading: !0,
            side: 2
        }),
        _ = new C;
    _.add(new I(l, g));
    let v = Fr(128, 128, e => {
            e.fillStyle = `#8d877d`, e.fillRect(0, 0, 128, 128);
            for (let t = 0; t < 1500; t++) e.fillStyle = t % 2 ? `#99938a` : `#7f796f`, e.fillRect(Y(t) * 128, Y(t * 2) * 128, 2, 2);
            e.fillStyle = `rgba(40,36,30,0.35)`;
            for (let t = 0; t < 128; t += 32) e.fillRect(0, t, 128, 2), e.fillRect(t, 0, 2, 128);
            e.fillStyle = `rgba(30,26,22,0.25)`;
            for (let t = 0; t < 40; t++) e.fillRect(Y(t * 11) * 128, 0, 1 + Y(t * 13) * 2, 40 + Y(t * 17) * 88)
        }),
        y = new M({
            map: v,
            roughness: .9
        }),
        b = new M({
            color: 7170143,
            roughness: .8
        }),
        x = Fr(64, 8, e => {
            for (let t = 0; t < 8; t++) e.fillStyle = t % 2 ? `#e8c21a` : `#1d1d1d`, e.fillRect(t * 8, 0, 8, 8)
        });
    x.repeat.set(12, 1);
    let S = new M({
            map: x,
            roughness: .6
        }),
        w = 1.4,
        T = i - a,
        E = i + a,
        D = (e, t, n, r, i, a, o = w) => {
            let s = new I(new R(t - e, r - n, o), a);
            if (s.position.set((e + t) / 2, (n + r) / 2, i), a.map === v) {
                let i = s.geometry.attributes.uv;
                for (let a = 0; a < i.count; a++) i.setXY(a, i.getX(a) * (t - e) / 6, i.getY(a) * (r - n) / 6)
            }
            _.add(s)
        };
    for (let n of [0, 1]) {
        let i = n === 0 ? w / 2 : -r - w / 2;
        D(T, E, s, o, i, y), D(T, e + .9, -1, s, i, y), D(t - .7, E, -1, s, i, y), D(-12.4, -10.6, -.2, s, i, y), D(T - .4, E + .4, o, o + .5, i, b, 2.4);
        let a = n === 0 ? 1.42 : -r - w - .02;
        D(e + .9, t - .7, s - .01, s + .45, a, S, .05)
    }
    return _
}
var Rr = 3.6,
    zr = 1.6,
    Br = 14,
    Vr = 260,
    X = 110,
    Hr = 24,
    Z = 370,
    Ur = {
        m5: `hatch`,
        "mustang-blue": `mustang`,
        "mustang-black": `mustang`,
        "bmw-m3": `bmw`,
        "porsche-gt3": `porsche`,
        "bugatti-chiron": `bugatti`,
        "ferrari-sf90": `ferrari`,
        bus: `bus`,
        truck: `truck`,
        suv: `suv`,
        sedan: `sedan`,
        hatch: `hatch`,
        pickup: `pickup`
    },
    Wr = {
        hatch: w.hatch,
        sedan: w.sedan,
        suv: w.suv,
        pickup: w.pickup,
        bus: w.bus,
        truck: w.truck,
        mustang: w[`mustang-blue`],
        bmw: w[`bmw-m3`],
        porsche: w[`porsche-gt3`],
        bugatti: w[`bugatti-chiron`],
        ferrari: w[`ferrari-sf90`]
    },
    Q = e => {
        let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
        return t - Math.floor(t)
    },
    $ = (e, t, n) => e + (t - e) * n;

function Gr(e, t, n) {
    let r = document.createElement(`canvas`);
    r.width = e, r.height = t;
    let i = r.getContext(`2d`);
    if (!i) throw Error(`Canvas context unavailable`);
    n(i);
    let a = new F(r);
    return a.colorSpace = L, a.wrapS = a.wrapT = T, a.anisotropy = 8, a
}

function Kr(e, t, n, r, i, a) {
    for (let o = 0; o < r; o++) {
        e.fillStyle = i[o % i.length] ?? `#45474c`;
        let r = a[0] + Math.random() * (a[1] - a[0]);
        e.fillRect(Math.random() * t, Math.random() * n, r, r)
    }
}

function qr(e) {
    let t = 1024,
        n = 1024;
    return Gr(t, n, r => {
        if (r.fillStyle = `#3a3c40`, r.fillRect(0, 0, t, n), e) {
            r.filter = `grayscale(.85) contrast(.82) brightness(.81)`;
            for (let i = 0; i < n; i += 256)
                for (let n = 0; n < t; n += 256) r.drawImage(e, n, i, 256, 256);
            r.filter = `none`;
            r.fillStyle = `rgba(27,25,22,0.32)`, r.fillRect(0, 0, t, n)
        } else Kr(r, t, n, 12e3, [`#3d3f42`, `#36383b`, `#414346`, `#383a3d`], [.5, 1.5]);
        let i = t / Br;
        for (let e = 0; e < 3; e++) {
            let t = (zr + Rr * (e + .5)) * i;
            for (let e of [-.85, .85]) {
                let a = r.createLinearGradient(t + e * i - 18, 0, t + e * i + 18, 0);
                a.addColorStop(0, `rgba(20,20,22,0)`), a.addColorStop(.5, `rgba(20,20,22,0.22)`), a.addColorStop(1, `rgba(20,20,22,0)`), r.fillStyle = a, r.fillRect(t + e * i - 18, 0, 36, n)
            }
        }
        r.fillStyle = `#c9c5ba`, r.fillRect(zr * i - 6, 0, 8, n), r.fillRect(12.4 * i - 2, 0, 8, n);
        let a = n / Hr;
        for (let e of [1, 2]) {
            let t = (zr + Rr * e) * i - 3;
            for (let e = 0; e < Hr; e += 12) r.fillRect(t, e * a, 6, 4 * a)
        }
        r.fillStyle = `rgba(230,230,220,0.35)`;
        for (let e = 0; e < n; e += 14) r.fillRect(zr * i - 22, e, 12, 6), r.fillRect(916.9714285714285, e, 12, 6);
        paintRoadSnow(r, t, n, i, zr, Rr, Br)
    })
}

function Jr() {
    return Gr(512, 512, e => {
        e.fillStyle = `#4b5038`, e.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 42; i++) {
            const x = Q(i * 9 + 7) * 512, y = Q(i * 23 + 4) * 512, radius = 25 + Q(i * 5) * 48;
            for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
                const cx = x + dx, cy = y + dy;
                if (cx < -radius || cx > 512 + radius || cy < -radius || cy > 512 + radius) continue;
                const shade = e.createRadialGradient(cx, cy, 0, cx, cy, radius);
                shade.addColorStop(0, i % 3 ? `rgba(94,87,61,.31)` : `rgba(35,45,30,.50)`);
                shade.addColorStop(1, `rgba(54,56,36,0)`);
                e.fillStyle = shade; e.fillRect(cx - radius, cy - radius, 2 * radius, 2 * radius);
            }
        }
        Kr(e, 512, 512, 12500, [`#55564399`, `#393f2c88`, `#69634e88`, `#454838bb`], [1, 3]);
        drawSnowGround(e, 512);
    })
}

function Yr() {
    return Gr(256, 256, e => {
        e.fillStyle = `#8d8a84`, e.fillRect(0, 0, 256, 256), Kr(e, 256, 256, 9e3, [`#9a978f`, `#7f7c76`, `#a5a29a`], [1, 3])
    })
}

function Xr(e) {
    return Gr(512, 192, t => {
        t.fillStyle = `#0f6b3a`, t.fillRect(0, 0, 512, 192), t.strokeStyle = `#f2f2f2`, t.lineWidth = 6, t.strokeRect(8, 8, 496, 176), t.fillStyle = `#f7f7f7`, t.font = `bold 46px Arial, sans-serif`, t.textBaseline = `middle`, e.forEach((e, n) => t.fillText(e, 30, 60 + n * 70))
    })
}

function Zr(e) {
    let t = Gr(128, 128, t => {
        let n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
        for (let [t, r] of e) n.addColorStop(t, r);
        t.fillStyle = n, t.fillRect(0, 0, 128, 128)
    });
    return t.wrapS = t.wrapT = tt, t
}
var Qr = {
        x: .275,
        y: .68,
        z: 2.37
    },
    $r = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uSeed;
  void main() {
    vUv = uv;
    vec3 p = position;
    // turbulent wobble grows toward the tip
    float t = uv.y;
    p.x += sin(uTime * 41.0 + t * 9.0 + uSeed) * 0.02 * t;
    p.y += cos(uTime * 37.0 + t * 7.0 + uSeed * 2.0) * 0.02 * t;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,
    ei = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uSeed;
  uniform float uCore;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y);
  }
  void main() {
    float t = vUv.y; // 0 = exhaust tip, 1 = flame end
    float ang = vUv.x * 6.2831;
    float turb = n(vec2(ang * 1.5 + uSeed, t * 6.0 - uTime * 28.0)) * 0.6
               + n(vec2(ang * 3.0, t * 14.0 - uTime * 45.0)) * 0.4;
    float body = pow(1.0 - t, 1.3) * (0.55 + turb * 0.9);
    body *= smoothstep(0.0, 0.06, t);
    vec3 blue = vec3(0.45, 0.65, 1.0);
    vec3 white = vec3(1.0, 0.95, 0.85);
    vec3 orange = vec3(1.0, 0.45, 0.08);
    vec3 red = vec3(0.7, 0.08, 0.02);
    vec3 col = mix(blue, white, smoothstep(0.02, 0.15, t));
    col = mix(col, orange, smoothstep(0.15, 0.45, t));
    col = mix(col, red, smoothstep(0.55, 0.95, t));
    col = mix(col, mix(blue, white, t * 3.0), uCore);
    float a = clamp(body * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(col * (1.6 + uCore), a);
  }
`,
    // Only panes with obstructive tint/reflections; exterior and light lenses keep the source materials.
    cockpitPanes = {
        svj: ["GLASS"],
        urus: ["LLamborghini_UrusPHEVRewardRecycled_2024Window_Material1"],
        veneno: ["lLamborghini_VenenoGold_2013Window_Material1"],
        valhalla: ["AMAT_Glass_005", "Aglass_color"],
        valkyrie: ["M_2020_Aston_Martin_Valkyrie_Spirit_AstonMartin_ValkyrieSpirit_2020Window_Material", "M_2020_Aston_Martin_Valkyrie_Spirit_AstonMartin_ValkyrieSpirit_2020WindowInside_Material"],
        demon: ["material"], // Demon GLB names the cabin panes "material"; GLASS is used by the lights.
        "huracan-evo": ["EVOLamborghini_HuracanEVOTNR0_2021Window_Material1"],
        chiron: ["ChironMI_Glass1"],
        tourbillon: ["bBugatti_Tourbillon_2026Window_Material1"],
        jesko: ["win_int", "GlassMtl"],
        "utopia-roadster": ["utopiaPagani_UtopiaRoadster_2024Window_Material1"],
        huayra: ["pag_glass"],
        "m4-competition": ["m4car_glass1"],
        "m8-competition": ["m8f92_glass"]
    },
    ti = class {
        canvas;
        overlay;
        onReady;
        playerKey = `revuelto`;
        playerLoad = 0;
        worldPromise;
        warmSignature;
        shadowAt = 0;
        chironRig = null;
        playerLocal = new z;
        cockpitGlass = [];
        cockpitGlassMaterials = [];
        cockpitGlassEnabled = false;
        collectCockpitGlass() {
            const panes = cockpitPanes[this.playerKey];
            if (!panes || !this.player) return;
            const replacements = new Map();
            const replace = material => {
                if (!panes.includes(material?.name)) return material;
                if (!replacements.has(material)) replacements.set(material, new A({
                    name: material.name, color: 0x8095a3, opacity: .08,
                    transparent: true, depthWrite: false, side: material.side, forceSinglePass: true
                }));
                return replacements.get(material);
            };
            this.player.traverse(mesh => {
                if (!mesh.isMesh) return;
                const exterior = mesh.material;
                const interior = Array.isArray(exterior) ? exterior.map(replace) : replace(exterior);
                if (Array.isArray(interior) ? interior.some((mat, i) => mat !== exterior[i]) : interior !== exterior) {
                    this.cockpitGlass.push({mesh, exterior, interior});
                }
            });
            this.cockpitGlassMaterials = [...replacements.values()];
        }
        setCockpitGlass(enabled) {
            if (enabled === this.cockpitGlassEnabled) return;
            this.cockpitGlassEnabled = enabled;
            for (const {mesh, exterior, interior} of this.cockpitGlass) mesh.material = enabled ? interior : exterior;
        }
        clearCockpitGlass() {
            this.setCockpitGlass(false);
            for (const material of this.cockpitGlassMaterials) material.dispose();
            this.cockpitGlass.length = this.cockpitGlassMaterials.length = 0;
        }
        async selectPlayerCar(e) {
            if (this.player && this.playerKey === e) return;
            const light = this.low && (e === `revuelto` || e === `mustang-rtr`);
            let t = ++this.playerLoad,
                n = await st(e, light).catch(error => { if (!light) throw error; return st(e); });
            if (this.disposed || t !== this.playerLoad) return;
            this.clearCockpitGlass();
            this.damage?.repair(), this.player?.removeFromParent(), this.playerShadow?.removeFromParent(), this.sunShadow?.removeFromParent(), this.playerTail = [], this.playerHead = [], this.playerBrakeOnly = [], this.playerWipers = [], this.playerWheels = [], this.lightHalos = [], this.flames = [], this.engineBrakeLight = null, this.wing = void 0, this.chironRig = null, this.quadLeds = null, this.steeringWheel = null, this.cabinOnly = [], this.playerKey = e;
            let r = n.clone(!0);
            this.revDash = null, this.setupPlayer(r), this.refreshCarCustom(), this.collectCockpitGlass(), this.canvas.dataset.playerCar = e
        }
        refreshCarCustom() {
            if (this.player) try {
                it(this.player, this.playerKey, S(localStorage)[this.playerKey])
            } catch (e) {
                console.warn(`car custom`, e)
            }
            if (this.player) try {
                We(this.player, this.playerKey, ge(De(localStorage), this.playerKey))
            } catch (e) {
                console.warn(`license plates`, e)
            }
        }
        setupChiron(e) {
            ft(e, this.low), e.traverse(e => {
                e.userData.cabinOnly && this.cabinOnly.push(e)
            });
            let t = tr(`bugatti`, e, 1, !1);
            this.chironRig = t;
            for (let n of t.all) n.count = n === t.wipers ? 2 : 1, e.add(n);
            e.traverse(e => {
                e instanceof I && e.userData.wheel && (e.rotation.order = `YXZ`, this.playerWheels.push({
                    mesh: e,
                    radius: e.userData.radius || .34,
                    front: e.userData.front === !0 || /_[LR]F$/.test(e.name)
                }))
            }), this.headL.position.set(-.8, .7, -1.95), this.headR.position.set(.8, .7, -1.95), this.headL.target.position.set(-.9, 0, -30), this.headR.target.position.set(.9, 0, -30), this.low || e.add(this.headL, this.headR, this.headL.target, this.headR.target), this.playerShadow = this.addContactShadow(this.scene, 2.3, 4.6), this.sunShadow = this.addContactShadow(this.scene, 2.9, 5.5), this.sunShadow.position.y = .016, this.wing = e.getObjectByName(`active-wing`), this.steeringWheel = e.getObjectByName(`steering-wheel`) ?? null, this.wingBaseY = this.wing?.position.y ?? 0, this.wingRise = .14, this.player = e, this.quadLeds = this.makeQuadLeds(e), this.scene.add(e), this.attachDamage(e), this.canvas.dataset.playerCar = `chiron`
        }
        makeQuadLeds(e) {
            try {
                return Xt(e, this.playerKey)
            } catch (e) {
                return console.warn(`quad leds`, e), null
            }
        }
        low = Ge({
            userAgent: navigator.userAgent,
            memory: navigator.deviceMemory,
            cores: navigator.hardwareConcurrency || 4,
            touch: navigator.maxTouchPoints > 0
        });
        quality = new ye;
        width = 1;
        height = 1;
        lastFrame = 0;
        baseDpr = 1;
        rainColor = new j(7371398);
        matrix = new z;
        quaternion = new V;
        scaleVector = new _;
        positionVector = new _;
        renderer;
        scene = new n;
        camera = new pe(62, 1, .1, 900);
        sun;
        hemi;
        fog;
        sky = new j;
        daySky;
        dayColor = new j(11127784);
        duskColor = new j(3814736);
        nightColor = new j(329485);
        tunnelColor = new j(1315343);
        roadTex;
        grassTex;
        roadMat;
        reflectionMaps;
        contactTex;
        roadDetail;
        disposed = !1;
        lightHalos = [];
        playerShadow;
        sunShadow;
        posts;
        trunks;
        crowns;
        lampPoles;
        lampHeads;
        lampPools;
        lampHeadMat;
        lampPoolMat;
        tunnel;
        newTunnel = !1;
        map;
        waterClip = [new B(new _(0, 0, 1), 0), new B(new _(0, 0, -1), 0)];
        bridgeClip = [new B(new _(0, 0, 1), 0), new B(new _(0, 0, -1), 0)];
        leftRailClip = [new B(new _(0, 0, 1), 0), new B(new _(0, 0, -1), 0)];
        oppClip = [new B(new _(0, 0, 1), 0), new B(new _(0, 0, -1), 0)];
        oppRailClip = [new B(new _(0, 0, 1), 0), new B(new _(0, 0, -1), 0)];
        oppRoadMat = null;
        barrierStuds = null;
        crashCushion = null;
        sunsetColor = new j(15242330);
        sunWhite = new j(16773596);
        sunGold = new j(16753756);
        tunnelLightMat;
        tunnelLamp;
        bridges = [];
        gantries = [];
        radars = [];
        player = null;
        quadLeds = null;
        damage = null;
        wing;
        steeringWheel = null;
        revDash = null;
        cabinOnly = [];
        eyeVector = new _;
        lookVector = new _;
        wingBaseY = .96;
        wingRise = .17;
        aero = {
            lift: 0,
            tilt: 0
        };
        buildings;
        rooftops;
        cityMaterial;
        playerTail = [];
        playerHead = [];
        playerBrakeOnly = [];
        playerWheels = [];
        body = Tn();
        head = Nn();
        headEuler = new E(0, 0, 0, `YXZ`);
        headQuat = new V;
        engineBrakeLight = null;
        rimWarm = new ie(16757575, 1.5);
        rimCool = new ie(8368895, .8);
        roadBeamMesh = null;
        headL;
        headR;
        flames = [];
        flameAmt = 0;
        flameLen = 0;
        popT = 0;
        templates = new Map;
        policeCar = null;
        policeRed = null;
        policeBlue = null;
        sprites = [];
        smokeTex;
        sparkTex;
        rain;
        rainPos;
        time = 0;
        camX = 0;
        camPull = 0;
        camView = `chase`;
        ready = !1;
        constructor(e, t, n) {
            this.canvas = e, this.overlay = t, this.onReady = n, this.gfxLevel = ze(localStorage, this.low);
            let r = Ee(this.gfxLevel, window.devicePixelRatio || 1, this.low);
            this.baseDpr = r, this.renderer = new Ke({
                canvas: e,
                antialias: false,
                powerPreference: `high-performance`,
                stencil: !1,
                precision: `highp`
            });
            const gl = this.renderer.getContext();
            const debug = gl.getExtension(`WEBGL_debug_renderer_info`);
            this.software = debug ? /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)) : false;
            this.parallelShaders = Boolean(gl.getExtension(`KHR_parallel_shader_compile`));
            if (this.software) this.low = true;
            this.canvas.dataset.rendererProfile = this.software ? `software` : this.low ? `light` : `hardware`;
            this.renderer.setPixelRatio(r), this.renderer.outputColorSpace = L, this.renderer.toneMapping = 6, this.renderer.toneMappingExposure = .92, this.renderer.shadowMap.enabled = !this.low, this.renderer.shadowMap.autoUpdate = false, this.renderer.shadowMap.needsUpdate = true, this.renderer.localClippingEnabled = !0, this.renderer.shadowMap.type = 1, this.gfx = new Ue(this.renderer, this.scene, this.camera), this.onGfxChange = e => he(e.detail) && this.setGraphics(e.detail), window.addEventListener(qe, this.onGfxChange), this.fog = new x(11127784, 60, 250), this.scene.fog = this.fog, this.scene.background = this.sky;
            let i = Gr(1024, 512, e => {
                let t = e.createLinearGradient(0, 0, 0, 512);
                t.addColorStop(0, `#598fc4`), t.addColorStop(.48, `#a8cbe5`), t.addColorStop(.7, `#e5e9e9`), t.addColorStop(1, `#94a287`), e.fillStyle = t, e.fillRect(0, 0, 1024, 512);
                for (let t = 0; t < 45; t++) {
                    let n = Q(t * 3) * 1024,
                        r = 160 + Q(t * 7) * 90,
                        i = e.createRadialGradient(n, r, 0, n, r, 70);
                    i.addColorStop(0, `rgba(255,255,255,0.22)`), i.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = i, e.save(), e.translate(n, r), e.scale(1, .22), e.translate(-n, -r), e.fillRect(n - 70, r - 70, 140, 140), e.restore()
                }
            });
            i.mapping = 303, this.daySky = i, this.hemi = new D(14675711, 3885610, .9), this.scene.add(this.hemi), this.rimWarm.position.set(-6, 3, -5), this.rimCool.position.set(5, 2, -6), this.scene.add(this.rimWarm, this.rimCool), this.sun = new ie(16773596, 2.4), this.sun.castShadow = !this.low, this.sun.shadow.mapSize.set(1024, 1024), this.setGraphics(this.gfxLevel);
            let a = this.sun.shadow.camera;
            a.left = -14, a.right = 14, a.top = 22, a.bottom = -22, a.near = 1, a.far = 80, this.sun.shadow.bias = -5e-4, this.scene.add(this.sun, this.sun.target), this.tunnelLamp = new ve(16763274, 0, 26, 1.6), this.scene.add(this.tunnelLamp), this.headL = this.makeHeadlight(), this.headR = this.makeHeadlight(), this.roadTex = qr(), this.roadTex.repeat.set(1, Z / Hr), this.grassTex = Jr(), this.grassTex.repeat.set(10, Z / 8), this.roadMat = new M({
                map: this.roadTex,
                roughness: .88,
                metalness: .02,
                bumpMap: this.roadTex,
                bumpScale: .012
            }), this.smokeTex = Zr([
                [0, `rgba(255,255,255,0.9)`],
                [.5, `rgba(255,255,255,0.35)`],
                [1, `rgba(255,255,255,0)`]
            ]), this.sparkTex = Zr([
                [0, `rgba(255,255,255,1)`],
                [.25, `rgba(255,200,90,0.9)`],
                [1, `rgba(255,90,0,0)`]
            ]), this.contactTex = Vn(), this.buildWorld(), this.map = new Ir(this.scene, this.low, Vr, X);
            if (this.software) {
                this.roadMat.bumpMap = this.oppRoadMat.bumpMap = null;
                this.opposingBody = new O(new R(1, 1, 1), new Lambert({ color: 0xffffff }), 32);
                this.opposingCabin = new O(new R(1, 1, 1), new Lambert({ color: 0x333a43 }), 32);
                this.opposingLights = new O(new R(.32, .09, .04), new A({ color: 0xded6b6 }), 64);
                this.trafficTint = [0x555b64, 0x837b72, 0x382f30, 0x38434a, 0xaaa9a0].map(x => new j(x));
                for (const mesh of [this.opposingBody, this.opposingCabin, this.opposingLights]) {
                    mesh.count = 0; mesh.frustumCulled = false; mesh.instanceMatrix.setUsage(s); this.scene.add(mesh);
                }
            }
            let o = this.low ? 64 : 300;
            this.rainPos = new Float32Array(o * 6);
            for (let e = 0; e < o; e++) this.resetDrop(e, !0);
            let rainGeometry = new Te;
            rainGeometry.setAttribute(`position`, new Ie(this.rainPos, 3)), this.rain = new He(rainGeometry, new f({
                color: 13624063,
                transparent: !0,
                opacity: 0,
                depthWrite: !1
            })), this.rain.frustumCulled = !1, this.scene.add(this.rain);
            for (let e = 0; e < (this.low ? 12 : 48); e++) {
                let e = new te(new rt({
                    map: this.smokeTex,
                    transparent: !0,
                    depthWrite: !1
                }));
                e.visible = !1, this.sprites.push(e), this.scene.add(e)
            }
        }
        prepareWorld() {
            return this.worldPromise ??= Promise.all([
                this.map.load().then(() => { this.canvas.dataset.mapReady = `true`; }).catch(e => console.error(`map models failed`, e)),
                this.loadModels(),
                this.loadRoadLighting()
            ]);
        }
        loadRoadLighting() {
            return Bn(this.renderer, this.software).then(e => {
                if (this.disposed) {
                    e.day.dispose(), e.night.dispose(), e.tunnel.dispose(), e.sky.dispose(), e.asphalt.dispose();
                    return
                }
                this.daySky.dispose(), this.daySky = e.sky, this.reflectionMaps = e, this.scene.environment = e.day.texture;
                let t = qr(e.asphalt.image);
                t.repeat.set(1, Z / Hr), this.roadMat.map = t, this.roadTex.dispose(), this.roadTex = t;
                let n = e.asphalt.clone();
                n.colorSpace = ``, n.wrapS = n.wrapT = T, n.repeat.set(Br / 3.5, Z / 3.5), n.anisotropy = this.low ? 2 : 4, n.needsUpdate = !0, this.roadDetail = n, !this.software && (this.roadMat.bumpMap = this.roadMat.roughnessMap = n), this.roadMat.bumpScale = .008, this.roadMat.needsUpdate = !0, this.canvas.dataset.roadLightingReady = `true`
            }).catch(e => console.error(`Road lighting failed`, e))
        }
        makeHeadlight() {
            let e = new v(16774368, 0, 90, .42, .55, 1.2);
            return this.low || this.scene.add(e, e.target), e
        }
        resetDrop(e, t) {
            let n = (Math.random() - .5) * 40,
                r = -Math.random() * 60 + 8,
                i = t ? Math.random() * 18 : 18,
                a = e * 6;
            this.rainPos.set([n, i, r, n - .05, i - .9, r + .25], a)
        }
        buildWorld() {
            let e = new I(new U(Br, Z), this.roadMat);
            e.rotation.x = -Math.PI / 2, e.position.z = -75, e.receiveShadow = !0, this.scene.add(e);
            this.winter = new Winter(this.scene, { low: this.low, clip: this.waterClip, length: Z });
            this.winter.shoulderTex.repeat.set(1, Z / 8);
            let t = new M({
                    color: 0xffffff,
                    map: this.winter.shoulderTex,
                    envMapIntensity: .20,
                    roughness: 1,
                    clippingPlanes: this.waterClip,
                    clipIntersection: !0
                }),
                n = new M({
                    map: this.grassTex,
                    roughness: 1,
                    clippingPlanes: this.waterClip,
                    clipIntersection: !0
                }),
                r = new M({
                    color: 12896460,
                    metalness: .85,
                    roughness: .35,
                    clippingPlanes: this.bridgeClip,
                    clipIntersection: !0
                }),
                i = r.clone();
            i.clippingPlanes = this.leftRailClip, i.clipIntersection = !0;
            for (let e of [-1, 1]) {
                let a = new I(new U(2.2, Z), t);
                a.rotation.x = -Math.PI / 2, a.position.set(e * 8.1, -.02, -75), a.receiveShadow = !0;
                let o = new I(new U(160, Z), n);
                o.rotation.x = -Math.PI / 2, o.position.set(e * 89.2, -.05, -75), o.receiveShadow = !0, this.scene.add(a, o);
                let s = new I(new R(.08, .32, Z), e < 0 ? i : r);
                s.position.set(e * 7.45, .62, -75), s.castShadow = !0, this.scene.add(s)
            }
            this.buildDualCarriageway(r);
            let a = new R(.12, .75, .12);
            a.translate(0, .37, 0), this.posts = new O(a, new M({
                color: 6975092,
                metalness: .6,
                roughness: .5
            }), 300), this.scene.add(this.posts), this.trees = _n(this.scene, 150);
            let o = new H(.09, .14, 9, 8);
            o.translate(0, 4.5, 0), this.lampPoles = new O(o, new M({
                color: 9080726,
                metalness: .7,
                roughness: .4
            }), 24);
            let s = new R(1.8, .18, .5);
            s.translate(0, 9, 0), this.lampHeadMat = new M({
                color: 7829367,
                emissive: 16767392,
                emissiveIntensity: 0
            }), this.lampHeads = new O(s, this.lampHeadMat, 48);
            let c = new Ze(5.5, 24);
            c.rotateX(-Math.PI / 2), c.translate(0, .02, 0), this.lampPoolMat = new A({
                map: Zr([
                    [0, `rgba(255,210,150,0.8)`],
                    [1, `rgba(255,210,150,0)`]
                ]),
                transparent: !0,
                opacity: 0,
                blending: 2,
                depthWrite: !1
            }), this.lampPools = new O(c, this.lampPoolMat, 48), this.scene.add(this.lampPoles, this.lampHeads, this.lampPools), this.buildTunnel(), this.city = wn(this.scene, 72);
            let l = new M({
                map: Yr(),
                roughness: .9
            });
            for (let e = 0; e < 2; e++) {
                let e = new C,
                    t = new I(new R(56, 1.2, 12), l);
                t.position.x = -6, t.position.y = 6.6, t.castShadow = !0, e.add(t);
                let n = new I(new R(56, .9, .3), l);
                n.position.set(-6, 7.6, 5.8), e.add(n, n.clone().translateZ(-11.6));
                for (let [t, n] of [
                        [-26.5, 1.2],
                        [u, .6],
                        [9.4, 1.2]
                    ]) {
                    let r = new I(new R(n, 6.2, 3), l);
                    r.position.set(t, 3, 0), r.castShadow = !0, e.add(r)
                }
                e.visible = !1, this.bridges.push(e), this.scene.add(e)
            }
            let d = new M({
                    color: 10133670,
                    metalness: .8,
                    roughness: .35
                }),
                f = [
                    [`São Paulo  42 km`, `Campinas  96 km`],
                    [`Saída 23  →`, `Interlagos`],
                    [`Rodovia dos`, `Bandeirantes`]
                ];
            for (let e = 0; e < 3; e++) {
                let t = new C;
                for (let e of [-1, 1]) {
                    let n = new I(new H(.2, .2, 7.2, 8), d);
                    n.position.set(e > 0 ? 7.9 : u, 3.6, 0), t.add(n)
                }
                let n = new I(new R(16, .5, .5), d);
                n.position.y = 6.9, t.add(n);
                let r = new I(new R(6.5, 2.4, .15), new M({
                    map: Xr(f[e] ?? []),
                    roughness: .5,
                    emissive: 16777215,
                    emissiveIntensity: 0,
                    emissiveMap: null
                }));
                r.position.set(-1.8, 6.2, .35), t.add(r), t.traverse(e => e.castShadow = !0), t.visible = !1, this.gantries.push(t), this.scene.add(t)
            }
            for (let e = 0; e < 2; e++) {
                let e = new C,
                    t = new I(new H(.12, .12, 5.2, 8), d);
                t.position.y = 2.6;
                let n = new I(new R(.6, .5, .7), new M({
                    color: 15658734,
                    roughness: .5
                }));
                n.position.set(-.3, 5.2, 0);
                let r = new I(new Ze(.15, 16), new A({
                    color: 1118481
                }));
                r.position.set(-.3, 5.2, -.36), r.rotation.y = Math.PI, e.add(t, n, r), e.position.x = 8.6, e.visible = !1, this.radars.push(e), this.scene.add(e)
            }
        }
        buildTunnel() {
            let e = Lt(_e - N, {
                low: this.low
            });
            e.visible = !1, this.tunnel = e, this.scene.add(e)
        }
        buildDualCarriageway(e) {
            let t = this.roadMat.clone();
            t.clippingPlanes = this.oppClip, this.oppRoadMat = t;
            let n = h - ue,
                r = new U(n, Z),
                i = r.attributes.uv;
            for (let e = 0; e < i.count; e++) i.setX(e, i.getX(e) * (n / Br));
            let a = new I(r, t);
            a.rotation.x = -Math.PI / 2, a.position.set((h + ue) / 2, 0, -75), a.receiveShadow = !0, a.name = `OppositeAsphalt`, this.scene.add(a);
            let o = Ot([
                    [.3, 0],
                    [.3, .08],
                    [.12, .3],
                    [.09, .81],
                    [-.09, .81],
                    [-.12, .3],
                    [-.3, .08],
                    [-.3, 0]
                ], Z, 1.2, 3).translate(u, 0, Z / 2 - 75),
                s = new I(o, new M({
                    map: Yr(),
                    color: 14540751,
                    roughness: .82,
                    clippingPlanes: this.oppClip,
                    side: 2
                }));
            s.castShadow = !0, s.receiveShadow = !0, this.scene.add(s);
            let c = e.clone();
            c.clippingPlanes = this.oppRailClip, c.clipIntersection = !1;
            let l = new I(new R(.08, .32, Z), c);
            l.position.set(Ve, .62, -75), l.castShadow = !0, this.scene.add(l), this.barrierStuds = new O(new R(.03, .08, .16), new A({
                color: 16753178,
                toneMapped: !1
            }), 64), this.barrierStuds.frustumCulled = !1, this.scene.add(this.barrierStuds);
            let d = Gr(128, 128, e => {
                    for (let t = 0; t < 8; t++) e.fillStyle = t % 2 ? `#151515` : `#f4c20d`, e.fillRect(0, t * 16, 128, 16)
                }),
                f = new C,
                p = new I(new R(.7, .9, 3.2), new M({
                    map: d,
                    roughness: .6
                }));
            p.position.set(0, .45, 1.6);
            let m = new I(new R(.72, .5, .04), new A({
                color: 16753178,
                toneMapped: !1
            }));
            m.position.set(0, .62, 3.22), f.add(p, m), f.visible = !1, this.crashCushion = f, this.scene.add(f)
        }
        updateDualCarriageway(e) {
            let t = (t, n, r) => {
                    let i = Re(e, n, r, X);
                    return t[0].constant = -i.far, t[1].constant = i.near, i
                },
                n = t(this.oppClip, p, r);
            t(this.oppRailClip, p, le);
            let i = Re(e, p, r, X);
            this.leftRailClip[0].constant = -i.near, this.leftRailClip[1].constant = i.far;
            let a = this.oppRoadMat,
                o = this.roadMat;
            if (a && (a.map !== o.map && (a.map = o.map, a.bumpMap = o.bumpMap, a.roughnessMap = o.roughnessMap, a.needsUpdate = !0), a.bumpScale = o.bumpScale, a.roughness = o.roughness, a.envMapIntensity = o.envMapIntensity, a.color.copy(o.color)), this.crashCushion) {
                let e = n.near;
                this.crashCushion.visible = e < X && e > -Vr, this.crashCushion.position.set(u, 0, e)
            }
        }
        async loadModels() {
            const yieldFrame = () => new Promise(resolve => setTimeout(resolve, 0));
            const traffic = [`hatch`, `sedan`, `suv`, `pickup`, `bus`, `truck`, `mustang`, `bmw`, `porsche`, `bugatti`, `ferrari`];
            const police = st(`police-aventador`).then(model => this.setupPoliceAventador(model.clone(true))).catch(error => console.error(`police model failed`, error));
            for (let i = 0; i < traffic.length; i += 3) {
                await Promise.all(traffic.slice(i, i + 3).map(key => st(key).then(model => {
                    if (this.disposed) return;
                    this.templates.set(key, model);
                    this.setupTrafficBatch(key, model);
                }).catch(error => console.error(`model ${key} failed`, error))));
                await yieldFrame();
            }
            await police;
            this.canvas.dataset.modelsReady = `true`;
        }
        async warmTrack(snapshot) {
            const signature = this.playerKey + `:` + this.gfxLevel;
            if (signature === this.warmSignature) return;
            const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
            const locations = !this.parallelShaders || this.software ? [] : this.warmSignature ? [0] : [0, (N + _e) / 2, 4600];
            for (const pz of locations) {
                await frame();
                await this.render({ ...snapshot, pz, dt: .016, traffic: [], particles: [], police: { ...snapshot.police, active: false } }, true);
            }
            await frame();
            this.lastFrame = 0;
            this.renderer.shadowMap.needsUpdate = true;
            this.render({ ...snapshot, pz: 0, dt: .016, traffic: [], particles: [], police: { ...snapshot.police, active: false } });
            this.lastFrame = 0;
            this.warmSignature = signature;
        }
        setupPlayer(e) {
            if (this.playerKey === `chiron`) {
                this.setupChiron(e);
                return
            }
            let t = [],
                n = new P;
            e.updateMatrixWorld(!0);
            let r = [];
            e.traverse(e => {
                let i = e;
                if (!i.isMesh) return;
                let a = Array.isArray(i.material) ? i.material : [i.material];
                for (let e of a) e.forceSinglePass = !0;
                if (!Array.isArray(i.material)) {
                    let e = ur(this.playerKey, i.material.name || ``);
                    if (e) {
                        r.push({
                            mesh: i,
                            role: e
                        });
                        return
                    }
                }
                a.forEach((e, r) => {
                    let a = (e.name || ``).toLowerCase();
                    if (a === `tail_light_brake` || a.includes(`brake_light`)) {
                        let t = e.clone();
                        t.emissive = new j(16713216), t.emissiveIntensity = 0, t.toneMapped = !1, Array.isArray(i.material) ? i.material[r] = t : i.material = t, this.playerBrakeOnly.push(t)
                    } else if (a.startsWith(`tail`) || a === `taillight_rear` || a === `taillight_glass`) {
                        let t = e.clone();
                        t.emissive = new j(16714242), t.emissiveIntensity = .8, t.toneMapped = !1, Array.isArray(i.material) ? i.material[r] = t : i.material = t, this.playerTail.push(t)
                    } else if (a.includes(`headlight`) || a.includes(`daylight`) || a === `light`) {
                        let t = e.clone();
                        t.emissive = new j(16774892), t.emissiveIntensity = .6, Array.isArray(i.material) ? i.material[r] = t : i.material = t, this.playerHead.push(t)
                    } else if (a === `exhaust`) {
                        n.setFromObject(i);
                        let e = n.getCenter(new _);
                        e.z = n.max.z, t.push(e)
                    }
                })
            });
            let i = this.setupRealLamps(e, r),
                a = [new _(-.46, .94, 1.25), new _(-.4, .955, 1.48), new _(-.28, .965, 1.62), new _(0, .968, 1.64), new _(.28, .965, 1.62), new _(.4, .955, 1.48), new _(.46, .94, 1.25)],
                o = new me(a),
                s = new ce(o, 32, .016, 8, !1),
                c = new A({
                    color: 16717061,
                    transparent: !0,
                    opacity: .98,
                    toneMapped: !1
                }),
                l = new I(s, c);
            l.name = `engine-cowl-brake-strip`, l.visible = !1;
            {
                let t = Qn(e, new P().setFromObject(e)),
                    n = Math.min(.62, t.halfW * .6),
                    r = new R(n, .018, .025).translate(n / 2, .012, 0),
                    i = new M({
                        color: 723724,
                        roughness: .5,
                        metalness: .3
                    });
                for (let n of [-t.halfW * .62, t.halfW * .02]) {
                    let a = new I(r, i);
                    a.name = `wiper`, a.rotation.order = `XYZ`, a.position.set(n, t.baseY, t.baseZ), e.add(a), this.playerWipers.push({
                        mesh: a,
                        tilt: t.tilt
                    })
                }
            }
            let u = [];
            e.traverse(e => {
                let t = e;
                if (!t.isMesh || u.length || ((Array.isArray(t.material) ? t.material[0] : t.material)?.name || ``).toLowerCase() !== `exhaust`) return;
                let n = t.geometry.getAttribute(`position`),
                    r = new _,
                    i = [new P, new P];
                for (let e = 0; e < n.count; e++) r.fromBufferAttribute(n, e).applyMatrix4(t.matrixWorld), i[r.x < 0 ? 0 : 1].expandByPoint(r);
                for (let e of i) {
                    if (e.isEmpty()) continue;
                    let t = e.getCenter(new _);
                    t.z = e.max.z, u.push(t)
                }
            }), this.playerKey === `svj` && (u.length = 0, u.push(new _(-Qr.x, Qr.y, Qr.z), new _(Qr.x, Qr.y, Qr.z))), u.length !== 2 && (u.length = 0, u.push(new _(-.14, .78, 2.45), new _(.14, .78, 2.45)));
            for (let t of u) this.flames.push(this.makeFlame(e, t));
            this.headL.position.set(-.7, .75, -2.2), this.headR.position.set(.7, .75, -2.2), this.low || e.add(this.headL, this.headR), this.headL.target.position.set(-.9, 0, -30), this.headR.target.position.set(.9, 0, -30), this.low || e.add(this.headL.target, this.headR.target), this.playerShadow = this.addContactShadow(this.scene, 2.25, 5), this.sunShadow = this.addContactShadow(this.scene, 2.9, 5.9), this.sunShadow.position.y = .016;
            let d = Zr([
                    [0, `rgba(255,255,255,0.5)`],
                    [.18, `rgba(255,255,255,0.22)`],
                    [.55, `rgba(255,255,255,0.06)`],
                    [1, `rgba(255,255,255,0)`]
                ]),
                f = (t, n, r, i, a) => {
                    let o = new A({
                            map: d,
                            color: i === `head` ? 16774374 : 16714242,
                            transparent: !0,
                            opacity: 0,
                            depthWrite: !1,
                            blending: 2,
                            toneMapped: !1
                        }),
                        s = new I(new U(a, a * .65), o);
                    s.position.set(t, n, r), i === `head` && (s.rotation.y = Math.PI), e.add(s), this.lightHalos.push({
                        mesh: s,
                        kind: i
                    })
                };
            if (i.head.length || i.tail.length) {
                let e = e => Math.min(.7, Math.max(.28, (e.max.x - e.min.x) * 1.4));
                for (let t of i.head) {
                    let n = t.getCenter(new _);
                    f(n.x, n.y, t.min.z - .03, `head`, e(t))
                }
                for (let t of i.tail) {
                    let n = t.getCenter(new _);
                    f(n.x, n.y, t.max.z + .03, `tail`, e(t))
                }
                let [t, n] = i.head;
                if (t && n) {
                    let e = t.getCenter(new _),
                        r = n.getCenter(new _),
                        [i, a] = e.x < r.x ? [e, r] : [r, e];
                    this.headL.position.set(i.x, i.y, t.min.z - .05), this.headR.position.set(a.x, a.y, n.min.z - .05)
                }
            } else
                for (let e of [-.79, .79]) f(e, .73, 2.43, `tail`, .72), f(e, .56, -2.47, `head`, .56);
            let p = Gr(512, 1024, e => {
                    e.clearRect(0, 0, 512, 1024);
                    for (let t of [185, 327]) {
                        let n = e.createRadialGradient(t, 160, 20, t, 520, 480);
                        n.addColorStop(0, `rgba(255, 248, 225, 0.85)`), n.addColorStop(.35, `rgba(255, 238, 195, 0.45)`), n.addColorStop(.72, `rgba(230, 215, 175, 0.16)`), n.addColorStop(1, `rgba(200, 190, 160, 0)`), e.fillStyle = n, e.beginPath(), e.ellipse(t, 480, 165, 460, 0, 0, Math.PI * 2), e.fill()
                    }
                }),
                m = new I(new U(8.2, 52), new A({
                    map: p,
                    color: 16775914,
                    transparent: !0,
                    opacity: .52,
                    depthWrite: !1,
                    blending: 2
                }));
            m.rotation.x = -Math.PI / 2, m.position.set(0, .025, -27), m.name = `road-beam`, m.visible = !1, e.add(m), this.roadBeamMesh = m, this.playerWheels.length = 0, e.traverse(e => {
                let t = e;
                t.isMesh && t.userData.wheel && (t.rotation.order = `YXZ`, this.playerWheels.push({
                    mesh: t,
                    radius: t.userData.radius || .34,
                    front: t.userData.front === !0 || /_[LR]F$/.test(t.name)
                }))
            }), this.player = e, this.steeringWheel = e.getObjectByName(`steering-wheel`) ?? null, this.wing = e.getObjectByName(`active-wing`), this.wingBaseY = this.wing?.position.y ?? .96, this.wingRise = this.playerKey === `revuelto` ? xr : .17, this.quadLeds = this.makeQuadLeds(e), this.scene.add(e), this.attachDamage(e)
        }
        attachDamage(e) {
            try {
                this.damage ??= new an(this.scene), this.damage.attach(e)
            } catch (e) {
                console.warn(`car damage`, e)
            }
        }
        setupRealLamps(e, t) {
            let n = {
                head: [],
                tail: []
            };
            if (!t.length) return n;
            e.updateMatrixWorld(!0);
            let r = new z().copy(e.matrixWorld).invert(),
                i = {
                    head: [new P, new P],
                    tail: [new P, new P]
                },
                led = ledLamps[this.playerKey],
                a = (e, t) => {
                    let n = e.clone();
                    return led && (n.emissiveMap = e.emissiveMap ?? e.map, n.emissiveMap && ledMask(n, t, led)), n.emissive = new j(t === `head` ? 16774376 : 16714242), t !== `head` && n.map && !n.emissiveMap && (n.emissiveMap = n.map), t === `head` && !led && (n.emissiveMap = null, this.playerKey === `svj` && (n.map = null, n.alphaMap = null, n.transparent = !1, n.opacity = 1, n.alphaTest = 0, n.color.set(2763824), n.polygonOffset = !0, n.polygonOffsetFactor = -8, n.polygonOffsetUnits = -40)), this.playerKey === `svj` && t !== `head` && n.color.multiplyScalar(.12), n.toneMapped = t === `head`, n.emissiveIntensity = 0, (t === `head` ? this.playerHead : t === `tail` ? this.playerTail : this.playerBrakeOnly).push(n), n
                },
                o = new _;
            for (let {
                    mesh: n,
                    role: s
                }
                of t) {
                let t = new z().multiplyMatrices(r, n.matrixWorld),
                    c = n.geometry,
                    l = c.getAttribute(`position`),
                    u = c.getIndex(),
                    d = (u ? u.count : l.count) / 3,
                    f = (e, t) => u ? u.getX(e * 3 + t) : e * 3 + t,
                    p = [],
                    m = [];
                for (let e = 0; e < d; e++) {
                    let n = 0;
                    for (let r = 0; r < 3; r++) n += o.fromBufferAttribute(l, f(e, r)).applyMatrix4(t).z;
                    (n < 0 ? p : m).push(f(e, 0), f(e, 1), f(e, 2))
                }
                let h = s === `lamp` ? [
                        [p, `head`],
                        [m, `tail`]
                    ] : [
                        [m, s],
                        [p, s]
                    ],
                    g = n.parent ?? e;
                for (let [e, r] of h) {
                    if (!e.length) continue;
                    let s = c.clone();
                    s.setIndex(e);
                    let u = new I(s, a(n.material, r));
                    if (u.name = `${n.name}-${r}`, u.position.copy(n.position), u.quaternion.copy(n.quaternion), u.scale.copy(n.scale), u.renderOrder = n.renderOrder, g.add(u), r !== `brake`)
                        for (let n of e) o.fromBufferAttribute(l, n).applyMatrix4(t), i[r][o.x < 0 ? 0 : 1].expandByPoint(o)
                }
                g.remove(n)
            }
            for (let e of [`head`, `tail`])
                for (let t of i[e]) t.isEmpty() || n[e].push(t);
            return n
        }
        makeFlame(e, t) {
            let n = new C;
            n.position.copy(t);
            let r = (e, t) => {
                    let r = new H(e * .25, e, 1, this.low ? 10 : 20, this.low ? 5 : 12, !0);
                    r.translate(0, .5, 0), r.rotateX(Math.PI / 2);
                    let i = new ke({
                            vertexShader: $r,
                            fragmentShader: ei,
                            uniforms: {
                                uTime: {
                                    value: 0
                                },
                                uIntensity: {
                                    value: 0
                                },
                                uSeed: {
                                    value: Math.random() * 10
                                },
                                uCore: {
                                    value: t
                                }
                            },
                            transparent: !0,
                            depthWrite: !1,
                            blending: 2,
                            side: 2
                        }),
                        a = new I(r, i);
                    return a.frustumCulled = !1, n.add(a), {
                        mesh: a,
                        mat: i
                    }
                },
                i = r(.11, 0),
                a = r(.05, 1);
            a.mesh.scale.set(1, 1, .45);
            let o = new te(new rt({
                map: Zr([
                    [0, `rgba(255,190,110,1)`],
                    [.35, `rgba(255,110,30,0.45)`],
                    [1, `rgba(255,60,0,0)`]
                ]),
                transparent: !0,
                depthWrite: !1,
                blending: 2
            }));
            o.scale.setScalar(.6), o.position.z = .15, n.add(o);
            let s = new ve(16742954, 0, 7, 2);
            return s.position.z = .4, this.low || n.add(s), n.visible = !1, e.add(n), {
                group: n,
                outer: i.mat,
                core: a.mat,
                glow: o,
                light: s
            }
        }
        trafficBatches = new Map;
        trafficWheels = new Map;
        trafficWheelSpin = new WeakMap;
        wheelEuler = new E;
        wheelQuat = new V;
        wheelLocal = new z;
        wheelWorld = new z;
        trafficLights = new Map;
        playerWipers = [];
        wiperTmp = new z;
        trafficSignals = new Map;
        trafficWings = new Map;
        wingLift = new WeakMap;
        wingLocal = new z;
        wingWorld = new z;
        wingEuler = new E;
        wingQuat = new V;
        wingPos = new _;
        unitScale = new _(1, 1, 1);
        setupPoliceAventador(e) {
            this.policeRed = new M({
                color: 3342336,
                emissive: 16715792,
                emissiveIntensity: 0,
                toneMapped: !1
            }), this.policeBlue = new M({
                color: 2099,
                emissive: 1723903,
                emissiveIntensity: 0,
                toneMapped: !1
            }), e.updateMatrixWorld(!0);
            let t = new z().copy(e.matrixWorld).invert(),
                n = [];
            e.traverse(e => {
                let t = e;
                t.isMesh && !Array.isArray(t.material) && t.material.name === `CP_Light` && n.push(t)
            });
            let r = new _;
            for (let i of n) {
                let n = new z().multiplyMatrices(t, i.matrixWorld),
                    a = i.geometry,
                    o = a.getAttribute(`position`),
                    s = a.getIndex(),
                    c = (s ? s.count : o.count) / 3,
                    l = (e, t) => s ? s.getX(e * 3 + t) : e * 3 + t,
                    u = [],
                    d = [];
                for (let e = 0; e < c; e++) {
                    let t = 0;
                    for (let i = 0; i < 3; i++) t += r.fromBufferAttribute(o, l(e, i)).applyMatrix4(n).x;
                    (t < 0 ? u : d).push(l(e, 0), l(e, 1), l(e, 2))
                }
                let f = i.parent ?? e;
                for (let [e, t] of [
                        [u, this.policeRed],
                        [d, this.policeBlue]
                    ]) {
                    if (!e.length) continue;
                    let n = a.clone();
                    n.setIndex(e);
                    let r = new I(n, t);
                    r.position.copy(i.position), r.quaternion.copy(i.quaternion), r.scale.copy(i.scale), f.add(r)
                }
                f.remove(i)
            }
            e.traverse(e => {
                let t = e;
                if (t.isMesh)
                    for (let e of Array.isArray(t.material) ? t.material : [t.material]) e.forceSinglePass = !0
            }), this.addContactShadow(e, 2.15, 4.9), e.visible = !1, this.scene.add(e), this.policeCar = e
        }
        setupTrafficBatch(e, t) {
            let n = [],
                r = [],
                i = null,
                wl = [];
            t.traverse(e => {
                if (!(e instanceof I)) return;
                let t = Array.isArray(e.material) ? e.material : [e.material];
                for (let e of t) e.forceSinglePass = !0;
                let a = new O(e.geometry, e.material, 128);
                a.instanceMatrix.setUsage(s), a.frustumCulled = !1, a.count = 0, this.scene.add(a), e.userData.wheel ? wl.push({
                    mesh: a,
                    pos: e.position.clone(),
                    radius: e.userData.radius ?? .33
                }) : e.parent?.name === `active-wing` ? (i = e.parent.position.clone(), r.push({
                    mesh: a,
                    strut: !!e.userData.strut
                })) : n.push(a)
            }), i && r.length && this.trafficWings.set(e, {
                pivot: i,
                parts: r
            });
            let [a, o] = Wr[e] ?? [2, 4.6], c = new O(new U(a + .15, o + .2).rotateX(-Math.PI / 2).translate(0, .018, 0), new A({
                map: this.contactTex,
                color: 0,
                transparent: !0,
                opacity: .86,
                depthWrite: !1
            }), 128);
            c.frustumCulled = !1, this.scene.add(c), n.push(c), this.trafficBatches.set(e, n), wl.length && this.trafficWheels.set(e, wl);
            let l = tr(e, t, 128, e === `bus` || e === `truck`);
            for (let e of l.all) this.scene.add(e);
            this.trafficLights.set(e, l);
            let u = new O(new R(.13, .08, .04), new A({
                color: 16752640
            }), 256);
            u.frustumCulled = !1, u.instanceMatrix.setUsage(s), this.scene.add(u), this.trafficSignals.set(e, u)
        }
        setTrafficWheels(e, t, n) {
            this.wheelEuler.set(n, 0, 0), this.wheelQuat.setFromEuler(this.wheelEuler);
            for (let r of e) this.wheelLocal.compose(r.pos, this.wheelQuat, this.unitScale), this.wheelWorld.multiplyMatrices(this.matrix, this.wheelLocal), r.mesh.setMatrixAt(t, this.wheelWorld)
        }
        setGraphics(e) {
            let t = Le[e];
            this.gfxLevel = e, this.canvas.dataset.gfx = e, this.baseDpr = this.software ? .65 : Ee(e, window.devicePixelRatio || 1, this.low), this.renderer.setPixelRatio(this.baseDpr * this.quality.scale), this.renderer.setSize(this.width, this.height, !1);
            let n = this.sun?.shadow;
            n && n.mapSize.x !== t.shadowMapSize && (n.mapSize.set(t.shadowMapSize, t.shadowMapSize), n.map?.dispose(), n.map = null);
            let r = Math.min(this.low ? Math.min(t.anisotropy, 4) : t.anisotropy, this.renderer.capabilities.getMaxAnisotropy());
            for (let e of [this.roadMat?.map, this.roadDetail, this.grassTex]) e && e.anisotropy !== r && (e.anisotropy = r, e.needsUpdate = !0);
            this.gfx.setLevel(this.software ? `original` : e), this.gfx.setSize(this.width, this.height)
        }
        resize(e, t) {
            this.width = e, this.height = t, this.renderer.setSize(e, t, !1), this.gfx.setSize(e, t), this.camera.aspect = e / t, this.camera.updateProjectionMatrix()
        }
        cycleCamera() {
            return this.camView = hr(this.camView, ct(this.playerKey)), this.canvas.dataset.camMode = this.camView, this.camView
        }
        get cameraView() {
            return this.camView
        }
        render = (e, warm = false) => {
            let n = performance.now();
            if (!warm && n - this.shadowAt > 32) { this.renderer.shadowMap.needsUpdate = true; this.shadowAt = n; }
            !warm && this.lastFrame && this.quality.sample((n - this.lastFrame) / 1e3, document.hidden) && (this.renderer.setPixelRatio(this.baseDpr * this.quality.scale), this.renderer.setSize(this.width, this.height, !1), this.gfx.setSize(this.width, this.height)), !warm && (this.lastFrame = n);
            let i = Math.min(e.dt, .05);
            this.time += i;
            let {
                ppm: o
            } = e, s = t => (t - e.roadCenterX) / o, l = t => (t - e.baseY) / o, u = e.pz, d = fe(u), f = Se(u), p = Pe(u), m = c(u) || e.highBeam, h = Math.min(1, d * 2) * (1 - d);
            this.sky.copy(this.dayColor).lerp(this.duskColor, h * .8).lerp(this.nightColor, d), this.sky.lerp(this.rainColor, f * .6 * (1 - d));
            let g = this.tunnelFactor(u);
            this.tunnelBg ??= new j, this.tunnelBg.copy(this.sky).lerp(this.tunnelColor, Math.min(1, g * 1.6)), this.scene.background = d < .05 && f < .05 && g < .05 ? this.daySky : g > .05 ? this.tunnelBg : this.sky, this.fog.color.copy(this.sky).lerp(this.tunnelColor, g), this.fog.near = $(60, 25, Math.max(f, d * .5)), this.fog.far = $(250, 150, f), this.sun.intensity = $(2.45, .07, d) * (1 - f * .6) * (1 - g), this.hemi.intensity = $(.85, .45, d) * (1 - f * .2) * $(1, .65, g), this.scene.environmentIntensity = $(1.25, .27, d) * $(1, .37, g), this.reflectionMaps && (this.scene.environment = g > .5 ? this.reflectionMaps.tunnel.texture : d > .45 ? this.reflectionMaps.night.texture : this.reflectionMaps.day.texture);
            let _ = $(1, .3, Math.max(d, g));
            this.rimWarm.intensity = .22 * _, this.rimCool.intensity = .32 * _, this.roadMat.roughness = $(.91, .30, f), this.roadMat.color.setScalar($(.82, .51, f)), this.roadMat.envMapIntensity = $(.27, .70, f), this.tunnelLamp.intensity = p ? 28 + Math.sin(u % 8 / 8 * Math.PI * 2) * 10 : 0;
            let v = e.player.x,
                y = s(v);
            this.roadTex.offset.y = u / Hr % 1, this.roadDetail && (this.roadDetail.offset.y = u / 3.5 % 1), this.grassTex.offset.y = u / 8 % 1, this.layoutScenery(u, d), this.placeLandmarks(u);
            let b = Ne(u);
            b > 1400 - Vr - 60 && b < 2415 + X + 60 ? this.clipSpan(this.waterClip, u, N, _e) : this.clipSpan(this.waterClip, u, je, et), this.clipSpan(this.bridgeClip, u, oe, r), this.updateDualCarriageway(u), this.map?.update(u, d, this.time);
            let x = t(u);
            if (this.sun.color.copy(this.sunWhite).lerp(this.sunGold, x), x > .02 && (this.sky.lerp(this.sunsetColor, x * .55 * (1 - d * .6)), this.scene.background = this.sky, this.fog.color.lerp(this.sunsetColor, x * .4)), this.sun.position.set(y + 8, 22, -6), this.sun.target.position.set(y, 0, -8), this.player) {
                let t = this.player;
                if (t.position.set(y, 0, 0), this.playerShadow && (this.playerShadow.position.x = y, this.playerShadow.rotation.z = e.player.rot), this.sunShadow) {
                    let t = a(u, p, d);
                    this.sunShadow.position.x = y + t.x, this.sunShadow.position.z = t.z, this.sunShadow.rotation.z = e.player.rot, this.sunShadow.material.opacity = t.strength
                }
                this.damage?.update(e.runId ?? 0, e.railHit, u, e.player.speed, i), t.rotation.y = -e.player.rot, this.body = jn(this.body, e.player.rot, e.player.speed, e.braking, i), t.rotation.z = this.body.roll, t.rotation.x = this.body.pitch;
                for (let t of this.playerWheels) t.mesh.rotation.x -= Er(e.player.speed, e.braking, t.radius) * i, t.front && (t.mesh.rotation.y = Or(e.steer ?? 0));
                if (this.steeringWheel) {
                    let t = this.steeringWheel.userData.axis;
                    this.steeringWheel.quaternion.setFromAxisAngle(t, -ut(e.steer ?? 0))
                }
                if (this.revDash?.update(e.player.speed, e.gas, i), this.aero = this.playerKey === `revuelto` ? Sr(this.aero, e.player.speed, e.gas, e.braking, i) : br(this.aero, e.player.speed, e.braking, i), this.wing) {
                    this.wing.position.y = this.wingBaseY + this.aero.lift * this.wingRise;
                    for (let e of this.wing.children) e.userData.strut ? e.position.y = -this.aero.lift * this.wingRise * .45 : this.playerKey === `chiron` && (e.rotation.x = this.aero.tilt);
                    this.playerKey !== `chiron` && (this.wing.rotation.x = this.aero.tilt);
                    for (let e of t.children.filter(e => e.name === `wing-support`)) e.visible = this.aero.lift > .02, e.scale.y = this.aero.lift, e.position.y = .8 + this.aero.lift * .085
                }
                let n = e.braking;
                this.engineBrakeLight && (this.engineBrakeLight.visible = n);
                for (let e of this.playerBrakeOnly) e.emissiveIntensity = n ? 4 : 0;
                if (this.playerKey === `chiron`) {
                    for (let e of this.playerTail) e.emissiveIntensity = n ? 2.6 : m ? p ? .9 : 1.5 : .2;
                    for (let e of this.playerHead) e.emissiveIntensity = this.quadLeds ? .3 : m ? p ? 1.6 : 3 : .6
                } else {
                    let e = fr(m, n, dr.has(this.playerKey));
                    p && m && !n && (e.head *= .5, e.tail *= .55), this.quadLeds && (e.head = Math.min(e.head, .35));
                    for (let t of this.playerTail) t.emissiveIntensity = e.tail;
                    for (let t of this.playerHead) t.emissiveIntensity = e.head;
                    for (let t of this.playerBrakeOnly) t.emissiveIntensity = e.brake
                }
                let r = dr.has(this.playerKey);
                for (let {
                        mesh: e,
                        kind: t
                    }
                    of this.lightHalos) e.material.opacity = t === `brake` ? n ? .65 : 0 : t === `tail` ? n ? .65 : m ? p ? .2 : .4 : r ? 0 : .035 : this.quadLeds ? 0 : m ? p ? .1 : .3 : r ? 0 : .015, e.visible = e.material.opacity > 0;
                this.roadBeamMesh && (this.roadBeamMesh.visible = m, this.roadBeamMesh.material.opacity = e.highBeam ? .8 : p ? .16 : .5);
                for (let e of t.children) e.name === `road-beam` && (e.visible = m);
                let __t = this.damage?.total ?? 0, __hf = __t >= .75 ? 0 : 1 - __t * .8;
                for (let e of this.playerHead) e.emissiveIntensity *= __hf;
                for (let { mesh: e, kind: t } of this.lightHalos) t !== `brake` && t !== `tail` && (e.material.opacity *= __hf, e.visible = e.material.opacity > 0);
                this.roadBeamMesh && __hf === 0 && (this.roadBeamMesh.visible = !1);
                let o = (e.highBeam ? 240 : m ? p ? 45 : 130 : 0) * __hf;
                this.quadLeds?.setGlow(__hf > 0 ? Ht(m, p, e.highBeam) : Ht(!1, p, !1)), this.headL.intensity = this.headR.intensity = o, this.headL.distance = this.headR.distance = e.highBeam ? 160 : 90;
                let s = Kn(this.time, f);
                for (let e of this.playerWipers) e.mesh.rotation.set(e.tilt, 0, s * .95), e.mesh.visible = !0;
                if (this.chironRig) {
                    let e = this.chironRig;
                    this.playerLocal.identity();
                    for (let t of [e.front, e.rear, e.frontGlow, e.rearGlow]) t.setMatrixAt(0, this.playerLocal), t.instanceMatrix.needsUpdate = !0;
                    e.front.material.opacity = this.quadLeds ? 0 : m ? 1 : .18, e.rear.material.opacity = n ? 1 : m ? .8 : 0, e.frontGlow.material.opacity = this.quadLeds ? 0 : m ? .35 : 0, e.rearGlow.material.opacity = n ? .5 : m ? p ? .12 : .25 : 0, e.wiper.pivots.forEach((t, n) => e.wipers.setMatrixAt(n, cr(this.playerLocal, t, e.wiper.tilt, s, this.wiperTmp))), e.wipers.instanceMatrix.needsUpdate = !0
                }(this.playerKey === `revuelto` || this.playerKey === `svj`) && this.updateFlames(e, i)
            }
            let S = Je(u, this.time, 285, X);
            if (this.software) { this.renderOpposingProxy(S); S = []; }
            for (let [t, n] of this.trafficBatches) {
                let r = 0,
                    a = 0,
                    o = this.trafficSignals.get(t),
                    c = this.trafficWings.get(t),
                    tw = this.trafficWheels.get(t);
                for (let u of e.traffic) {
                    let e = l(u.y);
                    if (Ur[u.type] !== t || e < -285 || e > X || r >= 128) continue;
                    this.positionVector.set(s(u.x), 0, e), this.quaternion.setFromAxisAngle(Fe.DEFAULT_UP, -u.rot), this.scaleVector.set(1, 1, 1), this.matrix.compose(this.positionVector, this.quaternion, this.scaleVector);
                    for (let e of n) e.setMatrixAt(r, this.matrix);
                    if (tw) {
                        let sp = (this.trafficWheelSpin.get(u) ?? 0) - (u.hit ? 0 : Math.max(0, u.speed ?? 0)) / 3.6 / tw[0].radius * i;
                        sp = sp % (Math.PI * 2), this.trafficWheelSpin.set(u, sp), this.setTrafficWheels(tw, r, sp)
                    }
                    let d = this.trafficLights.get(t);
                    if (d) {
                        d.front.setMatrixAt(r, this.matrix), d.rear.setMatrixAt(r, this.matrix), d.frontGlow.setMatrixAt(r, this.matrix), d.rearGlow.setMatrixAt(r, this.matrix);
                        let e = Kn(this.time, f, r * .37 % 1);
                        d.wiper.pivots.forEach((t, n) => d.wipers.setMatrixAt(r * 2 + n, cr(this.matrix, t, d.wiper.tilt, e, this.wiperTmp)))
                    }
                    if (c) {
                        let e = !u.hit && (!!u.sportPush || u.yieldState === `accelerating`),
                            t = Tr(this.wingLift.get(u) ?? 0, e, i);
                        this.wingLift.set(u, t);
                        for (let {
                                mesh: e,
                                strut: n
                            }
                            of c.parts) this.wingPos.copy(c.pivot), this.wingPos.y += t * Cr * (n ? .55 : 1), this.wingEuler.set(n ? 0 : t * wr, 0, 0), this.wingQuat.setFromEuler(this.wingEuler), this.wingLocal.compose(this.wingPos, this.wingQuat, this.unitScale), this.wingWorld.multiplyMatrices(this.matrix, this.wingLocal), e.setMatrixAt(r, this.wingWorld)
                    }
                    if (o && u.signal !== 0 && Math.floor(u.signalTimer * 2.6) % 2 == 0) {
                        let [t, n] = w[u.type];
                        this.positionVector.set(s(u.x) + u.signal * (t / 2 - .12), u.type === `bus` || u.type === `truck` ? 1.1 : .82, e + n / 2 + .03), this.matrix.compose(this.positionVector, this.quaternion, this.scaleVector), o.setMatrixAt(a++, this.matrix)
                    }
                    r++
                }
                for (let e of S) {
                    if (e.model !== t || r >= 128) continue;
                    this.positionVector.set(e.x, 0, e.z), this.quaternion.setFromAxisAngle(Fe.DEFAULT_UP, Math.PI), this.scaleVector.set(1, 1, 1), this.matrix.compose(this.positionVector, this.quaternion, this.scaleVector);
                    for (let e of n) e.setMatrixAt(r, this.matrix);
                    tw && this.setTrafficWheels(tw, r, -(this.time * 30 / tw[0].radius + r) % (Math.PI * 2));
                    let i = this.trafficLights.get(t);
                    if (i) {
                        i.front.setMatrixAt(r, this.matrix), i.rear.setMatrixAt(r, this.matrix), i.frontGlow.setMatrixAt(r, this.matrix), i.rearGlow.setMatrixAt(r, this.matrix);
                        let e = Kn(this.time, f, r * .37 % 1);
                        i.wiper.pivots.forEach((t, n) => i.wipers.setMatrixAt(r * 2 + n, cr(this.matrix, t, i.wiper.tilt, e, this.wiperTmp)))
                    }
                    if (c) {
                        this.wingQuat.identity();
                        for (let {
                                mesh: e
                            }
                            of c.parts) this.wingLocal.compose(c.pivot, this.wingQuat, this.unitScale), this.wingWorld.multiplyMatrices(this.matrix, this.wingLocal), e.setMatrixAt(r, this.wingWorld)
                    }
                    r++
                }
                for (let e of [...n, ...(c ? c.parts.map(e => e.mesh) : []), ...(tw ? tw.map(e => e.mesh) : [])]) e.count = r, e.visible = r > 0, e.instanceMatrix.needsUpdate = !0;
                let u = this.trafficLights.get(t);
                if (u) {
                    let e = Gn(m);
                    u.front.material.opacity = e.front * (p ? .85 : 1), u.rear.material.opacity = e.rear * (p ? .8 : 1), u.frontGlow.material.opacity = e.glow * (p ? .28 : .7), u.rearGlow.material.opacity = e.glow * (p ? .3 : .6);
                    for (let e of u.all) e.count = e === u.wipers ? r * 2 : r, e.instanceMatrix.needsUpdate = !0;
                    u.front.visible = r > 0, u.wipers.visible = r > 0, u.rear.visible = u.rearGlow.visible = r > 0 && e.rear > 0, u.frontGlow.visible = r > 0 && e.glow > 0
                }
                o && (o.count = a, o.visible = a > 0, o.instanceMatrix.needsUpdate = !0)
            }
            if (this.policeCar) {
                let t = e.police,
                    n = l(t.y),
                    r = e.mode === `police` && t.active && n > -285 && n < X;
                if (this.policeCar.visible = r, r) {
                    this.policeCar.position.set(s(t.x), 0, n), this.policeCar.rotation.y = -t.rot;
                    let e = this.time * 2.2 % 1,
                        r = t => e > t && e < t + .09 || e > t + .15 && e < t + .24;
                    this.policeRed && (this.policeRed.emissiveIntensity = r(0) ? 6 : .15), this.policeBlue && (this.policeBlue.emissiveIntensity = r(.5) ? 6 : .15)
                }
            }
            this.updateParticles(e, s, l), this.updateRain(f, i, e.player.speed, p), this.camX = $(this.camX, y, 1 - Math.exp(-6 * i));
            try { this.winter?.update(this, e, i, u, g, y, this.playerWheels) } catch (err) { this.winterErr || (this.winterErr = !0, console.error(`winter`, err)) }
            let C = Math.min(1, e.player.speed / 340),
                T = e.gas && e.player.speed < 345 ? e.boostActive ? 1 : .7 : 0;
            this.camPull = $(this.camPull, T, 1 - Math.exp(-(T > this.camPull ? 1.6 : 2.4) * i));
            let E = this.camView === `cockpit` && this.player ? dt[this.playerKey] : void 0,
                D = E ? 70 + C * 8 : 60 + C * 12,
                ee = E ? .03 : .1;
            (Math.abs(this.camera.fov - D) > .05 || this.camera.near !== ee) && (this.camera.fov = D, this.camera.near = ee, this.camera.updateProjectionMatrix());
            this.setCockpitGlass(!!E);
            for (let e of this.cabinOnly) e.visible = !!E;
            let te = e.shake * .012,
                O = this.camView === `cockpit` && !E ? `hood` : this.camView,
                k = O === `chase` || O === `cockpit` ? null : mr[O];
            if (E && this.player) {
                let t = this.player;
                t.updateMatrixWorld(), this.head = In(this.head, {
                    rot: e.player.rot,
                    speedKmh: e.player.speed,
                    steer: e.steer ?? 0,
                    braking: e.braking,
                    shake: Math.min(1, e.shake),
                    dt: i
                });
                let n = this.head,
                    [r, a, o] = E.eye;
                this.eyeVector.set(r + n.x, a + n.y, o + n.z).applyMatrix4(t.matrixWorld), this.lookVector.set(r + n.x, a + n.y - (E.drop ?? .9), o + n.z - 30).applyMatrix4(t.matrixWorld), this.camera.position.copy(this.eyeVector), this.camera.up.set(0, 1, 0), this.camera.lookAt(this.lookVector), this.headEuler.set(n.pitch, n.yaw, this.body.roll * .45 + n.roll), this.camera.quaternion.multiply(this.headQuat.setFromEuler(this.headEuler))
            } else if (!k) this.camera.position.set(this.camX * .9 + (Math.random() - .5) * te, 2.05 - C * .25 + this.camPull * .14 + (Math.random() - .5) * te, 6.6 - C * .8 + this.camPull * .75), this.camera.lookAt(this.camX * .95, .85, -16);
            else {
                let e = te * .5;
                this.camera.position.set(this.camX + k.pos.dx + (Math.random() - .5) * e, k.pos.y + (Math.random() - .5) * e, k.pos.z), this.camera.lookAt(this.camX + k.look.dx, k.look.y, k.look.z)
            }
            if (warm) return this.renderer.compileAsync(this.scene, this.camera).catch(() => {});
            this.overlay && (this.overlay.style.opacity = String(Math.min(.6, e.flash * .6))), this.gfx.setSpeed(e.player?.speed ?? 0, i), this.gfx.render(), !this.ready && this.player && this.canvas.dataset.modelsReady === `true` && (this.ready = !0, this.onReady?.())
        };
        renderOpposingProxy(vehicles) {
            const count = Math.min(32, vehicles.length);
            const mat = this.matrix, pos = this.positionVector, scale = this.scaleVector, rot = this.quaternion.identity();
            for (let i = 0; i < count; i++) {
                const { x, z, model } = vehicles[i];
                const [w, length] = Wr[model] ?? [2, 4.5];
                const tall = model === `truck` || model === `bus`;
                const h = tall ? 1.7 : .66;
                mat.compose(pos.set(x, .29 + h / 2, z), rot, scale.set(w * .94, h, length));
                this.opposingBody.setMatrixAt(i, mat); this.opposingBody.setColorAt(i, this.trafficTint[i % 5]);
                mat.compose(pos.set(x, .39 + h + (tall ? .24 : .18), z - length * .08), rot, scale.set(w * .76, tall ? .52 : .38, length * .52));
                this.opposingCabin.setMatrixAt(i, mat);
                for (let side = 0; side < 2; side++) {
                    mat.makeTranslation(x + (side ? .34 : -.34) * w, .57, z + length / 2 + .02);
                    this.opposingLights.setMatrixAt(i * 2 + side, mat);
                }
            }
            this.opposingBody.instanceColor && (this.opposingBody.instanceColor.needsUpdate = true);
            for (const mesh of [this.opposingBody, this.opposingCabin, this.opposingLights]) {
                mesh.count = mesh === this.opposingLights ? count * 2 : count;
                mesh.visible = count > 0;
                if (count) mesh.instanceMatrix.needsUpdate = true;
            }
        }
        tunnelFactor(e) {
            let t = Ne(e);
            if (t < 1395 || t > 2420) return 0;
            let n = Math.min(1, (t - N + 5) / 25),
                r = Math.min(1, (_e + 5 - t) / 25);
            return Math.max(0, Math.min(n, r))
        }
        nearest(e, t) {
            let n = e - Ne(e) + t;
            return n < e - X - 40 && (n += 6400), -(n - e)
        }
        clipSpan(e, t, n, r) {
            let {
                near: i,
                far: a
            } = Re(t, n, r, X), [o, s] = e;
            o.constant = -i, s.constant = a
        }
        placeLandmarks(e) {
            let t = _e - N,
                n = e - Ne(e) + N;
            n + t < e - X && (n += 6400);
            let r = -(n - e);
            this.tunnel.position.z = r, this.tunnel.visible = r > -340 && r - t < X + 60;
            let i = (t, n) => {
                let r = n.map(t => this.nearest(e, t)).filter(e => e > -260 && e < X).sort((e, t) => t - e);
                t.forEach((e, t) => {
                    let n = r[t];
                    e.visible = n !== void 0, n !== void 0 && (e.position.z = n)
                })
            };
            i(this.bridges, we.map(([e, t]) => (e + t) / 2)), i(this.gantries, Xe), i(this.radars, $e)
        }
        layoutScenery(t, n) {
            let r = this.matrix,
                i = this.quaternion,
                a = this.scaleVector,
                o = this.positionVector,
                s = this.map?.hasPines ?? !1,
                c = e,
                l = e => Pe(e) || c(e),
                d = e => l(e) || s && re(e) === `night-highway` || Pe(e + 90) || Pe(e - 90);
            if (this.city) {
                let e = 0;
                for (let n = Math.floor((t - X) / 28); n * 28 < t + Vr + 90 && e < 72; n++)
                    for (let r of [-1, 1]) {
                        let i = n * 28;
                        if (d(i)) continue;
                        let a = Q(n * 13 + r),
                            o = Q(n * 5 + r),
                            s = 14 + o * o * 62,
                            c = r * (44 + a * 46),
                            l = 13 + Q(n * 7 + r) * 10,
                            u = 13 + Q(n * 8 - r) * 12;
                        this.city.place(c, -(i - t), l, s, u, n * 2 + +(r > 0)), e++
                    }
                this.city.commit(n)
            }
            let f = 0,
                p = Math.floor((t - X) / 4),
                m = 0;
            for (let e = p; f < 297; e++) {
                let n = e * 4;
                if (n > t + 160) break;
                if (!c(n))
                    for (let e of [-1, 1]) e < 0 && ee(n, 5600, 3140) || (r.makeTranslation(e * 7.55, 0, -(n - t)), this.posts.setMatrixAt(f++, r));
                be(n) && (r.makeTranslation(-21.95, 0, -(n - t)), this.posts.setMatrixAt(f++, r)), this.barrierStuds && e % 2 == 0 && m < 64 && de(n) && (r.makeTranslation(-7.85 + .115, .55, -(n - t)), this.barrierStuds.setMatrixAt(m++, r))
            }
            this.barrierStuds && (this.barrierStuds.count = m, this.barrierStuds.instanceMatrix.needsUpdate = !0), this.posts.count = f, this.posts.instanceMatrix.needsUpdate = !0, f = 0;
            let h = Math.floor((t - X) / 7);
            for (let e = h; f < 139; e++) {
                let n = e * 7;
                if (n > t + (this.low ? 120 : Vr)) break;
                for (let s of [-1, 1]) {
                    let c = Q(e * 2 + +(s > 0));
                    if (c < .25 || d(n)) continue;
                    let l = s < 0 && de(n) ? -(25 + c * 24) : s * (13 + c * 26),
                        u = .75 + Q(e * 7.3 + s) * .6;
                    o.set(l, 0, -(n - t)), a.set(u, u * (.9 + c * .35), u), i.setFromAxisAngle(Fe.DEFAULT_UP, c * 6), r.compose(o, i, a), this.trees.add(Q(e * 3.7 + s * 1.3) < .55 ? 0 : 1, r, e * 2 + s), f++
                }
            }
            this.trees.commit(), f = 0;
            let g = Math.floor((t - X) / 45),
                _ = 0;
            for (let e = g; f < 24 && _ < 47; e++) {
                let n = e * 45;
                if (n > t + (this.low ? 120 : Vr)) break;
                if (l(n)) continue;
                let s = de(n),
                    c = e % 2 == 0 ? -1 : 1,
                    d = s ? u : c * 8.4;
                o.set(d, 0, -(n - t)), i.setFromAxisAngle(Fe.DEFAULT_UP, 0), a.set(1, 1, 1), r.compose(o, i, a), this.lampPoles.setMatrixAt(f, r);
                for (let e of s ? [-1, 1] : [c]) r.makeTranslation(d - e * .8, 0, -(n - t)), this.lampHeads.setMatrixAt(_, r), r.makeTranslation(d - e * 3.2, 0, -(n - t)), this.lampPools.setMatrixAt(_, r), _++;
                f++
            }
            this.lampPoles.count = f, this.lampHeads.count = this.lampPools.count = _, this.lampPoles.instanceMatrix.needsUpdate = this.lampHeads.instanceMatrix.needsUpdate = this.lampPools.instanceMatrix.needsUpdate = !0;
            let v = Math.max(0, (n - .25) / .75);
            this.lampHeadMat.emissiveIntensity = v * 4, this.lampPoolMat.opacity = v * .55;
            this.winter?.layout(t, n, d, de, this.low ? 120 : Vr, X)
        }
        updateFlames(e, t) {
            let n = 0,
                r = 0,
                i = this.playerKey === `svj`;
            e.boostActive && !i ? (n = 1, r = 1.05 + Math.random() * .45) : e.exhaustFlame > 0 ? (n = Math.min(1, e.exhaustFlame / .18), r = .9 + Math.random() * .7) : !e.gas && e.player.speed > 120 && e.phase === `playing` && (this.popT -= t, this.popT <= 0 && (this.popT = .08 + Math.random() * .35, Math.random() < .45 && (n = .55, r = .3 + Math.random() * .3))), i && (r *= .6), this.flameAmt = n > this.flameAmt ? n : this.flameAmt * Math.exp(-14 * t), this.flameLen = r > 0 ? r : this.flameLen * Math.exp(-8 * t);
            let a = this.flameAmt > .02;
            for (let e of this.flames) {
                if (e.group.visible = a, !a) continue;
                let t = .75 + Math.random() * .5,
                    n = Math.max(.12, this.flameLen * t);
                e.group.scale.set(1 + this.flameAmt * .3, 1 + this.flameAmt * .3, n), e.glow.scale.set(.55 * t, .55 * t, .55 / n);
                for (let n of [e.outer, e.core]) {
                    let e = n.uniforms.uTime,
                        r = n.uniforms.uIntensity;
                    e && (e.value = this.time), r && (r.value = this.flameAmt * t * 1.4)
                }
                e.light.intensity = this.flameAmt * t * 14
            }
        }
        updateParticles(e, t, n) {
            let r = 0;
            for (let i of e.particles) {
                if (r >= this.sprites.length) break;
                if (i.kind === `flame`) continue;
                let a = this.sprites[r++];
                if (!a) break;
                let o = a.material,
                    s = i.life / i.max;
                a.visible = !0, a.position.set(t(i.x), i.kind === `rubber` ? i.h ?? .02 : .4 + (i.kind === `smoke` ? s * 2.4 : i.kind === `spark` ? .4 : .15), n(i.y));
                let c = i.size / e.ppm * (i.kind === `smoke` ? 2.2 : i.kind === `spark` ? 3 : 1.6);
                a.scale.setScalar(Math.max(.05, c)), i.kind === `spark` ? (o.map = this.sparkTex, o.blending = 2, o.color.setHex(16777215)) : (o.map = this.smokeTex, o.blending = 1, o.color.setHex(i.kind === `spray` ? 14015974 : i.dark ? 2763308 : i.kind === `debris` || i.kind === `rubber` ? 1118481 : 10132126)), o.opacity = i.kind === `rubber` ? i.alpha * Math.min(1, (1 - s) * 3) : i.alpha * (1 - s)
            }
            for (; r < this.sprites.length; r++) {
                let e = this.sprites[r];
                e && (e.visible = !1)
            }
        }
        updateRain(e, t, n, r) {
            let i = this.rain.material;
            if (i.opacity = r ? 0 : e * .55, this.rain.visible = i.opacity > .01, !this.rain.visible) return;
            this.rain.position.x = this.camX;
            let a = 22 * t,
                o = n / 3.6 * t,
                s = this.rainPos;
            for (let e = 0; e < s.length / 6; e++) {
                let t = e * 6;
                s[t + 1] = (s[t + 1] ?? 0) - a, s[t + 4] = (s[t + 4] ?? 0) - a, s[t + 2] = (s[t + 2] ?? 0) + o, s[t + 5] = (s[t + 5] ?? 0) + o, ((s[t + 1] ?? 0) < 0 || (s[t + 2] ?? 0) > 10) && this.resetDrop(e, !1)
            }
            this.rain.geometry.attributes.position.needsUpdate = !0
        }
        addContactShadow(e, t, n) {
            let r = new I(new U(t, n), new A({
                map: this.contactTex,
                color: 0,
                transparent: !0,
                opacity: .86,
                depthWrite: !1
            }));
            return r.rotation.x = -Math.PI / 2, r.position.y = .018, e.add(r), r
        }
        dispose() {
            this.clearCockpitGlass();
            this.damage?.dispose(), this.disposed = !0, this.reflectionMaps?.day.dispose(), this.reflectionMaps?.night.dispose(), this.reflectionMaps?.tunnel.dispose(), this.reflectionMaps?.asphalt.dispose(), this.roadDetail?.dispose(), this.daySky.dispose(), this.contactTex.dispose(), this.roadTex.dispose(), window.removeEventListener(qe, this.onGfxChange), this.gfx.dispose(), this.renderer.dispose(), this.scene.traverse(e => {
                e.geometry?.dispose?.()
            })
        }
    };
export {
    ti as Scene3D
};