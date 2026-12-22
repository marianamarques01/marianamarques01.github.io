/*
 * A dark room with one moving light. Every product exists twice: switched off,
 * black glass in the dark, and switched on. Light decides which of the two you see.
 */
const VERT = `#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 res; uniform float t; uniform vec2 light; uniform float beam;
uniform vec2 wake;            // lit up to this x, how strongly
uniform sampler2D texA, texB, texOff; // texOff: the same picture, switched off
uniform vec4 rectA, rectB;   // centre.xy, size.xy in screen fractions
uniform vec4 stateA, stateB; // light on, drawing progress, ambient, line strength
uniform vec3 glowA, glowB;
uniform float offA, offB;    // does this scene use texOff?

float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
}
float smoke(vec2 p){ return noise(p)*.55 + noise(p*2.1+3.7)*.3 + noise(p*4.3-1.2)*.15; }

float inside(vec2 p){ vec2 a = step(vec2(0.),p)*step(p,vec2(1.)); return a.x*a.y; }
// The pictures are cropped flush to the product: past their edge there is nothing,
// not a repeat of the last pixel, or outlines vanish wherever product and file end together.
vec4 pic(sampler2D s, vec2 p, float lod, vec2 px){
  vec2 d = min(p, 1.-p)/px + .5;
  return textureLod(s, p, lod)*clamp(min(d.x,d.y), 0., 1.);
}

vec3 room(sampler2D s, vec4 rect, vec4 st, vec3 glow, float hasOff, float L, float haze, float asp){
  if (st.x + st.w <= .001) return vec3(0.);
  vec2 p = (uv-rect.xy)/rect.zw + .5;
  vec3 col = vec3(0.);
  float a = 0.;
  float lit = st.z*st.x + L*st.x*1.15 + wake.y*smoothstep(0.,.22,wake.x-uv.x)*st.x;

  // Sharpness is computed by hand: automatic mip selection breaks at the frame's edge.
  float lod = max(0., log2(float(textureSize(s,0).x)/(rect.z*res.x)));
  vec2 px = 1./(rect.zw*res);
  vec2 past = max(-p, p-1.)/px;
  if (max(past.x, past.y) < 4.) {
    vec4 c = pic(s, p, max(0., lod-.45), px);
    a = c.a;
    vec2 e = px*2.4;
    // The drawing is traced from left to right.
    float traced = smoothstep(0.,.12, st.y*1.25 - p.x - noise(p*vec2(9.,5.))*.08);
    float head = traced*(1.-traced)*4.;
    // Edges facing the light catch a little more of it.
    vec2 toL = normalize((light-uv)*vec2(asp,1.)+1e-4);
    vec2 out_ = vec2(pic(s,p-vec2(e.x,0.),lod,px).a-pic(s,p+vec2(e.x,0.),lod,px).a,
                     pic(s,p-vec2(0.,e.y),lod,px).a-pic(s,p+vec2(0.,e.y),lod,px).a);
    float rim = max(0., dot(out_, toL))*L*st.x*.5;
    float outline = smoothstep(.12,.7,length(out_));
    vec3 real = c.rgb*min(lit,.96) + rim*a;
    // Switched off: a separately edited photo when there is one, plain dark glass otherwise.
    vec3 glass = vec3(.030,.036,.047)*(1.5-p.y*.8)*a + vec3(.62,.70,.80)*outline*.42;
    vec3 off = mix(glass, pic(texOff, p, max(0., lod-.45), px).rgb, hasOff);
    vec3 dark = off*traced*(1.+head*1.4);
    // Light turns the screens on.
    float shown = smoothstep(.10,.42,lit);
    col = mix(dark*st.w, real, shown);
  }

  // Polished floor: a blurred, fading mirror just under the product.
  float base = rect.y + rect.w*.5;
  vec2 m = vec2(p.x, 2.-p.y);
  if (p.y > 1. && inside(m) > 0.) {
    float d = (p.y-1.);
    vec4 r = textureLod(s, m, lod+1.+d*9.);
    col += r.rgb*exp(-d*7.)*.26*lit;
  }

  // The screen lights the room behind and the floor in front.
  vec2 g = (uv-rect.xy)*vec2(asp,1.)/max(rect.w,.2);
  float back = exp(-dot(g,g)*1.5);
  vec2 f = vec2((uv.x-rect.x)*asp, (uv.y-base)*3.6)/max(rect.w,.2);
  float ground = exp(-dot(f,f)*1.6)*step(base-.01,uv.y);
  col += glow*st.x*(back*(.17+.12*haze)*(1.-a) + ground*.13*(1.-a));
  return col;
}

void main(){
  float asp = res.x/res.y;
  vec2 q = vec2(uv.x*asp, uv.y);
  float haze = smoke(q*2.3 + vec2(t*.035,-t*.02));
  vec2 dl = (uv-light)*vec2(asp,1.);
  float reach = asp < .8 ? .2 : .27;
  float L = exp(-dot(dl,dl)/(reach*reach));

  vec3 col = vec3(.018,.021,.027);
  col += vec3(.020,.024,.032)*smoothstep(1.1,.2,length((uv-vec2(.5,.55))*vec2(1.,1.2)));

  // The lamp hangs out of frame; dust makes its beam visible.
  vec2 src = vec2(mix(.5,light.x,.35)*asp, -.35);
  vec2 dir = normalize(vec2(light.x*asp,light.y)-src);
  vec2 v = vec2(q.x,q.y)-src;
  float cone = smoothstep(.955,.998,dot(normalize(v),dir));
  float fall = exp(-max(0.,length(v)-length(vec2(light.x*asp,light.y)-src))*3.4);
  col += vec3(.80,.87,1.)*cone*fall*(.018+.075*haze)*beam;
  col += vec3(.80,.87,1.)*L*.022*beam;

  col += room(texA,rectA,stateA,glowA,offA,L,haze,asp);
  col += room(texB,rectB,stateB,glowB,offB,L,haze,asp);

  col *= 1.-.35*smoothstep(.45,1.05,length((uv-.5)*vec2(1.05,.95)));
  col += (hash(gl_FragCoord.xy+fract(t)*61.7)-.5)*.022;
  o = vec4(col,1.);
}`;

export type Rect = [number, number, number, number];
export type RoomScene = {
  texture: number;
  rect: Rect;
  /** light on, drawing progress, ambient, line strength */
  state: [number, number, number, number];
  glow: [number, number, number];
  /** texture with the same picture switched off */
  off?: number;
};

export class LightRoom {
  private gl: WebGL2RenderingContext;
  private textures: (WebGLTexture | null)[] = [];
  private loading = new Set<number>();
  private u: Record<string, WebGLUniformLocation | null> = {};
  private quality: number;
  private slow = 0;
  private last = 0;
  private dead = false;

  /** throws when WebGL2 is unavailable, so the caller can show the still version */
  constructor(
    private canvas: HTMLCanvasElement,
    private sources: string[],
  ) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) throw new Error("WebGL2 unavailable");
    this.gl = gl;
    this.quality = Math.min(2, window.devicePixelRatio || 1);

    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERT],
      [gl.FRAGMENT_SHADER, FRAG],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("link");
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    for (const name of [
      "res", "t", "light", "beam", "wake", "texA", "texB", "rectA", "rectB", "stateA", "stateB", "glowA", "glowB",
      "texOff", "offA", "offB",
    ]) this.u[name] = gl.getUniformLocation(program, name);
    gl.uniform1i(this.u.texA, 0);
    gl.uniform1i(this.u.texB, 1);
    gl.uniform1i(this.u.texOff, 3);
    this.resize();
  }

  has(i: number) {
    return !!this.textures[i];
  }

  /** textures come in as their scene gets close */
  request(i: number) {
    if (i < 0 || i >= this.sources.length || this.textures[i] || this.loading.has(i)) return;
    this.loading.add(i);
    const img = new Image();
    img.src = this.sources[i];
    img.decode().then(
      () => {
        if (this.dead) return;
        const gl = this.gl;
        const texture = gl.createTexture();
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        this.textures[i] = texture;
      },
      () => this.loading.delete(i),
    );
  }

  resize() {
    const w = Math.max(1, Math.round(this.canvas.clientWidth * this.quality));
    const h = Math.max(1, Math.round(this.canvas.clientHeight * this.quality));
    if (this.canvas.width === w && this.canvas.height === h) return;
    this.canvas.width = w;
    this.canvas.height = h;
    this.gl.viewport(0, 0, w, h);
  }

  draw(now: number, light: [number, number], beam: number, wake: [number, number], a: RoomScene, b: RoomScene | null) {
    const gl = this.gl;
    // If the machine cannot keep up, give away resolution before smoothness.
    const dt = now - this.last;
    this.last = now;
    if (dt > 24 && dt < 200) this.slow++;
    else this.slow = Math.max(0, this.slow - 0.5);
    if (this.slow > 24 && this.quality > 0.8) {
      this.quality = Math.max(0.8, this.quality * 0.75);
      this.slow = 0;
      this.resize();
    }

    gl.uniform2f(this.u.res, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.u.t, (now / 1000) % 1000);
    gl.uniform2f(this.u.light, light[0], light[1]);
    gl.uniform1f(this.u.beam, beam);
    gl.uniform2f(this.u.wake, wake[0], wake[1]);
    const put = (slot: "A" | "B", s: RoomScene | null) => {
      const texture = s ? this.textures[s.texture] : null;
      gl.activeTexture(slot === "A" ? gl.TEXTURE0 : gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texture ?? null);
      gl.uniform4fv(this.u[`rect${slot}`], s && texture ? s.rect : [0.5, 0.5, 1, 1]);
      gl.uniform4fv(this.u[`state${slot}`], s && texture ? s.state : [0, 0, 0, 0]);
      gl.uniform3fv(this.u[`glow${slot}`], s ? s.glow : [0, 0, 0]);
    };
    const off = [a, b].find((s) => s?.off !== undefined)?.off;
    const offTexture = off === undefined ? null : (this.textures[off] ?? null);
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, offTexture);
    gl.uniform1f(this.u.offA, offTexture && a.off !== undefined ? 1 : 0);
    gl.uniform1f(this.u.offB, offTexture && b?.off !== undefined ? 1 : 0);
    put("A", a);
    put("B", b);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  dispose() {
    this.dead = true;
    this.textures.forEach((texture) => texture && this.gl.deleteTexture(texture));
    this.textures = [];
  }
}
