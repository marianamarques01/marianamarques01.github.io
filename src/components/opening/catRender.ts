import { BONES, LEG, TAIL, TORSO, type Bone, type V3 } from "./catBody";

/*
 * A black cat as a signed distance field, ray-marched over its own rectangle only.
 * Output is premultiplied, so it sits on top of the room.
 */
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 res; uniform vec2 at; uniform float unit; // canvas px, screen place of the anchor, px per cat unit
uniform vec3 anchor; uniform float azimuth;
uniform vec4 bones[${BONES * 2}];
uniform vec4 bound[5];        // tail, four legs
uniform vec3 paws[4];
uniform vec3 head; uniform vec2 turn; // yaw, pitch
uniform vec2 gaze; uniform float lid, pupil, seen, lamp, t, ground;

const float HS = .465;

float hash(vec3 p){ p = fract(p*vec3(.1031,.1030,.0973)); p += dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float noise(vec3 p){
  vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1)),f.x),f.y),f.z);
}
float smin(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float ell(vec3 p, vec3 r){ float a=length(p/r); return a*(a-1.)/max(length(p/(r*r)),1e-4); }
float cap(vec3 p, vec4 a, vec4 b){
  vec3 q=p-a.xyz, d=b.xyz-a.xyz; float h=clamp(dot(q,d)/dot(d,d),0.,1.);
  return length(q-d*h)-mix(a.w,b.w,h);
}
float seg(vec3 p, vec3 a, vec3 b, float r1, float r2){ return cap(p,vec4(a,r1),vec4(b,r2)); }

vec3 toHead(vec3 p){
  p -= head;
  float c=cos(turn.x), s=sin(turn.x);
  p = vec3(p.x*c-p.z*s, p.y, p.x*s+p.z*c);
  c=cos(turn.y); s=sin(turn.y);
  return vec3(p.x, p.y*c-p.z*s, p.y*s+p.z*c)/HS;
}
float sdHead(vec3 q){
  float ax=abs(q.x);
  float d=ell(q-vec3(0,.02,0),vec3(.56,.46,.46));
  d=smin(d,ell(vec3(ax-.27,q.y+.15,q.z-.1),vec3(.27,.21,.3)),.14);          // cheeks
  vec3 e=vec3(ax,q.y,(q.z+.02)*1.7);
  float ear=seg(e,vec3(.33,.26,0.),vec3(.47,.72,-.03),.2,.022);
  float hollow=seg(vec3(ax,q.y,(q.z-.11)*1.5),vec3(.345,.3,0.),vec3(.455,.62,0.),.135,.02);
  ear=max(ear,-hollow+.0)/1.7;
  d=smin(d,ear,.06);
  d=smin(d,seg(q,vec3(0,.08,.37),vec3(0,-.09,.46),.09,.075),.1);             // bridge
  d=smin(d,ell(vec3(ax-.075,q.y+.19,q.z-.44),vec3(.105,.085,.1)),.05);       // muzzle
  d=smin(d,ell(q-vec3(0,-.3,.36),vec3(.1,.07,.1)),.07);                      // chin
  d=smin(d,-smin(-d,length(vec3(ax-.235,q.y-.045,q.z-.52))-.1,.06),.0001);   // sockets
  return d*HS;
}
float group(vec3 p, float d, int g, int from, int n, float k){
  float b=length(p-bound[g].xyz)-bound[g].w;
  if(b>.2) return min(d,b);
  float m=1e3;
  for(int i=0;i<n;i++) m=smin(m,cap(p,bones[(from+i)*2],bones[(from+i)*2+1]),.012);
  return smin(d,m,k);
}
float map(vec3 p){
  float d=1e3;
  vec3 s=p*vec3(1.,1.,1.18);
  for(int i=0;i<${TORSO};i++) d=smin(d,cap(s,bones[i*2],bones[i*2+1]),.1);
  d*=.9;
  d=group(p,d,0,${TORSO},${TAIL},.06);
  for(int l=0;l<4;l++) d=group(p,d,1+l,${TORSO + TAIL}+l*${LEG},${LEG},.1);
  float b=length(p-head)-.42;
  if(b>.2) return min(d,b);
  return smin(d,sdHead(toHead(p)),.09);
}
vec3 normal(vec3 p, float e){
  vec2 k=vec2(1,-1);
  return normalize(k.xyy*map(p+k.xyy*e)+k.yyx*map(p+k.yyx*e)+k.yxy*map(p+k.yxy*e)+k.xxx*map(p+k.xxx*e));
}

/** almond eye, in head space: rgb, coverage */
vec4 eye(vec3 q, float px){
  float side=sign(q.x);
  vec2 e=vec2(abs(q.x)-.235,q.y-.045);
  float tilt=.24*lid*lid;                                    // half-shut eyes level out: sleepy, not cross
  e=vec2(e.x+e.y*tilt,e.y-e.x*tilt);
  float w=.148, bend=1.-(e.x*e.x)/(w*w);
  float open=(e.y>0.?.112:.092)*lid*pow(max(bend,0.),.8);
  float cover=smoothstep(px,-px,abs(e.y)-open)*step(0.,bend)*step(.2,q.z);
  if(cover<=0.) return vec4(0);
  vec2 g=vec2(gaze.x*side*.03,gaze.y*.02);
  vec2 i=e-g;
  float r=length(i)/.135;
  float fibres=noise(vec3(atan(i.y,i.x)*9.,r*2.,side));
  vec3 c=mix(vec3(.95,.55,.09),vec3(.50,.36,.045),smoothstep(.15,1.05,r));
  c*=.72+.45*fibres;
  c*=1.-.55*smoothstep(.75,1.15,r);
  c*=.62+.38*smoothstep(.09,-.05,e.y);                       // the lid's shadow
  float slit=length(i/vec2(mix(.019,.078,pupil),mix(.104,.090,pupil)));
  c=mix(vec3(.0012,.0015,.002),c,smoothstep(.92,.92+px*18.,slit));
  c+=vec3(.95,.97,1.)*.9*smoothstep(.015,.015-px*2.,length(vec2(q.x-side*.235,q.y-.045)-vec2(-.03,.035)));
  c+=vec3(.5,.55,.62)*.5*smoothstep(.012,.0,length(vec2(q.x-side*.235,q.y-.045)-vec2(.035,-.035)));
  c*=smoothstep(0.,px*5.,open-abs(e.y));
  return vec4(c,cover);
}

vec3 fur(vec3 p, vec3 V, vec3 R, out float eyes){
  float px=1./(unit*HS);
  vec3 n=normal(p,.0035);
  vec3 q=toHead(p);
  bool isHead=length(q)<1.15 && q.z>-.6;
  // Hair lies along the body and down the legs.
  float tail=1e3;
  for(int i=0;i<${TAIL};i++) tail=min(tail,cap(p,bones[(${TORSO}+i)*2],bones[(${TORSO}+i)*2+1]));
  bool isTail=tail<.012;
  vec3 lie=isTail ? p*46. : isHead ? q*vec3(34.,34.,34.) : (p.y<.55 ? p*vec3(75.,13.,75.) : p*vec3(15.,60.,60.));
  float hair=noise(lie)*.6+noise(lie*2.3+4.)*.4;
  vec3 h=vec3(noise(lie+7.),noise(lie+19.),noise(lie+31.))-.5;
  n=normalize(n+h*(isTail ? .16 : .34));
  float occ=clamp(map(p+n*.1)/.1,0.,1.)*.75+.25;

  // The room's light comes from behind and above; a faint one lets the face be read.
  vec3 back=normalize(-R*.62+vec3(0,.75,0)-V*.5);
  vec3 over=normalize(vec3(0,1.,0)+V*.35-R*.25);
  vec3 face=normalize(R*.35+vec3(0,.35,0)+V);
  float edge=pow(1.-max(dot(n,V),0.),2.6);
  float rim=edge*smoothstep(-.25,.75,dot(n,back));
  vec3 c=vec3(.0028,.0033,.0043);
  c+=vec3(.0085,.0095,.012)*max(dot(n,face),0.)*(.55+.45*hair)*(.6+.9*lamp);
  c+=vec3(.040,.047,.060)*pow(max(dot(n,over)*.5+.5,0.),5.)*(.35+.65*hair)*(.35+lamp);
  c+=vec3(.66,.76,.95)*rim*(.5+.7*hair)*(.5+1.5*lamp);
  c+=vec3(.30,.36,.48)*pow(max(dot(n,normalize(back+V)),0.),14.)*hair*.3*(.2+lamp);
  c*=occ;

  eyes=0.;
  if(isHead){
    float ax=abs(q.x);
    // inner ear, nose, mouth
    float inner=smoothstep(.1,.0,seg(vec3(ax,q.y,0.),vec3(.35,.34,0.),vec3(.45,.6,0.),.05,.0))*smoothstep(.0,.05,q.z)*step(.27,q.y);
    c=mix(c,vec3(.042,.027,.029)*(.5+.5*hair)*(.45+.75*lamp),inner*.8);
    vec2 m=vec2(ax,q.y+.105);
    float nose=smoothstep(px,-px,max(m.y-.022,m.x*.75-m.y-.052))*smoothstep(-.06,-.05,m.y)*step(.4,q.z);
    c=mix(c,vec3(.040,.029,.032)*(.5+max(dot(n,over),0.))*(.6+.8*lamp),nose);
    float lip=smoothstep(.007+px,.0,abs(q.y+.225-ax*ax*4.+ax*.35))*step(ax,.13)+smoothstep(.006+px,.0,ax)*step(abs(q.y+.19),.035);
    c*=1.-.6*clamp(lip,0.,1.)*step(.38,q.z);
    vec4 e=eye(q,px);
    // shut lids: one soft line, curving down
    vec2 z=vec2((ax-.235)/.12,q.y-.02);
    float shut=smoothstep(.013+px,.0,abs(z.y-.035*(z.x*z.x)))*step(abs(z.x),1.)*step(.2,q.z);
    c=mix(c,vec3(.055,.062,.075)*(.4+lamp),shut*smoothstep(.25,.0,lid));
    // a dark rim around the lids, and a little of the eye's glow on the fur
    vec2 d=vec2(ax-.235,q.y-.045);
    c+=vec3(.055,.038,.010)*exp(-dot(d,d)*60.)*.22*lid*step(.2,q.z);
    c=mix(c,e.rgb,e.a); eyes=e.a;
  }
  return c;
}

/** closest approach of the ray to a whisker */
float whiskers(vec3 ro, vec3 rd, float stop){
  float a=0.;
  float c=cos(turn.x), s=sin(turn.x);
  for(int i=0;i<8;i++){
    float side=i<4?-1.:1., k=float(i%4);
    vec3 A=vec3(side*.13,-.17-.022*k,.5), M=vec3(side*.42,-.12-.07*k+.02*sin(t*2.+k),.50), B=vec3(side*.74,-.17-.10*k,.36);
    for(int j=0;j<2;j++){
      vec3 u=(j==0?A:M)*HS, v=(j==0?M:B)*HS;
      u=vec3(u.x*c+u.z*s,u.y,-u.x*s+u.z*c)+head; v=vec3(v.x*c+v.z*s,v.y,-v.x*s+v.z*c)+head;
      vec3 d=v-u, w=u-ro; w-=rd*dot(w,rd); vec3 e=d-rd*dot(d,rd);
      float h=clamp(-dot(w,e)/max(dot(e,e),1e-6),0.,1.);
      vec3 x=u+d*h;
      if(dot(x-ro,rd)>stop+.03) continue;
      float r=length(w+e*h)*unit, along=(float(j)+h)*.5;
      a=max(a,smoothstep(1.25,.2,r)*(1.-along)*smoothstep(0.,.12,along));
    }
  }
  return a;
}

void main(){
  vec2 s=(gl_FragCoord.xy-at)/unit;
  vec3 V=vec3(sin(azimuth)*.985,.17,cos(azimuth)*.985);
  V=normalize(V);
  vec3 R=vec3(cos(azimuth),0.,-sin(azimuth)), U=cross(V,R);
  vec3 ro=anchor+R*s.x+U*s.y+V*3., rd=-V;
  float d=0., k=0., near=1e3, nearK=0.;
  bool hit=false;
  for(int i=0;i<64;i++){
    d=map(ro+rd*k);
    if(d<near){ near=d; nearK=k; }
    if(d<.0015){ hit=true; break; }
    k+=d*.9;
    if(k>6.) break;
  }
  float line=1./unit, eyes=0.;
  vec3 c=vec3(0.); float a=0.;
  float fuzz=.011;
  if(hit || near<fuzz+line){
    vec3 p=ro+rd*(hit?k:nearK);
    c=fur(p,V,R,eyes);
    // The outline breaks into hairs instead of ending in a cut.
    float hairs=noise(vec3(p.xy*vec2(120.,70.),p.z*70.));
    a=hit?1.:smoothstep(line+fuzz*hairs,0.,near)*.85;
  }
  float tufts=whiskers(ro,rd,hit?k:6.);
  c=c*a; 
  c=mix(c,vec3(.55,.62,.74)*(.35+.65*lamp),tufts*.34); a=max(a,tufts*.34);
  c*=mix(eyes,1.,seen); a*=mix(max(eyes,0.),1.,seen);

  // Polished floor: the same cat again, upside down and fading; plus the weight under each paw.
  if(ground>0. && a<.99 && seen>.01){
    float f=ro.y/V.y;
    vec3 g=ro+rd*f;
    float shade=0.;
    for(int i=0;i<4;i++){
      vec2 v=(g.xz-paws[i].xz)*vec2(1.,1.25);
      shade=max(shade,exp(-dot(v,v)*90.)*exp(-paws[i].y*16.));
    }
    vec2 b=(g.xz-vec2(0.,0.))*vec2(.8,2.6);
    shade=max(shade*.9,exp(-dot(b,b)*1.6)*.55);
    vec3 m=vec3(0.); float ma=0.;
    vec3 rr=vec3(rd.x,-rd.y,rd.z);
    if(g.z>-.7){
      float mk=.0, md; bool mh=false;
      for(int i=0;i<44;i++){ md=map(g+rr*mk); if(md<.004){ mh=true; break; } mk+=md; if(mk>9.) break; }
      if(mh){
        vec3 p=g+rr*mk;
        vec3 n=normal(p,.01);
        float fade=exp(-p.y*4.2);
        m=(vec3(.010,.012,.015)+vec3(.62,.72,.92)*pow(1.-max(dot(n,-rr),0.),2.6)*max(n.y+.4,0.)*(.3+.7*lamp))*.42*fade;
        ma=.8*fade;
      }
    }
    float fa=max(ma,shade*.8)*seen;
    c+=m*seen*(1.-a); a+=fa*(1.-a);
  }
  c=pow(max(c,0.),vec3(.4545))*step(.0001,a);
  o=vec4(min(c,vec3(a)),a);
}`;

export type CatPose = {
  bones: Bone[];
  paws: V3[];
  head: V3;
  /** where we look from: 0 the side, PI/2 the front */
  azimuth: number;
  /** draw the polished floor under it */
  ground: boolean;
  yaw: number;
  pitch: number;
  gaze: { x: number; y: number };
  /** 0 closed, 1 open */
  lid: number;
  /** 0 slit, 1 wide */
  pupil: number;
  /** 0 only the eyes, 1 the whole cat */
  seen: number;
  /** how much of the room's light is on */
  lamp: number;
  time: number;
  /** cat-space point pinned to `x`, `y` on screen (CSS px), at `unit` px per cat unit */
  anchor: V3;
  x: number;
  y: number;
  unit: number;
};

export class CatRenderer {
  private gl: WebGL2RenderingContext;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private quality: number;
  private slow = 0;
  private flat = new Float32Array(BONES * 8);

  /** throws when WebGL2 is unavailable */
  constructor(
    private canvas: HTMLCanvasElement,
    sharpness = 1.5,
  ) {
    this.quality = Math.min(sharpness, window.devicePixelRatio || 1);
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
    if (!gl) throw new Error("WebGL2 unavailable");
    this.gl = gl;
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
      "at", "unit", "anchor", "azimuth", "bones", "bound", "paws", "head", "turn", "gaze", "lid", "pupil", "seen", "lamp", "t", "ground",
    ]) this.u[name] = gl.getUniformLocation(program, name);
    this.resize();
  }

  resize() {
    this.canvas.width = Math.max(1, Math.round(this.canvas.clientWidth * this.quality));
    this.canvas.height = Math.max(1, Math.round(this.canvas.clientHeight * this.quality));
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  clear() {
    this.gl.disable(this.gl.SCISSOR_TEST);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT);
  }

  /** `dt` in seconds: a machine that cannot keep up gives away resolution before smoothness */
  draw(pose: CatPose, dt: number) {
    this.slow = dt > 0.024 ? this.slow + 1 : Math.max(0, this.slow - 0.5);
    if (this.slow > 10 && this.quality > 0.6) {
      this.quality = Math.max(0.6, this.quality * 0.7);
      this.slow = 0;
      this.resize();
    }
    const { gl, u, quality: k } = this;
    this.clear();
    const unit = pose.unit * k;
    const x = pose.x * k;
    const y = this.canvas.height - pose.y * k;
    // Only the pixels the cat can touch. Before it is seen, that is just the eyes.
    const seen = pose.seen > 0.01 ? pose.seen : 0;
    const [l, r, b, t] = seen ? [2.6, 1.6, 2.3, 1.2] : [0.3, 0.3, 0.2, 0.2];
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(Math.floor(x - l * unit), Math.floor(y - b * unit), Math.ceil((l + r) * unit), Math.ceil((b + t) * unit));

    pose.bones.forEach((bone, i) => this.flat.set(bone, i * 8));
    const bounds: number[] = [];
    for (const [from, n] of [[TORSO, TAIL], ...[0, 1, 2, 3].map((i) => [TORSO + TAIL + i * LEG, LEG])]) {
      const part = pose.bones.slice(from, from + n);
      const ends = part.flatMap((q) => [q.slice(0, 4), q.slice(4, 8)]);
      const c = [0, 1, 2].map((a) => (Math.min(...ends.map((e) => e[a])) + Math.max(...ends.map((e) => e[a]))) / 2);
      bounds.push(...c, Math.max(...ends.map((e) => Math.hypot(e[0] - c[0], e[1] - c[1], e[2] - c[2]) + e[3])));
    }
    gl.uniform1f(u.azimuth, pose.azimuth);
    gl.uniform1f(u.ground, pose.ground ? 1 : 0);
    gl.uniform2f(u.at, x, y);
    gl.uniform1f(u.unit, unit);
    gl.uniform3fv(u.anchor, pose.anchor);
    gl.uniform4fv(u.bones, this.flat);
    gl.uniform4fv(u.bound, bounds);
    gl.uniform3fv(u.paws, pose.paws.flat());
    gl.uniform3fv(u.head, pose.head);
    gl.uniform2f(u.turn, pose.yaw, pose.pitch);
    gl.uniform2f(u.gaze, pose.gaze.x, pose.gaze.y);
    gl.uniform1f(u.lid, pose.lid);
    gl.uniform1f(u.pupil, pose.pupil);
    gl.uniform1f(u.seen, seen);
    gl.uniform1f(u.lamp, pose.lamp);
    gl.uniform1f(u.t, pose.time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  dispose() {
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
