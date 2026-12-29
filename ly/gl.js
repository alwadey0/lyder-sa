/* The worlds. One canvas moves from chapter to chapter: a night plate with depth, lights that come on one by one,
   the chapter's name standing inside the scene, and the glass ball that carries the next world and swallows the screen. */
(function () {
  'use strict';
  var D = document, W = window, ED = W.ED = W.ED || {};
  var cl = ED.cl = function (x, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return x < a ? a : x > b ? b : x; };
  var mp = ED.mp = function (x, a, b) { return cl((x - a) / (b - a)); };
  var ss = ED.ss = function (x) { x = cl(x); return x * x * (3 - 2 * x); };
  var lerp = ED.lerp = function (a, b, t) { return a + (b - a) * t; };

  /* plate pixels are 1920x1088. f: what the camera walks toward · mx: what stays in view on a phone · ty: height of the name on screen
     td: its depth · tr: the line it is mirrored on · fy: where the wet floor starts · w: wave along the light map [speed, width, strength] */
  var S = ED.S = {
    stores: { t: 'المتاجر', f: [1060, 640], mx: .5, ty: .745, tym: .735, td: .62, tr: .845, fy: .8, wet: 1, w: [.16, .05, .8], paths: [
      { p: [[1100, 190], [1180, 110], [1290, 78]], d: [.5, .8], n: 2 }, { p: [[1115, 250], [1230, 150], [1420, 112], [1640, 104], [1960, 130]], d: [.5, 1], n: 3 },
      { p: [[1205, 326], [1300, 260], [1440, 212], [1640, 196], [1800, 214], [1960, 262]], d: [.5, 1], n: 4 }, { p: [[1280, 312], [1390, 288], [1530, 284], [1900, 330]], d: [.5, .9], n: 2 }] },
    ads: { t: 'التسويق', f: [958, 512], mx: .5, ty: .2, tym: .19, td: .1, tr: 0, fy: .62, wet: 0, w: [.15, .05, 1.5], ly: .9, lym: .83, paths: [
      { p: [[620, 930], [760, 720], [900, 570], [958, 520]], d: [.8, .06], n: 2 }, { p: [[1310, 900], [1170, 700], [1020, 560], [960, 520]], d: [.76, .06], n: 2 }, { p: [[350, 900], [560, 690], [820, 560], [955, 520]], d: [.74, .06], n: 2 },
      { p: [[1700, 930], [1400, 700], [1090, 560], [962, 520]], d: [.78, .06], n: 2 }, { p: [[200, 1060], [520, 780], [860, 570], [957, 520]], d: [.95, .06], n: 2 }, { p: [[1560, 1060], [1250, 740], [1020, 560], [960, 520]], d: [.95, .06], n: 2 }] },
    systems: { t: 'الأنظمة', f: [1040, 520], mx: .46, ty: .56, tym: .735, td: .7, tr: .7, fy: .75, wet: 1, w: [.1, .05, .35], ly: .835, paths: [] },
    ship: { t: 'التوصيل', f: [968, 470], mx: .5, ty: .17, tym: .17, td: .16, tr: 0, fy: .62, wet: .5, w: [.2, .05, 1], oc: .58, ocm: .3, ly: .915, lym: .84, paths: [
      { p: [[0, 668], [180, 650], [380, 622], [520, 600], [580, 574], [545, 545], [450, 522], [330, 512], [292, 498], [330, 478], [430, 462], [530, 452]], d: [.55, .3], n: 5 },
      { p: [[762, 566], [850, 590], [960, 602], [1080, 598], [1230, 574], [1400, 546], [1600, 516], [1920, 484]], d: [.46, .32], n: 6 },
      { p: [[0, 925], [160, 900], [320, 868], [470, 838], [540, 826]], d: [.8, .7], n: 3 }, { p: [[770, 898], [850, 932], [950, 946], [1060, 930], [1180, 888], [1330, 826], [1520, 762], [1720, 700], [1920, 640]], d: [.8, .5], n: 6 },
      { p: [[828, 384], [960, 372], [1070, 352], [1190, 350]], d: [.1, .1], n: 2 }, { p: [[1060, 424], [1240, 436], [1420, 424], [1530, 418]], d: [.2, .2], n: 3 }] },
    sonar: { t: 'سونار', f: [955, 470], mx: .5, ty: .26, tym: .19, td: .12, tr: 0, fy: .24, wy: .25, wet: 0, w: [.13, .035, 2.1], paths: [] },
    end: { t: '', f: [955, 470], mx: .5, ty: .5, tym: .2, td: .3, tr: 0, fy: .7, wet: .8, w: [.16, .05, 1.2], tw: 1, paths: [
      { p: [[955, 815], [955, 1100]], d: [.55, 1], n: 2 }, { p: [[906, 812], [500, 1095]], d: [.55, 1], n: 2 }, { p: [[1004, 812], [1415, 1095]], d: [.55, 1], n: 2 },
      { p: [[888, 806], [0, 1030]], d: [.5, .95], n: 2 }, { p: [[1024, 806], [1920, 1030]], d: [.5, .95], n: 2 }, { p: [[870, 802], [0, 906]], d: [.45, .6], n: 2 }, { p: [[1040, 802], [1920, 906]], d: [.45, .6], n: 2 }] }
  };

  var VS = '#version 300 es\nin vec2 a;out vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D uC,uM,uT;uniform vec2 uO,uF;uniform vec4 uK,uTq;uniform vec3 uRg;' +
    'uniform float uWy,uP,uZ,uTm,uFy,uWet,uTi,uTd,uTr,uOc,uTw,uA;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}' +
    'void main(){vec2 F=(uF-uK.zw)/uK.xy+.5,s=v;float d=0.;for(int i=0;i<7;i++){d=texture(uM,(s-.5)*uK.xy+uK.zw).r;s=F+(v-F)/(1.+uZ*(.5+.5*d))-uO*(d-.35);}' +
    'vec2 q=(s-.5)*uK.xy+uK.zw;float fl=smoothstep(uFy,uFy+.07,q.y);q.x+=fl*uWet*.0042*(q.y-uFy+.06)*sin(q.y*330.+uTm*1.7+sin(q.x*38.+uTm*.8)*2.2);' +
    'vec3 m=texture(uM,q).rgb,c=texture(uC,q).rgb;float T=m.b,k=smoothstep(T,T+.07,uP),b=k*(1.-k)*4.;k*=mix(1.,step(.4,h(vec2(floor(uTm*21.),floor(T*23.)))),b*.9);' +
    'float L=max(c.r,max(c.g,c.b));vec3 col=mix(min(c,vec3(.044,.054,.078))*.85+c*vec3(.02,.03,.05),c*(1.+b*1.2),k);' +
    'if(uTw>0.&&q.y<.58&&q.y>.22){float g=h(floor(q*vec2(420.,240.)));col*=1.+uTw*(1.-m.g)*.4*step(.35,L)*sin(uTm*(1.+g*2.6)+g*40.)*step(.55,g);}' +
    'float w=exp(-pow((T-fract(uTm*uRg.x)*1.2)/uRg.y,2.))*uRg.z*k*smoothstep(.75,1.05,uP)*smoothstep(uWy,uWy+.03,q.y)*(1.-smoothstep(.003,.009,fwidth(T)));col+=c*w*1.7+vec3(.02,.42,.6)*w*L*.55;' +
    'vec2 st=F+(v-F)/(1.+uZ*(.5+.5*uTd)*.6)-uO*(uTd-.35),l=(st-uTq.xy)/uTq.zw+.5;float oc=1.-m.g*uOc;' +
    'if(uTq.z>0.){vec3 t=vec3(0.);if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.)t=texture(uT,l).rgb;float od=uTi+(1.-l.x)*.2,kt=smoothstep(od,od+.055,uP),tb=kt*(1.-kt)*4.;kt*=mix(1.,step(.42,h(vec2(floor(uTm*19.),floor(l.x*8.)))),tb);' +
    'if(uTr>0.&&st.y>uTr){vec2 r=vec2(st.x+.0035*sin(st.y*240.+uTm*1.6)+.002*sin(st.y*610.-uTm*2.3),2.*uTr-st.y);r=(r-uTq.xy)/uTq.zw+.5;if(r.x>0.&&r.x<1.&&r.y>0.&&r.y<1.){vec3 e=texture(uT,r).rgb;float fd=exp(-(st.y-uTr)*9.);col+=(vec3(.75,.9,1.)*e.r*.42+vec3(.02,.42,.95)*e.g*.5)*kt*fd*oc;}}' +
    'col+=vec3(.02,.4,1.)*t.g*kt*.95*oc;col+=vec3(.22,.48,.8)*t.b*(1.-kt)*.5*smoothstep(uTi-.16,uTi-.04,uP)*oc;col=mix(col,vec3(1.),t.r*kt*oc);}' +
    'vec2 vg=(v-.5)*vec2(1.05,1.);col*=1.-.55*dot(vg,vg);col+=(h(v*913.+fract(uTm))-.5)*.022;o=vec4(col,1.);}';
  var PV = '#version 300 es\nin vec4 p,c;uniform vec4 uK;uniform vec2 uF,uO;uniform float uZ,uS;out vec4 k;void main(){vec2 F=(uF-uK.zw)/uK.xy+.5,s=(p.xy-uK.zw)/uK.xy+.5,q=F+(s+uO*(p.z-.35)-F)*(1.+uZ*(.5+.5*p.z));gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);gl_PointSize=p.w*uS;k=c;}';
  var PF = '#version 300 es\nprecision highp float;in vec4 k;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.,a=exp(-d*d*7.)+.5*exp(-d*d*60.);o=vec4(k.rgb*k.a*a*(1.-smoothstep(.75,1.,d)),0.);}';
  /* the ball: inside it the next world is seen through a solid glass sphere; it flattens into the real screen as it arrives */
  var CF = '#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D uS;uniform vec2 uR;uniform vec3 uB;uniform float uFl,uFull,uG,uTm,uBr;' +
    'vec3 sc(vec2 u){u=clamp(u,.002,.998);return texture(uS,vec2(u.x,1.-u.y)).rgb;}' +
    'vec2 ln(vec2 q,float d,float e){float r=tan(asin(min(d*e,.9995))*.6)/1.3764;return .5+(d>0.?q/d:vec2(0.))*r*vec2(.49,.49);}' +
    'vec4 gl(float px){float g=exp(-px/(uB.z*.05+5.))*.5+exp(-px/(uB.z*.34+26.))*.26;g*=uG;vec3 c=mix(vec3(0.,.4,1.),vec3(.1,.82,1.),exp(-px/(uB.z*.06+5.)));return vec4(c*g,g*.6);}' +
    'void main(){if(uFull>.5){o=vec4(sc(v),1.);return;}vec2 p=v*uR,q=(p-uB.xy)/uB.z;float d=length(q);if(d>1.){o=gl((d-1.)*uB.z);return;}' +
    'float z=sqrt(1.-d*d),i=1.-uFl,ca=.013*i*d;vec3 c=vec3(sc(mix(ln(q,d,1.),v,uFl)).r,sc(mix(ln(q,d,1.-ca),v,uFl)).g,sc(mix(ln(q,d,1.-ca*2.),v,uFl)).b);c*=1.+.45*i*uBr;vec3 n=vec3(q,z);' +
    'float an=atan(q.y,q.x),fr=pow(d,5.);c*=1.-.5*smoothstep(.55,.95,d)*i;c+=vec3(.01,.2,.62)*fr*.55*i;' +
    /* thin bright edge, stronger where the two lamps stand */
    'float lp=.35+.65*pow(max(cos(an+2.25),0.),2.)+.5*pow(max(cos(an-.9),0.),3.);c+=mix(vec3(.1,.6,1.),vec3(.9,.98,1.),smoothstep(.972,.998,d))*smoothstep(.945,.995,d)*lp*(.2+.75*i);' +
    /* a long soft lamp bent along the upper left, its small echo below */
    'float aw=exp(-pow((an+2.2)/.42,2.)),rb=smoothstep(.70,.80,d)*smoothstep(.93,.86,d);c+=vec3(.82,.93,1.)*aw*rb*.42*i;float a2=exp(-pow((an-.95)/.3,2.)),r2=smoothstep(.80,.88,d)*smoothstep(.96,.91,d);c+=vec3(.3,.9,1.)*a2*r2*.55*i;' +
    'vec2 w=n.xy-vec2(-.4,-.46);c+=vec3(1.)*exp(-dot(w*vec2(1.,1.5),w*vec2(1.,1.5))*150.)*.5*i;' +
    'float co=1.-smoothstep(12.,44.,uB.z);c=mix(c,mix(vec3(.03,.86,.98),vec3(1.),exp(-d*d*3.2)),co);float aa=smoothstep(1.,1.-1.6/uB.z,d);vec4 e=gl(0.);o=vec4(mix(e.rgb,c,aa),mix(e.a,1.,aa));}';

  var cv = D.createElement('canvas'), gl = null, P = {}, TX = {}, fb = null, ft = null, fw = 0, fh = 0, qb, pb, pd = new Float32Array(8 * 420); cv.className = 'gl'; cv.setAttribute('aria-hidden', 'true');
  ED.cv = cv;
  function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
  function prog(a, b, at) { var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, a)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, b)); at.forEach(function (n, i) { gl.bindAttribLocation(p, i, n); }); gl.linkProgram(p); var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var q = gl.getActiveUniform(p, i); u[q.name] = gl.getUniformLocation(p, q.name); } return { p: p, u: u }; }
  function tex(src, mip) { var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (mip) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return t; }
  function setup() {
    P = { s: prog(VS, FS, ['a']), p: prog(PV, PF, ['p', 'c']), c: prog(VS, CF, ['a']) }; TX = {}; fb = null; fw = 0;
    qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); pb = gl.createBuffer();
  }
  try { gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance' }); if (gl) setup(); } catch (e) { console.error('[ED]', e.message); gl = null; }
  ED.ok = !!gl;
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); }); cv.addEventListener('webglcontextrestored', function () { Object.keys(S).forEach(function (k) { S[k].tc = S[k].tm = S[k].tx = null; }); setup(); });

  function img(u, n) { n = n || 0; var i = new Image(); i.src = n ? u + '?r=' + n : u; return i.decode().then(function () { return W.createImageBitmap ? createImageBitmap(i).catch(function () { return i; }) : i; }, function (e) { if (n >= 3) throw e; return new Promise(function (ok) { setTimeout(ok, 700 * (n + 1)); }).then(function () { return img(u, n + 1); }); }); }   /* a scene that fails to arrive is asked for again, three times, a little later each time */
  ED.load = function (k) { var s = S[k]; return s.ld || (s.ld = Promise.all([img('ed/' + k + '.webp'), img('ed/' + k + '-m.png')]).then(function (r) { s.im = r; })); };

  /* the name: R solid letters · G soft halo · B tube outline before it is lit */
  function title(k) {
    var s = S[k], fs = 340, f = '800 ' + fs + 'px Alexandria', c = D.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); x.font = f; x.direction = 'rtl'; var m = x.measureText(s.t), pad = 110, w = Math.ceil(m.width), a = Math.ceil(m.actualBoundingBoxAscent), b = Math.ceil(m.actualBoundingBoxDescent);
    c.width = w + pad * 2; c.height = a + b + pad * 2; var ch = [];
    for (var i = 0; i < 3; i++) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.filter = 'none'; x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.font = f; x.direction = 'rtl'; x.textAlign = 'right'; x.lineJoin = 'round'; x.fillStyle = x.strokeStyle = '#fff'; var X = pad + w, Y = pad + a;
      if (i === 0) x.fillText(s.t, X, Y); if (i === 1) { x.filter = 'blur(34px)'; x.fillText(s.t, X, Y); x.filter = 'blur(10px)'; x.globalAlpha = .55; x.fillText(s.t, X, Y); x.globalAlpha = 1; } if (i === 2) { x.lineWidth = 5; x.strokeText(s.t, X, Y); x.globalCompositeOperation = 'destination-out'; x.globalCompositeOperation = 'source-over'; x.fillStyle = '#000'; x.lineWidth = 0; x.fillText(s.t, X, Y); }
      ch.push(x.getImageData(0, 0, c.width, c.height).data); }
    var o = x.createImageData(c.width, c.height), q = o.data; for (var j = 0; j < q.length; j += 4) { q[j] = ch[0][j]; q[j + 1] = ch[1][j]; q[j + 2] = ch[2][j]; q[j + 3] = 255; }
    s.tt = { d: o, w: c.width / fs, h: c.height / fs, pad: pad / fs, tw: w / fs, a: a / fs, b: b / fs }; return s.tt;
  }
  /* order lights run on the real trails and roads of the plate */
  function path(p) { var pt = p.p.map(function (q) { return [q[0] / 1920, q[1] / 1088]; }), o = []; for (var i = 0; i < pt.length - 1; i++) { var a = pt[Math.max(0, i - 1)], b = pt[i], c = pt[i + 1], d = pt[Math.min(pt.length - 1, i + 2)]; for (var t = 0; t < 1; t += .05) { var t2 = t * t, t3 = t2 * t; o.push([.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * t3), .5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t3)]); } } o.push(pt[pt.length - 1]); var L = [0]; for (i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot((o[i][0] - o[i - 1][0]) * 1.765, o[i][1] - o[i - 1][1])); p.o = o; p.L = L; p.len = L[L.length - 1]; }
  function at(p, s) { var L = p.L, x = s * p.len, a = 0, b = L.length - 1; while (b - a > 1) { var m = (a + b) >> 1; if (L[m] > x) b = m; else a = m; } var t = (x - L[a]) / ((L[b] - L[a]) || 1); return [lerp(p.o[a][0], p.o[b][0], t), lerp(p.o[a][1], p.o[b][1], t), lerp(p.d[0], p.d[1], s)]; }
  Object.keys(S).forEach(function (k) { S[k].paths.forEach(path); });
  var dust = []; for (var i = 0; i < 90; i++) { var r = Math.random; dust.push([r(), r(), .3 + r() * 1.5, r() * 6.28, .3 + r() * .7]); }

  function size(w, h, mob) { var dpr = Math.min(W.devicePixelRatio || 1, mob ? 1.75 : 1.5), px = w * h * dpr * dpr, mx = mob ? 1.5e6 : 2.9e6; if (px > mx) dpr *= Math.sqrt(mx / px); var a = Math.round(w * dpr), b = Math.round(h * dpr); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; } if (fw !== a || fh !== b) { fw = a; fh = b; if (ft) gl.deleteTexture(ft); if (fb) gl.deleteFramebuffer(fb); ft = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, ft); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, a, b, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); ['WRAP_S', 'WRAP_T'].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + q], gl.CLAMP_TO_EDGE); }); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ft, 0); } return dpr; }

  /* everything a world needs goes to the card ahead of time, in idle moments: no hitch when the ball opens */
  function prep(k) { var s = S[k]; if (!gl || !s.im) return true; if (!s.tc) { s.tc = tex(s.im[0]); return false; } if (!s.tm) { s.tm = tex(s.im[1]); return false; } if (s.t && !s.tt) { title(k); return false; } if (s.t && !s.tx) { s.tx = tex(s.tt.d, true); return false; } return true; }
  ED.warm = function (k) { var idle = W.requestIdleCallback || function (f) { return setTimeout(f, 60); }; return ED.load(k).then(function () { return new Promise(function (ok) { (function go() { if (prep(k)) ok(); else idle(go, { timeout: 400 }); })(); }); }); };

  /* where the name sits on the screen: shared with the line of text under it */
  ED.place = function (k, w, h, mob) { var s = S[k]; if (!s.t) return null; var t = s.tt || title(k), fs = mob ? Math.min(w * .9 / t.tw, w * .29) : Math.min(w * .142, h * .29), right = mob ? w * .94 : w - (ED.gut || w * .125), y = (mob ? s.tym : s.ty) * h; return { fs: fs, cx: right - t.tw * fs / 2, cy: y, w: t.w * fs, h: t.h * fs, base: y + (t.a + t.b) * fs / 2, right: right }; };

  /* q: light progress · z: walk-in · ball {x,y,r} in css px or null when the world fills the screen */
  ED.draw = function (k, o) {
    if (!gl || gl.isContextLost()) return; var s = S[k]; if (!s.im) { ED.load(k); if (!o.ball) return; }
    var w = o.w, h = o.h, dpr = size(w, h, o.mob), A = w / h, PA = 1920 / 1088, ov = 1.05, sx, sy; if (A > PA) { sx = 1; sy = PA / A; } else { sx = A / PA; sy = 1; } sx /= ov; sy /= ov; var cx = cl(o.mob && A < 1 ? s.mx : .5, sx / 2, 1 - sx / 2), K = [sx, sy, cx, .5], F = [s.f[0] / 1920, s.f[1] / 1088], O = [o.mx * .016 / sx * (o.mob ? .5 : 1), o.my * .012 / sy], T = o.t;
    if (s.im) { if (!s.tc) s.tc = tex(s.im[0]); if (!s.tm) s.tm = tex(s.im[1]); } var pl = ED.place(k, w, h, o.mob); if (pl && !s.tx) s.tx = tex(s.tt.d, true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, fw, fh); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    if (s.tc) {
      var p = P.s, u = p.u; gl.useProgram(p.p); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      [s.tc, s.tm, s.tx || s.tm].forEach(function (t, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.uniform1i(u.uC, 0); gl.uniform1i(u.uM, 1); gl.uniform1i(u.uT, 2);
      gl.uniform2fv(u.uO, O); gl.uniform2fv(u.uF, F); gl.uniform4fv(u.uK, K); gl.uniform3fv(u.uRg, s.w); gl.uniform1f(u.uP, o.p); gl.uniform1f(u.uZ, o.z); gl.uniform1f(u.uTm, T); gl.uniform1f(u.uFy, s.fy); gl.uniform1f(u.uWy, s.wy || -1); gl.uniform1f(u.uWet, s.wet); gl.uniform1f(u.uTw, s.tw || 0);
      gl.uniform1f(u.uTi, .62); gl.uniform1f(u.uTd, s.td); gl.uniform1f(u.uOc, o.mob && s.ocm !== undefined ? s.ocm : s.oc === undefined ? 1 : s.oc); gl.uniform1f(u.uTr, pl && s.tr ? (pl.base + pl.fs * .05) / h : 0); if (pl) gl.uniform4f(u.uTq, pl.cx / w, pl.cy / h, pl.w / w, pl.h / h); else gl.uniform4f(u.uTq, 0, 0, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      /* dust + running orders */
      var n = 0, put = function (x, y, d, sz, r, g, b, a) { if (n > 412) return; var i = n++ * 8; pd[i] = x; pd[i + 1] = y; pd[i + 2] = d; pd[i + 3] = sz; pd[i + 4] = r; pd[i + 5] = g; pd[i + 6] = b; pd[i + 7] = a; }, U = h / 900;
      dust.forEach(function (q) { var y = (q[1] - T * .012 * q[4]) % 1; if (y < 0) y += 1; put(K[2] - sx / 2 + sx * ((q[0] + Math.sin(T * .2 + q[3]) * .02 + 1) % 1), y, q[2], (3 + q[2] * 5) * U, .25, .65, 1, .16 * q[4] * cl(o.p * 2)); });
      var go = mp(o.p, .7, 1); if (go > 0) s.paths.forEach(function (pa, pi) { for (var j = 0; j < pa.n; j++) { var hd = (T * .17 / Math.max(.25, pa.len) + j / pa.n + pi * .37) % 1; for (var e = 0; e < 7; e++) { var sp = hd - e * .012 / pa.len; if (sp < 0) continue; var c = at(pa, sp), f = Math.min(1, hd * 9) * Math.min(1, (1 - hd) * 9); put(c[0], c[1], c[2], (e ? 13 - e : 30) * U * (.6 + c[2] * .7), e ? .05 : .55, e ? .75 : .95, 1, go * f * (e ? .5 - e * .065 : 1)); } } });
      if (n) { p = P.p; u = p.u; gl.useProgram(p.p); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, pd.subarray(0, n * 8), gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16); gl.uniform4fv(u.uK, K); gl.uniform2fv(u.uF, F); gl.uniform2fv(u.uO, O); gl.uniform1f(u.uZ, o.z); gl.uniform1f(u.uS, dpr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArrays(gl.POINTS, 0, n); gl.disable(gl.BLEND); gl.disableVertexAttribArray(1); }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, fw, fh); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); p = P.c; u = p.u; gl.useProgram(p.p); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ft); gl.uniform1i(u.uS, 0); gl.uniform2f(u.uR, w, h); gl.uniform1f(u.uTm, T);
    var B = o.ball; gl.uniform1f(u.uFull, B ? 0 : 1); if (B) { gl.uniform3f(u.uB, B.x, B.y, B.r); gl.uniform1f(u.uFl, B.f); gl.uniform1f(u.uG, B.g); gl.uniform1f(u.uBr, B.b || 0); } gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
})();
