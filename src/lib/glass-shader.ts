/* Chữ H bằng kính lỏng, vẽ bằng ray marching trong một fragment shader.
   SHAPE là hình khối, LIGHT và DARK là ánh sáng cho hai chế độ màu. */

const SHAPE = `precision highp float;
uniform vec2 R; uniform float T; uniform vec2 P; uniform float E;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*h*k/6.;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float sd(vec3 p){
  p.xz*=rot(.34*sin(T*.45)*p.y);
  p+=.035*sin(p.yzx*3.1+T*vec3(.7,.5,.6));
  float l=cap(p,vec3(-.62,-.82,.05),vec3(-.52,.84,-.05),.29+.05*sin(p.y*2.2+T*.6));
  float r=cap(p,vec3(.52,-.84,-.05),vec3(.62,.82,.05),.29+.05*sin(p.y*2.2+2.+T*.5));
  float c=cap(p,vec3(-.5,-.06,0.),vec3(.5,.1,0.),.2);
  return smin(smin(l,c,.62),r,.62);
}
vec3 nor(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*sd(p+e.xyy)+e.yyx*sd(p+e.yyx)+e.yxy*sd(p+e.yxy)+e.xxx*sd(p+e.xxx));}
float box(float x,float c,float w,float s){return smoothstep(w+s,w-s,abs(x-c));}
`;

const LIGHT = `vec3 env(vec3 d){
  float az=atan(d.x,-d.z), y=d.y;
  vec3 c=mix(vec3(.62,.82,1.),vec3(.95,.98,1.),smoothstep(-.7,.8,y));
  float w=y*2.5+az*.9+.5*sin(az*2.6);
  c=mix(c,vec3(.02,.36,1.),.9*pow(.5+.5*sin(w*2.+.4),4.2));
  c=mix(c,vec3(.01,.13,.78),.9*pow(.5+.5*sin(w*2.+1.5),8.));
  c=mix(c,vec3(.36,.86,1.),.8*pow(.5+.5*sin(w*2.+3.3),5.));
  c=mix(c,vec3(.02,.12,.62),.8*box(abs(az),1.45,.2,.25)*box(y,0.,.7,.3));
  c=mix(c,vec3(1.12),box(y,.84,.12,.06));
  c=mix(c,vec3(1.15),box(az,-2.2,.09,.03)*box(y,.1,.75,.1));
  c=mix(c,vec3(1.1),box(az,2.35,.06,.03)*box(y,.1,.7,.1));
  return c;
}
vec3 sky(vec3 c){float l=dot(clamp(c,0.,1.),vec3(.25,.5,.25));float t=smoothstep(.2,1.,l);
  vec3 a=mix(vec3(.25,.63,.94),vec3(.45,.78,1.),smoothstep(0.,.3,t));a=mix(a,vec3(.74,.905,1.),smoothstep(.25,.68,t));return mix(a,vec3(.985,.997,1.),smoothstep(.62,1.,t));}
vec3 film(float c,float th){return .5+.5*cos(6.2832*(th*c*vec3(1.,1.23,1.5)+vec3(.0,.08,.2)));}
vec4 shade(vec2 uv){
  vec3 ro=vec3(0.,0.,5.2), rd=normalize(vec3(uv,-3.75));
  mat2 a=rot(.12+P.y*.28+.05*sin(T*.4)), b=rot(-.06+P.x*.5+.26*sin(T*.33));
  ro.yz*=a;rd.yz*=a;ro.xz*=b;rd.xz*=b;
  float t=3.,d=1.,mn=9.;
  for(int i=0;i<64;i++){d=sd(ro+rd*t);mn=min(mn,d/t);if(d<.0012||t>7.5)break;t+=d*.9;}
  if(d>.01){float e=(1.-smoothstep(0.,E,mn))*.85;return vec4(vec3(.42,.74,.96)*e,e);}
  vec3 p=ro+rd*t,n=nor(p);
  float cs=max(0.,-dot(rd,n)),fr=.04+.96*pow(1.-cs,4.);
  vec3 refl=env(reflect(rd,n));
  vec3 q=refract(rd,n,1./1.38);float s=.06;
  for(int i=0;i<34;i++){float h=-sd(p+q*s);if(h<.002)break;s+=max(h*.95,.006);}
  vec3 p2=p+q*s,n2=-nor(p2);vec3 tr;
  for(int k=0;k<3;k++){float ior=1.30+.05*float(k);vec3 o=refract(q,n2,ior);if(dot(o,o)<.01)o=reflect(q,n2);vec3 e=env(o);if(k==0)tr.r=e.r;else if(k==1)tr.g=e.g;else tr.b=e.b;}
  float th=1.25+.5*p.y+.35*sin(p.x*2.+T*.3);
  vec3 f=film(cs,th);
  vec3 c=tr*exp(-s*vec3(.34,.12,.0))*(1.-fr)+refl*fr;
  c+=.16*(refl-.55)*(1.-cs);
  c=mix(c,vec3(.03,.22,.86),.55*smoothstep(.62,.95,1.-cs)*(1.-smoothstep(.95,1.,1.-cs)));
  c+=(f-.5)*pow(1.-cs,1.8)*.30*vec3(.7,.6,.35);
  c+=vec3(1.)*pow(max(dot(reflect(rd,n),normalize(vec3(-.45,.75,.6))),0.),60.)*.7;
  c=mix(sky(c),clamp(c+.25,0.,1.),.06);
  return vec4(c,1.);
}
`;

const DARK = `vec3 env(vec3 d){
  float az=atan(d.x,-d.z), y=d.y;
  vec3 c=vec3(.006,.007,.012);
  c+=vec3(1.,1.02,1.08)*1.9*box(y,.86,.1,.05);
  c+=vec3(.04,.24,1.)*3.0*box(az,-1.15,.34,.3)*box(y,.05,.75,.3);
  c+=vec3(1.,.24,.05)*2.2*box(az,1.25,.26,.24)*box(y,-.1,.6,.35);
  c+=vec3(1.,1.,1.)*2.2*box(az,-2.2,.07,.03)*box(y,.1,.75,.1);
  c+=vec3(.9,.95,1.)*1.7*box(az,2.35,.05,.03)*box(y,.1,.7,.1);
  float w=y*2.6+az*.9+.5*sin(az*2.6);
  vec3 band=vec3(.16,.08,1.)*1.2*pow(.5+.5*sin(w*2.1+.3),5.)+vec3(.0,.42,1.)*1.5*pow(.5+.5*sin(w*2.1+2.2),7.)+vec3(1.,.20,.06)*2.2*pow(.5+.5*sin(w*2.1+4.3),8.)+vec3(.85,.10,.75)*.8*pow(.5+.5*sin(w*2.1+5.4),9.);
  c+=band*box(az,0.,1.05,.5);
  c+=vec3(.5,.1,.5)*.5*box(y,-.85,.2,.2);
  return c;
}
vec3 film(float c,float th){return .5+.5*cos(6.2832*(th*c*vec3(1.,1.23,1.5)+vec3(.0,.08,.2)));}
vec4 shade(vec2 uv){
  vec3 ro=vec3(0.,0.,5.2), rd=normalize(vec3(uv,-3.75));
  mat2 a=rot(.12+P.y*.28+.05*sin(T*.4)), b=rot(-.06+P.x*.5+.26*sin(T*.33));
  ro.yz*=a;rd.yz*=a;ro.xz*=b;rd.xz*=b;
  float t=3.,d=1.,mn=9.;
  for(int i=0;i<64;i++){d=sd(ro+rd*t);mn=min(mn,d/t);if(d<.0012||t>7.5)break;t+=d*.9;}
  if(d>.01){float e=(1.-smoothstep(0.,E,mn))*.85;return vec4(vec3(.62,.72,1.)*e,e);}
  vec3 p=ro+rd*t,n=nor(p);
  float cs=max(0.,-dot(rd,n)),fr=.04+.96*pow(1.-cs,4.);
  vec3 refl=env(reflect(rd,n));
  vec3 q=refract(rd,n,1./1.38);float s=.06;
  for(int i=0;i<34;i++){float h=-sd(p+q*s);if(h<.002)break;s+=max(h*.95,.006);}
  vec3 p2=p+q*s,n2=-nor(p2);vec3 tr;
  for(int k=0;k<3;k++){float ior=1.30+.05*float(k);vec3 o=refract(q,n2,ior);if(dot(o,o)<.01)o=reflect(q,n2);vec3 e=env(o);if(k==0)tr.r=e.r;else if(k==1)tr.g=e.g;else tr.b=e.b;}
  float th=1.25+.5*p.y+.35*sin(p.x*2.+T*.3);
  vec3 f=film(cs,th);
  vec3 c=tr*exp(-s*vec3(.28,.24,.12))*(1.-fr)+refl*(fr*1.1+.05)*mix(vec3(1.),f*1.6,.75);
  c+=f*pow(1.-cs,2.6)*.55*vec3(.55,.75,1.1);
  c=c/(1.+c*.42);c=pow(max(c*1.32,0.),vec3(.66));
  return vec4(c,1.);
}
`;

const MAIN = `void main(){
  vec2 px=1./vec2(R.y);vec4 c=vec4(0.);
  c=shade((gl_FragCoord.xy-.5*R)*px*2.);
  gl_FragColor=c;
}
`;

export const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

export const FRAGMENT = {
  light: SHAPE + LIGHT + MAIN,
  dark: SHAPE + DARK + MAIN,
};
