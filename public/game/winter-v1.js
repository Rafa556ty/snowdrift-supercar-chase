// Winter / Christmas layer for the highway scene: snowfall, snowy materials,
// roadside decorations, wheel snow spray, dirty wheels, dragged-snow trails
// and loose snow sitting on the car body that slides off under acceleration.
import {
    cn as Std, in as Mesh, yn as Plane, pt as Box, wt as Cyl, St as Cone, Un as Torus, Ft as Ico,
    Rt as IMesh, bt as Color, Kn as V3, rn as M4, wn as Quat, an as Basic, ht as BufGeo, mt as BufAttr,
    gt as CanvasTex, On as Repeat, kn as SRGB, xn as Points, jn as ShaderMat, Dt as Dynamic, Ot as Euler,
    Rn as Sprite, zn as SpriteMat
} from "./index-v6.js";

const hash = n => { const t = Math.sin(n * 127.1 + 311.7) * 43758.5453; return t - Math.floor(t); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const G = 9.81;

const NOISE_GLSL = `
float snHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float snNoise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(snHash(i), snHash(i + vec3(1,0,0)), f.x), mix(snHash(i + vec3(0,1,0)), snHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(snHash(i + vec3(0,0,1)), snHash(i + vec3(1,0,1)), f.x), mix(snHash(i + vec3(0,1,1)), snHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;

// Adds settled snow to any lit material: upward-facing surfaces turn white,
// with a noisy edge so it reads as real accumulation, not paint.
export function snowify(mat, o = {}) {
    if (!mat || mat.userData.snowified) return mat;
    mat.userData.snowified = true;
    const lo = o.lo ?? .25, hi = o.hi ?? .6, freq = o.freq ?? 1.6, spread = o.spread ?? .35, frost = o.frost ?? 0, amount = o.amount ?? 1;
    const prev = mat.onBeforeCompile, prevKey = mat.customProgramCacheKey;
    const f = v => Number(v).toFixed(3);
    mat.onBeforeCompile = (sh, r) => {
        prev && prev.call(mat, sh, r);
        sh.vertexShader = `varying vec3 vSnowN;\nvarying vec3 vSnowP;\n` + sh.vertexShader
            .replace(`#include <beginnormal_vertex>`, `#include <beginnormal_vertex>
  vec3 snN = objectNormal;
  #ifdef USE_INSTANCING
    snN = mat3(instanceMatrix) * snN;
  #endif
  vSnowN = normalize(mat3(modelMatrix) * snN);`)
            .replace(`#include <begin_vertex>`, `#include <begin_vertex>\n  vSnowP = position;`);
        sh.fragmentShader = `varying vec3 vSnowN;\nvarying vec3 vSnowP;\n${NOISE_GLSL}` + sh.fragmentShader
            .replace(`#include <color_fragment>`, `#include <color_fragment>
  float snNz = snNoise(vSnowP * ${f(freq)}) * 0.65 + snNoise(vSnowP * ${f(freq * 3.1)}) * 0.35;
  float snUp = mix(vSnowN.y, abs(vSnowN.y) * 0.5 + 0.38, ${f(frost)});
  float snAmt = smoothstep(${f(lo)}, ${f(hi)}, snUp + (snNz - 0.5) * ${f(spread)}) * ${f(amount)};
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.90, 0.93, 0.97) * (0.90 + 0.10 * snNz), snAmt);`)
            .replace(`#include <roughnessmap_fragment>`, `#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, 0.86, snAmt);`)
            .replace(`#include <metalnessmap_fragment>`, `#include <metalnessmap_fragment>\n  metalnessFactor = mix(metalnessFactor, 0.0, snAmt);`);
    };
    const key = `snow:${lo}:${hi}:${freq}:${spread}:${frost}:${amount}`;
    mat.customProgramCacheKey = () => (prevKey ? prevKey.call(mat) : ``) + key;
    mat.needsUpdate = true;
    return mat;
}

// ---------- canvas textures ----------
function blobs(ctx, size, count, seed, draw) {
    for (let i = 0; i < count; i++) {
        const x = hash(i * 9.1 + seed) * size, y = hash(i * 23.7 + seed * 1.7) * size, r = draw.r(i);
        for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
            const cx = x + dx, cy = y + dy;
            if (cx < -r || cx > size + r || cy < -r || cy > size + r) continue;
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
            g.addColorStop(0, draw.c0(i)); g.addColorStop(1, draw.c1(i));
            ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
        }
    }
}

// Open fields: deep snow with soft drifts and a few wind-scraped bare patches.
export function drawSnowGround(ctx, size = 512) {
    ctx.fillStyle = `#e7edf3`; ctx.fillRect(0, 0, size, size);
    blobs(ctx, size, 46, 3, { r: i => 30 + hash(i * 5) * 60, c0: i => i % 3 ? `rgba(255,255,255,.55)` : `rgba(168,186,208,.42)`, c1: () => `rgba(220,228,238,0)` });
    blobs(ctx, size, 9, 41, { r: i => 14 + hash(i * 3.3) * 22, c0: () => `rgba(92,84,66,.78)`, c1: () => `rgba(140,134,118,0)` });
    blobs(ctx, size, 26, 77, { r: i => 3 + hash(i * 2.1) * 6, c0: () => `rgba(70,74,60,.7)`, c1: () => `rgba(90,90,80,0)` });
    for (let i = 0; i < 5200; i++) {
        ctx.fillStyle = i % 4 ? `rgba(255,255,255,.55)` : `rgba(176,192,212,.4)`;
        ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 1.6, 1 + Math.random() * 1.6);
    }
}

// Road shoulder: dirty ploughed slush with gravel showing through the scrape marks.
export function makeShoulderTexture() {
    const c = document.createElement(`canvas`); c.width = 128; c.height = 512;
    const ctx = c.getContext(`2d`);
    ctx.fillStyle = `#b9bfc5`; ctx.fillRect(0, 0, 128, 512);
    for (let i = 0; i < 70; i++) {
        const x = Math.random() * 128, w = 1 + Math.random() * 5;
        ctx.fillStyle = [`rgba(74,72,66,.5)`, `rgba(236,240,245,.6)`, `rgba(120,118,110,.4)`, `rgba(255,255,255,.5)`][i % 4];
        ctx.fillRect(x, 0, w, 512);
    }
    for (let i = 0; i < 2600; i++) {
        ctx.fillStyle = [`rgba(60,58,54,.6)`, `rgba(250,252,255,.7)`, `rgba(150,146,136,.6)`][i % 3];
        ctx.fillRect(Math.random() * 128, Math.random() * 512, 1 + Math.random() * 2.5, 1 + Math.random() * 4);
    }
    const g = ctx.createLinearGradient(0, 0, 128, 0);
    g.addColorStop(0, `rgba(245,248,252,.75)`); g.addColorStop(.3, `rgba(245,248,252,0)`); g.addColorStop(.7, `rgba(245,248,252,0)`); g.addColorStop(1, `rgba(245,248,252,.85)`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 512);
    const t = new CanvasTex(c); t.colorSpace = SRGB; t.wrapS = t.wrapT = Repeat; t.anisotropy = 4;
    return t;
}

// Road: ploughed. Wheel tracks are scraped down to wet asphalt; packed snow
// stays on the edges, between the lanes and in a thin strip between the tracks.
export function paintRoadSnow(ctx, w, h, pxPerM, laneStart, laneWidth, roadWidth) {
    const strip = (xm, widthM, alpha, density, seed) => {
        const n = Math.floor(h / 6 * density);
        for (let i = 0; i < n; i++) {
            const y = hash(i * 3.7 + seed) * h, gap = hash(Math.floor(y / 90) * 7.7 + seed);
            if (gap < .16) continue;
            const r = (widthM * pxPerM) * (.35 + hash(i * 1.3 + seed) * .5);
            const x = xm * pxPerM + (hash(i * 5.9 + seed) - .5) * widthM * pxPerM * .7;
            for (const dy of [-h, 0, h]) {
                const cy = y + dy; if (cy < -r * 2 || cy > h + r * 2) continue;
                const g = ctx.createRadialGradient(x, cy, 0, x, cy, r);
                g.addColorStop(0, `rgba(238,243,248,${alpha})`); g.addColorStop(.6, `rgba(214,222,231,${alpha * .6})`); g.addColorStop(1, `rgba(200,210,220,0)`);
                ctx.fillStyle = g; ctx.save(); ctx.translate(x, cy); ctx.scale(1, 2.6); ctx.translate(-x, -cy); ctx.fillRect(x - r, cy - r, r * 2, r * 2); ctx.restore();
            }
        }
    };
    ctx.fillStyle = `rgba(226,233,240,.10)`; ctx.fillRect(0, 0, w, h);
    const right = laneStart + laneWidth * 3;
    strip(laneStart * .35, laneStart * .9, .95, 2.2, 1); strip((right + roadWidth) / 2 + .15, (roadWidth - right) * .9, .95, 2.2, 2);
    strip(laneStart - .05, .5, .7, 1.2, 3); strip(right + .1, .5, .7, 1.2, 4);
    for (const e of [1, 2]) strip(laneStart + laneWidth * e, .75, .62, 1.3, 10 + e);
    for (const e of [0, 1, 2]) strip(laneStart + laneWidth * (e + .5), .42, .34, .8, 20 + e);
    for (let i = 0; i < 2600; i++) { ctx.fillStyle = `rgba(240,244,248,${.15 + Math.random() * .3})`; ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 3); }
}

function softTex(stops, size = 64) {
    const c = document.createElement(`canvas`); c.width = c.height = size;
    const ctx = c.getContext(`2d`), g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (const [t, col] of stops) g.addColorStop(t, col);
    ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
    const t = new CanvasTex(c); t.colorSpace = SRGB; return t;
}

// Dragged-snow smear left by a spinning tyre: asphalt scraped bare in the middle,
// snow pushed up into two ragged ridges on the sides.
function trailTex() {
    const c = document.createElement(`canvas`); c.width = 64; c.height = 128;
    const ctx = c.getContext(`2d`);
    const g = ctx.createLinearGradient(0, 0, 64, 0);
    g.addColorStop(0, `rgba(30,32,36,0)`); g.addColorStop(.22, `rgba(30,32,36,.5)`); g.addColorStop(.5, `rgba(24,26,30,.62)`); g.addColorStop(.78, `rgba(30,32,36,.5)`); g.addColorStop(1, `rgba(30,32,36,0)`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 128);
    for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(225,232,240,${.12 + Math.random() * .22})`; ctx.fillRect(14 + Math.random() * 36, 0, 1 + Math.random() * 2, 128); }
    for (let i = 0; i < 260; i++) {
        const side = i % 2 ? 9 : 55, x = side + (Math.random() - .5) * 12, y = Math.random() * 128, r = 2 + Math.random() * 4.5;
        for (const dy of [-128, 0, 128]) { ctx.fillStyle = `rgba(244,247,251,${.5 + Math.random() * .45})`; ctx.beginPath(); ctx.ellipse(x, y + dy, r, r * 1.7, 0, 0, 6.3); ctx.fill(); }
    }
    const t = new CanvasTex(c); t.colorSpace = SRGB; t.wrapT = Repeat; return t;
}

function splatTex() {
    const c = document.createElement(`canvas`); c.width = c.height = 64;
    const ctx = c.getContext(`2d`);
    for (let i = 0; i < 60; i++) {
        const a = Math.random() * 6.3, d = Math.random() ** 1.6 * 24, r = 3 + Math.random() * 7 * (1 - d / 30);
        ctx.fillStyle = `rgba(243,246,250,${.55 + Math.random() * .4})`; ctx.beginPath(); ctx.arc(32 + Math.cos(a) * d, 32 + Math.sin(a) * d, r, 0, 6.3); ctx.fill();
    }
    const t = new CanvasTex(c); t.colorSpace = SRGB; return t;
}

// ---------- geometry helpers ----------
const _e = new Euler, _q = new Quat, _p = new V3, _s = new V3, _m = new M4, _c = new Color;
function T(x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    return new M4().compose(new V3(x, y, z), new Quat().setFromEuler(_e.set(rx, ry, rz)), new V3(sx, sy, sz));
}
function merge(parts) {
    const pos = [], nor = [], col = [];
    for (const [geo, color, m] of parts) {
        const g = geo.index ? geo.toNonIndexed() : geo.clone();
        m && g.applyMatrix4(m);
        const p = g.attributes.position, n = g.attributes.normal;
        _c.set(color);
        for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); col.push(_c.r, _c.g, _c.b); }
        g.dispose();
    }
    const out = new BufGeo;
    out.setAttribute(`position`, new BufAttr(new Float32Array(pos), 3));
    out.setAttribute(`normal`, new BufAttr(new Float32Array(nor), 3));
    out.setAttribute(`color`, new BufAttr(new Float32Array(col), 3));
    return out;
}

const BULBS = [0xff2a2a, 0xffc938, 0x3aa0ff, 0x35e06a, 0xff6ad5];

function buildTree() {
    const solid = [[new Cyl(.18, .26, 1.3, 8), 0x4d3320, T(0, .65, 0)]], a = [], b = [];
    for (let i = 0; i < 5; i++) solid.push([new Cone(2.05 - i * .37, 1.9, 14), [0x1c5231, 0x236238, 0x1a4a2c][i % 3], T(0, 2.05 + i * 1.02, 0)]);
    for (let k = 0; k < 46; k++) {
        const t = k / 46, y = 1.35 + t * 5.3, r = 2.0 * (1 - (y - 1.1) / 6.1) + .06, ang = k * 2.4;
        (k % 2 ? a : b).push([new Ico(.1, 0), BULBS[k % BULBS.length], T(Math.cos(ang) * r, y, Math.sin(ang) * r)]);
    }
    a.push([new Ico(.34, 0), 0xffd84a, T(0, 7.25, 0, 1, 1.25, .5)]);
    return { solid: merge(solid), a: merge(a), b: merge(b) };
}
function buildSnowman() {
    const w = 0xf2f5f9, k = 0x16171a, parts = [
        [new Ico(.72, 2), w, T(0, .62, 0, 1, .92, 1)], [new Ico(.5, 2), w, T(0, 1.62, 0)], [new Ico(.34, 2), w, T(0, 2.32, 0)],
        [new Cone(.065, .4, 8), 0xf07a1c, T(0, 2.3, .5, 1, 1, 1, Math.PI / 2)],
        [new Ico(.045, 1), k, T(-.12, 2.42, .3)], [new Ico(.045, 1), k, T(.12, 2.42, .3)],
        [new Torus(.3, .085, 8, 18), 0xc81e2c, T(0, 2.0, 0, 1, 1, 1, Math.PI / 2)], [new Box(.16, .5, .06), 0xc81e2c, T(.18, 1.75, .36, 1, 1, 1, 0, 0, .15)],
        [new Cyl(.36, .36, .045, 16), k, T(0, 2.6, 0)], [new Cyl(.23, .23, .38, 16), k, T(0, 2.8, 0)], [new Cyl(.235, .235, .08, 16), 0xc81e2c, T(0, 2.67, 0)],
        [new Cyl(.03, .03, .85, 5), 0x4d3320, T(-.78, 1.8, 0, 1, 1, 1, 0, 0, 1.05)], [new Cyl(.03, .03, .85, 5), 0x4d3320, T(.78, 1.8, 0, 1, 1, 1, 0, 0, -1.05)]
    ];
    for (let i = 0; i < 3; i++) parts.push([new Ico(.045, 1), k, T(0, 1.4 + i * .2, .48 - Math.abs(i - 1) * .03)]);
    return { solid: merge(parts) };
}
function buildGifts() {
    const parts = [], box = (x, y, z, w, h, d, c, r) => {
        parts.push([new Box(w, h, d), c, T(x, y + h / 2, z)], [new Box(w * 1.02, h * 1.02, d * .16), r, T(x, y + h / 2, z)], [new Box(w * .16, h * 1.02, d * 1.02), r, T(x, y + h / 2, z)],
            [new Ico(Math.min(w, d) * .14, 0), r, T(x - w * .08, y + h + .04, z)], [new Ico(Math.min(w, d) * .14, 0), r, T(x + w * .08, y + h + .04, z)]);
    };
    box(0, 0, 0, 1.1, .85, 1.1, 0xc31f2b, 0xf5d36a); box(1.0, 0, .25, .75, .6, .75, 0x1f7a44, 0xf2f2f2); box(-.25, 0, 1.0, .65, .5, .65, 0x2456b8, 0xe8e8ee);
    box(.05, .85, -.05, .55, .42, .55, 0xe0b03a, 0xc31f2b); box(-1.0, 0, -.2, .6, .9, .6, 0x8a2a9c, 0xf5d36a);
    return { solid: merge(parts) };
}
function buildCane() {
    const parts = [], R = .45;
    for (let i = 0; i < 9; i++) parts.push([new Cyl(.11, .11, .26, 10), i % 2 ? 0xf4f4f6 : 0xd31f2e, T(0, .13 + i * .25, 0)]);
    for (let i = 0; i < 9; i++) { const a = (i + .5) / 9 * Math.PI; parts.push([new Cyl(.11, .11, .19, 10), i % 2 ? 0xd31f2e : 0xf4f4f6, T(-R + R * Math.cos(a), 2.25 + R * Math.sin(a), 0, 1, 1, 1, 0, 0, a)]); }
    return { solid: merge(parts) };
}
function buildArch() {
    const solid = [], a = [], b = [], W = 7.95, yAt = x => 6.0 + 1.5 * (x / W) ** 2;
    for (const s of [-1, 1]) for (let i = 0; i < 10; i++) solid.push([new Cyl(.15, .15, .76, 10), i % 2 ? 0xf2f2f4 : 0xc81e2c, T(s * W, .38 + i * .75, 0)]);
    const N = 30;
    for (let i = 0; i < N; i++) {
        const x0 = -W + i / N * 2 * W, x1 = -W + (i + 1) / N * 2 * W, y0 = yAt(x0), y1 = yAt(x1), len = Math.hypot(x1 - x0, y1 - y0);
        solid.push([new Cyl(.2, .2, len * 1.08, 7), i % 2 ? 0x1b5630 : 0x226a3a, T((x0 + x1) / 2, (y0 + y1) / 2, 0, 1, 1, 1, 0, 0, Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2)]);
        (i % 2 ? a : b).push([new Ico(.13, 0), BULBS[i % BULBS.length], T((x0 + x1) / 2, (y0 + y1) / 2 - .3, .05)]);
        if (i % 6 === 3) (i % 12 === 3 ? a : b).push([new Ico(.3, 0), 0xffd84a, T((x0 + x1) / 2, (y0 + y1) / 2 - .95, 0, 1, 1.2, .45)]);
    }
    solid.push([new Torus(.85, .24, 9, 26), 0x1d5c33, T(0, 5.1, 0)], [new Ico(.26, 1), 0xc81e2c, T(-.24, 4.3, .12, 1.3, .8, .6)], [new Ico(.26, 1), 0xc81e2c, T(.24, 4.3, .12, 1.3, .8, .6)]);
    for (let i = 0; i < 10; i++) { const an = i / 10 * 6.283; (i % 2 ? a : b).push([new Ico(.1, 0), i % 3 ? 0xff2a2a : 0xffc938, T(Math.cos(an) * .85, 5.1 + Math.sin(an) * .85, .26)]); }
    return { solid: merge(solid), a: merge(a), b: merge(b) };
}

// Ploughed snow bank along the road edge; lumpy with a period so it can scroll.
const BANK_PERIOD = 37;
function buildBank(length) {
    const xs = [0, .1, .28, .5, .72, .9, 1], ys = [.0, .42, .72, .66, .44, .18, 0], width = 3.6, step = 1.25;
    const nz = Math.ceil((length + BANK_PERIOD) / step) + 1, pos = [], idx = [];
    const per = (z, k, ph) => Math.sin(z / BANK_PERIOD * Math.PI * 2 * k + ph);
    for (let j = 0; j < nz; j++) {
        const z = length / 2 - j * step, lump = .78 + .2 * per(z, 3, 0) + .14 * per(z, 7, 1.3) + .1 * per(z, 13, 2.1);
        for (let i = 0; i < xs.length; i++) {
            const wob = .12 * per(z, 5 + i, i * 1.7);
            pos.push(xs[i] * width + (i > 0 && i < xs.length - 1 ? wob : 0), ys[i] * lump * (1 + .15 * per(z, 11, i)), z);
        }
    }
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < xs.length - 1; i++) {
        const a = j * xs.length + i, b = a + 1, c = a + xs.length, d = c + 1;
        idx.push(a, b, c, b, d, c);
    }
    const g = new BufGeo; g.setAttribute(`position`, new BufAttr(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals();
    return g;
}

// ---------- the winter layer ----------
export class Winter {
    constructor(scene, { low = false, clip = null, length = 370 } = {}) {
        this.scene = scene; this.low = low; this.time = 0; this.lastPz = 0; this.fall = 0; this.scroll = 0;
        this.shoulderTex = makeShoulderTexture();
        // snowfall
        const n = low ? 700 : 2600, p = new Float32Array(n * 3), seed = new Float32Array(n);
        for (let i = 0; i < n; i++) { p[i * 3] = Math.random(); p[i * 3 + 1] = Math.random(); p[i * 3 + 2] = Math.random(); seed[i] = Math.random(); }
        const g = new BufGeo; g.setAttribute(`position`, new BufAttr(p, 3)); g.setAttribute(`aSeed`, new BufAttr(seed, 1));
        this.flakeU = { uTime: { value: 0 }, uFall: { value: 0 }, uScroll: { value: 0 }, uCamX: { value: 0 }, uOpacity: { value: 1 }, uSize: { value: 520 } };
        this.flakes = new Points(g, new ShaderMat({
            uniforms: this.flakeU, transparent: true, depthWrite: false,
            vertexShader: `
uniform float uTime, uFall, uScroll, uCamX, uSize;
attribute float aSeed;
varying float vA; varying float vS;
void main() {
  vec3 box = vec3(46.0, 22.0, 64.0);
  vec3 p = position * box;
  p.y -= uFall * (0.7 + floor(aSeed * 6.0) * 0.1);
  p.x += sin(uTime * (0.6 + aSeed) + aSeed * 40.0) * 0.45 + uTime * 0.35;
  p.z += uScroll + cos(uTime * 0.7 + aSeed * 31.0) * 0.3;
  p = mod(p, box) - vec3(box.x * 0.5, 1.5, box.z - 10.0);
  p.x += uCamX;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float s = uSize * (0.035 + aSeed * 0.05) / max(0.4, -mv.z);
  gl_PointSize = clamp(s, 1.2, 46.0);
  vS = gl_PointSize;
  vA = smoothstep(62.0, 30.0, -mv.z) * smoothstep(0.25, 1.2, -mv.z) * (0.55 + aSeed * 0.45);
}`,
            fragmentShader: `
uniform float uOpacity;
varying float vA; varying float vS;
void main() {
  vec2 c = gl_PointCoord - 0.5; float d = length(c);
  float soft = smoothstep(0.5, 0.12, d);
  float ang = atan(c.y, c.x);
  float arms = pow(abs(cos(ang * 3.0)), 10.0) * smoothstep(0.5, 0.05, d) + smoothstep(0.16, 0.0, d);
  float a = mix(soft, max(arms, soft * 0.35), smoothstep(9.0, 20.0, vS));
  gl_FragColor = vec4(vec3(0.96, 0.98, 1.0), a * vA * uOpacity);
  if (gl_FragColor.a < 0.01) discard;
}`
        }));
        this.flakes.frustumCulled = false; this.flakes.renderOrder = 5; scene.add(this.flakes);

        // snow bank (right road edge)
        this.bank = new Mesh(buildBank(length), new Std({ color: 0xeef2f7, roughness: .9, metalness: 0, clippingPlanes: clip, clipIntersection: true }));
        this.bank.position.set(8.0, -.02, -75); this.bank.receiveShadow = true; this.bank.frustumCulled = false; scene.add(this.bank);

        // decorations
        const mat = snowify(new Std({ vertexColors: true, roughness: .78, metalness: .02 }), { lo: .42, hi: .78, freq: 2.4, spread: .5 });
        this.bulbA = new Basic({ vertexColors: true, toneMapped: false }); this.bulbB = new Basic({ vertexColors: true, toneMapped: false });
        const kind = (geo, count) => {
            const mk = (g, m, shadow) => { if (!g) return null; const im = new IMesh(g, m, count); im.frustumCulled = false; im.count = 0; im.castShadow = shadow; im.instanceMatrix.setUsage(Dynamic); scene.add(im); return im; };
            return { meshes: [mk(geo.solid, mat, true), mk(geo.a, this.bulbA, false), mk(geo.b, this.bulbB, false)].filter(Boolean), n: 0, max: count };
        };
        this.decor = { tree: kind(buildTree(), 14), snowman: kind(buildSnowman(), 8), gifts: kind(buildGifts(), 8), cane: kind(buildCane(), 10), arch: kind(buildArch(), 3) };

        // wheel spray
        this.sprayTex = softTex([[0, `rgba(255,255,255,.95)`], [.45, `rgba(246,249,252,.5)`], [1, `rgba(240,245,250,0)`]]);
        this.spray = [];
        for (let i = 0; i < (low ? 16 : 44); i++) {
            const s = new Sprite(new SpriteMat({ map: this.sprayTex, transparent: true, depthWrite: false, color: 0xf3f7fb }));
            s.visible = false; scene.add(s); this.spray.push({ s, life: 0, max: 1, v: new V3, size0: .2, size1: .8, a: .6 });
        }
        this.sprayNext = 0; this.emit = [0, 0];

        // dragged-snow trail + fallen clump splats
        const quad = new Plane(1, 1).rotateX(-Math.PI / 2);
        this.trailMax = low ? 60 : 150;
        this.trail = new IMesh(quad, new Std({ map: trailTex(), transparent: true, depthWrite: false, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), this.trailMax);
        this.splatMax = 28;
        this.splats = new IMesh(quad, new Std({ map: splatTex(), transparent: true, depthWrite: false, roughness: .9, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), this.splatMax);
        for (const m of [this.trail, this.splats]) { m.frustumCulled = false; m.count = 0; m.renderOrder = -1; m.instanceMatrix.setUsage(Dynamic); scene.add(m); }
        this.trailItems = []; this.splatItems = []; this.trailDist = [0, 0];

        // car state
        this.dirt = { value: 0 }; this.car = null; this.clumps = []; this.clumpMesh = null; this.grid = null;
        this.vLong = 0; this.aLong = 0; this.lastX = 0; this.vLat = 0; this.aLat = 0; this.regrow = 0; this.runId = null;
        const cg = new Ico(.5, 2), cp = cg.attributes.position;
        for (let i = 0; i < cp.count; i++) {
            const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i), k = 1 + (hash(x * 13.1 + y * 7.7 + z * 3.3) - .5) * .28;
            cp.setXYZ(i, x * k, Math.max(-.12, y * k), z * k);
        }
        cg.computeVertexNormals(); this.clumpGeo = cg;
        this.clumpMat = new Std({ color: 0xf1f5fa, roughness: .88, metalness: 0 });
    }

    // ---- roadside decorations (called from layoutScenery) ----
    layout(t, night, blocked, dual, ahead, behind) {
        const D = this.decor;
        const put = (k, x, z, yaw, s) => {
            if (k.n >= k.max) return;
            _m.compose(_p.set(x, 0, z), _q.setFromEuler(_e.set(0, yaw, 0)), _s.set(s, s, s));
            for (const m of k.meshes) m.setMatrixAt(k.n, _m);
            k.n++;
        };
        const far = this.low ? 130 : ahead;
        for (let e = Math.floor((t - behind) / 30); e * 30 < t + far; e++) {
            const n = e * 30 + 11;
            if (blocked(n) || blocked(n + 45) || blocked(n - 45)) continue;
            for (const s of [-1, 1]) {
                const h = hash(e * 2.3 + s * 5.1);
                if (h < .3 || (s < 0 && dual(n))) continue;
                const x = s * (12.2 + hash(e * 7.7 + s) * 1.6), z = -(n - t), yaw = -s * .8, r = hash(e * 3.1 + s * 2.2);
                if (h < .58) put(D.tree, x + s * 1.2, z, r * 6, .72 + r * .3);
                else if (h < .74) put(D.snowman, x, z, yaw, .85 + r * .35);
                else if (h < .87) put(D.gifts, x, z, r * 6, .9 + r * .4);
                else { put(D.cane, x, z, s > 0 ? 0 : Math.PI, 1.5); put(D.cane, x + .2, z - 1.6, s > 0 ? 0 : Math.PI, 1.25); }
            }
        }
        for (let e = Math.floor((t - behind) / 260); e * 260 < t + far; e++) {
            const n = e * 260 + 130;
            if (blocked(n) || blocked(n + 70) || blocked(n - 70) || dual(n)) continue;
            put(D.arch, 0, -(n - t), 0, 1);
        }
        for (const k of Object.values(D)) { for (const m of k.meshes) { m.count = k.n; m.instanceMatrix.needsUpdate = true; } k.n = 0; }
        const glow = 1.05 + night * 1.5, tw = .5 + .5 * Math.sin(this.time * 3.2);
        this.bulbA.color.setScalar(glow * (.45 + .55 * tw)); this.bulbB.color.setScalar(glow * (.45 + .55 * (1 - tw)));
    }

    // ---- car: dirty wheels + loose snow on the body ----
    dirtyMaterial(src, scale) {
        const m = src.clone(); m.userData.snowDirt = true;
        const u = this.dirt, prev = src.onBeforeCompile, prevKey = src.customProgramCacheKey;
        m.onBeforeCompile = (sh, r) => {
            prev && prev.call(m, sh, r);
            sh.uniforms.uSnowDirt = u;
            sh.vertexShader = `varying vec3 vDirtP;\n` + sh.vertexShader.replace(`#include <begin_vertex>`, `#include <begin_vertex>\n  vDirtP = position * ${scale.toFixed(4)};`);
            sh.fragmentShader = `varying vec3 vDirtP;\nuniform float uSnowDirt;\n${NOISE_GLSL}` + sh.fragmentShader
                .replace(`#include <color_fragment>`, `#include <color_fragment>
  float dtN = snNoise(vDirtP * 9.0) * 0.55 + snNoise(vDirtP * 27.0) * 0.3 + snNoise(vDirtP * 70.0) * 0.15;
  float dtC = 0.82 - uSnowDirt * 0.26;
  float dtA = smoothstep(dtC - 0.05, dtC + 0.07, dtN) * step(0.004, uSnowDirt) * 0.9;
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.40, 0.41, 0.42), vec3(0.84, 0.86, 0.89), snNoise(vDirtP * 40.0)), dtA);`)
                .replace(`#include <roughnessmap_fragment>`, `#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, 0.92, dtA);`)
                .replace(`#include <metalnessmap_fragment>`, `#include <metalnessmap_fragment>\n  metalnessFactor = mix(metalnessFactor, 0.0, dtA);`);
        };
        m.customProgramCacheKey = () => (prevKey ? prevKey.call(src) : ``) + `|wheel-dirt2:${scale.toFixed(3)}`;
        return m;
    }
    dirtyWheels(wheels) {
        this.dirtCache ??= new WeakMap;
        const wrap = (mat, scale) => {
            if (!mat || mat.userData.snowDirt || !mat.isMeshStandardMaterial) return mat;
            let c = this.dirtCache.get(mat);
            if (!c) { c = this.dirtyMaterial(mat, scale); this.dirtCache.set(mat, c); }
            return c;
        };
        for (const w of wheels) {
            const mesh = w.mesh; if (!mesh?.isMesh) continue;
            const scale = mesh.getWorldScale(_s).x || 1;
            mesh.material = Array.isArray(mesh.material) ? mesh.material.map(m => wrap(m, scale)) : wrap(mesh.material, scale);
        }
    }
    attachCar(player) {
        this.car = player; this.clumps = []; this.grid = null;
        player.updateMatrixWorld(true);
        const inv = new M4().copy(player.matrixWorld).invert(), m = new M4, v = new V3, pts = [];
        let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
        const shown = o => { for (let p = o; p && p !== player; p = p.parent) if (!p.visible) return false; return true; };
        player.traverse(o => {
            if (!o.isMesh || o.isInstancedMesh || o.userData.wheel || o.userData.cabinOnly || !shown(o)) return;
            const mat = Array.isArray(o.material) ? o.material[0] : o.material;
            if (!mat || mat.isShaderMaterial || mat.isMeshBasicMaterial) return;
            const pos = o.geometry?.attributes?.position; if (!pos) return;
            m.multiplyMatrices(inv, o.matrixWorld);
            const stride = Math.max(1, Math.ceil(pos.count / 60000));
            for (let i = 0; i < pos.count; i += stride) {
                v.fromBufferAttribute(pos, i).applyMatrix4(m);
                if (v.y < .3 || v.y > 2.2 || Math.abs(v.x) > 1.4 || Math.abs(v.z) > 3.2) continue;
                pts.push(v.x, v.y, v.z);
                minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x); minZ = Math.min(minZ, v.z); maxZ = Math.max(maxZ, v.z);
            }
        });
        if (pts.length < 300) return;
        const cell = .11, nx = Math.ceil((maxX - minX) / cell) + 1, nz = Math.ceil((maxZ - minZ) / cell) + 1;
        let h = new Float32Array(nx * nz).fill(-1);
        for (let i = 0; i < pts.length; i += 3) {
            const k = Math.floor((pts[i + 2] - minZ) / cell) * nx + Math.floor((pts[i] - minX) / cell);
            if (pts[i + 1] > h[k]) h[k] = pts[i + 1];
        }
        for (let pass = 0; pass < 2; pass++) {
            const o = h.slice();
            for (let z = 1; z < nz - 1; z++) for (let x = 1; x < nx - 1; x++) {
                const k = z * nx + x; if (h[k] >= 0) continue;
                let s = 0, c = 0;
                for (const d of [-1, 1, -nx, nx]) if (h[k + d] >= 0) { s += h[k + d]; c++; }
                if (c >= 2) o[k] = s / c;
            }
            h = o;
        }
        this.grid = { h, nx, nz, minX, minZ, cell };
        // flat-ish spots (bonnet, roof, rear deck) where snow can sit
        const spots = [];
        for (let z = 2; z < nz - 2; z++) for (let x = 2; x < nx - 2; x++) {
            const k = z * nx + x, c = h[k];
            if (c < .42) continue;
            const l = h[k - 1], r = h[k + 1], f = h[k - nx], b = h[k + nx];
            if (l < 0 || r < 0 || f < 0 || b < 0 || h[k - 2] < 0 || h[k + 2] < 0) continue;
            if (Math.abs(r - l) / (2 * cell) > .42 || Math.abs(b - f) / (2 * cell) > .42) continue;
            spots.push(k);
        }
        this.spots = spots;
        const count = this.low ? 18 : 44;
        this.clumpMesh = new IMesh(this.clumpGeo, this.clumpMat, count);
        this.clumpMesh.frustumCulled = false; this.clumpMesh.castShadow = true; this.clumpMesh.instanceMatrix.setUsage(Dynamic); this.clumpMesh.userData.noDamage = true;
        player.add(this.clumpMesh);
        for (let i = 0; i < count; i++) this.clumps.push(this.newClump(i, 1));
    }
    newClump(i, grown) {
        const g = this.grid, k = this.spots.length ? this.spots[Math.floor(Math.random() * this.spots.length)] : -1;
        if (k < 0) return { state: `gone`, i };
        return {
            i, state: `stuck`, x: g.minX + (k % g.nx + Math.random()) * g.cell, z: g.minZ + (Math.floor(k / g.nx) + Math.random()) * g.cell, y: 0,
            vx: 0, vy: 0, vz: 0, size: .16 + Math.random() * .2, flat: .3 + Math.random() * .25, yaw: Math.random() * 6.3, grip: .38 + Math.random() * .4, grow: grown, spin: 0
        };
    }
    heightAt(x, z) {
        const g = this.grid, fx = (x - g.minX) / g.cell, fz = (z - g.minZ) / g.cell, ix = Math.floor(fx), iz = Math.floor(fz);
        if (ix < 0 || iz < 0 || ix >= g.nx - 1 || iz >= g.nz - 1) return -1;
        const a = g.h[iz * g.nx + ix], b = g.h[iz * g.nx + ix + 1], c = g.h[(iz + 1) * g.nx + ix], d = g.h[(iz + 1) * g.nx + ix + 1];
        if (a < 0 || b < 0 || c < 0 || d < 0) return -1;
        const tx = fx - ix, tz = fz - iz;
        return (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz;
    }
    puff(x, y, z, vx, vy, vz, size0, size1, life, alpha) {
        const p = this.spray[this.sprayNext]; this.sprayNext = (this.sprayNext + 1) % this.spray.length;
        p.s.position.set(x, y, z); p.v.set(vx, vy, vz); p.life = 0; p.max = life; p.size0 = size0; p.size1 = size1; p.a = alpha; p.s.visible = true;
    }
    updateClumps(dt, speedMs, onSnow, carX, pz) {
        if (!this.grid || !this.clumpMesh) return;
        const wind = .0028 * speedMs * speedMs;
        let alive = 0;
        for (const c of this.clumps) {
            if (c.state === `gone`) { _m.makeScale(0, 0, 0); this.clumpMesh.setMatrixAt(c.i, _m); continue; }
            alive++;
            c.grow = Math.min(1, c.grow + dt * .5);
            if (c.state !== `free`) {
                const h = this.heightAt(c.x, c.z);
                if (h < .3) { c.state = `free`; c.vy = 0; }
                else {
                    const e = .12, hx = this.heightAt(c.x + e, c.z), hx0 = this.heightAt(c.x - e, c.z), hz = this.heightAt(c.x, c.z + e), hz0 = this.heightAt(c.x, c.z - e);
                    const gx = hx < 0 || hx0 < 0 ? 0 : clamp((hx - hx0) / (2 * e), -1.5, 1.5), gz = hz < 0 || hz0 < 0 ? 0 : clamp((hz - hz0) / (2 * e), -1.5, 1.5);
                    // forces felt in the car's frame: inertia, wind, gravity along the slope
                    let ax = -this.aLat - G * gx * .8, az = this.aLong + wind - G * gz * .8;
                    const push = Math.hypot(ax, az);
                    if (c.state === `stuck`) { if (push > c.grip * G) c.state = `slide`; }
                    if (c.state === `slide`) {
                        const sp = Math.hypot(c.vx, c.vz), mu = .22 * G;
                        if (sp > .02) { ax -= c.vx / sp * mu; az -= c.vz / sp * mu; }
                        c.vx += ax * dt; c.vz += az * dt; c.x += c.vx * dt; c.z += c.vz * dt; c.spin += sp * dt * 1.5;
                        if (Math.hypot(c.vx, c.vz) < .08 && push < c.grip * G * .6) { c.state = `stuck`; c.vx = c.vz = 0; }
                    }
                    c.y = h;
                }
            }
            if (c.state === `free`) {
                c.vy -= G * dt; c.vz += (speedMs - c.vz) * 1.1 * dt;
                c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.spin += dt * 6;
                if (c.y <= .05) {
                    if (onSnow > .3 && Math.abs(c.z) < 30) {
                        this.addSplat(carX + c.x, pz - c.z, c.size * 2.6);
                        for (let k = 0; k < 2; k++) this.puff(carX + c.x, .12, c.z, (Math.random() - .5) * 1.5, .8 + Math.random(), speedMs * .6, .2, .7, .5, .5);
                    }
                    c.state = `gone`; continue;
                }
            }
            const s = c.size * c.grow;
            _m.compose(_p.set(c.x, c.y + s * c.flat * .12, c.z), _q.setFromEuler(_e.set(c.state === `free` ? c.spin : 0, c.yaw + c.spin * .2, 0)), _s.set(s * 1.25, s * c.flat * (c.state === `free` ? 1.6 : 1), s * 1.25));
            this.clumpMesh.setMatrixAt(c.i, _m);
        }
        this.clumpMesh.instanceMatrix.needsUpdate = true;
        // fresh snow settles again while the car is slow or parked outside
        if (alive < this.clumps.length && onSnow > .5 && speedMs < 8) {
            this.regrow += dt;
            if (this.regrow > 1.1) { this.regrow = 0; const c = this.clumps.find(c => c.state === `gone`); if (c) Object.assign(c, this.newClump(c.i, 0)); }
        }
    }
    addSplat(x, dist, size) { this.splatItems.push({ x, dist, size, yaw: Math.random() * 6.3 }); if (this.splatItems.length > this.splatMax) this.splatItems.shift(); }
    addTrail(x, dist, yaw, width, len) { this.trailItems.push({ x, dist, yaw, width, len }); if (this.trailItems.length > this.trailMax) this.trailItems.shift(); }

    // ---- per frame ----
    update(R, snap, dt, pz, tunnel, playerX, wheels) {
        this.time += dt;
        const speed = Math.max(0, snap.player?.speed ?? 0), v = speed / 3.6, gas = !!snap.gas, onSnow = 1 - clamp(tunnel * 1.6, 0, 1);
        if (Math.abs(pz - this.lastPz) > 400 || pz < this.lastPz - 5 || (snap.runId ?? null) !== this.runId) this.reset(snap);
        this.lastPz = pz;

        // look: overcast, hazy snow light
        if (tunnel <= .05) { const k = R.sky, l = (k.r + k.g + k.b) / 3; _c.setRGB(l * 1.04 + .02, l * 1.07 + .02, l * 1.12 + .03); k.lerp(_c, .8); R.fog.color.lerp(_c, .8); R.scene.background = k; }
        R.fog.near = Math.min(R.fog.near, 42); R.fog.far = Math.min(R.fog.far, 215);
        R.sun.intensity *= .72;
        this.shoulderTex.offset.y = R.grassTex.offset.y;
        this.bank.position.z = -75 + (pz % BANK_PERIOD);

        // snowfall
        this.fall = (this.fall + dt * 2.3) % 220; this.scroll = (this.scroll + v * dt) % 64;
        const U = this.flakeU; U.uTime.value = this.time; U.uFall.value = this.fall; U.uScroll.value = this.scroll; U.uCamX.value = R.camX; U.uOpacity.value = onSnow * .95;
        U.uSize.value = R.height * 1.05;
        this.flakes.visible = onSnow > .02;

        // car motion (for the loose snow on the body)
        if (dt > 0) {
            const aL = clamp((v - this.vLong) / dt, -30, 30); this.vLong = v; this.aLong += (aL - this.aLong) * Math.min(1, dt * 9);
            const vl = (playerX - this.lastX) / dt; this.lastX = playerX;
            const aT = clamp((vl - this.vLat) / dt, -30, 30); this.vLat = vl; this.aLat += (aT - this.aLat) * Math.min(1, dt * 9);
        }
        if (R.player && R.player !== this.car) { try { this.attachCar(R.player); } catch (e) { console.warn(`car snow`, e); this.car = R.player; } }
        if (wheels?.length) this.dirtyWheels(wheels);
        this.updateClumps(dt, v, onSnow, playerX, pz);

        // wheels: spray, dirt and dragged-snow trail
        const slip = clamp(1 - speed / 130, 0, 1), throttle = gas ? .35 + .65 * slip : 0;
        this.dirt.value = clamp(this.dirt.value + dt * onSnow * (gas ? .07 + .2 * slip : speed > 25 ? .012 : 0), 0, 1);
        if (R.player && wheels?.length && onSnow > .1 && speed > 1) {
            let rear = wheels.filter(w => !w.front);
            if (!rear.length || rear.length === wheels.length) rear = wheels.filter(w => w.mesh.getWorldPosition(_p).z > .2);
            const yaw = R.player.rotation.y;
            rear.slice(0, 2).forEach((w, i) => {
                w.mesh.getWorldPosition(_p);
                const wx = _p.x, wz = _p.z, rad = w.radius || .34, side = Math.sign(wx - playerX) || 1;
                this.emit[i] += dt * onSnow * (gas ? 16 + 46 * slip : speed > 50 ? 7 : 0) * (this.low ? .5 : 1);
                while (this.emit[i] >= 1) {
                    this.emit[i] -= 1;
                    this.puff(wx + (Math.random() - .5) * .2, .08 + Math.random() * .1, wz + rad * .6,
                        side * (.3 + Math.random() * 1.3), (1.1 + Math.random() * 2.4) * (.55 + slip * .8), 1.5 + Math.random() * 3.5 + v * .25,
                        .16 + Math.random() * .1, .55 + slip * .7 + Math.random() * .3, .4 + Math.random() * .45, .34 + throttle * .4);
                }
                // smear: one segment per ~0.9 m travelled while the tyre is driving the snow
                this.trailDist[i] += v * dt;
                if (throttle > 0 && this.trailDist[i] > .9) {
                    const len = Math.min(6, this.trailDist[i]) + .25;
                    this.addTrail(wx, pz - wz - len / 2 + rad * .2, yaw, rad * (1.25 + slip * .9), len);
                    this.trailDist[i] = 0;
                } else if (throttle === 0) this.trailDist[i] = Math.min(this.trailDist[i], .9);
            });
        }
        for (const p of this.spray) {
            if (!p.s.visible) continue;
            p.life += dt; const k = p.life / p.max;
            if (k >= 1) { p.s.visible = false; continue; }
            p.v.y -= 5.5 * dt; p.v.z += (v - p.v.z) * 1.8 * dt;
            p.s.position.addScaledVector(p.v, dt); if (p.s.position.y < .06) { p.s.position.y = .06; p.v.y = 0; }
            p.s.scale.setScalar(p.size0 + (p.size1 - p.size0) * Math.sqrt(k)); p.s.material.opacity = p.a * (1 - k) * (1 - k * .4);
        }
        let n = 0;
        for (const t of this.trailItems) {
            const z = -(t.dist - pz); if (z > 120 || z < -40) continue;
            _m.compose(_p.set(t.x, .012, z), _q.setFromEuler(_e.set(0, t.yaw, 0)), _s.set(t.width, 1, t.len)); this.trail.setMatrixAt(n++, _m);
        }
        this.trail.count = n; this.trail.instanceMatrix.needsUpdate = true; n = 0;
        for (const t of this.splatItems) {
            const z = -(t.dist - pz); if (z > 120 || z < -40) continue;
            _m.compose(_p.set(t.x, .014, z), _q.setFromEuler(_e.set(0, t.yaw, 0)), _s.set(t.size, 1, t.size)); this.splats.setMatrixAt(n++, _m);
        }
        this.splats.count = n; this.splats.instanceMatrix.needsUpdate = true;
        this.trail.visible = this.splats.visible = onSnow > .05;
    }
    reset(snap) {
        this.runId = snap.runId ?? null; this.trailItems.length = 0; this.splatItems.length = 0; this.dirt.value = 0; this.aLong = this.aLat = 0; this.vLong = (snap.player?.speed ?? 0) / 3.6;
        for (const p of this.spray) p.s.visible = false;
        if (this.grid) this.clumps = this.clumps.map(c => this.newClump(c.i, 1));
    }
}
