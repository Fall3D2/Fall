/* FallShader · animated hero backdrop (WebGL2).
   A slow teal mesh gradient with faint topographic contour lines.
   Runtime rules: renders at most ~30 fps, capped device pixel ratio, pauses
   when off screen or the tab is hidden, draws one still frame under reduced
   motion, and leaves the CSS wallpaper in place when WebGL2 is missing. */
(function () {
  "use strict";
  const PERIOD = 28; // seconds per closed loop

  const HEADER = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 u_resolution;
uniform float u_progress;
uniform float u_period;
uniform vec2 u_pointer;
uniform int u_seed;
uniform vec3 u_pal[5];
uniform float u_lines;
out vec4 fragColor;
#define TAU 6.28318530718
`;
  const NOISE = `
uint st_mix(uint x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
uint st_hash(ivec3 c){uvec3 u=uvec3(c);return st_mix(u.x*0x8da6b343u^st_mix(u.y*0xd8163841u^st_mix(u.z*0xcb1ab31fu^uint(u_seed))));}
float st_rand(ivec3 c){return float(st_hash(c)>>8)*(1.0/16777216.0);}
vec3 st_grad(ivec3 c){uint h=st_hash(c);return vec3(float(h&1023u),float((h>>10)&1023u),float((h>>20)&1023u))/511.5-1.0;}
float st_noise(vec3 p,int period){
  ivec3 i=ivec3(floor(p));vec3 f=fract(p);vec3 u=f*f*f*(f*(f*6.0-15.0)+10.0);
  int z0=i.z%period;int z1=(z0+1)%period;
  float a=dot(st_grad(ivec3(i.x,i.y,z0)),f);
  float b=dot(st_grad(ivec3(i.x+1,i.y,z0)),f-vec3(1,0,0));
  float c=dot(st_grad(ivec3(i.x,i.y+1,z0)),f-vec3(0,1,0));
  float d=dot(st_grad(ivec3(i.x+1,i.y+1,z0)),f-vec3(1,1,0));
  float e=dot(st_grad(ivec3(i.x,i.y,z1)),f-vec3(0,0,1));
  float g=dot(st_grad(ivec3(i.x+1,i.y,z1)),f-vec3(1,0,1));
  float h=dot(st_grad(ivec3(i.x,i.y+1,z1)),f-vec3(0,1,1));
  float k=dot(st_grad(ivec3(i.x+1,i.y+1,z1)),f-vec3(1,1,1));
  return 1.6*mix(mix(mix(a,b,u.x),mix(c,d,u.x),u.y),mix(mix(e,g,u.x),mix(h,k,u.x),u.y),u.z);
}
float st_fbm(vec2 p,float t,int per,int oct){
  float s=0.0,amp=0.5;mat2 turn=mat2(0.8,0.6,-0.6,0.8);
  for(int k=0;k<5;k++){if(k>=oct)break;s+=amp*st_noise(vec3(p,t*float(per)),per);p=turn*p*2.03+vec2(13.1,7.7);amp*=0.5;per*=2;}
  return s;
}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 srgb(vec3 c){return pow(max(c,0.0),vec3(1.0/2.2));}
vec3 ramp(float x){
  x=clamp(x,0.0,1.0)*4.0;
  vec3 c=mix(lin(u_pal[0]),lin(u_pal[1]),smoothstep(0.0,1.0,x));
  c=mix(c,lin(u_pal[2]),smoothstep(1.0,2.0,x));
  c=mix(c,lin(u_pal[3]),smoothstep(2.0,3.0,x));
  return mix(c,lin(u_pal[4]),smoothstep(3.0,4.0,x));
}
`;
  const MAIN = `
void main(){
  vec2 frag=gl_FragCoord.xy;
  vec2 p=(frag-0.5*u_resolution)/u_resolution.y*0.9;
  float t=u_progress;
  vec2 pull=(u_pointer-0.5)*vec2(0.18,-0.12);
  vec2 q=vec2(st_fbm(p+pull,t,2,2),st_fbm(p+vec2(5.2,1.3),t,2,2));
  float n=st_fbm(p+1.05*q,t,2,3);
  // brighter to the right and top, where the light sits in the reference
  vec2 uv=frag/u_resolution;
  float x=clamp(0.42+0.7*n+0.22*(uv.x-0.35)+0.12*(uv.y-0.5),0.0,1.0);
  vec3 col=ramp(x);
  // contour lines of the same field: organic topography, a constant pixel width
  float h=n*u_lines;
  float dist=abs(fract(h+0.5)-0.5)/max(fwidth(h),1e-4);
  float line=1.0-smoothstep(0.35,1.35,dist);
  col=mix(col,lin(u_pal[4]),line*0.16*smoothstep(0.15,0.9,uv.x));
  vec3 c=srgb(col);
  ivec3 cell=ivec3(ivec2(frag),int(t*u_period*24.0));
  c+=(st_rand(cell)-0.5)*0.03;
  c+=(st_rand(cell+ivec3(0,0,7919))+st_rand(cell+ivec3(0,0,104729))-1.0)/255.0;
  fragColor=vec4(clamp(c,0.0,1.0),1.0);
}`;

  const PALETTES = {
    estoa: ["#0a3440", "#0f5866", "#2a8c97", "#86cfd0", "#eefaf8"],
    hades: ["#02100f", "#062a2e", "#0c5257", "#26a597", "#b8f2df"],
  };
  const hex = (h) => {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let gl, prog, canvas, host, loc, raf = 0, visible = false, running = false;
  let start = performance.now(), last = 0, ptr = [0.5, 0.5], ptrGoal = [0.5, 0.5];
  let io, ro;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function init() {
    canvas = document.createElement("canvas");
    canvas.className = "hero-shader";
    canvas.setAttribute("aria-hidden", "true");
    gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "low-power", preserveDrawingBuffer: false });
    if (!gl) return false;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, "#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, HEADER + NOISE + MAIN));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    } catch (e) {
      console.warn("FallShader:", e);
      gl = null;
      return false;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    loc = {};
    for (const n of ["u_resolution", "u_progress", "u_period", "u_pointer", "u_seed", "u_pal", "u_lines"]) loc[n] = gl.getUniformLocation(prog, n);
    gl.uniform1f(loc.u_period, PERIOD);
    gl.uniform1i(loc.u_seed, 7);
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); stop(); });
    canvas.addEventListener("webglcontextrestored", () => { gl = null; mount(true); });
    io = new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; sync(); });
    ro = new ResizeObserver(() => { size(); if (!running) frame(performance.now()); });
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener?.("change", sync);
    addEventListener("pointermove", (e) => {
      if (!host || e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      ptrGoal = [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
    }, { passive: true });
    return true;
  }
  function theme() {
    return document.documentElement.dataset.theme === "hades" ? "hades" : "estoa";
  }
  function setPalette() {
    const p = PALETTES[theme()].flatMap(hex);
    gl.uniform3fv(loc.u_pal, new Float32Array(p));
    gl.uniform1f(loc.u_lines, theme() === "hades" ? 9 : 8);
  }
  function size() {
    if (!host || !gl) return;
    const r = host.getBoundingClientRect();
    // smooth field: render under device resolution; the CSS scales it up
    const scale = Math.min(devicePixelRatio || 1, 1) * (r.width < 700 ? 0.6 : 0.75);
    const w = Math.max(2, Math.round(r.width * scale)), h = Math.max(2, Math.round(r.height * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(loc.u_resolution, w, h);
    }
  }
  function frame(now) {
    if (!gl) return;
    const still = reduced.matches || document.documentElement.classList.contains("no-motion");
    const t = still ? 0.18 : (((now - start) / 1000) % PERIOD) / PERIOD;
    ptr[0] += (ptrGoal[0] - ptr[0]) * 0.06;
    ptr[1] += (ptrGoal[1] - ptr[1]) * 0.06;
    gl.uniform1f(loc.u_progress, t);
    gl.uniform2f(loc.u_pointer, ptr[0], ptr[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!canvas.classList.contains("ready")) requestAnimationFrame(() => canvas.classList.add("ready"));
  }
  function loop(now) {
    raf = 0;
    if (!running) return;
    if (now - last >= 32) { last = now; frame(now); }
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }
  function sync() {
    const still = reduced.matches || document.documentElement.classList.contains("no-motion");
    const want = !!gl && visible && !document.hidden && !still && !!host?.isConnected;
    if (want && !running) { running = true; raf = requestAnimationFrame(loop); }
    else if (!want && running) stop();
    if (!want && gl && host?.isConnected) frame(performance.now());
  }
  // Attach the canvas to the current hero (re-rendered on navigation).
  function mount(force) {
    const h = document.querySelector(".hero");
    if (!h) { stop(); host = null; return; }
    if (h === host && !force && canvas?.isConnected) return;
    if (!gl && !init()) return;
    if (host) { io.unobserve(host); ro.unobserve(host); }
    host = h;
    setPalette();
    h.prepend(canvas);
    io.observe(h);
    ro.observe(h);
    size();
    frame(performance.now());
    sync();
  }
  function retheme() {
    if (!gl) return;
    setPalette();
    frame(performance.now());
  }
  window.FallShader = { mount, retheme };
  let queued = 0;
  const kick = () => {
    if (!queued) queued = requestAnimationFrame(() => { queued = 0; mount(); });
  };
  const watch = () => {
    const main = document.querySelector("#main");
    if (!main) return;
    new MutationObserver(kick).observe(main, { childList: true });
    kick();
  };
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", watch, { once: true }) : watch();
  new MutationObserver(() => {
    if (gl) retheme();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
