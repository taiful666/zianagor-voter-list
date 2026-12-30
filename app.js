(() => {
  // node_modules/fflate/esm/browser.js
  var u8 = Uint8Array;
  var u16 = Uint16Array;
  var i32 = Int32Array;
  var fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    /* unused */
    0,
    0,
    /* impossible */
    0
  ]);
  var fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    /* unused */
    0,
    0
  ]);
  var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  var freb = function(eb, start) {
    var b = new u16(31);
    for (var i2 = 0; i2 < 31; ++i2) {
      b[i2] = start += 1 << eb[i2 - 1];
    }
    var r = new i32(b[30]);
    for (var i2 = 1; i2 < 30; ++i2) {
      for (var j = b[i2]; j < b[i2 + 1]; ++j) {
        r[j] = j - b[i2] << 5 | i2;
      }
    }
    return { b, r };
  };
  var _a = freb(fleb, 2);
  var fl = _a.b;
  var revfl = _a.r;
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0);
  var fd = _b.b;
  var revfd = _b.r;
  var rev = new u16(32768);
  for (i = 0; i < 32768; ++i) {
    x = (i & 43690) >> 1 | (i & 21845) << 1;
    x = (x & 52428) >> 2 | (x & 13107) << 2;
    x = (x & 61680) >> 4 | (x & 3855) << 4;
    rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
  }
  var x;
  var i;
  var hMap = (function(cd, mb, r) {
    var s = cd.length;
    var i2 = 0;
    var l = new u16(mb);
    for (; i2 < s; ++i2) {
      if (cd[i2])
        ++l[cd[i2] - 1];
    }
    var le = new u16(mb);
    for (i2 = 1; i2 < mb; ++i2) {
      le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
    }
    var co;
    if (r) {
      co = new u16(1 << mb);
      var rvb = 15 - mb;
      for (i2 = 0; i2 < s; ++i2) {
        if (cd[i2]) {
          var sv = i2 << 4 | cd[i2];
          var r_1 = mb - cd[i2];
          var v = le[cd[i2] - 1]++ << r_1;
          for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
            co[rev[v] >> rvb] = sv;
          }
        }
      }
    } else {
      co = new u16(s);
      for (i2 = 0; i2 < s; ++i2) {
        if (cd[i2]) {
          co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
        }
      }
    }
    return co;
  });
  var flt = new u8(288);
  for (i = 0; i < 144; ++i)
    flt[i] = 8;
  var i;
  for (i = 144; i < 256; ++i)
    flt[i] = 9;
  var i;
  for (i = 256; i < 280; ++i)
    flt[i] = 7;
  var i;
  for (i = 280; i < 288; ++i)
    flt[i] = 8;
  var i;
  var fdt = new u8(32);
  for (i = 0; i < 32; ++i)
    fdt[i] = 5;
  var i;
  var flm = /* @__PURE__ */ hMap(flt, 9, 0);
  var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
  var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
  var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
  var max = function(a) {
    var m = a[0];
    for (var i2 = 1; i2 < a.length; ++i2) {
      if (a[i2] > m)
        m = a[i2];
    }
    return m;
  };
  var bits = function(d, p, m) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
  };
  var bits16 = function(d, p) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
  };
  var shft = function(p) {
    return (p + 7) / 8 | 0;
  };
  var slc = function(v, s, e) {
    if (s == null || s < 0)
      s = 0;
    if (e == null || e > v.length)
      e = v.length;
    return new u8(v.subarray(s, e));
  };
  var ec = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    // determined by compression function
    "no callback",
    "invalid UTF-8 data",
    "invalid extra field",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data",
    // determined by unknown compression method
    "comment too long"
  ];
  var err = function(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    e.code = ind;
    if (Error.captureStackTrace)
      Error.captureStackTrace(e, err);
    if (!nt)
      throw e;
    return e;
  };
  var inflt = function(dat, st, buf, dict) {
    var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
    var noBuf = !buf, fst = st.i;
    var resize = noBuf || fst != 2;
    var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
    if (!sl || final && !lm)
      return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
    if (noBuf)
      buf = new u8(sl * 3);
    var cbuf = function(l2) {
      var bl = buf.length;
      if (l2 > bl) {
        var nbuf = new u8(Math.max(bl * 2, l2));
        nbuf.set(buf);
        buf = nbuf;
      }
    };
    do {
      if (!lm) {
        final = bits(dat, pos, 1);
        var type = bits(dat, pos + 1, 3);
        pos += 3;
        if (!type) {
          var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
          if (t > sl) {
            if (fst)
              err(0);
            break;
          }
          if (resize)
            cbuf(bt + l);
          buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
          st.b = bt += l, st.p = pos = t * 8, st.f = final;
          continue;
        } else if (type == 1)
          lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
        else if (type == 2) {
          var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
          var tl = hLit + bits(dat, pos + 5, 31) + 1;
          pos += 14;
          var ldt = new u8(tl);
          var clt = new u8(19);
          for (var i2 = 0; i2 < hcLen; ++i2) {
            clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
          }
          pos += hcLen * 3;
          var clb = max(clt), clbmsk = (1 << clb) - 1;
          var clm = hMap(clt, clb, 1);
          for (var i2 = 0; i2 < tl; ) {
            var r = clm[bits(dat, pos, clbmsk)];
            pos += r & 15;
            var s = r >> 4;
            if (s < 16) {
              ldt[i2++] = s;
            } else {
              var c = 0, n = 0;
              if (s == 16)
                n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
              else if (s == 17)
                n = 3 + bits(dat, pos, 7), pos += 3;
              else if (s == 18)
                n = 11 + bits(dat, pos, 127), pos += 7;
              while (n--)
                ldt[i2++] = c;
            }
          }
          var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
          lbt = max(lt);
          dbt = max(dt);
          lm = hMap(lt, lbt, 1);
          dm = hMap(dt, dbt, 1);
        } else
          err(1);
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
      }
      if (resize)
        cbuf(bt + 131072);
      var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
      var lpos = pos;
      for (; ; lpos = pos) {
        var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
        pos += c & 15;
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (!c)
          err(2);
        if (sym < 256)
          buf[bt++] = sym;
        else if (sym == 256) {
          lpos = pos, lm = null;
          break;
        } else {
          var add = sym - 254;
          if (sym > 264) {
            var i2 = sym - 257, b = fleb[i2];
            add = bits(dat, pos, (1 << b) - 1) + fl[i2];
            pos += b;
          }
          var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
          if (!d)
            err(3);
          pos += d & 15;
          var dt = fd[dsym];
          if (dsym > 3) {
            var b = fdeb[dsym];
            dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
          }
          if (pos > tbts) {
            if (fst)
              err(0);
            break;
          }
          if (resize)
            cbuf(bt + 131072);
          var end = bt + add;
          if (bt < dt) {
            var shift = dl - dt, dend = Math.min(dt, end);
            if (shift + bt < 0)
              err(3);
            for (; bt < dend; ++bt)
              buf[bt] = dict[shift + bt];
          }
          for (; bt < end; ++bt)
            buf[bt] = buf[bt - dt];
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = final;
      if (lm)
        final = 1, st.m = lbt, st.d = dm, st.n = dbt;
    } while (!final && (resize || bt < buf.length));
    return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
  };
  var wbits = function(d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
  };
  var wbits16 = function(d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
    d[o + 2] |= v >> 16;
  };
  var hTree = function(d, mb) {
    var t = [];
    for (var i2 = 0; i2 < d.length; ++i2) {
      if (d[i2])
        t.push({ s: i2, f: d[i2] });
    }
    var s = t.length;
    var t2 = t.slice();
    if (s <= 1) {
      var c = s && t[0].s;
      var v = new u8(c + 1);
      v[c] = 1;
      return { t: v, l: 1 };
    }
    t.sort(function(a, b) {
      return a.f - b.f;
    });
    t.push({ s: -1, f: 25001 });
    var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
    t[0] = { s: -1, f: l.f + r.f, l, r };
    while (i1 != s - 1) {
      l = t[t[i0].f < t[i22].f ? i0++ : i22++];
      r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
      t[i1++] = { s: -1, f: l.f + r.f, l, r };
    }
    var maxSym = t2[0].s;
    for (var i2 = 1; i2 < s; ++i2) {
      if (t2[i2].s > maxSym)
        maxSym = t2[i2].s;
    }
    var tr = new u16(maxSym + 1);
    var mbt = ln(t[i1 - 1], tr, 0);
    if (mbt > mb) {
      var i2 = 0, dt = 0;
      var lft = mbt - mb, cst = 1 << lft;
      t2.sort(function(a, b) {
        return tr[b.s] - tr[a.s] || a.f - b.f;
      });
      for (; i2 < s; ++i2) {
        var i2_1 = t2[i2].s;
        if (tr[i2_1] > mb) {
          dt += cst - (1 << mbt - tr[i2_1]);
          tr[i2_1] = mb;
        } else
          break;
      }
      dt >>= lft;
      while (dt > 0) {
        var i2_2 = t2[i2].s;
        if (tr[i2_2] < mb)
          dt -= 1 << mb - tr[i2_2]++ - 1;
        else
          ++i2;
      }
      for (; i2 >= 0 && dt; --i2) {
        var i2_3 = t2[i2].s;
        if (tr[i2_3] == mb) {
          --tr[i2_3];
          ++dt;
        }
      }
      mbt = mb;
    }
    return { t: new u8(tr), l: mbt };
  };
  var ln = function(n, l, d) {
    return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
  };
  var lc = function(c) {
    var s = c.length;
    while (s && !c[--s])
      ;
    var cl = new u16(++s);
    var cli = 0, cln = c[0], cls = 1;
    var w = function(v) {
      cl[cli++] = v;
    };
    for (var i2 = 1; i2 <= s; ++i2) {
      if (c[i2] == cln && i2 != s)
        ++cls;
      else {
        if (!cln && cls > 2) {
          for (; cls > 138; cls -= 138)
            w(32754);
          if (cls > 2) {
            w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
            cls = 0;
          }
        } else if (cls > 3) {
          w(cln), --cls;
          for (; cls > 6; cls -= 6)
            w(8304);
          if (cls > 2)
            w(cls - 3 << 5 | 8208), cls = 0;
        }
        while (cls--)
          w(cln);
        cls = 1;
        cln = c[i2];
      }
    }
    return { c: cl.subarray(0, cli), n: s };
  };
  var clen = function(cf, cl) {
    var l = 0;
    for (var i2 = 0; i2 < cl.length; ++i2)
      l += cf[i2] * cl[i2];
    return l;
  };
  var wfblk = function(out, pos, dat) {
    var s = dat.length;
    var o = shft(pos + 2);
    out[o] = s;
    out[o + 1] = s >> 8;
    out[o + 2] = out[o] ^ 255;
    out[o + 3] = out[o + 1] ^ 255;
    for (var i2 = 0; i2 < s; ++i2)
      out[o + i2 + 4] = dat[i2];
    return (o + 4 + s) * 8;
  };
  var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
    wbits(out, p++, final);
    ++lf[256];
    var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
    var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
    var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
    var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
    var lcfreq = new u16(19);
    for (var i2 = 0; i2 < lclt.length; ++i2)
      ++lcfreq[lclt[i2] & 31];
    for (var i2 = 0; i2 < lcdt.length; ++i2)
      ++lcfreq[lcdt[i2] & 31];
    var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
    var nlcc = 19;
    for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
      ;
    var flen = bl + 5 << 3;
    var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
    var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
    if (bs >= 0 && flen <= ftlen && flen <= dtlen)
      return wfblk(out, p, dat.subarray(bs, bs + bl));
    var lm, ll, dm, dl;
    wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
    if (dtlen < ftlen) {
      lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
      var llm = hMap(lct, mlcb, 0);
      wbits(out, p, nlc - 257);
      wbits(out, p + 5, ndc - 1);
      wbits(out, p + 10, nlcc - 4);
      p += 14;
      for (var i2 = 0; i2 < nlcc; ++i2)
        wbits(out, p + 3 * i2, lct[clim[i2]]);
      p += 3 * nlcc;
      var lcts = [lclt, lcdt];
      for (var it = 0; it < 2; ++it) {
        var clct = lcts[it];
        for (var i2 = 0; i2 < clct.length; ++i2) {
          var len = clct[i2] & 31;
          wbits(out, p, llm[len]), p += lct[len];
          if (len > 15)
            wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
        }
      }
    } else {
      lm = flm, ll = flt, dm = fdm, dl = fdt;
    }
    for (var i2 = 0; i2 < li; ++i2) {
      var sym = syms[i2];
      if (sym > 255) {
        var len = sym >> 18 & 31;
        wbits16(out, p, lm[len + 257]), p += ll[len + 257];
        if (len > 7)
          wbits(out, p, sym >> 23 & 31), p += fleb[len];
        var dst = sym & 31;
        wbits16(out, p, dm[dst]), p += dl[dst];
        if (dst > 3)
          wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
      } else {
        wbits16(out, p, lm[sym]), p += ll[sym];
      }
    }
    wbits16(out, p, lm[256]);
    return p + ll[256];
  };
  var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
  var et = /* @__PURE__ */ new u8(0);
  var dflt = function(dat, lvl, plvl, pre, post, st) {
    var s = st.z == null ? dat.length : st.z;
    var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
    var w = o.subarray(pre, o.length - post);
    var lst = st.l;
    var pos = (st.r || 0) & 7, wi = st.w || 0;
    if (lvl) {
      if (pos)
        w[0] = st.r >> 3;
      var opt = deo[lvl - 1];
      var n = opt >> 13, c = opt & 8191;
      var msk_1 = (1 << plvl) - 1;
      var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
      var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
      var hsh = function(i3) {
        return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
      };
      var syms = new i32(25e3);
      var lf = new u16(288), df = new u16(32);
      var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, bs = wi;
      for (; i2 + 2 < s; ++i2) {
        var hv = hsh(i2);
        var imod = i2 & 32767, pimod = head[hv];
        prev[imod] = pimod;
        head[hv] = imod;
        if (wi <= i2) {
          var rem = s - i2;
          if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
            pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
            li = lc_1 = eb = 0, bs = i2;
            for (var j = 0; j < 286; ++j)
              lf[j] = 0;
            for (var j = 0; j < 30; ++j)
              df[j] = 0;
          }
          var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
          if (rem > 2 && hv == hsh(i2 - dif)) {
            var maxn = Math.min(n, rem) - 1;
            var maxd = Math.min(32767, i2);
            var ml = Math.min(258, rem);
            while (dif <= maxd && --ch_1 && imod != pimod) {
              if (dat[i2 + l] == dat[i2 + l - dif]) {
                var nl = 0;
                for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                  ;
                if (nl > l) {
                  l = nl, d = dif;
                  if (nl > maxn)
                    break;
                  var mmd = Math.min(dif, nl - 2);
                  var md = 0;
                  for (var j = 0; j < mmd; ++j) {
                    var ti = i2 - dif + j & 32767;
                    var pti = prev[ti];
                    var cd = ti - pti & 32767;
                    if (cd > md)
                      md = cd, pimod = ti;
                  }
                }
              }
              imod = pimod, pimod = prev[imod];
              dif += imod - pimod & 32767;
            }
          }
          if (d) {
            syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
            var lin = revfl[l] & 31, din = revfd[d] & 31;
            eb += fleb[lin] + fdeb[din];
            ++lf[257 + lin];
            ++df[din];
            wi = i2 + l;
            ++lc_1;
          } else {
            syms[li++] = dat[i2];
            ++lf[dat[i2]];
          }
        }
      }
      for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
        syms[li++] = dat[i2];
        ++lf[dat[i2]];
      }
      pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
      if (!lst) {
        st.r = pos & 7 | w[pos / 8 | 0] << 3;
        pos -= 7;
        st.h = head, st.p = prev, st.i = i2;
      }
    } else {
      var z = Math.max(s, wi + lst);
      for (var i2 = wi; i2 < z; i2 += 65535) {
        var e = i2 + 65535;
        if (e >= s) {
          w[pos / 8 | 0] = lst;
          e = s;
        }
        pos = wfblk(w, pos + 1, dat.subarray(i2, e));
      }
      st.i = s;
    }
    return slc(o, 0, pre + shft(pos) + post);
  };
  var crct = /* @__PURE__ */ (function() {
    var t = new Int32Array(256);
    for (var i2 = 0; i2 < 256; ++i2) {
      var c = i2, k = 9;
      while (--k)
        c = (c & 1 && -306674912) ^ c >>> 1;
      t[i2] = c;
    }
    return t;
  })();
  var crc = function() {
    var c = -1;
    return {
      p: function(d) {
        var cr = c;
        for (var i2 = 0; i2 < d.length; ++i2)
          cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
        c = cr;
      },
      d: function() {
        return ~c;
      }
    };
  };
  var dopt = function(dat, opt, pre, post, st) {
    if (!st) {
      st = { l: 1 };
      if (opt.dictionary) {
        var dict = opt.dictionary.subarray(-32768);
        var newDat = new u8(dict.length + dat.length);
        newDat.set(dict);
        newDat.set(dat, dict.length);
        dat = newDat;
        st.w = dict.length;
      }
    }
    return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
  };
  var mrg = function(a, b) {
    var o = {};
    for (var k in a)
      o[k] = a[k];
    for (var k in b)
      o[k] = b[k];
    return o;
  };
  var wbytes = function(d, b, v) {
    for (; v; ++b)
      d[b] = v, v >>>= 8;
  };
  var wbytes8 = function(d, b, v) {
    for (; v; ++b)
      v -= d[b] = v % 256, v /= 256;
  };
  var gzh = function(c, o) {
    var fn = o.filename;
    c[0] = 31, c[1] = 139, c[2] = 8, c[8] = o.level < 2 ? 4 : o.level == 9 ? 2 : 0, c[9] = 3;
    if (o.mtime != 0)
      wbytes(c, 4, Math.floor(new Date(o.mtime || Date.now()) / 1e3));
    if (fn) {
      c[3] = 8;
      for (var i2 = 0; i2 <= fn.length; ++i2)
        c[i2 + 10] = fn.charCodeAt(i2);
    }
  };
  var gzs = function(d) {
    if (d[0] != 31 || d[1] != 139 || d[2] != 8)
      err(6, "invalid gzip data");
    var flg = d[3];
    var st = 10;
    if (flg & 4)
      st += (d[10] | d[11] << 8) + 2;
    for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
      ;
    return st + (flg & 2);
  };
  var gzl = function(d) {
    var l = d.length;
    return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
  };
  var gzhl = function(o) {
    return 10 + (o.filename ? o.filename.length + 1 : 0);
  };
  function deflateSync(data, opts) {
    return dopt(data, opts || {}, 0, 0);
  }
  function gzipSync(data, opts) {
    if (!opts)
      opts = {};
    var c = crc(), l = data.length;
    c.p(data);
    var d = dopt(data, opts, gzhl(opts), 8), s = d.length;
    return gzh(d, opts), wbytes(d, s - 8, c.d()), wbytes(d, s - 4, l), d;
  }
  function gunzipSync(data, opts) {
    var st = gzs(data), sc = data.length - st - 8, su = gzl(data);
    if (sc < 0 || su > sc * 1032)
      err(6, "invalid gzip data");
    return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(su), opts && opts.dictionary);
  }
  var fltn = function(d, p, t, o) {
    for (var k in d) {
      var val = d[k], n = p + k, op = o;
      if (Array.isArray(val))
        op = mrg(o, val[1]), val = val[0];
      if (ArrayBuffer.isView(val))
        t[n] = [val, op];
      else {
        t[n += "/"] = [new u8(0), op];
        fltn(val, n, t, o);
      }
    }
  };
  var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
  var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
  var tds = 0;
  try {
    td.decode(et, { stream: true });
    tds = 1;
  } catch (e) {
  }
  function strToU8(str, latin1) {
    if (latin1) {
      var ar_1 = new u8(str.length);
      for (var i2 = 0; i2 < str.length; ++i2)
        ar_1[i2] = str.charCodeAt(i2);
      return ar_1;
    }
    if (te)
      return te.encode(str);
    var l = str.length;
    var ar = new u8(str.length + (str.length >> 1));
    var ai = 0;
    var w = function(v) {
      ar[ai++] = v;
    };
    for (var i2 = 0; i2 < l; ++i2) {
      if (ai + 5 > ar.length) {
        var n = new u8(ai + 8 + (l - i2 << 1));
        n.set(ar);
        ar = n;
      }
      var c = str.charCodeAt(i2);
      if (c < 128 || latin1)
        w(c);
      else if (c < 2048)
        w(192 | c >> 6), w(128 | c & 63);
      else if (c > 55295 && c < 57344)
        c = 65536 + ((c & 1023) << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
      else
        w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
    }
    return slc(ar, 0, ai);
  }
  var exfl = function(ex) {
    var le = 0;
    if (ex) {
      for (var k in ex) {
        var l = ex[k].length;
        le += l + 4;
      }
    }
    if (le > 65535)
      err(9);
    return le;
  };
  var z64es = function(su, sc, lh) {
    return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
  };
  var wzh = function(d, b, f, fn, u, c, ce, co) {
    var fl2 = fn.length, col = co && co.length;
    var ex = f.extra, su = f.size;
    if (ex && ex[1])
      err(9);
    wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
    if (ce >= 0)
      d[b++] = 20, d[b++] = f.os;
    d[b] = 20, b += 2;
    d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
    d[b++] = f.compression, d[b++] = f.compression >> 8;
    var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
    if (y < 0 || y > 119)
      err(10);
    wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
    if (c >= 0) {
      var z64s = z64es(su, c, ce);
      if (z64s) {
        var z64e = new u8(z64s - 4);
        ex = mrg(ex || {}, { 1: z64e });
        wbytes8(z64e, 0, su);
        wbytes8(z64e, 8, c);
        if (ce >= 0) {
          wbytes8(z64e, 16, ce);
          ce = 4294967295;
        }
        su = c = 4294967295;
      }
      wbytes(d, b, f.crc);
      wbytes(d, b + 4, c);
      wbytes(d, b + 8, su);
    }
    wbytes(d, b + 12, fl2);
    wbytes(d, b + 14, exfl(ex)), b += 16;
    if (ce >= 0) {
      wbytes(d, b, col);
      wbytes(d, b + 6, f.attrs);
      wbytes(d, b + 10, ce), b += 14;
    }
    d.set(fn, b);
    b += fl2;
    for (var k in ex) {
      var exf = ex[k], l = exf.length;
      wbytes(d, b, +k);
      wbytes(d, b + 2, l);
      d.set(exf, b + 4), b += 4 + l;
    }
    if (col)
      d.set(co, b), b += col;
    return b;
  };
  var zfl = function(c, e) {
    return c > 65535 || e > 4294967295 ? 98 : 22;
  };
  var wzf = function(o, b, p, c, d, e) {
    if (c > 65535 || e > 4294967295) {
      wbytes(o, b, 101075792);
      o[b + 4] = 44;
      o[b + 12] = o[b + 14] = 45;
      wbytes8(o, b + 24, c);
      wbytes8(o, b + 32, c);
      wbytes8(o, b + 40, d);
      wbytes8(o, b + 48, e);
      wbytes(o, b + 56, 117853008);
      wbytes8(o, b + 64, b + p);
      o[b + 72] = 1;
      c = 65535, d = e = 4294967295, b += 76;
    }
    wbytes(o, b, 101010256);
    wbytes(o, b + 8, c);
    wbytes(o, b + 10, c);
    wbytes(o, b + 12, d);
    wbytes(o, b + 16, e);
  };
  function zipSync(data, opts) {
    if (!opts)
      opts = {};
    var r = /* @__PURE__ */ Object.create(null);
    var files = [];
    fltn(data, "", r, opts);
    var o = 0;
    var tot = 0;
    for (var fn in r) {
      var _a2 = r[fn], file = _a2[0], p = _a2[1];
      var compression = p.level == 0 ? 0 : 8;
      var f = strToU8(fn), s = f.length;
      var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
      var exl = exfl(p.extra);
      if (s > 65535)
        err(11);
      if (ms > 65535)
        err(15);
      var d = compression ? deflateSync(file, p) : file, l = d.length;
      var c = crc();
      c.p(file);
      files.push(mrg(p, {
        size: file.length,
        crc: c.d(),
        c: d,
        f,
        m,
        u: s != fn.length || m && com.length != ms,
        o,
        compression
      }));
      var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
      tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
      o += linc;
    }
    var out = new u8(tot + zfl(files.length, o)), oe = o, cdl = tot - o;
    for (var i2 = 0; i2 < files.length; ++i2) {
      var f = files[i2];
      out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
      o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
    }
    wzf(out, o, 0, files.length, cdl, oe);
    return out;
  }

  // src/app.js
  (() => {
    const APP_LOGO_URI = "./logo.jpg";
    const APP_LOGO_IMG = new Image();
    APP_LOGO_IMG.src = APP_LOGO_URI;
    const UNION_INFO = {
      name: "জিয়ানগর ইউনিয়ন",
      upazila: "দুপচাঁচিয়া",
      district: "বগুড়া",
      postcode: "৫৮৮০",
      published: "২৪/১১/২০২৫"
    };
    const DEFAULT_CENTERS = {
      "1": "",
      "2": "",
      "3": "",
      "4": "",
      "5": "",
      "6": "",
      "7": "",
      "8": "",
      "9": ""
    };
    const AREAS = [
      { idx: 0, code: "2461", ward: "1", name: "মহিষমুন্ডা" },
      { idx: 1, code: "2462", ward: "1", name: "মোর্তুজাপুর" },
      { idx: 2, code: "2463", ward: "2", name: "উত্তর চেঁচুরিয়া" },
      { idx: 3, code: "2464", ward: "2", name: "বিশা" },
      { idx: 4, code: "2465", ward: "2", name: "বারাদীঘি" },
      { idx: 5, code: "2466", ward: "3", name: "হেরুঞ্জ" },
      { idx: 6, code: "2467", ward: "4", name: "খিদিরপাড়া" },
      { idx: 7, code: "2468", ward: "4", name: "জলংগী (৪ নং ওয়ার্ড অংশ)" },
      { idx: 8, code: "2469", ward: "4", name: "লক্ষ্মীমন্ডপ" },
      { idx: 9, code: "2470", ward: "5", name: "জিয়ানগর (৫ নং ওয়ার্ড অংশ)" },
      { idx: 10, code: "2471", ward: "5", name: "জলংগী (৫ নং ওয়ার্ড অংশ)" },
      { idx: 11, code: "2472", ward: "6", name: "জিয়ানগর (৬ নং ওয়ার্ড অংশ)" },
      { idx: 12, code: "2473", ward: "6", name: "বরিয়া" },
      { idx: 13, code: "2474", ward: "7", name: "খলিশ্বর" },
      { idx: 14, code: "2475", ward: "7", name: "বাঁকপাল (৭ নং ওয়ার্ড অংশ)" },
      { idx: 15, code: "2476", ward: "8", name: "কাশিয়াকুড়ি" },
      { idx: 16, code: "2477", ward: "8", name: "দক্ষিণ চেঁচুরিয়া" },
      { idx: 17, code: "2478", ward: "8", name: "পোল্লা" },
      { idx: 18, code: "2479", ward: "8", name: "বাঁকপাল (৮ নং ওয়ার্ড অংশ)" },
      { idx: 19, code: "2480", ward: "8", name: "শহরকুড়ি (৮ নং ওয়ার্ড অংশ)" },
      { idx: 20, code: "2481", ward: "9", name: "ছোট নিলাহালী" },
      { idx: 21, code: "2482", ward: "9", name: "জিয়ানগর (৯ নং ওয়ার্ড অংশ)" },
      { idx: 22, code: "2483", ward: "9", name: "শহরকুড়ি (৯ নং ওয়ার্ড অংশ)" }
    ];
    const KEYS = {
      lock: "zianagar_full_lock_v1",
      presets: "zianagar_full_presets_v1",
      centers: "zianagar_full_centers_v1",
      slipHeader: "zianagar_full_slip_hdr_v1",
      font: "zianagar_full_font_v1"
    };
    function safeGet(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    }
    function safeSet(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (_) {
      }
    }
    function safeDel(key) {
      try {
        localStorage.removeItem(key);
      } catch (_) {
      }
    }
    const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
    function toEn(str) {
      return String(str || "").replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
    }
    function toBn(num) {
      return String(num).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
    }
    function canon(str) {
      return toEn(str).replace(/\u09A1\u09BC/g, "ড়").replace(/\u09A2\u09BC/g, "ঢ়").replace(/\u09AF\u09BC/g, "য়").replace(/\u09C7\u09BE/g, "ো").replace(/\u09C7\u09D7/g, "ৌ").replace(/[\u200B-\u200D\uFEFF\u25CC]/g, "").toLowerCase();
    }
    function norm(str) {
      return canon(str).replace(/\s+/g, " ").trim();
    }
    const BN_CONS = {
      "ক": "k",
      "খ": "kh",
      "গ": "g",
      "ঘ": "gh",
      "ঙ": "ng",
      "চ": "ch",
      "ছ": "ch",
      "জ": "j",
      "ঝ": "jh",
      "ঞ": "n",
      "ট": "t",
      "ঠ": "th",
      "ড": "d",
      "ঢ": "dh",
      "ণ": "n",
      "ত": "t",
      "থ": "th",
      "দ": "d",
      "ধ": "dh",
      "ন": "n",
      "প": "p",
      "ফ": "f",
      "ব": "b",
      "ভ": "bh",
      "ম": "m",
      "য": "j",
      "র": "r",
      "ল": "l",
      "শ": "s",
      "ষ": "s",
      "স": "s",
      "হ": "h",
      "ড়": "r",
      "ঢ়": "r",
      "য়": "y"
    };
    const BN_OTHER = {
      "অ": "o",
      "আ": "a",
      "ই": "i",
      "ঈ": "i",
      "উ": "u",
      "ঊ": "u",
      "ঋ": "ri",
      "এ": "e",
      "ঐ": "oi",
      "ও": "o",
      "ঔ": "ou",
      "া": "a",
      "ি": "i",
      "ী": "i",
      "ু": "u",
      "ূ": "u",
      "ৃ": "ri",
      "ে": "e",
      "ৈ": "oi",
      "ো": "o",
      "ৌ": "ou",
      "ৎ": "t",
      "ং": "ng",
      "ঃ": "",
      "ঁ": "",
      "্": "",
      "়": ""
    };
    const BN_KAR_SET = /* @__PURE__ */ new Set(["া", "ি", "ী", "ু", "ূ", "ৃ", "ে", "ৈ", "ো", "ৌ", "্"]);
    function bnToRoman(str) {
      let s = String(str || "");
      s = s.replace(/ড\u09BC/g, "ড়").replace(/ঢ\u09BC/g, "ঢ়").replace(/য\u09BC/g, "য়").replace(/মোঃ|মো:/g, " md ").replace(/মোছাঃ|মোছা:|মোছঃ|মোসাঃ|মোসা:/g, " mst ").replace(/ক্ষ্ম|ক্ষ/g, "kkh").replace(/জ্ঞ/g, "gg").replace(/ঞ্চ/g, "nch").replace(/ঞ্জ/g, "nj").replace(/োয়/g, "o").replace(/ুয়/g, "u").replace(/ায়/g, "a").replace(/িয়/g, "i").replace(/েয়/g, "e").replace(/্যা/g, "a").replace(/্য/g, "y").replace(/্ব/g, "").replace(/্ম/g, "");
      let out = "";
      for (let i2 = 0; i2 < s.length; i2++) {
        const ch = s[i2];
        if (BN_CONS[ch] !== void 0) {
          out += BN_CONS[ch];
          const next = s[i2 + 1];
          if (next && !BN_KAR_SET.has(next) && BN_CONS[next] !== void 0) {
            out += "o";
          }
        } else if (BN_OTHER[ch] !== void 0) {
          out += BN_OTHER[ch];
        } else {
          out += ch;
        }
      }
      return out;
    }
    function phoneticWord(w) {
      if (!w) return "";
      if (/^\d+$/.test(w)) return w;
      let s = w;
      s = s.replace(/chh?/g, "C").replace(/ph/g, "f").replace(/sh/g, "s").replace(/ck/g, "k").replace(/c([eiy])/g, "s$1").replace(/c/g, "k").replace(/C/g, "c").replace(/([kgbdtjr])h/g, "$1").replace(/v/g, "b").replace(/z/g, "j").replace(/q/g, "k").replace(/x/g, "ks").replace(/w/g, "o").replace(/y/g, "i").replace(/h$/g, "").replace(/(.)\1+/g, "$1");
      let first = s[0] || "";
      if (first === "e" || first === "o") first = "a";
      const rest = s.slice(1).replace(/[aeiou]/g, "");
      return first + rest;
    }
    const PHON_CACHE = /* @__PURE__ */ new Map();
    function phoneticToken(tok) {
      let key = PHON_CACHE.get(tok);
      if (key === void 0) {
        const roman = /[\u0980-\u09FF]/.test(tok) ? bnToRoman(tok) : tok;
        key = roman.replace(/[^a-z0-9]+/g, " ").trim().split(" ").map(phoneticWord).filter(Boolean).join(" ");
        if (PHON_CACHE.size > 6e4) PHON_CACHE.clear();
        PHON_CACHE.set(tok, key);
      }
      return key;
    }
    function phoneticKey(str) {
      const toks = canon(str).split(/[\s,()/]+/).filter(Boolean).map(phoneticToken).filter(Boolean);
      return toks.length ? " " + toks.join(" ") : "";
    }
    function buildQueryTokens(raw) {
      const n = norm(raw);
      if (!n) return null;
      const pKey = phoneticKey(raw).trim();
      const pToks = pKey ? pKey.split(" ") : [];
      return { raw: n, pToks, hasLatin: /[a-z]/i.test(raw) };
    }
    function matchTextField(rawField, pField, qObj) {
      if (!qObj) return true;
      if (rawField.includes(qObj.raw)) return true;
      if (!qObj.pToks.length) return false;
      for (let i2 = 0; i2 < qObj.pToks.length; i2++) {
        if (!pField.includes(" " + qObj.pToks[i2])) return false;
      }
      return true;
    }
    const savedLock = safeGet(KEYS.lock, null);
    const state = {
      ward: savedLock ? savedLock.ward || "" : "",
      areaCode: savedLock ? savedLock.areaCode || "" : "",
      centerWard: savedLock ? savedLock.centerWard || "" : "",
      gender: savedLock ? savedLock.gender || "all" : "all",
      para: savedLock ? savedLock.para || "" : "",
      query: "",
      fName: "",
      fFather: "",
      fMother: "",
      fVoterNo: "",
      fDob: "",
      fAreaCenter: "",
      activeField: "query",
      multiFieldsOpen: window.matchMedia("(min-width: 1024px)").matches,
      viewMode: "cards",
      filterLocked: Boolean(savedLock),
      savedPresets: safeGet(KEYS.presets, []),
      centers: (() => {
        const raw = Object.assign({}, DEFAULT_CENTERS, safeGet(KEYS.centers, {}));
        Object.keys(raw).forEach((k) => {
          if (String(raw[k] || "").includes("সেটিংস থেকে নাম দিন")) raw[k] = "";
        });
        return raw;
      })(),
      slipBanner: safeGet(KEYS.slipHeader, { title: "", subtitle: "" }),
      bnFont: safeGet(KEYS.font, "Hind Siliguri"),
      selectedVoter: null,
      slipFormat: "card",
      pageSize: 40,
      shownCount: 40
    };
    let OCC_LIST = [];
    let ALL_VOTERS = [];
    let LAST_MATCHES = [];
    const WARD_COUNTS = {};
    const AREA_COUNTS = {};
    const WARD_INDEX = {};
    const AREA_INDEX = {};
    let PHONETIC_READY = false;
    function ensurePhonetic(v) {
      if (v._pn !== null) return;
      v._pn = phoneticKey(v.n);
      v._pf = phoneticKey(v.f);
      v._pm = phoneticKey(v.m);
      v._pa = phoneticKey(v.a + " " + v.areaName);
    }
    function indexPhoneticInChunks() {
      const CHUNK = 2e3;
      let cursor = 0;
      function step() {
        const end = Math.min(cursor + CHUNK, ALL_VOTERS.length);
        for (let i2 = cursor; i2 < end; i2++) {
          ensurePhonetic(ALL_VOTERS[i2]);
        }
        cursor = end;
        if (cursor < ALL_VOTERS.length) {
          if (typeof requestIdleCallback === "function") {
            requestIdleCallback(step, { timeout: 60 });
          } else {
            setTimeout(step, 8);
          }
        } else {
          PHONETIC_READY = true;
        }
      }
      setTimeout(step, 16);
    }
    const SVG_PIN = '<svg class="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
    const SVG_PRINTER = '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>';
    function formatDobInput(raw, prevRaw) {
      const str = String(raw || "");
      const isDeleting = prevRaw && str.length < prevRaw.length;
      const hasBn = /[০-৯]/.test(str);
      const enStr = toEn(str);
      const cleaned = enStr.replace(/[-.#\s]+/g, "/").replace(/\/+/g, "/").replace(/[^0-9/]/g, "");
      if (isDeleting) return hasBn ? toBn(cleaned) : cleaned;
      const digits = cleaned.replace(/\//g, "").slice(0, 8);
      if (!digits) return "";
      if (digits.length >= 3 && digits.length <= 4 && /^(19|20)/.test(digits)) {
        const d3 = Number(digits[2]);
        const m2 = digits.length === 4 ? Number(digits.slice(2, 4)) : -1;
        if (d3 > 1 || m2 > 12) return hasBn ? toBn(digits) : digits;
      }
      if (cleaned.includes("/")) {
        const parts = cleaned.split("/");
        const dPart = (parts[0] || "").slice(0, 2);
        const mPart = (parts[1] || "").slice(0, 2);
        const yPart = (parts[2] || "").slice(0, 4);
        if (dPart.length === 1 && parts.length >= 2) {
          if (parts.length >= 3) {
            const out2 = dPart + "/" + mPart + "/" + yPart;
            return hasBn ? toBn(out2) : out2;
          }
          const out = dPart + "/" + mPart + (mPart.length === 2 ? "/" : "");
          return hasBn ? toBn(out) : out;
        }
      }
      let formatted = digits;
      if (digits.length >= 4) {
        formatted = digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4, 8);
      } else if (digits.length >= 2) {
        formatted = digits.slice(0, 2) + "/" + digits.slice(2);
      }
      return hasBn ? toBn(formatted) : formatted;
    }
    function matchDobFast(vDobEn, vDobDigits, rawInput) {
      const parts = toEn(rawInput).trim().split(/[^0-9]+/).filter(Boolean);
      if (!parts.length) return true;
      if (parts.length === 1) return vDobDigits.includes(parts[0]);
      const [dd, mm, yyyy] = vDobEn.split("/");
      const pad = (p) => p.length === 1 ? "0" + p : p;
      if (parts.length === 2) {
        if (parts[1].length === 4) return mm === pad(parts[0]) && yyyy === parts[1];
        return dd === pad(parts[0]) && (mm === pad(parts[1]) || mm.startsWith(parts[1]));
      }
      return dd === pad(parts[0]) && mm === pad(parts[1]) && yyyy.startsWith(parts[2]);
    }
    function applyFont(fontName) {
      const allowed = ["Hind Siliguri", "Noto Sans Bengali", "SolaimanLipi"];
      const f = allowed.includes(fontName) ? fontName : "Hind Siliguri";
      state.bnFont = f;
      const stack = f === "Noto Sans Bengali" ? "'Noto Sans Bengali', 'Hind Siliguri', system-ui, sans-serif" : f === "SolaimanLipi" ? "'SolaimanLipi', 'Hind Siliguri', system-ui, sans-serif" : "'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
      document.documentElement.style.setProperty("--bn-font", stack);
    }
    applyFont(state.bnFont);
    const DATA_URL = "./data/voters.enc";
    const HEADER_LEN = 36;
    let UNLOCKED_PAYLOAD = null;
    async function fetchEncrypted() {
      const res = await fetch(DATA_URL, { cache: "no-cache" });
      if (!res.ok) throw new Error("NETWORK");
      const bytes = new Uint8Array(await res.arrayBuffer());
      if (new TextDecoder().decode(bytes.subarray(0, 4)) !== "ZVL1") throw new Error("NETWORK");
      return bytes;
    }
    async function deriveKey(password, salt, rounds) {
      const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.trim()), "PBKDF2", false, ["deriveKey"]);
      return crypto.subtle.deriveKey(
        { name: "PBKDF2", hash: "SHA-256", salt, iterations: rounds },
        base,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
      );
    }
    const keyFor = (password, enc) => deriveKey(password, enc.slice(8, 24), new DataView(enc.buffer).getUint32(4));
    async function decryptPayload(key, enc) {
      const gz = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: enc.slice(24, HEADER_LEN), additionalData: enc.slice(0, HEADER_LEN) },
        key,
        enc.slice(HEADER_LEN)
      );
      return JSON.parse(new TextDecoder().decode(gunzipSync(new Uint8Array(gz))));
    }
    async function encryptPayload(password, payload) {
      const rounds = 2000000;
      const head = new Uint8Array(HEADER_LEN);
      head.set(new TextEncoder().encode("ZVL1"));
      new DataView(head.buffer).setUint32(4, rounds);
      crypto.getRandomValues(head.subarray(8));
      const key = await deriveKey(password, head.slice(8, 24), rounds);
      const gz = gzipSync(new TextEncoder().encode(JSON.stringify(payload)), { level: 9 });
      const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv: head.slice(24), additionalData: head }, key, gz);
      return new Blob([head, ct], { type: "application/octet-stream" });
    }
    function loadDatabase(payload) {
      UNLOCKED_PAYLOAD = payload;
      OCC_LIST = payload.occ;
      const shared = payload.centers || {};
      Object.keys(DEFAULT_CENTERS).forEach((w) => {
        DEFAULT_CENTERS[w] = shared[w] || "";
        if (!state.centers[w]) state.centers[w] = DEFAULT_CENTERS[w];
      });
      for (let w = 1; w <= 9; w++) {
        WARD_COUNTS[String(w)] = 0;
        WARD_INDEX[String(w)] = [];
      }
      AREAS.forEach((a) => {
        AREA_COUNTS[a.code] = 0;
        AREA_INDEX[a.code] = [];
      });
      const c = payload.cols;
      ALL_VOTERS = c[0].map((serial, id) => {
        const area = AREAS[c[8][id]];
        const ward = area.ward;
        const addr = c[7][id];
        const dobEn = toEn(c[6][id]);
        const para = (addr.split(",")[0] || "").trim();
        WARD_COUNTS[ward]++;
        AREA_COUNTS[area.code]++;
        const obj = {
          id,
          s: serial,
          n: c[1][id],
          v: c[2][id],
          f: c[3][id],
          m: c[4][id],
          o: OCC_LIST[c[5][id]] || "",
          d: c[6][id],
          a: addr,
          areaIdx: c[8][id],
          code: area.code,
          ward,
          areaName: area.name,
          gBit: String(c[9][id]),
          g: c[9][id] === 0 ? "পুরুষ" : "মহিলা",
          para,
          _s: String(Number(toEn(serial))),
          _n: canon(c[1][id]),
          _v: toEn(c[2][id]),
          _f: canon(c[3][id]),
          _m: canon(c[4][id]),
          _dEn: dobEn,
          _dDig: dobEn.replace(/\D/g, ""),
          _a: canon(addr + " " + area.name),
          _pn: null,
          _pf: null,
          _pm: null,
          _pa: null
        };
        WARD_INDEX[ward].push(obj);
        AREA_INDEX[area.code].push(obj);
        return obj;
      });
      document.getElementById("hdr-total-badge").textContent = `${toBn(ALL_VOTERS.length.toLocaleString("en-IN"))} ভোটার • দুপচাঁচিয়া, বগুড়া`;
      populateDropdowns();
      renderPresets();
      syncLockUI();
      syncFieldsUI();
      runSearch();
      document.getElementById("loading-screen").classList.add("hidden");
      indexPhoneticInChunks();
    }
    function syncFieldsUI() {
      document.getElementById("multi-fields-row").classList.toggle("hidden", !state.multiFieldsOpen);
      document.getElementById("btn-toggle-fields").setAttribute("aria-expanded", String(state.multiFieldsOpen));
      document.querySelector("#ico-fields-chevron use").setAttribute("href", state.multiFieldsOpen ? "#i-chevron-up" : "#i-chevron-down");
    }
    function populateDropdowns() {
      const selW = document.getElementById("sel-ward");
      selW.innerHTML = `<option value="">ওয়ার্ড (১–৯)</option>` + Array.from({ length: 9 }, (_, i2) => {
        const w = String(i2 + 1);
        return `<option value="${w}" ${state.ward === w ? "selected" : ""}>ওয়ার্ড ${toBn(w)} (${toBn(WARD_COUNTS[w] || 0)})</option>`;
      }).join("");
      const visAreas = state.ward ? AREAS.filter((a) => a.ward === state.ward) : AREAS;
      const selV = document.getElementById("sel-village");
      selV.innerHTML = `<option value="">গ্রাম (${toBn(visAreas.length)})</option>` + visAreas.map((a) => `<option value="${a.code}" ${state.areaCode === a.code ? "selected" : ""}>${a.name} (${toBn(AREA_COUNTS[a.code] || 0)})</option>`).join("");
      const selC = document.getElementById("sel-center");
      selC.innerHTML = `<option value="">ভোটকেন্দ্র (সব)</option>` + Array.from({ length: 9 }, (_, i2) => {
        const w = String(i2 + 1);
        const lbl = state.centers[w] ? escapeHtml(state.centers[w]) : `ওয়ার্ড ${toBn(w)} কেন্দ্র`;
        return `<option value="${w}" ${state.centerWard === w ? "selected" : ""}>${lbl}</option>`;
      }).join("");
      document.getElementById("sel-gender").value = state.gender;
      const paraPool = state.areaCode ? AREA_INDEX[state.areaCode] || [] : state.ward ? WARD_INDEX[state.ward] || [] : ALL_VOTERS;
      const paraCounts = /* @__PURE__ */ new Map();
      for (let i2 = 0; i2 < paraPool.length; i2++) {
        const v = paraPool[i2];
        if (v.para && v.para !== "০" && v.para.length > 1) {
          paraCounts.set(v.para, (paraCounts.get(v.para) || 0) + 1);
        }
      }
      const topParas = [...paraCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 60);
      const selP = document.getElementById("sel-para");
      if (state.para && !paraCounts.has(state.para)) state.para = "";
      selP.innerHTML = `<option value="">পাড়া (${toBn(topParas.length)})</option>` + topParas.map(([p, cnt]) => `<option value="${escapeAttr(p)}" ${state.para === p ? "selected" : ""}>${escapeHtml(p)} (${toBn(cnt)})</option>`).join("");
      updateResetButtonVisibility();
    }
    function onWardChange(w) {
      state.ward = w;
      state.centerWard = w;
      if (w && state.areaCode) {
        const a = AREAS.find((x2) => x2.code === state.areaCode);
        if (!a || a.ward !== w) state.areaCode = "";
      } else if (!w) {
        state.areaCode = "";
      }
      state.para = "";
      populateDropdowns();
      runSearch();
    }
    function onAreaChange(code) {
      state.areaCode = code;
      if (code) {
        const a = AREAS.find((x2) => x2.code === code);
        if (a) {
          state.ward = a.ward;
          state.centerWard = a.ward;
        }
      }
      state.para = "";
      populateDropdowns();
      runSearch();
    }
    function onCenterChange(w) {
      state.centerWard = w;
      state.ward = w;
      if (w && state.areaCode) {
        const a = AREAS.find((x2) => x2.code === state.areaCode);
        if (!a || a.ward !== w) state.areaCode = "";
      } else if (!w) {
        state.areaCode = "";
      }
      state.para = "";
      populateDropdowns();
      runSearch();
    }
    function updateResetButtonVisibility() {
      const hasDrop = Boolean(state.ward || state.areaCode || state.centerWard || state.gender !== "all" || state.para);
      document.getElementById("btn-reset-all").classList.toggle("hidden", !hasDrop || state.filterLocked);
    }
    function syncLockUI() {
      const btn = document.getElementById("btn-toggle-lock");
      const dock = document.getElementById("control-dock");
      if (state.filterLocked) {
        btn.className = "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-300/95 hover:bg-amber-300 border border-amber-200 text-slate-950 text-[11.5px] font-bold transition-colors";
        btn.innerHTML = '<svg class="w-3.5 h-3.5" aria-hidden="true"><use href="#i-pin"/></svg> <span class="hidden sm:inline">ধরা আছে</span>';
        dock.classList.add("border-amber-400");
        dock.classList.remove("border-slate-200/90");
      } else {
        btn.className = "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/18 border border-white/10 text-emerald-50 text-[11.5px] font-semibold transition-colors";
        btn.innerHTML = '<svg class="w-3.5 h-3.5 opacity-90" aria-hidden="true"><use href="#i-pin"/></svg> <span class="hidden sm:inline">ফিল্টার ধরে রাখুন</span>';
        dock.classList.remove("border-amber-400");
        dock.classList.add("border-slate-200/90");
      }
      updateResetButtonVisibility();
    }
    function renderPresets() {
      const wrap = document.getElementById("presets-container");
      wrap.innerHTML = state.savedPresets.map((p) => `
        <div class="inline-flex items-center shrink-0 rounded-md bg-emerald-50 border border-emerald-200 overflow-hidden">
          <button data-apply-preset="${escapeAttr(p.id)}" class="px-2 py-1 text-[11px] font-bold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap">${escapeHtml(p.label)}</button>
          <button data-del-preset="${escapeAttr(p.id)}" class="px-1.5 py-1 text-emerald-700 hover:bg-emerald-200 hover:text-rose-700" title="মুছুন">×</button>
        </div>
      `).join("");
    }
    let WIDER_COUNT = 0;
    function numberHit(v, digits) {
      if (digits.length <= 4) {
        const q = String(Number(digits));
        if (v._s.startsWith(q)) return true;
        if (digits.length < 4) return false;
      }
      return v._v.includes(digits);
    }
    function rankOf(v, digits, raw, toks) {
      if (digits) return v._s === String(Number(digits)) || v._v === digits ? 0 : 3;
      if (v._n === raw) return 0;
      if (v._n.startsWith(raw)) return 1;
      if (v._n.includes(raw)) return 2;
      if (toks.length && toks.every((t) => ((v._pn || "") + " ").includes(" " + t + " "))) return 2;
      return 3;
    }
    function collect(pool, useFilters, q) {
      const out = [];
      for (let i2 = 0; i2 < pool.length; i2++) {
        const v = pool[i2];
        if (useFilters) {
          if (state.gender !== "all" && v.gBit !== state.gender) continue;
          if (state.para && v.para !== state.para) continue;
        }
        if (q.needsPhon && !PHONETIC_READY) ensurePhonetic(v);
        if (q.name && !matchTextField(v._n, v._pn, q.name)) continue;
        if (q.father && !matchTextField(v._f, v._pf, q.father)) continue;
        if (q.mother && !matchTextField(v._m, v._pm, q.mother)) continue;
        if (q.number && !numberHit(v, q.number)) continue;
        if (q.dob && !matchDobFast(v._dEn, v._dDig, q.dob)) continue;
        const center = q.centers[v.ward];
        if (q.area && !(matchTextField(v._a, v._pa, q.area) || matchTextField(center.text, center.phon, q.area))) continue;
        if (q.all) {
          let hit;
          if (q.digits) {
            hit = numberHit(v, q.digits) || q.digits.length >= 4 && v._dDig.includes(q.digits);
          } else if (q.dobLike) {
            hit = matchDobFast(v._dEn, v._dDig, state.query);
          } else {
            hit = matchTextField(v._n, v._pn, q.all) || matchTextField(v._f, v._pf, q.all) || matchTextField(v._m, v._pm, q.all) || matchTextField(v._a, v._pa, q.all) || matchTextField(center.text, center.phon, q.all);
            if (!hit && q.words.length > 1) {
              hit = q.words.every((w) => matchTextField(v._n, v._pn, w) || matchTextField(v._f, v._pf, w) || matchTextField(v._m, v._pm, w) || matchTextField(v._a, v._pa, w) || matchTextField(center.text, center.phon, w));
            }
          }
          if (!hit) continue;
        }
        out.push(v);
      }
      return out;
    }
    function runSearch() {
      if (!ALL_VOTERS.length) return;
      const raw = norm(state.query);
      const centers = {};
      for (let w = 1; w <= 9; w++) {
        const name = state.centers[w] || "";
        centers[w] = { text: canon(name), phon: phoneticKey(name) };
      }
      const all = buildQueryTokens(state.query);
      const q = {
        all,
        centers,
        digits: /^\d+$/.test(raw) ? raw : "",
        dobLike: /^\d{1,4}([/.\-\s]+\d{1,4}){1,2}$/.test(raw),
        words: raw.split(" ").map(buildQueryTokens).filter(Boolean),
        name: buildQueryTokens(state.fName),
        father: buildQueryTokens(state.fFather),
        mother: buildQueryTokens(state.fMother),
        area: buildQueryTokens(state.fAreaCenter),
        number: norm(state.fVoterNo).replace(/\D/g, ""),
        dob: state.fDob.trim()
      };
      q.needsPhon = Boolean(all && !q.digits || q.name || q.father || q.mother || q.area);
      const hasSearch = Boolean(all || q.name || q.father || q.mother || q.area || q.number || q.dob);
      const effectiveWard = state.ward || state.centerWard;
      const pool = state.areaCode ? AREA_INDEX[state.areaCode] || [] : effectiveWard ? WARD_INDEX[effectiveWard] || [] : ALL_VOTERS;
      let matches = collect(pool, true, q);
      const rankText = raw || norm(state.fName);
      const rankDigits = q.digits || (raw ? "" : q.number);
      const rankToks = (all || q.name || { pToks: [] }).pToks;
      if (rankText || rankDigits) {
        const buckets = [[], [], [], []];
        matches.forEach((v) => buckets[rankOf(v, rankDigits, rankText, rankToks)].push(v));
        matches = [].concat(...buckets);
      }
      const filtered = Boolean(state.areaCode || effectiveWard || state.para || state.gender !== "all");
      WIDER_COUNT = !matches.length && hasSearch && filtered ? collect(ALL_VOTERS, false, q).length : 0;
      LAST_MATCHES = matches;
      state.shownCount = state.pageSize;
      document.getElementById("result-count").textContent = toBn(matches.length.toLocaleString("en-IN"));
      document.getElementById("btn-clear-q").classList.toggle("hidden", !state.query);
      document.getElementById("btn-clear-search").classList.toggle("hidden", !hasSearch);
      let sc = `${UNION_INFO.name} (৯ ওয়ার্ড, ২৩ এলাকা)`;
      if (state.areaCode) {
        const a = AREAS.find((x2) => x2.code === state.areaCode);
        if (a) sc = `ওয়ার্ড ${toBn(a.ward)} • ${a.name}` + (state.centers[a.ward] ? ` — ${state.centers[a.ward]}` : "");
      } else if (state.ward) {
        sc = `ওয়ার্ড ${toBn(state.ward)}` + (state.centers[state.ward] ? ` — ${state.centers[state.ward]}` : ` • ${UNION_INFO.name}`);
      }
      document.getElementById("scope-label").textContent = sc;
      renderSuggestions(all, q.name, q.father, q.mother, q.area);
      renderResultsSlice();
    }
    function renderSuggestions(qObj, fnObj, ffObj, fmObj, faObj) {
      const bar = document.getElementById("suggest-bar");
      const fieldMap = {
        query: { val: state.query, qObj, id: "inp-search", label: "সাজেশন" },
        fName: { val: state.fName, qObj: fnObj, id: "inp-fname", label: "নাম সাজেশন" },
        fFather: { val: state.fFather, qObj: ffObj, id: "inp-ffather", label: "পিতা/স্বামী সাজেশন" },
        fMother: { val: state.fMother, qObj: fmObj, id: "inp-fmother", label: "মাতা সাজেশন" },
        fAreaCenter: { val: state.fAreaCenter, qObj: faObj, id: "inp-fareacenter", label: "এলাকা সাজেশন" }
      };
      const cur = fieldMap[state.activeField];
      if (!cur || !cur.val || cur.val.trim().length < 2 || !cur.qObj || !LAST_MATCHES.length) {
        bar.classList.add("hidden");
        bar.classList.remove("flex");
        return;
      }
      const rawTrim = cur.val.trim();
      const counts = /* @__PURE__ */ new Map();
      const limitScan = Math.min(LAST_MATCHES.length, 600);
      for (let i2 = 0; i2 < limitScan; i2++) {
        const v = LAST_MATCHES[i2];
        let cand = "";
        if (state.activeField === "fName") cand = v.n;
        else if (state.activeField === "fFather") cand = v.f;
        else if (state.activeField === "fMother") cand = v.m;
        else if (state.activeField === "fAreaCenter") cand = v.areaName.split(" (")[0];
        else {
          if (matchTextField(v._n, v._pn, cur.qObj)) cand = v.n;
          else if (matchTextField(v._f, v._pf, cur.qObj)) cand = v.f;
          else if (matchTextField(v._a, v._pa, cur.qObj)) cand = v.areaName.split(" (")[0];
          else if (matchTextField(v._m, v._pm, cur.qObj)) cand = v.m;
        }
        if (cand && cand !== rawTrim) {
          counts.set(cand, (counts.get(cand) || 0) + 1);
        }
      }
      const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
      if (!top.length) {
        bar.classList.add("hidden");
        bar.classList.remove("flex");
        return;
      }
      const badgeTxt = cur.qObj.hasLatin ? `EN→বাংলা ${cur.label}:` : `${cur.label}:`;
      bar.innerHTML = `<span class="shrink-0 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">${badgeTxt}</span>` + top.map(([txt, cnt]) => `
          <button type="button" data-suggest-val="${escapeAttr(txt)}" data-suggest-field="${state.activeField}" data-suggest-input="${cur.id}"
            class="shrink-0 px-2 py-0.5 rounded-full bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-800 text-[11px] font-semibold transition-colors whitespace-nowrap">
            ${escapeHtml(txt)} <span class="opacity-65 text-[10px]">(${toBn(cnt)})</span>
          </button>`).join("");
      bar.classList.remove("hidden");
      bar.classList.add("flex");
    }
    const rowHtml = (v) => `
                    <tr class="hover:bg-slate-50/80 transition-colors">
                      <td class="py-2.5 px-3 font-bold text-slate-800 whitespace-nowrap tabular-nums"><span class="px-2 py-0.5 rounded-md ${v.gBit === "0" ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}">${v.s}</span></td>
                      <td class="py-2.5 px-3">
                        <div class="font-semibold text-slate-900 text-[13.5px]">${escapeHtml(v.n)} <span class="text-[11px] font-normal text-slate-500">(${v.g})</span></div>
                        ${state.centers[v.ward] ? `<div class="text-[11px] font-medium text-emerald-700">${escapeHtml(state.centers[v.ward])}</div>` : ""}
                      </td>
                      <td class="py-2.5 px-3 text-slate-700">${escapeHtml(v.f)}</td>
                      <td class="py-2.5 px-3 text-slate-700 hidden md:table-cell">${escapeHtml(v.m)}</td>
                      <td class="py-2.5 px-3 font-medium text-slate-800 tabular-nums hidden sm:table-cell">${v.v}</td>
                      <td class="py-2.5 px-3 text-slate-600 tabular-nums hidden lg:table-cell">${v.d}</td>
                      <td class="py-2.5 px-3 text-slate-700 hidden lg:table-cell">ওয়ার্ড ${toBn(v.ward)} • ${v.areaName.split(" (")[0]}</td>
                      <td class="py-2.5 px-3 text-emerald-800 font-medium hidden xl:table-cell">${state.centers[v.ward] ? escapeHtml(state.centers[v.ward]) : "—"}</td>
                      <td class="py-2.5 px-3 text-right whitespace-nowrap">
                        <button data-slip="${v.id}" type="button" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-[#0B3B2E] text-emerald-900 hover:text-white border border-emerald-200/80 hover:border-[#0B3B2E] text-xs font-semibold transition-colors">${SVG_PRINTER} স্লিপ</button>
                      </td>
                    </tr>
                  `;
    const cardHtml = (v) => `
          <article class="voter-card bg-white rounded-xl border border-slate-200/85 hover:border-emerald-300/90 p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow] duration-150 flex flex-col justify-between gap-2.5">
            <div class="space-y-2">
              <div class="flex items-start justify-between gap-2.5">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="min-w-[44px] h-11 rounded-lg ${v.gBit === "0" ? "bg-emerald-50/75 border-emerald-200/70 text-emerald-950" : "bg-rose-50/75 border-rose-200/70 text-rose-950"} border flex flex-col items-center justify-center px-1.5 shrink-0 tabular-nums">
                    <span class="text-[9.5px] font-medium leading-none text-slate-500">ক্রমিক</span>
                    <span class="text-[14.5px] font-bold leading-tight mt-0.5">${v.s}</span>
                  </div>
                  <div class="min-w-0">
                    <div class="font-bold text-slate-900 text-[15px] leading-snug truncate">${escapeHtml(v.n)}</div>
                    <div class="text-[11.5px] text-slate-500 truncate tabular-nums">ভোটার নং: <span class="font-semibold text-slate-700">${v.v}</span></div>
                  </div>
                </div>
                <button data-slip="${v.id}" type="button" class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50/90 hover:bg-[#0B3B2E] active:scale-[0.98] text-emerald-900 hover:text-white border border-emerald-200/80 hover:border-[#0B3B2E] text-xs font-semibold transition-colors">
                  ${SVG_PRINTER} স্লিপ
                </button>
              </div>
              ${state.centers[v.ward] ? `<div class="flex items-center gap-1.5 text-[11.5px] font-medium text-emerald-800 bg-emerald-50/60 border border-emerald-100 rounded-lg px-2 py-1">${SVG_PIN} <span class="truncate">${escapeHtml(state.centers[v.ward])}</span></div>` : ""}
            </div>

            <div class="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs pt-2.5 border-t border-slate-100">
              <div class="truncate"><span class="text-slate-500">পিতা:</span> <span class="font-medium text-slate-800">${escapeHtml(v.f)}</span></div>
              <div class="truncate"><span class="text-slate-500">মাতা:</span> <span class="font-medium text-slate-800">${escapeHtml(v.m)}</span></div>
              <div class="truncate tabular-nums"><span class="text-slate-500">জন্ম:</span> <span class="font-medium text-slate-700">${v.d}</span></div>
              <div class="truncate"><span class="text-slate-500">ওয়ার্ড ${toBn(v.ward)}:</span> <span class="font-semibold text-emerald-800">${v.areaName.split(" (")[0]}</span></div>
            </div>

            <div class="flex items-center justify-between gap-2 text-[11.5px] text-slate-500 pt-2 border-t border-slate-100/80">
              <span class="inline-flex items-center gap-1 font-medium text-slate-600 truncate">${SVG_PIN} <span class="truncate">${escapeHtml(v.para || v.areaName.split(" (")[0])}</span></span>
              <span class="shrink-0 px-2 py-0.5 rounded-md text-[10.5px] font-semibold ${v.gBit === "0" ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}">${v.g}</span>
            </div>
          </article>
        `;
    function showMore() {
      if (state.shownCount >= LAST_MATCHES.length) return;
      const from = state.shownCount;
      state.shownCount += state.pageSize;
      renderResultsSlice(from);
    }
    function renderResultsSlice(appendFrom) {
      const wrap = document.getElementById("results-container");
      const appending = Number.isInteger(appendFrom);
      const slice = LAST_MATCHES.slice(appending ? appendFrom : 0, state.shownCount);
      if (!slice.length) {
        wrap.innerHTML = `
          <div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <div class="text-base font-bold text-slate-800 mb-1">কোনো ভোটার খুঁজে পাওয়া যায়নি</div>
            <p class="text-sm text-slate-600 mb-3">বানান একটু বদলে বা নামের একটি অংশ লিখে দেখুন।</p>
            ${WIDER_COUNT ? `<button data-action="search-all" class="px-3.5 py-2 mr-1 mb-1 rounded-lg bg-[#0B3B2E] text-white text-sm font-semibold">পুরো ইউনিয়নে দেখুন (${toBn(WIDER_COUNT)} জন)</button>` : ""}
            <button data-action="clear-search-inline" class="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold">সার্চ মুছুন</button>
          </div>`;
        document.getElementById("load-more-wrap").classList.add("hidden");
        return;
      }
      if (appending) {
        const target = state.viewMode === "table" ? wrap.querySelector("tbody") : wrap;
        target.insertAdjacentHTML("beforeend", slice.map(state.viewMode === "table" ? rowHtml : cardHtml).join(""));
      } else if (state.viewMode === "table") {
        wrap.innerHTML = `
          <div class="col-span-full bg-white rounded-xl border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                    <th class="py-2.5 px-3">ক্রমিক</th>
                    <th class="py-2.5 px-3">ভোটারের নাম</th>
                    <th class="py-2.5 px-3">পিতা / স্বামী</th>
                    <th class="py-2.5 px-3 hidden md:table-cell">মাতার নাম</th>
                    <th class="py-2.5 px-3 hidden sm:table-cell">ভোটার নং</th>
                    <th class="py-2.5 px-3 hidden lg:table-cell">জন্ম তারিখ</th>
                    <th class="py-2.5 px-3 hidden lg:table-cell">ওয়ার্ড / এলাকা</th>
                    <th class="py-2.5 px-3 hidden xl:table-cell">ভোটকেন্দ্র</th>
                    <th class="py-2.5 px-3 text-right">স্লিপ</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-xs">
                  ${slice.map(rowHtml).join("")}
                </tbody>
              </table>
            </div>
          </div>`;
      } else {
        wrap.innerHTML = slice.map(cardHtml).join("");
      }
      const rem = LAST_MATCHES.length - state.shownCount;
      const lmWrap = document.getElementById("load-more-wrap");
      if (rem > 0) {
        lmWrap.classList.remove("hidden");
        document.getElementById("btn-load-more").textContent = `আরও দেখুন (বাকি ${toBn(rem)} জন)`;
      } else {
        lmWrap.classList.add("hidden");
      }
    }
    function renderSlipModal() {
      const modal = document.getElementById("slip-modal");
      const v = state.selectedVoter;
      if (!v) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        return;
      }
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.getElementById("btn-slip-card").className = `px-3 py-1 rounded-md text-xs font-semibold transition-colors ${state.slipFormat === "card" ? "bg-white text-emerald-950 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`;
      document.getElementById("btn-slip-thermal").className = `px-3 py-1 rounded-md text-xs font-semibold transition-colors ${state.slipFormat === "thermal" ? "bg-white text-emerald-950 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`;
      const center = state.centers[v.ward];
      const fullAddr = `${v.a}, ${UNION_INFO.upazila}, ${UNION_INFO.district}`;
      const bannerHtml = state.slipBanner.title ? `<div class="bg-amber-50 border-b border-amber-200 px-3 py-1.5 text-center"><div class="text-xs font-bold text-amber-950">${escapeHtml(state.slipBanner.title)}</div>${state.slipBanner.subtitle ? `<div class="text-[10px] text-amber-800">${escapeHtml(state.slipBanner.subtitle)}</div>` : ""}</div>` : "";
      const wrap = document.getElementById("slip-body-wrap");
      if (state.slipFormat === "thermal") {
        wrap.innerHTML = `
          <div id="slip-print-area" class="w-[248px] bg-white text-black border border-dashed border-slate-400 p-3 text-xs space-y-1.5 shadow-sm">
            <div class="flex items-center justify-between gap-2 border-b border-dashed border-black pb-1.5">
              <img src="${APP_LOGO_URI}" alt="লোগো" class="w-12 h-12 rounded-full bg-white border border-slate-300 object-cover shrink-0" />
              <div class="text-center flex-1 min-w-0">
                ${state.slipBanner.title ? `<div class="font-bold text-[11px] truncate">${escapeHtml(state.slipBanner.title)}</div>` : ""}
                <div class="font-bold text-sm leading-tight">ভোটার স্লিপ</div>
                <div class="text-[10.5px]">${UNION_INFO.name}, ${UNION_INFO.upazila}</div>
              </div>
            </div>
            <div class="text-center py-1 border-b border-dashed border-black">
              <div class="text-[10px]">ভোটার ক্রমিক নং (${v.g})</div>
              <div class="text-2xl font-extrabold tracking-wider">${v.s}</div>
            </div>
            <div class="space-y-0.5 text-[11px] leading-snug">
              <div><strong>নাম:</strong> ${escapeHtml(v.n)}</div>
              <div><strong>ভোটার নং:</strong> ${v.v}</div>
              <div><strong>পিতা/স্বামী:</strong> ${escapeHtml(v.f)}</div>
              <div><strong>মাতা:</strong> ${escapeHtml(v.m)}</div>
              <div><strong>জন্ম তারিখ:</strong> ${v.d}</div>
              <div><strong>ওয়ার্ড:</strong> ${toBn(v.ward)} | <strong>এলাকা:</strong> ${v.areaName}</div>
              <div><strong>ঠিকানা:</strong> ${escapeHtml(v.a)}</div>
              ${center ? `<div class="pt-1 border-t border-dashed border-black"><strong>ভোটকেন্দ্র:</strong> ${escapeHtml(center)}</div>` : ""}
            </div>
          </div>`;
      } else {
        wrap.innerHTML = `
          <div id="slip-print-area" class="w-full bg-white rounded-xl border-2 border-emerald-700 overflow-hidden shadow-sm">
            ${bannerHtml}
            <div class="bg-emerald-800 text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <img src="${APP_LOGO_URI}" alt="লোগো" class="w-14 h-14 rounded-full bg-white ring-2 ring-amber-300 object-cover shadow-sm shrink-0" />
                <div class="min-w-0">
                  <div class="font-bold text-sm leading-tight">ডিজিটাল ভোটার স্লিপ</div>
                  <div class="text-[11px] text-emerald-100 truncate">${UNION_INFO.name} • ${UNION_INFO.upazila}, ${UNION_INFO.district}</div>
                </div>
              </div>
              <div class="bg-white text-emerald-900 rounded-lg px-2.5 py-1 text-center shrink-0">
                <div class="text-[9px] font-bold leading-none">ক্রমিক নং</div>
                <div class="text-lg font-extrabold leading-tight">${v.s}</div>
              </div>
            </div>
            <div class="p-4 space-y-1.5 text-xs">
              <div class="flex justify-between gap-2 border-b border-slate-100 pb-1.5"><span class="text-slate-500 shrink-0">ভোটারের নাম</span><span class="font-bold text-slate-900 text-sm text-right">${escapeHtml(v.n)}</span></div>
              <div class="flex justify-between gap-2 border-b border-slate-100 pb-1.5"><span class="text-slate-500 shrink-0">ভোটার নং</span><span class="font-bold text-slate-900">${v.v}</span></div>
              <div class="flex justify-between gap-2 border-b border-slate-100 pb-1.5"><span class="text-slate-500 shrink-0">পিতা / স্বামী</span><span class="font-medium text-slate-800 text-right">${escapeHtml(v.f)}</span></div>
              <div class="flex justify-between gap-2 border-b border-slate-100 pb-1.5"><span class="text-slate-500 shrink-0">মাতার নাম</span><span class="font-medium text-slate-800 text-right">${escapeHtml(v.m)}</span></div>
              <div class="flex justify-between gap-2 border-b border-slate-100 pb-1.5"><span class="text-slate-500 shrink-0">জন্ম ও লিঙ্গ</span><span class="font-medium text-slate-800">${v.d} (${v.g})</span></div>
              <div class="flex justify-between gap-2 border-b border-slate-100 pb-1.5"><span class="text-slate-500 shrink-0">ওয়ার্ড ও এলাকা</span><span class="font-semibold text-slate-800 text-right">ওয়ার্ড ${toBn(v.ward)} • ${v.areaName}</span></div>
              <div class="flex justify-between gap-2 border-b border-slate-100 pb-1.5"><span class="text-slate-500 shrink-0">ঠিকানা</span><span class="text-slate-700 text-right">${escapeHtml(fullAddr)}</span></div>
              ${center ? `<div class="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 mt-2"><div class="text-[10px] font-bold text-emerald-700">ভোটকেন্দ্র</div><div class="text-xs font-bold text-emerald-950">${escapeHtml(center)}</div></div>` : ""}
            </div>
          </div>`;
      }
    }
    async function slipCanvas(v) {
      try {
        await Promise.all([document.fonts.load(`700 20px '${state.bnFont}'`, "অ"), document.fonts.load(`400 18px '${state.bnFont}'`, "অ"), APP_LOGO_IMG.decode()]);
      } catch (_) {
      }
      const canvas = document.createElement("canvas");
      const center = state.centers[v.ward] || "";
      const W = 720, H = center ? 560 : 476;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#047857";
      ctx.lineWidth = 6;
      ctx.strokeRect(12, 12, W - 24, H - 24);
      ctx.fillStyle = "#065F46";
      ctx.fillRect(15, 15, W - 30, 96);
      if (APP_LOGO_IMG.complete && APP_LOGO_IMG.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(68, 63, 42, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.clip();
        ctx.drawImage(APP_LOGO_IMG, 26, 21, 84, 84);
        ctx.restore();
      }
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `bold 28px '${state.bnFont}', 'SolaimanLipi', sans-serif`;
      ctx.fillText("ডিজিটাল ভোটার স্লিপ", 118, 56);
      ctx.font = `18px '${state.bnFont}', 'SolaimanLipi', sans-serif`;
      ctx.fillStyle = "#D1FAE5";
      ctx.fillText(`${UNION_INFO.name} • ${UNION_INFO.upazila}, ${UNION_INFO.district}`, 118, 88);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(W - 155, 28, 120, 70);
      ctx.fillStyle = "#065F46";
      ctx.font = `bold 14px '${state.bnFont}', 'SolaimanLipi', sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("ক্রমিক নং", W - 95, 50);
      ctx.font = `bold 32px '${state.bnFont}', 'SolaimanLipi', sans-serif`;
      ctx.fillText(v.s, W - 95, 86);
      ctx.textAlign = "left";
      const rows = [
        ["ভোটারের নাম:", v.n],
        ["ভোটার নং:", v.v],
        ["পিতা / স্বামী:", v.f],
        ["মাতার নাম:", v.m],
        ["জন্ম তারিখ:", `${v.d} (${v.g})`],
        ["ওয়ার্ড ও এলাকা:", `ওয়ার্ড ${toBn(v.ward)} • ${v.areaName}`],
        ["ঠিকানা:", v.a]
      ];
      let y = 152;
      rows.forEach(([k, val]) => {
        ctx.fillStyle = "#64748B";
        ctx.font = `bold 19px '${state.bnFont}', 'SolaimanLipi', sans-serif`;
        ctx.fillText(k, 38, y);
        ctx.fillStyle = "#0F172A";
        ctx.font = `bold 20px '${state.bnFont}', 'SolaimanLipi', sans-serif`;
        ctx.fillText(val, 210, y, W - 248);
        ctx.strokeStyle = "#E2E8F0";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(38, y + 12);
        ctx.lineTo(W - 38, y + 12);
        ctx.stroke();
        y += 44;
      });
      if (center) {
        ctx.fillStyle = "#ECFDF5";
        ctx.fillRect(34, y - 4, W - 68, 72);
        ctx.strokeStyle = "#A7F3D0";
        ctx.lineWidth = 2;
        ctx.strokeRect(34, y - 4, W - 68, 72);
        ctx.fillStyle = "#047857";
        ctx.font = `bold 16px '${state.bnFont}', 'SolaimanLipi', sans-serif`;
        ctx.fillText("ভোটকেন্দ্র:", 50, y + 22);
        ctx.fillStyle = "#064E3B";
        ctx.font = `bold 22px '${state.bnFont}', 'SolaimanLipi', sans-serif`;
        ctx.fillText(center, 50, y + 52, W - 100);
      }
      return canvas;
    }
    async function slipFile(v) {
      const canvas = await slipCanvas(v);
      const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
      return new File([blob], `voter_slip_w${v.ward}_${toEn(v.s)}.png`, { type: "image/png" });
    }
    function saveBlob(blob, name) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3e4);
    }
    async function downloadSlipPNG() {
      const v = state.selectedVoter;
      if (!v) return;
      const file = await slipFile(v);
      saveBlob(file, file.name);
      showToast("স্লিপের ছবি ডাউনলোড হয়েছে");
    }
    async function shareSlip() {
      const v = state.selectedVoter;
      if (!v) return;
      try {
        const file = await slipFile(v);
        await navigator.share({ files: [file], title: "ভোটার স্লিপ" });
      } catch (err2) {
        if (err2.name !== "AbortError") showToast("শেয়ার করা যায়নি, ছবি ডাউনলোড করে পাঠান");
      }
    }
    function exportFilteredCSV() {
      if (!LAST_MATCHES.length) {
        showToast("ডাউনলোড করার মতো কোনো ডাটা নেই");
        return;
      }
      const header = ["ক্রমিক নং", "ভোটারের নাম", "ভোটার নং", "পিতা/স্বামী", "মাতার নাম", "লিঙ্গ", "পেশা", "জন্ম তারিখ", "ওয়ার্ড", "ভোটার এলাকা", "ভোটকেন্দ্র", "ঠিকানা"];
      const esc = (s) => `"${String(s || "").replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
      const lines = [header.map(esc).join(",")];
      for (let i2 = 0; i2 < LAST_MATCHES.length; i2++) {
        const v = LAST_MATCHES[i2];
        lines.push([v.s, v.n, v.v, v.f, v.m, v.g, v.o, v.d, "ওয়ার্ড " + toBn(v.ward), v.areaName, state.centers[v.ward], `${v.a}, ${UNION_INFO.upazila}, ${UNION_INFO.district}`].map(esc).join(","));
      }
      const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      saveBlob(blob, `Zianagar_Voter_List_${LAST_MATCHES.length}.csv`);
      showToast(`${toBn(LAST_MATCHES.length)} জন ভোটারের CSV ডাউনলোড হয়েছে`);
    }
    function buildXlsx(rows, widths) {
      const x2 = (s) => String(s != null ? s : "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const heads = Object.keys(rows[0]);
      const col = (i2) => String.fromCharCode(65 + i2);
      const line = (vals, r, style) => `<row r="${r}">` + vals.map((v, i2) => `<c r="${col(i2)}${r}" t="inlineStr"${style}><is><t xml:space="preserve">${x2(v)}</t></is></c>`).join("") + "</row>";
      const parts = [line(heads, 1, ' s="1"')];
      rows.forEach((o, i2) => parts.push(line(heads.map((h) => o[h]), i2 + 2, "")));
      const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
      const M = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
      const D = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
      const P = "http://schemas.openxmlformats.org/package/2006/";
      const T = "application/vnd.openxmlformats-officedocument.spreadsheetml.";
      const files = {
        "[Content_Types].xml": `${H}<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${T}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${T}worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${T}styles+xml"/></Types>`,
        "_rels/.rels": `${H}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${D}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
        "xl/workbook.xml": `${H}<workbook xmlns="${M}" xmlns:r="${D}"><sheets><sheet name="ভোটার তালিকা" sheetId="1" r:id="rId1"/></sheets></workbook>`,
        "xl/_rels/workbook.xml.rels": `${H}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${D}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${D}/styles" Target="styles.xml"/></Relationships>`,
        "xl/styles.xml": `${H}<styleSheet xmlns="${M}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf xfId="0"/><xf xfId="0" fontId="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
        "xl/worksheets/sheet1.xml": `${H}<worksheet xmlns="${M}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w, i2) => `<col min="${i2 + 1}" max="${i2 + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${parts.join("")}</sheetData></worksheet>`
      };
      const zip = {};
      Object.keys(files).forEach((k) => {
        zip[k] = strToU8(files[k]);
      });
      return new Blob([zipSync(zip, { level: 4 })], { type: T + "sheet" });
    }
    function exportToExcel(list, tagSuffix) {
      const data = list && list.length ? list : LAST_MATCHES;
      if (!data.length) {
        showToast("এক্সপোর্ট করার মতো কোনো ভোটার নেই");
        return;
      }
      const rows = data.map((v) => ({
        "ক্রমিক নং": v.s,
        "ভোটারের নাম": v.n,
        "ভোটার নং": String(v.v),
        "পিতা / স্বামী": v.f,
        "মাতার নাম": v.m,
        "লিঙ্গ": v.g,
        "পেশা": v.o,
        "জন্ম তারিখ": v.d,
        "ওয়ার্ড": "ওয়ার্ড " + toBn(v.ward),
        "ভোটার এলাকা": v.areaName,
        "ভোটকেন্দ্র": state.centers[v.ward] || "",
        "ঠিকানা": `${v.a}, ${UNION_INFO.upazila}, ${UNION_INFO.district}`
      }));
      const widths = [10, 24, 16, 22, 22, 8, 14, 13, 10, 24, 30, 32];
      const areaSlug = state.areaCode ? `area_${state.areaCode}` : state.ward ? `ward_${state.ward}` : "all_union";
      const fname = `Zianagar_${areaSlug}_${tagSuffix || data.length}.xlsx`;
      saveBlob(buildXlsx(rows, widths), fname);
      showToast(`${toBn(data.length)} জন ভোটারের Excel (.xlsx) ডাউনলোড হয়েছে`);
    }
    function getBulkRangeSlice() {
      const total = LAST_MATCHES.length;
      const from = Math.min(total, Math.max(1, parseInt(document.getElementById("bulk-from").value, 10) || 1));
      const to = Math.max(from, Math.min(total, parseInt(document.getElementById("bulk-to").value, 10) || total));
      return { from, to, slice: LAST_MATCHES.slice(from - 1, to) };
    }
    function renderSingleBulkSlipHTML(v, compact) {
      const center = state.centers[v.ward] || "";
      const padCls = compact ? "p-2 text-[10px]" : "p-2.5 text-[11px]";
      const serCls = compact ? "text-base" : "text-lg";
      return `
        <div class="bulk-slip-card border border-dashed border-slate-500 rounded-lg bg-white ${padCls} flex flex-col justify-between leading-snug">
          <div class="flex items-center justify-between gap-1.5 border-b border-slate-300 pb-1 mb-1">
            <div class="flex items-center gap-1.5 min-w-0">
              <img src="${APP_LOGO_URI}" alt="লোগো" class="w-11 h-11 rounded-full bg-white border border-emerald-700/50 object-cover shrink-0" />
              <div class="min-w-0">
                ${state.slipBanner.title ? `<div class="font-bold text-[10px] text-emerald-900 truncate">${escapeHtml(state.slipBanner.title)}</div>` : ""}
                <div class="font-bold text-xs text-black leading-tight truncate">ভোটার স্লিপ • ${UNION_INFO.name}</div>
              </div>
            </div>
            <div class="border border-black rounded px-1.5 py-0.5 text-center shrink-0">
              <div class="text-[8px] font-bold leading-none">ক্রমিক</div>
              <div class="${serCls} font-extrabold leading-tight">${v.s}</div>
            </div>
          </div>
          <div class="space-y-0.5">
            <div><strong>নাম:</strong> <span class="font-bold text-black">${escapeHtml(v.n)}</span> (${v.g})</div>
            <div><strong>ভোটার নং:</strong> ${v.v} | <strong>জন্ম:</strong> ${v.d}</div>
            <div><strong>পিতা/স্বামী:</strong> ${escapeHtml(v.f)}</div>
            <div><strong>মাতা:</strong> ${escapeHtml(v.m)}</div>
            <div><strong>ওয়ার্ড ${toBn(v.ward)}:</strong> ${v.areaName}</div>
            ${center ? `<div class="pt-0.5 border-t border-slate-200 font-bold text-emerald-950">কেন্দ্র: ${escapeHtml(center)}</div>` : ""}
          </div>
        </div>`;
    }
    function updateBulkPreview() {
      const total = LAST_MATCHES.length;
      const perPage = parseInt(document.getElementById("bulk-per-page").value, 10) || 6;
      const { from, to, slice } = getBulkRangeSlice();
      const pages = Math.max(1, Math.ceil(slice.length / perPage));
      document.getElementById("bulk-summary-txt").textContent = `নির্বাচিত: ${toBn(slice.length)}টি স্লিপ (${toBn(from)}–${toBn(to)} / মোট ${toBn(total)}) • আনুমানিক ${toBn(pages)} পাতা A4`;
      const prev = slice.slice(0, 4);
      document.getElementById("bulk-preview-grid").innerHTML = prev.length ? prev.map((v) => renderSingleBulkSlipHTML(v, perPage === 8)).join("") : `<div class="col-span-2 text-center text-xs text-slate-500 py-4">কোনো স্লিপ নেই</div>`;
    }
    function openBulkModal() {
      if (!LAST_MATCHES.length) {
        showToast("প্রিন্ট করার মতো কোনো ভোটার ফিল্টার করা নেই");
        return;
      }
      const total = LAST_MATCHES.length;
      document.getElementById("bulk-scope-sub").textContent = `${document.getElementById("scope-label").textContent} • মোট ${toBn(total)} জন`;
      document.getElementById("bulk-from").value = 1;
      document.getElementById("bulk-from").max = total;
      document.getElementById("bulk-to").value = Math.min(total, 120);
      document.getElementById("bulk-to").max = total;
      updateBulkPreview();
      const m = document.getElementById("bulk-modal");
      m.classList.remove("hidden");
      m.classList.add("flex");
    }
    function closeBulkModal() {
      const m = document.getElementById("bulk-modal");
      m.classList.add("hidden");
      m.classList.remove("flex");
    }
    const MAX_BULK = 1e3;
    function printBulkSlips() {
      const perPage = parseInt(document.getElementById("bulk-per-page").value, 10) || 6;
      const { slice } = getBulkRangeSlice();
      if (!slice.length) {
        showToast("প্রিন্ট করার মতো কোনো স্লিপ নেই");
        return;
      }
      if (slice.length > MAX_BULK) {
        showToast(`একবারে সর্বোচ্চ ${toBn(MAX_BULK)}টি স্লিপ, শুরু ও শেষ নম্বর কমিয়ে নিন`);
        return;
      }
      const compact = perPage === 8;
      const sheets = [];
      for (let i2 = 0; i2 < slice.length; i2 += perPage) {
        const chunk = slice.slice(i2, i2 + perPage);
        sheets.push(`
          <div class="a4-sheet grid grid-cols-2 gap-2.5 py-1">
            ${chunk.map((v) => renderSingleBulkSlipHTML(v, compact)).join("")}
          </div>`);
      }
      const printRoot = document.getElementById("bulk-print-root");
      printRoot.innerHTML = sheets.join("");
      printWith("print-mode-bulk", "A4 portrait", "8mm");
    }
    async function printWith(mode, size, margin) {
      let page = document.getElementById("print-page-size");
      if (!page) {
        page = document.createElement("style");
        page.id = "print-page-size";
        document.head.appendChild(page);
      }
      page.textContent = `@page { size: ${size}; margin: ${margin}; }`;
      document.body.classList.remove("print-mode-single", "print-mode-bulk");
      document.body.classList.add(mode);
      try {
        await APP_LOGO_IMG.decode();
      } catch (_) {
      }
      window.print();
      const tidy = () => {
        window.removeEventListener("pointerdown", tidy, true);
        window.removeEventListener("keydown", tidy, true);
        document.body.classList.remove("print-mode-single", "print-mode-bulk");
        document.getElementById("bulk-print-root").innerHTML = "";
      };
      window.addEventListener("pointerdown", tidy, true);
      window.addEventListener("keydown", tidy, true);
    }
    function openSettingsModal() {
      const body = document.getElementById("settings-body");
      body.innerHTML = `
        <div class="space-y-1.5 pb-2.5 border-b border-slate-200">
          <div class="text-xs font-bold text-emerald-900">বাংলা ফন্ট বাছাই</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
            <label class="flex items-center gap-1.5 px-2.5 py-2 rounded-lg border ${state.bnFont === "Hind Siliguri" ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-slate-50"} cursor-pointer text-xs font-semibold">
              <input type="radio" name="set-bn-font" value="Hind Siliguri" ${state.bnFont === "Hind Siliguri" ? "checked" : ""} class="accent-emerald-700" />
              <span>হিন্দ শিলিগুড়ি (ডিফল্ট)</span>
            </label>
            <label class="flex items-center gap-1.5 px-2.5 py-2 rounded-lg border ${state.bnFont === "Noto Sans Bengali" ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-slate-50"} cursor-pointer text-xs font-semibold">
              <input type="radio" name="set-bn-font" value="Noto Sans Bengali" ${state.bnFont === "Noto Sans Bengali" ? "checked" : ""} class="accent-emerald-700" />
              <span>নোটো স্যান্স বাংলা</span>
            </label>
            <label class="flex items-center gap-1.5 px-2.5 py-2 rounded-lg border ${state.bnFont === "SolaimanLipi" ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-slate-50"} cursor-pointer text-xs font-semibold">
              <input type="radio" name="set-bn-font" value="SolaimanLipi" ${state.bnFont === "SolaimanLipi" ? "checked" : ""} class="accent-emerald-700" />
              <span>সোলেমান লিপি</span>
            </label>
          </div>
        </div>
        <div class="space-y-2 pb-2 border-b border-slate-200">
          <div class="text-xs font-bold text-emerald-900">স্লিপের উপরের ব্যানার (ঐচ্ছিক — প্রার্থী বা প্রতীকের নাম)</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input id="set-slip-title" type="text" value="${escapeAttr(state.slipBanner.title)}" placeholder="যেমন: জিয়ানগর ইউপি নির্বাচন" class="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs focus:border-emerald-600 focus:outline-none" />
            <input id="set-slip-sub" type="text" value="${escapeAttr(state.slipBanner.subtitle)}" placeholder="যেমন: প্রার্থীর নাম / প্রতীক" class="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs focus:border-emerald-600 focus:outline-none" />
          </div>
        </div>
        <div class="space-y-2">
          <div class="text-xs font-bold text-emerald-900">ওয়ার্ডভিত্তিক ভোটকেন্দ্রের নাম (১–৯ নং ওয়ার্ড)</div>
          ${Array.from({ length: 9 }, (_, i2) => {
        const w = String(i2 + 1);
        return `
              <div class="flex items-center gap-2">
                <span class="w-16 shrink-0 text-xs font-bold text-slate-700">ওয়ার্ড ${toBn(w)}:</span>
                <input data-center-ward="${w}" type="text" value="${escapeAttr(state.centers[w])}" placeholder="ঐচ্ছিক: ভোটকেন্দ্রের নাম লিখুন..." class="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs focus:border-emerald-600 focus:outline-none" />
              </div>`;
      }).join("")}
          <p class="text-xs text-slate-600">এখানে সেভ করলে শুধু এই ফোনে থাকে। সবার ফোনে দেখাতে নিচের অ্যাডমিন অংশ ব্যবহার করুন।</p>
        </div>
        <details class="rounded-lg border border-slate-200 p-3">
          <summary class="cursor-pointer text-sm font-bold text-emerald-900">অ্যাডমিন: পাসওয়ার্ড বা সবার কেন্দ্র বদলান</summary>
          <div class="mt-2 space-y-2">
            <p class="text-xs text-slate-700">উপরের কেন্দ্রের নামগুলোসহ নতুন <b>voters.enc</b> ফাইল তৈরি হবে। ফাইলটি GitHub-এর <b>data</b> ফোল্ডারে পুরোনোটির জায়গায় আপলোড করলে সবার জন্য চালু হবে।</p>
            <input id="adm-old" type="password" autocomplete="current-password" aria-label="বর্তমান পাসওয়ার্ড" placeholder="বর্তমান পাসওয়ার্ড" class="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-sm" />
            <input id="adm-new" type="password" autocomplete="new-password" aria-label="নতুন পাসওয়ার্ড" placeholder="নতুন পাসওয়ার্ড (না বদলালে খালি রাখুন)" class="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-sm" />
            <input id="adm-new2" type="password" autocomplete="new-password" aria-label="নতুন পাসওয়ার্ড আবার" placeholder="নতুন পাসওয়ার্ড আবার লিখুন" class="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-sm" />
            <button id="adm-link" type="button" class="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold">কর্মীদের লিংক কপি</button>
            <button id="adm-build" type="button" class="px-3.5 py-2 rounded-lg bg-[#0B3B2E] text-white text-sm font-semibold disabled:opacity-60">নতুন ফাইল তৈরি করুন</button>
            <p id="adm-msg" role="status" class="text-xs font-semibold text-slate-800"></p>
          </div>
        </details>`;
      document.getElementById("adm-build").addEventListener("click", rebuildDataFile);
      document.getElementById("adm-link").addEventListener("click", copyStaffLink);
      const m = document.getElementById("settings-modal");
      m.classList.remove("hidden");
      m.classList.add("flex");
    }
    function closeSettingsModal() {
      const m = document.getElementById("settings-modal");
      m.classList.add("hidden");
      m.classList.remove("flex");
    }
    function escapeHtml(s) {
      return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    function escapeAttr(s) {
      return escapeHtml(s).replace(/"/g, "&quot;");
    }
    function showToast(msg) {
      const t = document.getElementById("toast");
      t.textContent = msg;
      t.classList.remove("hidden");
      clearTimeout(window.__tt);
      window.__tt = setTimeout(() => t.classList.add("hidden"), 2200);
    }
    document.getElementById("sel-ward").addEventListener("change", (e) => onWardChange(e.target.value));
    document.getElementById("sel-village").addEventListener("change", (e) => onAreaChange(e.target.value));
    document.getElementById("sel-center").addEventListener("change", (e) => onCenterChange(e.target.value));
    document.getElementById("sel-gender").addEventListener("change", (e) => {
      state.gender = e.target.value;
      updateResetButtonVisibility();
      runSearch();
    });
    document.getElementById("sel-para").addEventListener("change", (e) => {
      state.para = e.target.value;
      updateResetButtonVisibility();
      runSearch();
    });
    const textInputs = [
      ["inp-search", "query"],
      ["inp-fname", "fName"],
      ["inp-ffather", "fFather"],
      ["inp-fmother", "fMother"],
      ["inp-fvoterno", "fVoterNo"],
      ["inp-fdob", "fDob"],
      ["inp-fareacenter", "fAreaCenter"]
    ];
    textInputs.forEach(([id, key]) => {
      const el = document.getElementById(id);
      el.addEventListener("focus", () => {
        state.activeField = key;
      });
      el.addEventListener("input", (e) => {
        state.activeField = key;
        if (key === "fDob") {
          const formatted = formatDobInput(e.target.value, state.fDob);
          state.fDob = formatted;
          if (e.target.value !== formatted) {
            e.target.value = formatted;
            e.target.setSelectionRange(formatted.length, formatted.length);
          }
        } else {
          state[key] = e.target.value;
        }
        scheduleSearch();
      });
    });
    let __searchTimer = 0;
    let __searchRaf = 0;
    function scheduleSearch() {
      clearTimeout(__searchTimer);
      cancelAnimationFrame(__searchRaf);
      __searchTimer = setTimeout(() => {
        __searchRaf = requestAnimationFrame(runSearch);
      }, 40);
    }
    document.getElementById("suggest-bar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-suggest-val]");
      if (!btn) return;
      const val = btn.dataset.suggestVal;
      const field = btn.dataset.suggestField;
      const inpId = btn.dataset.suggestInput;
      state[field] = val;
      const inp = document.getElementById(inpId);
      if (inp) inp.value = val;
      runSearch();
    });
    function clearSearchFields() {
      textInputs.forEach(([id, key]) => {
        state[key] = "";
        document.getElementById(id).value = "";
      });
      runSearch();
    }
    document.getElementById("btn-clear-q").addEventListener("click", () => {
      state.query = "";
      document.getElementById("inp-search").value = "";
      runSearch();
    });
    document.getElementById("btn-clear-search").addEventListener("click", clearSearchFields);
    document.getElementById("btn-toggle-fields").addEventListener("click", () => {
      state.multiFieldsOpen = !state.multiFieldsOpen;
      syncFieldsUI();
    });
    document.getElementById("btn-view-cards").addEventListener("click", () => {
      state.viewMode = "cards";
      document.getElementById("btn-view-cards").className = "px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors bg-white text-emerald-950 shadow-2xs";
      document.getElementById("btn-view-table").className = "px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors text-emerald-100/85 hover:text-white";
      renderResultsSlice();
    });
    document.getElementById("btn-view-table").addEventListener("click", () => {
      state.viewMode = "table";
      document.getElementById("btn-view-table").className = "px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors bg-white text-emerald-950 shadow-2xs";
      document.getElementById("btn-view-cards").className = "px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors text-emerald-100/85 hover:text-white";
      renderResultsSlice();
    });
    document.getElementById("btn-toggle-lock").addEventListener("click", () => {
      if (state.filterLocked) {
        state.filterLocked = false;
        safeDel(KEYS.lock);
        showToast("ফিল্টার ছেড়ে দেওয়া হয়েছে");
      } else {
        state.filterLocked = true;
        safeSet(KEYS.lock, { ward: state.ward, areaCode: state.areaCode, centerWard: state.centerWard, gender: state.gender, para: state.para });
        showToast("পরের বারও এই ফিল্টার থাকবে");
      }
      syncLockUI();
    });
    document.getElementById("btn-save-preset").addEventListener("click", () => {
      const parts = [];
      if (state.ward) parts.push("ও-" + toBn(state.ward));
      if (state.areaCode) {
        const a = AREAS.find((x2) => x2.code === state.areaCode);
        if (a) parts.push(a.name.split(" (")[0]);
      }
      if (state.gender !== "all") parts.push(state.gender === "0" ? "পুরুষ" : "মহিলা");
      if (state.para) parts.push(state.para);
      if (!parts.length) {
        showToast("আগে অন্তত ১টি ফিল্টার নির্বাচন করুন");
        return;
      }
      const label = parts.join(" • ");
      if (state.savedPresets.some((p) => p.label === label)) {
        showToast("এই প্রিসেট আগেই সেভ করা আছে");
        return;
      }
      state.savedPresets.push({ id: "p_" + Date.now(), label, ward: state.ward, areaCode: state.areaCode, centerWard: state.centerWard, gender: state.gender, para: state.para });
      safeSet(KEYS.presets, state.savedPresets);
      renderPresets();
      showToast("সেভ হয়েছে: " + label);
    });
    document.getElementById("presets-container").addEventListener("click", (e) => {
      const appBtn = e.target.closest("[data-apply-preset]");
      const delBtn = e.target.closest("[data-del-preset]");
      if (appBtn) {
        const p = state.savedPresets.find((x2) => x2.id === appBtn.dataset.applyPreset);
        if (!p) return;
        state.ward = p.ward || "";
        state.areaCode = p.areaCode || "";
        state.centerWard = p.centerWard || "";
        state.gender = p.gender || "all";
        state.para = p.para || "";
        populateDropdowns();
        runSearch();
        showToast("চালু হয়েছে: " + p.label);
      } else if (delBtn) {
        state.savedPresets = state.savedPresets.filter((x2) => x2.id !== delBtn.dataset.delPreset);
        safeSet(KEYS.presets, state.savedPresets);
        renderPresets();
      }
    });
    document.getElementById("btn-reset-all").addEventListener("click", () => {
      if (!state.filterLocked) {
        state.ward = "";
        state.areaCode = "";
        state.centerWard = "";
        state.gender = "all";
        state.para = "";
        populateDropdowns();
      }
      clearSearchFields();
    });
    document.getElementById("btn-load-more").addEventListener("click", () => {
      showMore();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        if (es[0].isIntersecting) showMore();
      }, { rootMargin: "600px" }).observe(document.getElementById("load-more-wrap"));
    }
    document.getElementById("results-container").addEventListener("click", (e) => {
      const slipBtn = e.target.closest("[data-slip]");
      if (slipBtn) {
        const id = Number(slipBtn.dataset.slip);
        state.selectedVoter = ALL_VOTERS[id] || null;
        renderSlipModal();
        return;
      }
      if (e.target.closest("[data-action='search-all']")) {
        state.ward = "";
        state.areaCode = "";
        state.centerWard = "";
        state.gender = "all";
        state.para = "";
        populateDropdowns();
        runSearch();
      }
      if (e.target.closest("[data-action='clear-search-inline']")) {
        clearSearchFields();
      }
    });
    document.getElementById("btn-close-slip").addEventListener("click", () => {
      state.selectedVoter = null;
      renderSlipModal();
    });
    document.getElementById("slip-modal").addEventListener("click", (e) => {
      if (e.target.id === "slip-modal") {
        state.selectedVoter = null;
        renderSlipModal();
      }
    });
    document.getElementById("btn-slip-card").addEventListener("click", () => {
      state.slipFormat = "card";
      renderSlipModal();
    });
    document.getElementById("btn-slip-thermal").addEventListener("click", () => {
      state.slipFormat = "thermal";
      renderSlipModal();
    });
    document.getElementById("btn-print-slip").addEventListener("click", () => {
      if (state.slipFormat === "thermal") printWith("print-mode-single", "58mm 110mm", "0");
      else printWith("print-mode-single", "A4 portrait", "8mm");
    });
    document.getElementById("btn-png-slip").addEventListener("click", downloadSlipPNG);
    document.getElementById("btn-share-slip").addEventListener("click", shareSlip);
    document.getElementById("btn-copy-slip").addEventListener("click", () => {
      const v = state.selectedVoter;
      if (!v) return;
      const text = `ভোটার স্লিপ (${UNION_INFO.name})
ক্রমিক নং: ${v.s} (${v.g})
নাম: ${v.n}
ভোটার নং: ${v.v}
পিতা/স্বামী: ${v.f}
মাতা: ${v.m}
জন্ম তারিখ: ${v.d}
ওয়ার্ড: ${toBn(v.ward)} | এলাকা: ${v.areaName}` + (state.centers[v.ward] ? `
ভোটকেন্দ্র: ${state.centers[v.ward]}` : "");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast("স্লিপ কপি হয়েছে")).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    });
    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast("স্লিপ কপি হয়েছে");
      } catch (_) {
      }
      document.body.removeChild(ta);
    }
    document.getElementById("btn-open-settings").addEventListener("click", openSettingsModal);
    document.getElementById("btn-close-settings").addEventListener("click", closeSettingsModal);
    document.getElementById("settings-modal").addEventListener("click", (e) => {
      if (e.target.id === "settings-modal") closeSettingsModal();
    });
    document.getElementById("btn-save-settings").addEventListener("click", () => {
      const selFont = document.querySelector("input[name='set-bn-font']:checked");
      if (selFont) {
        applyFont(selFont.value);
        safeSet(KEYS.font, selFont.value);
      }
      state.slipBanner = {
        title: document.getElementById("set-slip-title").value.trim(),
        subtitle: document.getElementById("set-slip-sub").value.trim()
      };
      safeSet(KEYS.slipHeader, state.slipBanner);
      document.querySelectorAll("[data-center-ward]").forEach((inp) => {
        const w = inp.dataset.centerWard;
        state.centers[w] = inp.value.trim();
      });
      safeSet(KEYS.centers, state.centers);
      populateDropdowns();
      runSearch();
      closeSettingsModal();
      showToast("ভোটকেন্দ্র ও স্লিপ সেটিংস সেভ হয়েছে");
    });
    document.getElementById("btn-reset-centers").addEventListener("click", () => {
      state.centers = Object.assign({}, DEFAULT_CENTERS);
      state.slipBanner = { title: "", subtitle: "" };
      safeDel(KEYS.centers);
      safeDel(KEYS.slipHeader);
      openSettingsModal();
      populateDropdowns();
      runSearch();
      showToast("ডিফল্ট সেটিংস রিসেট হয়েছে");
    });
    document.getElementById("btn-export-csv").addEventListener("click", exportFilteredCSV);
    document.getElementById("btn-export-xlsx").addEventListener("click", () => exportToExcel(LAST_MATCHES));
    document.getElementById("btn-bulk-slip").addEventListener("click", openBulkModal);
    document.getElementById("btn-close-bulk").addEventListener("click", closeBulkModal);
    document.getElementById("bulk-modal").addEventListener("click", (e) => {
      if (e.target.id === "bulk-modal") closeBulkModal();
    });
    document.getElementById("bulk-per-page").addEventListener("change", updateBulkPreview);
    document.getElementById("bulk-from").addEventListener("input", updateBulkPreview);
    document.getElementById("bulk-to").addEventListener("input", updateBulkPreview);
    document.getElementById("btn-bulk-print").addEventListener("click", printBulkSlips);
    document.getElementById("btn-bulk-xlsx").addEventListener("click", () => {
      const { from, to, slice } = getBulkRangeSlice();
      exportToExcel(slice, `${from}_to_${to}`);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (state.selectedVoter) {
        state.selectedVoter = null;
        renderSlipModal();
      }
      if (!document.getElementById("settings-modal").classList.contains("hidden")) closeSettingsModal();
      if (!document.getElementById("bulk-modal").classList.contains("hidden")) closeBulkModal();
    });
    const MODALS = ["slip-modal", "settings-modal", "bulk-modal"].map((id) => document.getElementById(id));
    const anyModalOpen = () => MODALS.some((m) => !m.classList.contains("hidden"));
    let modalWasOpen = false;
    let returnFocus = null;
    const modalWatcher = new MutationObserver(() => {
      const open = anyModalOpen();
      if (open === modalWasOpen) return;
      modalWasOpen = open;
      document.body.classList.toggle("modal-open", open);
      if (open) {
        returnFocus = document.activeElement;
        history.pushState({ modal: true }, "");
        const m = MODALS.find((x2) => !x2.classList.contains("hidden"));
        const close = m.querySelector("[aria-label='বন্ধ করুন']");
        if (close) close.focus({ preventScroll: true });
      } else {
        if (history.state && history.state.modal) history.back();
        if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
      }
    });
    MODALS.forEach((m) => modalWatcher.observe(m, { attributes: true, attributeFilter: ["class"] }));
    window.addEventListener("popstate", () => {
      if (!anyModalOpen()) return;
      state.selectedVoter = null;
      renderSlipModal();
      closeSettingsModal();
      closeBulkModal();
    });
    if (navigator.canShare && navigator.canShare({ files: [new File([""], "a.png", { type: "image/png" })] })) {
      const b = document.getElementById("btn-share-slip");
      b.classList.remove("hidden");
      b.classList.add("inline-flex");
    }
    let installPrompt = null;
    const installBtn = document.getElementById("btn-install");
    const showInstall = (on) => {
      installBtn.classList.toggle("hidden", !on);
      installBtn.classList.toggle("inline-flex", on);
    };
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      installPrompt = e;
      showInstall(true);
    });
    window.addEventListener("appinstalled", () => showInstall(false));
    installBtn.addEventListener("click", () => {
      if (installPrompt) {
        installPrompt.prompt();
        installPrompt = null;
        showInstall(false);
      }
    });
    const REMEMBER_MS = 30 * 24 * 60 * 60 * 1e3;
    const IDLE_MS = 30 * 60 * 1e3;
    function keyStore(mode, run) {
      return new Promise((resolve, reject) => {
        const open = indexedDB.open("zianagar-lock", 1);
        open.onupgradeneeded = () => open.result.createObjectStore("k");
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const db = open.result;
          const tx = db.transaction("k", mode);
          const req = run(tx.objectStore("k"));
          tx.oncomplete = () => {
            db.close();
            resolve(req.result);
          };
          tx.onerror = tx.onabort = () => {
            db.close();
            reject(tx.error);
          };
        };
      });
    }
    const rememberKey = (key) => keyStore("readwrite", (s) => s.put({ key, until: Date.now() + REMEMBER_MS }, "key")).catch(() => {
    });
    const forgetKey = () => keyStore("readwrite", (s) => s.delete("key")).catch(() => {
    });
    const rememberedKey = () => keyStore("readonly", (s) => s.get("key")).catch(() => null);
    const lockForm = document.getElementById("lock-form");
    const lockPass = document.getElementById("lock-pass");
    const lockMsg = document.getElementById("lock-msg");
    const lockErr = document.getElementById("lock-error");
    const lockBtn = document.getElementById("lock-submit");
    const NET_ERR = "তালিকার ফাইল আনা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।";
    function showLockForm(msg) {
      lockMsg.textContent = msg || "তালিকা দেখতে পাসওয়ার্ড দিন";
      lockForm.classList.remove("hidden");
      lockPass.focus();
    }
    function showLockError(msg) {
      lockErr.textContent = msg;
      lockErr.classList.toggle("hidden", !msg);
    }
    async function lockApp() {
      await forgetKey();
      location.reload();
    }
    function watchIdle() {
      let last = Date.now();
      const check = () => {
        if (Date.now() - last > IDLE_MS) location.reload();
      };
      ["pointerdown", "keydown", "scroll"].forEach((t) => window.addEventListener(t, () => {
        check();
        last = Date.now();
      }, { passive: true, capture: true }));
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) check();
      });
      setInterval(check, 6e4);
    }
    document.getElementById("btn-logout").addEventListener("click", lockApp);
    document.getElementById("lock-show").addEventListener("click", (e) => {
      const show = lockPass.type === "password";
      lockPass.type = show ? "text" : "password";
      e.currentTarget.textContent = show ? "লুকান" : "দেখুন";
      e.currentTarget.setAttribute("aria-pressed", String(show));
    });
    lockForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      showLockError("");
      lockBtn.disabled = true;
      lockBtn.textContent = "খোলা হচ্ছে...";
      try {
        const enc = await fetchEncrypted().catch(() => {
          throw new Error("NETWORK");
        });
        const key = await keyFor(lockPass.value, enc);
        const payload = await decryptPayload(key, enc);
        const remember = document.getElementById("lock-remember").checked;
        if (remember) await rememberKey(key);
        lockPass.value = "";
        lockPass.blur();
        loadDatabase(payload);
        if (!remember) watchIdle();
      } catch (err2) {
        showLockError(err2.message === "NETWORK" ? NET_ERR : err2.name === "OperationError" ? "পাসওয়ার্ড মেলেনি। আবার লিখুন।" : "তালিকা খোলা যায়নি। পাতাটি রিফ্রেশ করে আবার চেষ্টা করুন।");
        if (err2.name === "OperationError") lockPass.select();
      } finally {
        lockBtn.disabled = false;
        lockBtn.textContent = "তালিকা খুলুন";
      }
    });
    // Staff link: https://.../#k=<password>. The part after # is never sent to any server,
    // and it is removed from the address bar as soon as it has been read.
    function takeLinkPassword() {
      const hit = /^#k=(.+)$/.exec(location.hash);
      if (!hit) return "";
      history.replaceState(null, "", location.pathname + location.search);
      try { return decodeURIComponent(hit[1]); } catch (_) { return ""; }
    }
    async function openWithLink(password) {
      lockForm.classList.add("hidden");
      showLockError("");
      lockMsg.textContent = "তালিকা খোলা হচ্ছে...";
      try {
        const enc = await fetchEncrypted().catch(() => { throw new Error("NETWORK"); });
        const key = await keyFor(password, enc);
        const payload = await decryptPayload(key, enc);
        await rememberKey(key);
        loadDatabase(payload);
      } catch (err) {
        showLockForm();
        showLockError(err.name === "OperationError" ? "এই লিংকটি আর কাজ করে না। নতুন লিংক চেয়ে নিন, অথবা পাসওয়ার্ড দিন।"
          : "তালিকার ফাইল আনা যায়নি। ইন্টারনেট দেখে লিংকে আবার চাপুন।");
      }
    }
    window.addEventListener("hashchange", () => {
      const password = takeLinkPassword();
      if (password && !ALL_VOTERS.length) openWithLink(password);
    });
    async function copyStaffLink() {
      const msg = document.getElementById("adm-msg");
      const password = document.getElementById("adm-old").value.trim();
      msg.textContent = "তৈরি হচ্ছে...";
      try {
        const enc = await fetchEncrypted();
        await decryptPayload(await keyFor(password, enc), enc);
        const link = location.origin + location.pathname + "#k=" + encodeURIComponent(password);
        await navigator.clipboard.writeText(link);
        msg.textContent = "কর্মীদের লিংক কপি হয়েছে। শুধু বিশ্বস্ত কর্মীদের পাঠান।";
      } catch (err) {
        msg.textContent = err.name === "OperationError" ? "বর্তমান পাসওয়ার্ড মেলেনি।" : "লিংক কপি করা যায়নি, আবার চেষ্টা করুন।";
      }
    }
    async function rebuildDataFile() {
      const msg = document.getElementById("adm-msg");
      const btn = document.getElementById("adm-build");
      const oldPass = document.getElementById("adm-old").value.trim();
      const newPass = document.getElementById("adm-new").value.trim();
      if (newPass !== document.getElementById("adm-new2").value.trim()) {
        msg.textContent = "নতুন পাসওয়ার্ড দুটি এক নয়।";
        return;
      }
      if (newPass && newPass.length < 12) {
        msg.textContent = "নতুন পাসওয়ার্ড অন্তত ১২ অক্ষরের দিন।";
        return;
      }
      btn.disabled = true;
      msg.textContent = "তৈরি হচ্ছে...";
      try {
        const enc = await fetchEncrypted();
        await decryptPayload(await keyFor(oldPass, enc), enc);
        const centers = {};
        document.querySelectorAll("[data-center-ward]").forEach((i2) => {
          centers[i2.dataset.centerWard] = i2.value.trim();
        });
        saveBlob(await encryptPayload(newPass || oldPass, Object.assign({}, UNLOCKED_PAYLOAD, { centers })), "voters.enc");
        msg.textContent = "voters.enc ডাউনলোড হয়েছে। এখন GitHub-এর data ফোল্ডারে আপলোড করুন।";
      } catch (err2) {
        msg.textContent = err2.name === "OperationError" ? "বর্তমান পাসওয়ার্ড মেলেনি।" : NET_ERR;
      } finally {
        btn.disabled = false;
      }
    }
    (async () => {
      if (!window.crypto || !crypto.subtle) {
        lockMsg.textContent = "এই ব্রাউজারে অ্যাপটি চলবে না। Chrome আপডেট করে https লিংক থেকে খুলুন।";
        return;
      }
      const linkPass = takeLinkPassword();
      if (linkPass) return openWithLink(linkPass);
      const saved = await rememberedKey();
      if (!saved) return showLockForm();
      if (saved.until < Date.now()) {
        await forgetKey();
        return showLockForm("৩০ দিন হয়ে গেছে, আবার পাসওয়ার্ড দিন বা কর্মীদের লিংকে চাপুন");
      }
      lockMsg.textContent = "তালিকা খোলা হচ্ছে...";
      try {
        loadDatabase(await decryptPayload(saved.key, await fetchEncrypted()));
      } catch (err2) {
        if (err2.name === "OperationError") {
          await forgetKey();
          showLockForm("পাসওয়ার্ড বদলানো হয়েছে, নতুনটি দিন");
        } else {
          showLockForm();
          showLockError(NET_ERR);
        }
      }
    })();
    if ("serviceWorker" in navigator && window.isSecureContext) {
      window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {
      }));
    }
  })();
})();
