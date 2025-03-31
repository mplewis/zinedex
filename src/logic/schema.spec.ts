import { it, expect } from "vitest";
import { itemSchema } from "./schema";

it("validates good data properly", () => {
  const data = {
    filename: "test.txt",
    name: "Test Item",
    summary: "This is a test item.",
    description: "This is a longer description of the test item.",
    sourceURL: "https://example.com/test-item",
    tags: ["test", "item"],
    variants: [
      {
        filename: "test.html",
        language: "en",
        format: "screen",
      },
      {
        filename: "test-es.pdf",
        language: "es",
        format: "print",
      },
    ],
  };

  expect(itemSchema.parse(data)).toMatchInlineSnapshot(`
    {
      "description": "This is a longer description of the test item.",
      "name": "Test Item",
      "sourceURL": "https://example.com/test-item",
      "summary": "This is a test item.",
      "tags": [
        "test",
        "item",
      ],
      "variants": [
        {
          "filename": "test.html",
          "format": "screen",
          "language": "en",
        },
        {
          "filename": "test-es.pdf",
          "format": "print",
          "language": "es",
        },
      ],
    }
  `);
});

it("raises issues for bad data", () => {
  const data = {
    filename: "test.txt",
    name: "Test Item",
    summary: "This is a test item.",
    description: "This is a longer description of the test item.",
    sourceURL: "https://example.com/test-item",
    tags: ["test", "item"],
    variants: [
      {
        filename: "test.html",
        language: "zz",
        format: "screen",
      },
    ],
  };

  expect(itemSchema.safeParse(data)).toMatchInlineSnapshot(`
    {
      "error": [ZodError: [
      {
        "code": "custom",
        "message": "Invalid language code, must be one of: aa, ab, ae, af, ak, am, an, ar, as, av, ay, az, ba, be, bg, bh, bi, bm, bn, bo, br, bs, ca, ce, ch, co, cr, cs, cu, cv, cy, da, de, dv, dz, ee, el, en, eo, es, et, eu, fa, ff, fi, fj, fo, fr, fy, ga, gd, gl, gn, gu, gv, ha, he, hi, ho, hr, ht, hu, hy, hz, ia, id, ie, ig, ii, ik, io, is, it, iu, ja, jv, ka, kg, ki, kj, kk, kl, km, kn, ko, kr, ks, ku, kv, kw, ky, la, lb, lg, li, ln, lo, lt, lu, lv, mg, mh, mi, mk, ml, mn, mr, ms, mt, my, na, nb, nd, ne, ng, nl, nn, no, nr, nv, ny, oc, oj, om, or, os, pa, pi, pl, ps, pt, qu, rm, rn, ro, ru, rw, sa, sc, sd, se, sg, si, sk, sl, sm, sn, so, sq, sr, ss, st, su, sv, sw, ta, te, tg, th, ti, tk, tl, tn, to, tr, ts, tt, tw, ty, ug, uk, ur, uz, ve, vi, vo, wa, wo, xh, yi, yo, za, zh, zu",
        "path": [
          "variants",
          0,
          "language"
        ]
      }
    ]],
      "success": false,
    }
  `);
});
