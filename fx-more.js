/* FXLYR extended effect library. Each entry: id, n (name), c (category), a (search aliases), p (params), g (GLSL), optional anim, h (needs history), derive (hidden params). */
window.FXMORE=(function(){
const R=(k,l,min,max,step,v)=>({k,l,t:'r',min,max,step,v});
const S=(k,l,o,v=0)=>({k,l,t:'s',o,v});
const C=(k,l,v)=>({k,l,t:'c',v});
const B=(k,l,v=0)=>({k,l,t:'b',v});
const X=(k,l,v)=>({k,l,t:'x',v});
const H=k=>({k,t:'h',v:0});
const HC=k=>({k,t:'hc',v:'#000000'});
const CX=()=>[R('cx','Center X',0,1,.01,.5),R('cy','Center Y',0,1,.01,.5)];
const SPD=(v=1)=>R('speed','Speed',0,10,.05,v);
const always=()=>true;

const LOOKS={
'Sepia':[[.05,.02,0],[1.05,1,.9],[1.05,.95,.75],.35,1,.1],
'Teal & peach':[[0,.04,.07],[1.05,1,.95],[1.1,1,.9],1.15,1.1,0],
'Icy tones':[[.02,.05,.1],[.95,1,1.1],[.9,1,1.1],.7,1.05,.05],
'Washed green':[[.03,.07,.03],[1,1.08,.98],[.95,1.02,.9],.65,.9,.2],
'Twilight':[[.06,.02,.12],[1,.95,1.1],[1.05,.9,1.1],1,1.05,.05],
'Neon city':[[.04,0,.1],[1.05,.9,1.15],[1.15,.9,1.2],1.4,1.2,0],
'Acid':[[0,.06,0],[.9,1.2,.85],[1.2,1.25,.8],1.8,1.25,0],
'Acid gradient':[[.1,0,.12],[.85,1.2,.9],[1.3,1.1,.7],2,1.3,0],
'Amber print':[[.06,.03,0],[1.1,1,.85],[1.15,1,.7],.9,1.05,.05],
'Bronze':[[.05,.03,.01],[1.05,.98,.85],[1.1,.9,.65],.5,1.2,.05],
'Blue steel':[[.01,.03,.06],[.95,1,1.08],[.85,.95,1.1],.45,1.25,0],
'Pastel dream':[[.12,.1,.14],[1.1,1.05,1.1],[1.05,1,1.05],.7,.8,.15],
'Darkroom red':[[.08,0,0],[1.2,.8,.8],[1.3,.5,.45],1.2,1.2,0],
'Off-white pink':[[.1,.06,.08],[1.1,1.05,1.05],[1.05,.95,1],.6,.85,.2],
'Soft white':[[.12,.12,.13],[1.05,1.05,1.05],[1.1,1.1,1.1],.6,.85,.1],
'Violet haze':[[.08,.02,.12],[1.05,.9,1.15],[1.1,.9,1.2],1.3,1.1,0],
'Y2K blue':[[.02,.04,.12],[.95,1,1.15],[.95,1.05,1.2],1.2,1.1,.05],
'Y2K summer':[[.04,.03,0],[1.1,1.08,.95],[1.15,1.1,.9],1.35,1.05,.05],
'Y2K street':[[.02,.03,.04],[1,1.02,1.05],[1.05,1.05,1],.8,1.3,0],
'Cool night':[[0,.02,.08],[.9,.95,1.1],[.8,.9,1.1],.8,1.1,0],
'Bleach bypass':[[0,0,0],[1,1,1],[1.05,1.05,1.05],.35,1.45,0],
'Cross process':[[0,.03,.1],[1.1,1.05,.85],[1.1,1.15,.8],1.3,1.2,0],
'Matte fade':[[.1,.1,.1],[1,1,1],[.95,.95,.95],.85,.9,.1],
'Golden hour':[[.05,.02,0],[1.1,1.02,.9],[1.2,1.05,.85],1.15,1.05,0],
'Calm':[[.04,.05,.06],[1.02,1.04,1.05],[1,1,1],.75,.9,.08],
'Seventies':[[.06,.04,.02],[1.05,1,.9],[1.05,1,.85],.8,.95,.12],
'Gritty urban':[[.02,.03,.02],[1,1.03,1],[1,1.02,.95],.55,1.35,.03],
'Red lights':[[.1,0,.02],[1.15,.85,.9],[1.3,.6,.65],1.3,1.15,0],
'Grunge green':[[.04,.06,.02],[1,1.08,.9],[.95,1,.8],.5,1.15,.08],
};
const STOCKS={
'Classic color':[[.02,.02,.03],[1,1,1],[1.03,1,.97],1.05,1.08,.03,0,0],
'Warm gold 200':[[.03,.02,0],[1.08,1.02,.92],[1.1,1.03,.85],1.2,1.1,.04,0,0],
'Soft portrait 400':[[.04,.035,.03],[1.04,1.02,1],[1.04,1,.95],.85,.92,.06,0,0],
'Vintage':[[.08,.06,.02],[1.05,1,.88],[1,.95,.8],.7,.95,.12,0,0],
'Instant square':[[.06,.05,.07],[1.05,1.02,.95],[1.05,1,.9],.85,.95,.1,0,0],
'Instant faded':[[.12,.1,.1],[1.08,1.05,.95],[1,.97,.9],.6,.85,.15,0,0],
'Handheld portrait':[[.05,.04,.03],[1.05,1.03,.98],[1.06,1.02,.94],.9,.98,.07,0,0],
'Black & white':[[.02,.02,.02],[1,1,1],[1,1,1],1,1.1,.03,1,0],
'High contrast B&W':[[0,0,0],[1,1,1],[1.05,1.05,1.05],1,1.5,0,1,0],
'Infrared':[[.02,.02,.02],[1,1,1],[1.05,1.05,1.05],1,1.15,.02,1,1],
'Infrared pink':[[.03,0,.03],[1,1,1],[1.05,1,1.05],1.2,1.1,.02,0,2],
'Expired':[[.05,.08,.03],[1,1.1,.9],[1.1,1,.75],.7,.9,.15,0,0],
'Vintage soft focus':[[.07,.05,.04],[1.06,1.02,.95],[1.02,.98,.9],.75,.88,.12,0,0],
};
const lookDerive=tbl=>(v,key)=>{const names=Object.keys(tbl);const t=tbl[names[v[key]|0]]||tbl[names[0]];
 return{lift:t[0],gam:t[1],gain:t[2],sat:t[3],con:t[4],fadeb:t[5],bw:t[6]||0,ir:t[7]||0}};

const L=[
/* ---------------- ADJUST ---------------- */
{id:'exposure',n:'Exposure',c:'Adjust',a:'brightness ev',p:[R('ev','Exposure',-4,4,.01,0),R('off','Offset',-.5,.5,.01,0),R('gam','Gamma',.2,3,.01,1)],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb*pow(2.0,P_ev)+P_off;return vec4(pow(max(c,0.0),vec3(1.0/P_gam)),1.0);}`},
{id:'levels',n:'Levels',c:'Adjust',a:'black point white point',p:[R('ib','Input black',0,1,.005,0),R('iw','Input white',0,1,.005,1),R('gm','Midtones',.1,5,.01,1),R('ob','Output black',0,1,.005,0),R('ow','Output white',0,1,.005,1),S('ch','Channel',['RGB','Red','Green','Blue'])],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 d=clamp((c-P_ib)/max(P_iw-P_ib,0.001),0.0,1.0);d=pow(d,vec3(1.0/P_gm));d=mix(vec3(P_ob),vec3(P_ow),d);
 if(P_ch>0.5&&P_ch<1.5)d=vec3(d.r,c.g,c.b);else if(P_ch>1.5&&P_ch<2.5)d=vec3(c.r,d.g,c.b);else if(P_ch>2.5)d=vec3(c.r,c.g,d.b);return vec4(d,1.0);}`},
{id:'curves',n:'Curves',c:'Adjust',a:'tone curve rgb curve',p:[R('y0','Blacks',-.5,.5,.005,0),R('y1','Shadows',0,.5,.005,.25),R('y2','Midtones',.2,.8,.005,.5),R('y3','Highlights',.5,1,.005,.75),R('y4','Whites',.5,1.5,.005,1),R('rm','Red mids',-.25,.25,.005,0),R('gmid','Green mids',-.25,.25,.005,0),R('bm','Blue mids',-.25,.25,.005,0)],g:`
float crs(float p0,float p1,float p2,float p3,float t){return 0.5*((2.0*p1)+(-p0+p2)*t+(2.0*p0-5.0*p1+4.0*p2-p3)*t*t+(-p0+3.0*p1-3.0*p2+p3)*t*t*t);}
float cv5(float x,float a,float b,float c,float d,float e){x=clamp(x,0.0,1.0)*4.0;float i=min(floor(x),3.0);float t=x-i;
 if(i<0.5)return crs(a-(b-a),a,b,c,t);if(i<1.5)return crs(a,b,c,d,t);if(i<2.5)return crs(b,c,d,e,t);return crs(c,d,e,e+(e-d),t);}
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;
 c=vec3(cv5(c.r,P_y0,P_y1,P_y2,P_y3,P_y4),cv5(c.g,P_y0,P_y1,P_y2,P_y3,P_y4),cv5(c.b,P_y0,P_y1,P_y2,P_y3,P_y4));
 c=vec3(cv5(c.r,0.0,0.25,0.5+P_rm,0.75,1.0),cv5(c.g,0.0,0.25,0.5+P_gmid,0.75,1.0),cv5(c.b,0.0,0.25,0.5+P_bm,0.75,1.0));
 return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'contrast',n:'Contrast',c:'Adjust',p:[R('amt','Amount',0,3,.01,1.3),R('piv','Pivot',0,1,.01,.5),S('mode','Curve',['Linear','S-curve'])],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;if(P_mode<0.5)c=(c-P_piv)*P_amt+P_piv;else{vec3 s=c*c*(3.0-2.0*c);c=mix(c,s,clamp(P_amt-1.0,-1.0,2.0)*1.5);}return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'colorbal',n:'Color balance',c:'Adjust',a:'shadows midtones highlights',p:[C('sh','Shadows','#808080'),C('mid','Midtones','#808080'),C('hi','Highlights','#808080'),R('str','Strength',0,2,.01,1),B('keep','Keep brightness',1)],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float l=luma(c);float ws=1.0-smoothstep(0.0,0.5,l);float wh=smoothstep(0.5,1.0,l);float wm=max(0.0,1.0-ws-wh);
 vec3 o=clamp(c+((P_sh-0.5)*ws+(P_mid-0.5)*wm+(P_hi-0.5)*wh)*P_str,0.0,1.0);if(P_keep>0.5)o*=l/max(luma(o),0.001);return vec4(clamp(o,0.0,1.0),1.0);}`},
{id:'temp',n:'Color temperature',c:'Adjust',a:'white balance warm cool tint',p:[R('t','Temperature',-1,1,.01,.2),R('tint','Tint',-1,1,.01,0)],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb*vec3(1.0+P_t*0.3,1.0-P_tint*0.2,1.0-P_t*0.3);c.rb*=1.0+P_tint*0.1;return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'rgbgain',n:'RGB gain',c:'Adjust',a:'channels',p:[R('r','Red',0,3,.01,1),R('gg','Green',0,3,.01,1),R('b','Blue',0,3,.01,1),R('lift','Lift',-.5,.5,.01,0)],g:`
vec4 fx(vec2 uv){return vec4(clamp(T(uv).rgb*vec3(P_r,P_gg,P_b)+P_lift,0.0,1.0),1.0);}`},
{id:'mono',n:'Monochrome',c:'Adjust',a:'black and white grayscale bw',p:[S('mode','Source',['Luminance','Average','Red channel','Green channel','Blue channel','Custom mix']),R('rw','Red mix',-1,2,.01,.3),R('gw','Green mix',-1,2,.01,.59),R('bw','Blue mix',-1,2,.01,.11),R('con','Contrast',0,3,.01,1),C('tint','Tint','#ffffff')],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float l=luma(c);if(P_mode>0.5&&P_mode<1.5)l=(c.r+c.g+c.b)/3.0;else if(P_mode<2.5&&P_mode>1.5)l=c.r;else if(P_mode<3.5&&P_mode>2.5)l=c.g;else if(P_mode<4.5&&P_mode>3.5)l=c.b;else if(P_mode>4.5)l=dot(c,vec3(P_rw,P_gw,P_bw));
 l=clamp((l-0.5)*P_con+0.5,0.0,1.0);return vec4(l*P_tint,1.0);}`},
{id:'huesat',n:'Hue/saturation',c:'Adjust',a:'colorize lightness',p:[R('hue','Hue',-180,180,1,0),R('sat','Saturation',0,3,.01,1),R('light','Lightness',-1,1,.01,0),B('colorize','Colorize'),R('chue','Colorize hue',0,360,1,20),R('csat','Colorize saturation',0,1,.01,.5)],g:`
vec4 fx(vec2 uv){vec3 h=rgb2hsv(T(uv).rgb);if(P_colorize>0.5){h.x=P_chue/360.0;h.y=P_csat;}else{h.x=fract(h.x+P_hue/360.0);h.y*=P_sat;}
 vec3 c=hsv2rgb(vec3(h.x,clamp(h.y,0.0,1.0),h.z));c=P_light>0.0?mix(c,vec3(1.0),P_light):c*(1.0+P_light);return vec4(c,1.0);}`},
{id:'huecurves',n:'Hue curves',c:'Adjust',a:'selective color hue vs',p:[R('target','Target hue',0,360,1,200),R('range','Range',5,180,1,40),R('shift','Hue shift',-180,180,1,0),R('sat','Saturation',0,3,.01,1),R('light','Lightness',-1,1,.01,0)],g:`
vec4 fx(vec2 uv){vec3 h=rgb2hsv(T(uv).rgb);float d=abs(fract(h.x-P_target/360.0+0.5)-0.5)*360.0;float w=(1.0-smoothstep(P_range*0.5,P_range,d))*smoothstep(0.0,0.12,h.y);
 h.x=fract(h.x+P_shift/360.0*w);h.y=clamp(h.y*mix(1.0,P_sat,w),0.0,1.0);vec3 c=hsv2rgb(h)*(1.0+P_light*w);return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'cmatrix',n:'Color matrix',c:'Adjust',a:'channel mixer swap',p:[R('rr','Red ← R',-2,2,.01,1),R('rg','Red ← G',-2,2,.01,0),R('rb','Red ← B',-2,2,.01,0),R('gr','Green ← R',-2,2,.01,0),R('gg','Green ← G',-2,2,.01,1),R('gb','Green ← B',-2,2,.01,0),R('br','Blue ← R',-2,2,.01,0),R('bg','Blue ← G',-2,2,.01,0),R('bb','Blue ← B',-2,2,.01,1)],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;return vec4(clamp(vec3(dot(c,vec3(P_rr,P_rg,P_rb)),dot(c,vec3(P_gr,P_gg,P_gb)),dot(c,vec3(P_br,P_bg,P_bb))),0.0,1.0),1.0);}`},
{id:'grading',n:'Color grading',c:'Adjust',a:'lift gamma gain wheels',p:[C('lift','Lift (shadows)','#7a8296'),C('gam','Gamma (mids)','#808080'),C('gain','Gain (highlights)','#8c8274'),R('str','Strength',0,2,.01,1),R('sat','Saturation',0,2,.01,1)],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 Lf=(P_lift-0.5)*0.6*P_str;vec3 G=1.0+(P_gain-0.5)*1.2*P_str;vec3 Gm=1.0+(P_gam-0.5)*1.2*P_str;
 c=c*G+Lf*(1.0-c);c=pow(max(c,0.0),1.0/max(Gm,vec3(0.1)));c=mix(vec3(luma(c)),c,P_sat);return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'tonal',n:'Tonal compression',c:'Adjust',a:'tone map hdr',p:[R('amt','Amount',0,1,.01,.6),S('mode','Method',['Filmic','Reinhard','Flatten']),R('exp','Exposure',-2,2,.01,0)],g:`
vec4 fx(vec2 uv){vec3 o=T(uv).rgb;vec3 c=o*pow(2.0,P_exp);vec3 m;
 if(P_mode<0.5)m=clamp((c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14),0.0,1.0);
 else if(P_mode<1.5)m=c*(1.0+c/4.0)/(1.0+c);else m=0.5+(c-0.5)*0.55+0.08*sin((c-0.5)*3.1416);
 return vec4(mix(clamp(c,0.0,1.0),m,P_amt),1.0);}`},
{id:'sharpen',n:'Blur / sharp',c:'Adjust',a:'sharpen unsharp mask',p:[R('amt','Sharpen (− blurs)',-1,5,.01,1),R('rad','Radius',.5,8,.1,1)],g:`
vec4 fx(vec2 uv){vec2 e=P_rad*PX/u_res;vec3 c=T(uv).rgb;vec3 b=(T(uv+vec2(e.x,0.0)).rgb+T(uv-vec2(e.x,0.0)).rgb+T(uv+vec2(0.0,e.y)).rgb+T(uv-vec2(0.0,e.y)).rgb+T(uv+e).rgb+T(uv-e).rgb+T(uv+vec2(e.x,-e.y)).rgb+T(uv+vec2(-e.x,e.y)).rgb)/8.0;
 return vec4(clamp(c+(c-b)*P_amt,0.0,1.0),1.0);}`},
{id:'transform',n:'Transform',c:'Adjust',a:'scale rotate move flip tile',p:[R('sc','Scale',.1,4,.01,1),R('rot','Rotate',-180,180,1,0),R('tx','Move X',-1,1,.005,0),R('ty','Move Y',-1,1,.005,0),B('fx','Flip horizontal'),B('fy','Flip vertical'),S('tile','Edges',['Clamp','Repeat','Mirror','Black'])],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 p=(uv-0.5-vec2(P_tx,P_ty)*0.5)*asp;p=rot(radians(P_rot))*p/P_sc;p=p/asp+0.5;
 if(P_fx>0.5)p.x=1.0-p.x;if(P_fy>0.5)p.y=1.0-p.y;
 if(P_tile>0.5&&P_tile<1.5)p=fract(p);else if(P_tile>1.5&&P_tile<2.5)p=1.0-abs(mod(p,2.0)-1.0);
 else if(P_tile>2.5&&(p.x<0.0||p.y<0.0||p.x>1.0||p.y>1.0))return vec4(0.0,0.0,0.0,1.0);return T(p);}`},
{id:'perspective',n:'Perspective',c:'Adjust',a:'tilt 3d plane',p:[R('tx','Tilt left/right',-1,1,.01,.3),R('ty','Tilt up/down',-1,1,.01,.2),R('fov','Lens',.3,3,.01,1.2),R('zoom','Zoom',.3,3,.01,1),C('bg','Background','#101010')],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec3 d=vec3((uv-0.5)*asp,P_fov);d.yz=rot(P_ty*1.1)*d.yz;d.xz=rot(P_tx*1.1)*d.xz;
 if(d.z<=0.001)return vec4(P_bg,1.0);vec2 q=d.xy/d.z*P_fov/P_zoom;vec2 u=q/asp+0.5;if(u.x<0.0||u.y<0.0||u.x>1.0||u.y>1.0)return vec4(P_bg,1.0);return T(u);}`},
/* ---------------- COLOR ---------------- */
{id:'duotone',n:'Duotone',c:'Color',a:'two color',p:[C('dark','Dark','#1d1a4f'),C('light','Light','#ffb27a'),R('con','Contrast',.3,3,.01,1.1),R('mid','Balance',-.5,.5,.01,0)],g:`
vec4 fx(vec2 uv){float l=clamp((luma(T(uv).rgb)-0.5+P_mid)*P_con+0.5,0.0,1.0);return vec4(mix(P_dark,P_light,l),1.0);}`},
{id:'sepia',n:'Sepia',c:'Color',a:'brown old photo',p:[R('amt','Amount',0,1,.01,1),R('warm','Warmth',0,1,.01,.5),R('fade','Fade',0,1,.01,.2)],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 s=vec3(dot(c,vec3(0.393,0.769,0.189)),dot(c,vec3(0.349,0.686,0.168)),dot(c,vec3(0.272,0.534,0.131)));
 s=mix(vec3(luma(s)),s,0.4+P_warm);s=s*(1.0-P_fade*0.3)+P_fade*0.12;return vec4(clamp(mix(c,s,P_amt),0.0,1.0),1.0);}`},
{id:'cyanotype',n:'Cyanotype',c:'Color',a:'blueprint sun print',p:[R('depth','Depth',.3,3,.01,1.1),C('ink','Prussian blue','#0b3a8c'),C('paper','Paper','#f2efe6'),R('grain','Texture',0,1,.01,.4),R('edge','Brush edges',0,1,.01,.3)],g:`
vec4 fx(vec2 uv){float l=pow(luma(T(uv).rgb),P_depth);float n=fbm(uv*u_res/(5.0*PX));l=clamp(l+(n-0.5)*P_grain*0.35,0.0,1.0);
 vec2 p=abs(uv-0.5)*2.0;float e=smoothstep(1.0-P_edge*0.25-fbm(uv*30.0)*P_edge*0.2,1.0,max(p.x,p.y));
 return vec4(mix(mix(P_ink,P_paper,l),P_paper,e),1.0);}`},
{id:'solarize',n:'Solarized print',c:'Color',a:'solarise sabattier',p:[R('thr','Threshold',0,1,.01,.5),S('mode','Style',['Classic','Color print','Inverted'])],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 s=step(P_thr,c);vec3 o;
 if(P_mode<0.5)o=mix(c,1.0-c,s);else if(P_mode<1.5){o=mix(c,1.0-c,s);o=clamp((o-0.25)*2.0,0.0,1.0);o=mix(vec3(luma(o)),o,1.6);}else o=mix(1.0-c,c,s);
 return vec4(clamp(o,0.0,1.0),1.0);}`},
{id:'thermal',n:'Thermal',c:'Color',a:'thermal camera thermal scan heat map',p:[S('pal','Palette',['Iron','Rainbow','White hot','Black hot','Night vision']),R('blur','Softness',0,20,.1,3),R('con','Contrast',.3,3,.01,1.2),R('scan','Scan lines',0,1,.01,0),B('hud','Camera overlay'),SPD(1)],anim:v=>v.scan>0,g:`
vec3 thp(float t,float m){t=clamp(t,0.0,1.0);
 if(m<0.5){vec3 a=mix(vec3(0.0,0.0,0.05),vec3(0.35,0.0,0.6),smoothstep(0.0,0.3,t));a=mix(a,vec3(0.9,0.1,0.2),smoothstep(0.25,0.55,t));a=mix(a,vec3(1.0,0.6,0.0),smoothstep(0.5,0.8,t));return mix(a,vec3(1.0,1.0,0.85),smoothstep(0.8,1.0,t));}
 if(m<1.5)return hsv2rgb(vec3(0.72-0.72*t,1.0,0.3+0.7*smoothstep(0.0,0.2,t)));if(m<2.5)return vec3(t);if(m<3.5)return vec3(1.0-t);return vec3(0.05,0.3,0.05)+vec3(0.2,1.0,0.3)*t;}
vec4 fx(vec2 uv){float l=clamp((luma(blurAt(uv,P_blur*PX))-0.5)*P_con+0.5,0.0,1.0);vec3 c=thp(l,P_pal);
 if(P_scan>0.0){float y=fract(u_time*P_speed*0.15);c*=1.0-P_scan*0.35*step(0.5,fract(uv.y*u_res.y/(3.0*PX)));c+=P_scan*0.25*(1.0-smoothstep(0.0,0.02,abs(uv.y-y)));}
 if(P_hud>0.5){vec2 p=(uv-0.5)*u_res;float w=1.5*PX;float cr=step(abs(p.x),w)*step(abs(p.y),30.0*PX)+step(abs(p.y),w)*step(abs(p.x),30.0*PX);
  float bar=step(0.94,uv.x)*step(uv.x,0.96)*step(0.2,uv.y)*step(uv.y,0.8);c=mix(c,vec3(1.0),clamp(cr,0.0,1.0));if(bar>0.5)c=thp((uv.y-0.2)/0.6,P_pal);}
 return vec4(c,1.0);}`},
{id:'pastel',n:'Pastel',c:'Color',a:'soft candy',p:[R('light','Lightness',0,1,.01,.45),R('sat','Saturation',0,1.5,.01,.6),R('soft','Softness',0,1,.01,.4)],g:`
vec4 fx(vec2 uv){vec3 c=mix(T(uv).rgb,blurAt(uv,6.0*PX),P_soft*0.6);c=mix(vec3(luma(c)),c,P_sat);c=mix(c,vec3(1.0),P_light*0.55);c=mix(c,c*vec3(1.02,0.97,1.04),0.5);return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'looks',n:'Looks',c:'Color',a:'grade preset lut teal peach icy washed green twilight cyberpunk acid amber bronze blue steel pastel red lights off-white y2k blue y2k summer y2k street cool bleach cross process matte golden tranquil 70s grunge',p:[S('look','Look',Object.keys(LOOKS),1),R('amt','Strength',0,1,.01,1),R('grain','Grain',0,1,.01,0),HC('lift'),HC('gam'),HC('gain'),H('sat'),H('con'),H('fadeb')],derive:v=>lookDerive(LOOKS)(v,'look'),anim:v=>v.grain>0,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 o=grade(c,P_lift,P_gam,P_gain,P_sat,P_con,P_fadeb);
 o+=(hash(floor(uv*u_res/max(1.0,1.2*PX))+floor(u_time*24.0))-0.5)*P_grain*0.25;return vec4(clamp(mix(c,o,P_amt),0.0,1.0),1.0);}`},
/* ---------------- FILM ---------------- */
{id:'film',n:'Film stock',c:'Film',a:'classic film vintage film instant film infrared film black and white film bw kodak gold portra polaroid expired soft focus',p:[S('stock','Stock',Object.keys(STOCKS)),R('amt','Strength',0,1,.01,1),R('grain','Grain',0,1,.01,.35),R('hal','Halation',0,1,.01,.25),R('vig','Vignette',0,1,.01,.3),R('fade','Extra fade',0,1,.01,0),R('soft','Soft focus',0,1,.01,0),HC('lift'),HC('gam'),HC('gain'),H('sat'),H('con'),H('fadeb')],
 derive:v=>{const d=lookDerive(STOCKS)(v,'stock');return d},anim:v=>v.grain>0,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 o=c;vec3 bl=blurAt(uv,(10.0+P_soft*10.0)*PX);
 o=mix(o,max(o,bl),P_soft*0.7);
 o=grade(o,P_lift,P_gam,P_gain,P_sat,P_con,P_fadeb+P_fade*0.3);
 o+=max(bl-0.6,0.0)*vec3(1.0,0.35,0.15)*P_hal*2.0;
 vec2 p=uv-0.5;o*=1.0-P_vig*smoothstep(0.3,0.85,length(p*vec2(u_res.x/u_res.y,1.0)*1.1));
 float g=hash(floor(uv*u_res/max(1.0,1.4*PX))+floor(u_time*24.0)*7.0);o+=(g-0.5)*P_grain*0.28*(1.0-abs(luma(o)-0.5));
 return vec4(clamp(mix(c,o,P_amt),0.0,1.0),1.0);}`},
{id:'filmgrain',n:'Film grain',c:'Film',a:'grain noise',p:[R('amt','Amount',0,1,.01,.35),R('size','Size',.5,6,.1,1.4),S('resp','Response',['Even','Shadows','Midtones']),B('color','Color grain'),B('live','Animated',1)],anim:v=>v.live>.5,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec2 p=uv*u_res/max(1.0,P_size*PX);float t=P_live>0.5?floor(u_time*24.0):0.0;
 float n=(vnoise(p+t*17.1)+vnoise(p*1.7+t*9.3)-1.0);vec3 g=P_color>0.5?vec3(n,vnoise(p+3.3+t)-0.5,vnoise(p+7.7+t)-0.5):vec3(n);
 float l=luma(c);float w=P_resp<0.5?1.0:P_resp<1.5?1.0-l:1.0-abs(l-0.5)*2.0;return vec4(clamp(c+g*P_amt*0.5*(0.3+w),0.0,1.0),1.0);}`},
{id:'halation',n:'Halation',c:'Film',a:'red glow highlights',p:[R('thr','Threshold',0,1,.01,.6),R('rad','Radius',2,60,.5,16),R('str','Strength',0,3,.01,1),C('col','Color','#ff4a1c')],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 a=vec3(0.0);for(int i=0;i<32;i++){float f=float(i);float r=sqrt((f+0.5)/32.0);float an=f*2.39996;vec3 s=T(uv+vec2(cos(an),sin(an))*r*P_rad*PX/u_res*2.0).rgb;a+=s*smoothstep(P_thr,P_thr+0.2,luma(s));}
 return vec4(clamp(c+a/32.0*P_col*P_str*2.0,0.0,1.0),1.0);}`},
{id:'softfocus',n:'Soft focus',c:'Film',a:'vintage soft focus diffusion dreamy',p:[R('amt','Diffusion',0,1,.01,.5),R('rad','Radius',2,40,.5,12),R('glow','Glow',0,1,.01,.35)],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 b=blurAt(uv,P_rad*PX);vec3 o=mix(c,max(c,b),P_amt);o+=b*smoothstep(0.5,1.0,luma(b))*P_glow*0.6;return vec4(clamp(o,0.0,1.0),1.0);}`},
/* ---------------- GLITCH ---------------- */
{id:'jpeg',n:'JPEG',c:'Glitch',a:'jpeg compression damaged jpeg jpeg glitch artifacts blocks',p:[R('q','Quality',0,1,.01,.25),S('mode','Mode',['Compression','Damaged','Glitch']),R('dmg','Damage',0,1,.01,.35),R('blk','Block size',4,32,1,8),SPD(0)],anim:v=>v.speed>0&&v.mode>0,g:`
vec4 fx(vec2 uv){float bs=P_blk*PX;vec2 px=uv*u_res;float t=floor(u_time*P_speed*3.0)+u_seed;vec2 cell=floor(px/bs);
 if(P_mode>0.5){float r=hash(cell+t);
  if(P_mode<1.5){float row=floor(px.y/bs);float br=step(1.0-P_dmg*0.15,hash(vec2(row,t)));
   if(r>1.0-P_dmg*0.25||br>0.5){vec2 o=floor((vec2(hash(cell+t+1.1),hash(cell+t+2.2))-0.5)*8.0)*bs;px+=o+vec2(br*hash(vec2(row,t+3.0))*u_res.x*0.3,0.0);}}
  else{float band=floor(px.y/(bs*4.0));if(hash(vec2(band,t))>1.0-P_dmg*0.5){px.x+=(hash(vec2(band,t+5.0))-0.5)*u_res.x*0.25;cell=floor(px/bs);}}}
 vec2 c0=(floor(px/bs)+0.5)*bs;vec2 cu=c0/u_res;vec3 avg=(T(cu).rgb*2.0+T(cu+vec2(bs*0.25,bs*0.25)/u_res).rgb+T(cu-vec2(bs*0.25,bs*0.25)/u_res).rgb)/4.0;
 vec2 f=(px-c0)/bs;vec3 gx=(T(cu+vec2(bs*0.3,0.0)/u_res).rgb-T(cu-vec2(bs*0.3,0.0)/u_res).rgb);vec3 gy=(T(cu+vec2(0.0,bs*0.3)/u_res).rgb-T(cu-vec2(0.0,bs*0.3)/u_res).rgb);
 vec3 low=avg+gx*f.x*1.6+gy*f.y*1.6;vec3 orig=T(px/u_res).rgb;
 vec3 y=mix(vec3(luma(low)),vec3(luma(orig)),P_q);vec2 cc=(floor(px/(bs*2.0))+0.5)*bs*2.0/u_res;vec3 ch=T(cc).rgb-luma(T(cc).rgb);
 float lv=mix(4.0,40.0,P_q);vec3 o=floor((y+ch)*lv+0.5)/lv;
 if(P_mode>1.5){float band=floor(px.y/(bs*4.0));if(hash(vec2(band,t+9.0))>1.0-P_dmg*0.4)o=o.brg*1.2;}
 if(P_mode>0.5&&P_mode<1.5&&hash(cell+t+4.4)>1.0-P_dmg*0.05)o=vec3(hash(cell),0.9,hash(cell+1.0));
 return vec4(clamp(o,0.0,1.0),1.0);}`},
{id:'pixelsort',n:'Pixel sort',c:'Glitch',a:'sorting streaks',p:[R('lo','Threshold low',0,1,.01,.35),R('hi','Threshold high',0,1,.01,1),R('len','Max length',.01,1,.01,.4),S('dir','Direction',['Down','Up','Right','Left']),B('rev','Reverse order')],g:`
vec4 fx(vec2 uv){vec2 d=P_dir<0.5?vec2(0.0,-1.0):P_dir<1.5?vec2(0.0,1.0):P_dir<2.5?vec2(1.0,0.0):vec2(-1.0,0.0);vec2 st=d*P_len*0.6/48.0;
 vec4 c=T(uv);float l=luma(c.rgb);if(l<P_lo||l>P_hi)return c;
 float nb=0.0,nf=0.0;vec3 mn=c.rgb,mx=c.rgb;float lmn=l,lmx=l;bool gb=true,gf=true;
 for(int i=1;i<48;i++){float fi=float(i);
  if(gb){vec3 s=T(uv-st*fi).rgb;float ls=luma(s);if(ls<P_lo||ls>P_hi||uv.x-st.x*fi<0.0||uv.y-st.y*fi<0.0||uv.x-st.x*fi>1.0||uv.y-st.y*fi>1.0)gb=false;else{nb+=1.0;if(ls<lmn){lmn=ls;mn=s;}if(ls>lmx){lmx=ls;mx=s;}}}
  if(gf){vec3 s=T(uv+st*fi).rgb;float ls=luma(s);if(ls<P_lo||ls>P_hi||uv.x+st.x*fi<0.0||uv.y+st.y*fi<0.0||uv.x+st.x*fi>1.0||uv.y+st.y*fi>1.0)gf=false;else{nf+=1.0;if(ls<lmn){lmn=ls;mn=s;}if(ls>lmx){lmx=ls;mx=s;}}}}
 float r=nb/(nb+nf+1.0);if(P_rev>0.5)r=1.0-r;return vec4(mix(mn,mx,smoothstep(0.0,1.0,r)),1.0);}`},
{id:'scatter',n:'Scatter',c:'Glitch',a:'jitter noise displacement',p:[R('amt','Amount',0,150,.5,20),S('mode','Mode',['Random','Horizontal','Vertical','Noise flow']),SPD(0)],anim:v=>v.speed>0,g:`
vec4 fx(vec2 uv){float t=floor(u_time*P_speed*10.0)+u_seed;vec2 pp=floor(uv*u_res);vec2 o=vec2(hash(pp+t),hash(pp+t+3.1))-0.5;
 if(P_mode>0.5&&P_mode<1.5)o.y=0.0;else if(P_mode>1.5&&P_mode<2.5)o.x=0.0;else if(P_mode>2.5){float a=fbm(uv*6.0+t*0.1)*12.0;o=vec2(cos(a),sin(a))*hash(pp+t)*0.6;}
 return T(uv+o*P_amt*PX/u_res*2.0);}`},
{id:'tileshift',n:'Tile shift',c:'Glitch',a:'tiles blocks shuffle',p:[R('tiles','Tiles',2,60,1,10),R('amt','Amount',0,1,.01,.35),S('mode','Mode',['Offset','Rotate','Zoom','Swap']),SPD(0)],anim:v=>v.speed>0,g:`
vec4 fx(vec2 uv){float asp=u_res.x/u_res.y;vec2 n=vec2(P_tiles*asp,P_tiles);vec2 cell=floor(uv*n);vec2 f=fract(uv*n);float t=floor(u_time*P_speed*2.0)+u_seed;float h=hash(cell+t);
 if(h>P_amt)return T(uv);
 if(P_mode<0.5)return T(uv+(vec2(hash(cell+t+1.0),hash(cell+t+2.0))-0.5)*0.6/n);
 if(P_mode<1.5){float k=floor(hash(cell+t+3.0)*3.0)+1.0;vec2 q=rot(k*1.5708)*(f-0.5)+0.5;return T((cell+q)/n);}
 if(P_mode<2.5)return T((cell+0.5+(f-0.5)/(1.0+hash(cell+t+4.0)*2.0))/n);
 vec2 oc=floor(vec2(hash(cell+t+5.0),hash(cell+t+6.0))*n);return T((oc+f)/n);}`},
{id:'gridsplit',n:'Grid split',c:'Glitch',a:'grid panels',p:[R('cols','Columns',1,10,1,3),R('rows','Rows',1,10,1,2),S('mode','Mode',['Offset','Zoom','Mirror','Shuffle']),R('amt','Amount',0,1,.01,.4),R('gap','Gap',0,30,.5,3),C('gc','Gap color','#0d0d0d'),SPD(0)],anim:v=>v.speed>0,g:`
vec4 fx(vec2 uv){vec2 n=vec2(P_cols,P_rows);vec2 cell=floor(uv*n);vec2 f=fract(uv*n);float t=floor(u_time*P_speed)+u_seed;float h=hash(cell+t);
 vec2 gp=P_gap*PX*n/u_res;if(f.x<gp.x*0.5||f.y<gp.y*0.5||f.x>1.0-gp.x*0.5||f.y>1.0-gp.y*0.5)return vec4(P_gc,1.0);vec2 u;
 if(P_mode<0.5)u=uv+(vec2(h,hash(cell+t+1.0))-0.5)*P_amt*0.3;
 else if(P_mode<1.5)u=(cell+0.5+(f-0.5)/(1.0+h*P_amt*2.0))/n;
 else if(P_mode<2.5){vec2 g=f;if(mod(cell.x,2.0)>0.5)g.x=1.0-g.x;if(mod(cell.y,2.0)>0.5)g.y=1.0-g.y;u=(cell+g)/n;}
 else u=(floor(vec2(hash(cell+t+3.0),hash(cell+t+4.0))*n)+f)/n;
 return T(u);}`},
{id:'squeegee',n:'Squeegee smear',c:'Glitch',a:'richter glitch drag paint',p:[R('amt','Drag',0,1,.01,.5),S('dir','Direction',['Vertical','Horizontal']),R('bands','Bands',1,24,1,6),R('smear','Streaks',0,1,.01,.6)],g:`
vec4 fx(vec2 uv){vec2 u=P_dir<0.5?uv:uv.yx;float b=floor(u.x*P_bands+vnoise(vec2(u.y*2.0,1.0))*0.6);float s=(hash(vec2(b,u_seed))-0.5)*P_amt;
 float str=vnoise(vec2(u.x*u_res.x/(3.0*PX),b*7.0))-0.5;vec2 q=vec2(u.x+str*0.01*P_smear,u.y+s+str*0.06*P_smear);
 vec3 c=vec3(0.0);for(int i=0;i<6;i++)c+=T(P_dir<0.5?q+vec2(0.0,float(i)*0.006*P_smear):(q+vec2(0.0,float(i)*0.006*P_smear)).yx).rgb;
 return vec4(c/6.0,1.0);}`},
{id:'glitchblur',n:'Glitch blur',c:'Glitch',a:'smear streak rows',p:[R('amt','Amount',0,1,.01,.5),R('blur','Blur length',0,200,1,60),R('rows','Rows',2,80,1,20),SPD(1)],anim:v=>v.speed>0,g:`
vec4 fx(vec2 uv){float t=floor(u_time*P_speed*4.0)+u_seed;float row=floor(uv.y*P_rows);float h=hash(vec2(row,t));
 if(h>P_amt)return T(uv);float len=hash(vec2(row,t+1.0))*P_blur*PX/u_res.x;float sh=(hash(vec2(row,t+2.0))-0.5)*0.1*P_amt;
 vec3 c=vec3(0.0);for(int i=0;i<20;i++)c+=T(vec2(uv.x+sh+len*(float(i)/19.0),uv.y)).rgb;c/=20.0;if(hash(vec2(row,t+3.0))>0.7)c=c.gbr;return vec4(c,1.0);}`},
{id:'badsignal',n:'Bad signal',c:'Glitch',a:'signal loss reception broadcast',p:[R('loss','Signal loss',0,1,.01,.4),R('roll','Vertical roll',0,1,.01,.15),R('snow','Snow',0,1,.01,.35),R('tear','Sync tear',0,1,.01,.4),SPD(1)],anim:always,g:`
vec4 fx(vec2 uv){float t=u_time*P_speed+u_seed;vec2 u=uv;u.y=fract(u.y+P_roll*t*0.25+step(0.97,hash(vec2(floor(t*3.0),2.0)))*P_roll*0.3);
 float row=floor(u.y*u_res.y/(2.0*PX));u.x+=sin(u.y*20.0+t*5.0)*0.01*P_tear+(hash(vec2(row,floor(t*20.0)))-0.5)*0.02*P_tear*step(0.8,vnoise(vec2(u.y*8.0,t*2.0)));
 vec3 c=vec3(T(u+vec2(0.004*P_loss,0.0)).r,T(u).g,T(u-vec2(0.004*P_loss,0.0)).b);float sn=hash(uv*u_res+fract(t)*137.0);
 float drop=smoothstep(0.55,0.8,vnoise(vec2(u.y*6.0,t*1.5)))*P_loss;c=mix(c,vec3(sn),clamp(P_snow*0.35+drop,0.0,1.0));c*=0.85+0.15*sin(uv.y*u_res.y*0.5);return vec4(c,1.0);}`},
{id:'ntsc',n:'NTSC',c:'Glitch',a:'composite video artifacts dot crawl color bleed',p:[R('bleed','Chroma bleed',0,1,.01,.5),R('crawl','Dot crawl',0,1,.01,.35),R('ring','Ringing',0,1,.01,.3),R('sat','Saturation',0,2,.01,1.15),SPD(1)],anim:v=>v.crawl>0&&v.speed>0,g:`
vec3 toY(vec3 c){return vec3(dot(c,vec3(0.299,0.587,0.114)),dot(c,vec3(0.596,-0.274,-0.322)),dot(c,vec3(0.211,-0.523,0.312)));}
vec3 toR(vec3 y){return vec3(y.x+0.956*y.y+0.621*y.z,y.x-0.272*y.y-0.647*y.z,y.x-1.106*y.y+1.703*y.z);}
vec4 fx(vec2 uv){vec3 c=toY(T(uv).rgb);vec2 iq=vec2(0.0);float w=P_bleed*14.0*PX/u_res.x;for(int i=0;i<10;i++){vec3 s=toY(T(uv+vec2(w*(float(i)/9.0-0.3),0.0)).rgb);iq+=s.yz;}iq/=10.0;
 float yl=toY(T(uv-vec2(2.0*PX/u_res.x,0.0)).rgb).x;float y=c.x+(c.x-yl)*P_ring*1.5;
 float ph=(uv.x*u_res.x+uv.y*u_res.y)/max(PX,1.0)*1.5708+u_time*P_speed*6.0;y+=sin(ph)*length(iq)*P_crawl*0.6;
 return vec4(clamp(toR(vec3(y,iq*P_sat)),0.0,1.0),1.0);}`},
{id:'oldtape',n:'Old tape',c:'Glitch',a:'vhs worn cassette dropout head switching',p:[R('wear','Wear',0,1,.01,.5),R('drop','Dropouts',0,1,.01,.35),R('head','Head switching',0,1,.01,.6),R('desat','Fade',0,1,.01,.35),SPD(1)],anim:always,g:`
vec4 fx(vec2 uv){float t=u_time*P_speed+u_seed;vec2 u=uv;u.x+=(vnoise(vec2(u.y*10.0,t*4.0))-0.5)*0.006*P_wear;
 float hb=1.0-smoothstep(0.0,0.06,u.y);u.x+=hb*P_head*(0.04+0.03*sin(u.y*200.0+t*30.0));
 vec3 c=T(u).rgb;c=mix(c,vec3(luma(c)),P_desat*0.6);c=c*(1.0-P_desat*0.15)+P_desat*0.05;
 float row=floor(uv.y*u_res.y/(1.5*PX));float d=step(1.0-P_drop*0.02,hash(vec2(row,floor(t*25.0))))*step(hash(vec2(row,floor(t*25.0)+1.0)),uv.x)*step(uv.x,hash(vec2(row,floor(t*25.0)+1.0))+0.15);
 c=mix(c,vec3(0.95),d);c+=hb*P_head*hash(uv*u_res+t)*0.4;c+=(hash(uv*u_res+fract(t)*91.0)-0.5)*P_wear*0.12;return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'interlace',n:'Interlacing',c:'Glitch',a:'fields comb deinterlace',p:[R('lines','Line height',1,12,.5,2),R('off','Offset',0,60,.5,6),S('mode','Mode',['Offset fields','Dark fields','Previous frame']),SPD(1)],h:true,anim:always,g:`
vec4 fx(vec2 uv){float odd=mod(floor(uv.y*u_res.y/(P_lines*PX)),2.0);if(odd<0.5)return T(uv);
 if(P_mode<0.5)return T(uv+vec2(sin(u_time*P_speed*3.0)*P_off*PX/u_res.x,0.0));if(P_mode<1.5)return vec4(T(uv).rgb*0.45,1.0);return texture2D(u_prev,uv);}`},
{id:'neonsplit',n:'Neon split',c:'Glitch',a:'neon edges rgb glow',p:[R('split','Split',0,60,.5,10),R('glow','Glow',0,4,.01,1.6),R('dark','Darken image',0,1,.01,.8),C('c1','Color one','#ff2bd6'),C('c2','Color two','#19f0ff')],g:`
float edg(vec2 uv){vec2 e=PX/u_res;float a=luma(T(uv+vec2(e.x,0.0)).rgb)-luma(T(uv-vec2(e.x,0.0)).rgb);float b=luma(T(uv+vec2(0.0,e.y)).rgb)-luma(T(uv-vec2(0.0,e.y)).rgb);return clamp(length(vec2(a,b))*4.0,0.0,1.0);}
vec4 fx(vec2 uv){vec2 o=vec2(P_split*PX/u_res.x,0.0);vec3 c=T(uv).rgb*(1.0-P_dark);c+=edg(uv+o)*P_c1*P_glow+edg(uv-o)*P_c2*P_glow;return vec4(clamp(c,0.0,1.0),1.0);}`},
/* ---------------- MOTION (uses previous frames) ---------------- */
{id:'trails',n:'Motion trails',c:'Motion',a:'echo feedback afterimage',p:[R('decay','Trail length',0,.99,.01,.85),S('mode','Mode',['Lighten','Average','Darken','Difference'])],h:true,anim:always,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 p=texture2D(u_prev,uv).rgb;vec3 o;
 if(P_mode<0.5)o=max(c,p*P_decay);else if(P_mode<1.5)o=mix(c,p,P_decay);else if(P_mode<2.5)o=min(c,p+(1.0-P_decay));else o=abs(c-p*P_decay);return vec4(o,1.0);}`},
{id:'ghosts',n:'Ghosts',c:'Motion',a:'echo offset copies',p:[R('decay','Echo',0,.98,.01,.7),R('off','Offset',0,80,.5,14),R('angle','Angle',0,360,1,0),C('tint','Tint','#9ad0ff')],h:true,anim:always,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec2 o=vec2(cos(radians(P_angle)),sin(radians(P_angle)))*P_off*PX/u_res;vec3 p=texture2D(u_prev,uv-o).rgb*P_decay*P_tint;return vec4(1.0-(1.0-c)*(1.0-p),1.0);}`},
{id:'framedrop',n:'Frame drop',c:'Motion',a:'stutter low fps choppy',p:[R('rate','Frame rate',1,30,1,8),R('chaos','Random drops',0,1,.01,.3)],h:true,anim:always,g:`
vec4 fx(vec2 uv){float s=floor(u_time*P_rate);float ps=floor((u_time-u_dt)*P_rate);bool nw=s!=ps&&hash(vec2(s,u_seed))>P_chaos;return nw?T(uv):texture2D(u_prev,uv);}`},
{id:'freeze',n:'Motion freeze',c:'Motion',a:'datamosh hold freeze',p:[R('thr','Sensitivity',0,.5,.005,.08),R('hold','Hold',0,1,.01,.95),S('mode','Freeze',['Still areas','Moving areas'])],h:true,anim:always,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 p=texture2D(u_prev,uv).rgb;float d=length(c-p);bool still=d<P_thr;bool f=P_mode<0.5?still:!still;return vec4(f?mix(c,p,P_hold):c,1.0);}`},
{id:'slowshutter',n:'Slow shutter',c:'Motion',a:'long exposure light painting',p:[R('decay','Exposure',0,.99,.01,.9),R('boost','Light boost',0,1,.01,.3)],h:true,anim:always,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 p=texture2D(u_prev,uv).rgb;vec3 o=mix(c,p,P_decay);o=max(o,mix(o,max(c,p),P_boost));return vec4(o,1.0);}`},
{id:'strobe',n:'Strobe',c:'Motion',a:'flash flicker',p:[R('rate','Rate',.5,30,.1,6),R('duty','Duty',0,1,.01,.3),S('mode','Mode',['White flash','Black frames','Invert','Hold frame']),R('amt','Intensity',0,1,.01,.8)],h:true,anim:always,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;bool on=fract(u_time*P_rate)<P_duty;if(!on)return vec4(c,1.0);
 if(P_mode<0.5)return vec4(mix(c,vec3(1.0),P_amt),1.0);if(P_mode<1.5)return vec4(c*(1.0-P_amt),1.0);if(P_mode<2.5)return vec4(mix(c,1.0-c,P_amt),1.0);return texture2D(u_prev,uv);}`},
{id:'lumapulse',n:'Luma pulse',c:'Motion',a:'pulse waves brightness beat',p:[R('rate','Rate',0,10,.05,1),R('bands','Bands',1,20,.5,4),R('amt','Amount',0,1,.01,.6),S('mode','Mode',['Brightness pulse','Luma waves','Color cycle'])],anim:v=>v.rate>0,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float l=luma(c);float t=u_time*P_rate;
 if(P_mode<0.5)return vec4(c*(1.0+P_amt*0.6*sin(t*6.2832)),1.0);
 if(P_mode<1.5)return vec4(c*(1.0+P_amt*sin((l*P_bands-t)*6.2832)),1.0);
 vec3 h=rgb2hsv(c);h.x=fract(h.x+l*P_bands*0.2*P_amt+t*0.2);return vec4(hsv2rgb(h),1.0);}`},
{id:'camshake',n:'Camera shake',c:'Motion',a:'handheld wobble',p:[R('amt','Amount',0,1,.01,.3),SPD(6),R('rot','Rotation',0,1,.01,.3),R('zoom','Zoom in',1,1.6,.01,1.08)],anim:v=>v.speed>0,g:`
vec4 fx(vec2 uv){float t=u_time*P_speed+u_seed;vec2 o=(vec2(vnoise(vec2(t,1.0)),vnoise(vec2(t,7.0)))-0.5)*0.06*P_amt;float a=(vnoise(vec2(t,13.0))-0.5)*0.1*P_rot;
 vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 p=rot(a)*((uv-0.5)*asp)/P_zoom/asp+0.5+o;return T(p);}`},
{id:'shakeblur',n:'Motion blur shake',c:'Motion',a:'shake blur handheld',p:[R('amt','Amount',0,1,.01,.35),SPD(5),R('blur','Blur',0,1,.01,.6)],anim:v=>v.speed>0,g:`
vec2 shk(float t){return (vec2(vnoise(vec2(t,1.0)),vnoise(vec2(t,7.0)))-0.5)*0.06;}
vec4 fx(vec2 uv){float t=u_time*P_speed+u_seed;vec2 o=shk(t)*P_amt;vec2 v=(shk(t)-shk(t-0.15))*P_amt*P_blur*4.0;vec3 c=vec3(0.0);
 for(int i=0;i<16;i++){float f=float(i)/15.0-0.5;c+=T((uv-0.5)/1.08+0.5+o+v*f).rgb;}return vec4(c/16.0,1.0);}`},
{id:'spin',n:'Center spin',c:'Motion',a:'face spin rotate disc',p:[R('speed','Spin speed',-10,10,.05,2),R('angle','Angle',-180,180,1,0),R('radius','Radius',.05,1,.01,.3),R('feather','Feather',0,.5,.01,.05),...CX()],anim:v=>v.speed!=0,g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 c=vec2(P_cx,P_cy);vec2 p=(uv-c)*asp;float r=length(p);
 float w=1.0-smoothstep(P_radius-P_feather,P_radius,r);float a=(u_time*P_speed+radians(P_angle))*w;return T(rot(a)*p/asp+c);}`},
/* ---------------- BLUR ---------------- */
{id:'circblur',n:'Circular blur',c:'Blur',a:'spin blur rotational',p:[R('amt','Amount',0,1,.01,.25),...CX()],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 c=vec2(P_cx,P_cy);vec2 p=(uv-c)*asp;vec3 a=vec3(0.0);
 for(int i=0;i<40;i++){a+=T(rot(P_amt*0.6*(float(i)/39.0-0.5))*p/asp+c).rgb;}return vec4(a/40.0,1.0);}`},
{id:'radblur',n:'Radial blur',c:'Blur',a:'edge blur vignette blur',p:[R('str','Strength',0,80,.5,24),R('focus','Sharp area',0,1,.01,.25),...CX()],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);float d=length((uv-vec2(P_cx,P_cy))*asp);float r=smoothstep(P_focus,P_focus+0.5,d)*P_str*PX;
 vec3 a=vec3(0.0);for(int i=0;i<32;i++){float f=float(i);float rr=sqrt((f+0.5)/32.0);float an=f*2.39996;a+=T(uv+vec2(cos(an),sin(an))*rr*r/u_res).rgb;}return vec4(a/32.0,1.0);}`},
{id:'dof',n:'Depth of field',c:'Blur',a:'tilt shift screen dof bokeh focus',p:[S('mode','Mode',['Tilt shift','Center focus','Screen DOF (brightness depth)']),R('focus','Focus',0,1,.01,.5),R('range','In-focus range',0,1,.01,.12),R('blur','Blur',0,60,.5,18),R('angle','Tilt angle',-90,90,1,0),R('bokeh','Bokeh boost',0,2,.01,.5)],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);float d;
 if(P_mode<0.5){vec2 dir=vec2(-sin(radians(P_angle)),cos(radians(P_angle)));d=dot(uv-0.5,dir)+0.5;}else if(P_mode<1.5)d=length((uv-0.5)*asp)+0.5-P_focus+0.0;else d=luma(blurAt(uv,8.0*PX));
 float w=P_mode>0.5&&P_mode<1.5?smoothstep(P_range,P_range+0.35,length((uv-0.5)*asp)):smoothstep(P_range*0.5,P_range*0.5+0.3,abs(d-P_focus));float r=w*P_blur*PX;
 vec3 a=vec3(0.0);float ws=0.0;for(int i=0;i<40;i++){float f=float(i);float rr=sqrt((f+0.5)/40.0);float an=f*2.39996;vec3 s=T(uv+vec2(cos(an),sin(an))*rr*r/u_res).rgb;float k=1.0+P_bokeh*smoothstep(0.7,1.0,luma(s))*3.0;a+=s*k;ws+=k;}
 return vec4(a/ws,1.0);}`},
{id:'texblur',n:'Texture blur',c:'Blur',a:'streaky painterly blur',p:[R('amt','Amount',0,80,.5,16),R('scale','Texture scale',.5,40,.1,5),S('mode','Texture',['Noise','Streaks','Cells'])],g:`
vec4 fx(vec2 uv){vec2 q=uv*P_scale*vec2(u_res.x/u_res.y,1.0)+u_seed;float a;float m;
 if(P_mode<0.5){a=fbm(q)*12.0;m=fbm(q+5.0);}else if(P_mode<1.5){a=1.5708+(vnoise(vec2(q.y*3.0,1.0))-0.5)*0.6;m=vnoise(vec2(q.x*0.5,q.y*6.0));}else{vec4 v=voro(q);a=v.z*6.28;m=v.w;}
 vec2 d=vec2(cos(a),sin(a))*P_amt*m*PX/u_res;vec3 c=vec3(0.0);for(int i=0;i<20;i++)c+=T(uv+d*(float(i)/19.0-0.5)).rgb;return vec4(c/20.0,1.0);}`},
/* ---------------- DISTORT ---------------- */
{id:'ripple',n:'Ripple',c:'Distort',a:'water drop rings',p:[R('amp','Amplitude',0,80,.5,16),R('freq','Frequency',1,80,.5,14),R('decay','Falloff',0,8,.05,1.5),SPD(2),...CX()],anim:v=>v.speed>0,g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 p=(uv-vec2(P_cx,P_cy))*asp;float r=length(p);float o=sin(r*P_freq*6.2832-u_time*P_speed*3.0)*P_amp*PX/u_res.y*exp(-r*P_decay);
 return T(uv+normalize(p+1e-5)*o/asp);}`},
{id:'pinch',n:'Pinch',c:'Distort',a:'squeeze implode',p:[R('str','Strength',0,1,.01,.5),R('radius','Radius',.05,1.5,.01,.45),...CX()],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 c=vec2(P_cx,P_cy);vec2 p=(uv-c)*asp;float r=length(p);
 if(r<P_radius){float k=max(r/P_radius,0.001);p*=pow(k,-P_str*0.7)*mix(1.0,k,0.0);p=normalize(p+1e-6)*min(length(p),P_radius);}return T(p/asp+c);}`},
{id:'heatwave',n:'Heatwave',c:'Distort',a:'heat haze shimmer mirage',p:[R('amt','Amount',0,1,.01,.35),R('scale','Scale',1,40,.1,6),SPD(1),R('haze','Haze',0,1,.01,.2)],anim:v=>v.speed>0,g:`
vec4 fx(vec2 uv){float t=u_time*P_speed;vec2 q=uv*P_scale*vec2(u_res.x/u_res.y,1.0);vec2 d=vec2(fbm(q+vec2(0.0,-t)),fbm(q+vec2(4.1,-t*1.3)))-0.5;
 vec3 c=T(uv+d*P_amt*0.04).rgb;c=mix(c,blurAt(uv+d*P_amt*0.04,4.0*PX)+0.05,P_haze*0.6);return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'elastic',n:'Elastic grid',c:'Distort',a:'mesh warp rubber',p:[R('cells','Cells',2,40,1,8),R('amt','Amount',0,1,.01,.35),SPD(.5),R('grid','Show grid',0,1,.01,0),C('gc','Grid color','#ffffff')],anim:v=>v.speed>0,g:`
vec4 fx(vec2 uv){float t=u_time*P_speed;vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 q=uv*asp*P_cells;vec2 d=(vec2(vnoise(q*0.5+vec2(t,u_seed)),vnoise(q*0.5+vec2(3.1,t+u_seed)))-0.5)*P_amt*2.0/P_cells;
 vec2 u=uv+d/asp;vec3 c=T(u).rgb;vec2 g=abs(fract(u*asp*P_cells)-0.5);float ln=1.0-smoothstep(0.0,0.04,min(0.5-g.x,0.5-g.y));return vec4(mix(c,P_gc,ln*P_grid),1.0);}`},
{id:'reeded',n:'Reeded glass',c:'Distort',a:'fluted ribbed glass',p:[R('ribs','Ribs',4,200,1,40),R('str','Refraction',0,1,.01,.5),R('angle','Angle',0,180,1,0),R('blur','Frost',0,1,.01,.2),R('shade','Shading',0,1,.01,.35)],g:`
vec4 fx(vec2 uv){vec2 dir=vec2(cos(radians(P_angle)),sin(radians(P_angle)));vec2 asp=vec2(u_res.x/u_res.y,1.0);float x=dot((uv-0.5)*asp,dir)*P_ribs;float f=fract(x)-0.5;
 vec2 u=uv+dir/asp*f*P_str*2.0/P_ribs;vec3 c=mix(T(u).rgb,blurAt(u,6.0*PX),P_blur);c*=1.0-P_shade*0.5*(f*f*4.0)+P_shade*0.15*smoothstep(0.3,0.45,abs(f));return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'glasspanes',n:'Glass panes',c:'Distort',a:'window tiles refraction',p:[R('cols','Columns',1,20,1,4),R('rows','Rows',1,20,1,3),R('str','Refraction',0,1,.01,.35),R('bevel','Bevel shine',0,1,.01,.4),R('gap','Frame',0,30,.5,4),C('fc','Frame color','#1a1a1a')],g:`
vec4 fx(vec2 uv){vec2 n=vec2(P_cols,P_rows);vec2 cell=floor(uv*n);vec2 f=fract(uv*n);vec2 gp=P_gap*PX*n/u_res;
 if(f.x<gp.x*0.5||f.y<gp.y*0.5||f.x>1.0-gp.x*0.5||f.y>1.0-gp.y*0.5)return vec4(P_fc,1.0);float h=hash(cell+u_seed);
 vec2 u=(cell+0.5+(f-0.5)*(1.0-P_str*0.6*h))/n+(vec2(h,hash(cell+3.0))-0.5)*P_str*0.08;vec3 c=T(u).rgb;
 vec2 e=min(f,1.0-f);float b=1.0-smoothstep(0.0,0.08,min(e.x,e.y));c+=b*P_bevel*0.4*(f.x<0.5?1.0:-0.5);return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'brokenglass',n:'Broken glass',c:'Distort',a:'shattered shards cracked',p:[R('cells','Shards',2,40,.5,9),R('shift','Shift',0,1,.01,.35),R('crack','Crack width',0,1,.01,.3),C('cc','Crack color','#ffffff'),R('shine','Shine',0,1,.01,.3)],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec4 v=voro(uv*asp*P_cells+u_seed);vec2 o=(vec2(v.z,v.w)-0.5)*P_shift*0.06;
 vec2 p=(uv-0.5)*asp;p=rot((v.z-0.5)*P_shift*0.1)*p;vec3 c=T(p/asp+0.5+o).rgb;c+=(v.w-0.5)*P_shine*0.3;
 float cr=1.0-smoothstep(0.0,P_crack*0.06+0.002,v.y);return vec4(clamp(mix(c,P_cc,cr*step(0.001,P_crack)),0.0,1.0),1.0);}`},
{id:'orb',n:'Orb',c:'Distort',a:'sphere crystal ball fisheye lens',p:[R('radius','Radius',.05,1,.01,.38),R('refr','Magnify',0,2,.01,.9),...CX(),S('out','Outside',['Image','Dark','Blurred']),R('shine','Shine',0,1,.01,.5)],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 c=vec2(P_cx,P_cy);vec2 p=(uv-c)*asp;float r=length(p);
 if(r>P_radius){vec3 o=T(uv).rgb;if(P_out>0.5&&P_out<1.5)o*=0.25;else if(P_out>1.5)o=blurAt(uv,14.0*PX)*0.7;return vec4(o,1.0);}
 float k=r/P_radius;float z=sqrt(1.0-k*k);vec2 q=-p*pow(k,P_refr)/max(k,1e-4);vec3 col=T(q/asp+c).rgb;col*=0.55+0.45*z;
 float hl=smoothstep(0.25,0.0,length(p/P_radius-vec2(-0.35,0.35)));col+=hl*P_shine;col+=smoothstep(0.85,1.0,k)*0.2*P_shine;return vec4(clamp(col,0.0,1.0),1.0);}`},
{id:'polar2rect',n:'Polar to rectangular',c:'Distort',a:'unwrap',p:[R('rot','Rotate',0,1,.01,0),R('zoom','Zoom',.2,3,.01,1),...CX()],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);float a=(uv.x+P_rot)*6.2832;float r=uv.y*0.5*P_zoom;return T(vec2(P_cx,P_cy)+vec2(cos(a),sin(a))*r/asp);}`},
{id:'rect2polar',n:'Rectangular to polar',c:'Distort',a:'little planet wrap',p:[R('rot','Rotate',0,1,.01,0),R('zoom','Zoom',.2,3,.01,1),B('inv','Invert')],g:`
vec4 fx(vec2 uv){vec2 p=(uv-0.5)*vec2(u_res.x/u_res.y,1.0);float a=atan(p.y,p.x)/6.2832+0.5+P_rot;float r=clamp(length(p)*2.0/P_zoom,0.0,1.0);if(P_inv>0.5)r=1.0-r;return T(vec2(fract(a),r));}`},
{id:'texdisp',n:'Texture displacement',c:'Distort',a:'pattern warp fabric bricks',p:[R('amt','Amount',0,1,.01,.25),R('scale','Scale',1,60,.5,10),S('tex','Texture',['Noise','Waves','Cells','Bricks','Fabric']),SPD(0)],anim:v=>v.speed>0,g:`
float tx(vec2 q,float m){if(m<0.5)return fbm(q);if(m<1.5)return sin(q.x*2.0+sin(q.y*1.3)*2.0)*0.5+0.5;if(m<2.5)return voro(q).x;
 if(m<3.5){vec2 b=q*vec2(1.0,2.0);b.x+=step(1.0,mod(b.y,2.0))*0.5;vec2 f=fract(b);return smoothstep(0.0,0.1,min(min(f.x,1.0-f.x),min(f.y,1.0-f.y)*2.0));}
 return (sin(q.x*6.0)*sin(q.y*6.0))*0.5+0.5;}
vec4 fx(vec2 uv){vec2 q=uv*P_scale*vec2(u_res.x/u_res.y,1.0)+u_time*P_speed*0.2;float e=0.02;float h=tx(q,P_tex);vec2 g=vec2(tx(q+vec2(e,0.0),P_tex)-h,tx(q+vec2(0.0,e),P_tex)-h)/e;
 return T(uv+g*P_amt*0.01);}`},
{id:'displace',n:'Displacement',c:'Distort',a:'luma displace map',p:[R('amt','Amount',-1,1,.01,.3),S('src','Map',['Brightness','Red','Green','Blue','Saturation']),R('angle','Direction',0,360,1,45),R('smooth','Smoothing',0,30,.5,3)],g:`
vec4 fx(vec2 uv){vec3 m=blurAt(uv,P_smooth*PX);float v=P_src<0.5?luma(m):P_src<1.5?m.r:P_src<2.5?m.g:P_src<3.5?m.b:rgb2hsv(m).y;
 vec2 d=vec2(cos(radians(P_angle)),sin(radians(P_angle)));return T(uv+d*(v-0.5)*P_amt*0.12);}`},
{id:'prism',n:'Crystal prism',c:'Distort',a:'refraction rainbow copies dispersion',p:[R('copies','Copies',2,8,1,4),R('spread','Spread',0,80,.5,16),R('angle','Angle',0,360,1,30),R('rainbow','Rainbow',0,1,.01,1),R('facets','Facets',0,30,.5,0)],g:`
vec4 fx(vec2 uv){vec2 u=uv;if(P_facets>0.0){vec4 v=voro(uv*vec2(u_res.x/u_res.y,1.0)*P_facets);u+=(vec2(v.z,v.w)-0.5)*0.05;}
 vec2 d=vec2(cos(radians(P_angle)),sin(radians(P_angle)))*P_spread*PX/u_res;vec3 a=vec3(0.0),w=vec3(0.0);
 for(int i=0;i<8;i++){float f=float(i);if(f<P_copies){float k=f/(P_copies-1.0);vec3 tint=mix(vec3(1.0),hsv2rgb(vec3(k*0.8,1.0,1.0)),P_rainbow);a+=T(u+d*(k-0.5)*2.0).rgb*tint;w+=tint;}}
 return vec4(a/max(w,vec3(0.001)),1.0);}`},
{id:'cubify',n:'Cubify',c:'Distort',a:'blocks voxel lego studs bricks 3d pixels',p:[R('size','Size',4,120,.5,22),R('depth','Depth',0,1,.01,.6),R('light','Light angle',0,360,1,135),S('mode','Shape',['Cubes','Bricks','Studs'])],g:`
vec4 fx(vec2 uv){float s=P_size*PX;vec2 p=uv*u_res/s;if(P_mode>0.5&&P_mode<1.5)p.x+=step(1.0,mod(floor(p.y),2.0))*0.5;vec2 cell=floor(p);vec2 f=fract(p)-0.5;
 vec3 col=T((cell+0.5-(P_mode>0.5&&P_mode<1.5?vec2(step(1.0,mod(cell.y,2.0))*0.5,0.0):vec2(0.0)))*s/u_res).rgb;
 vec2 L=vec2(cos(radians(P_light)),sin(radians(P_light)));vec2 n=vec2(0.0);
 if(P_mode<1.5){vec2 a=abs(f);n=a.x>a.y?vec2(sign(f.x),0.0):vec2(0.0,sign(f.y));float e=smoothstep(0.32,0.5,max(a.x,a.y));col*=1.0+P_depth*e*dot(n,L)*0.8;}
 else{float r=length(f);float stud=1.0-smoothstep(0.28,0.31,r);vec2 a=abs(f);float e=smoothstep(0.4,0.5,max(a.x,a.y));col*=1.0+P_depth*(e*0.4*dot(sign(f),L)*0.5+stud*dot(normalize(f+1e-4),L)*0.5*smoothstep(0.1,0.3,r))+stud*0.08*P_depth;}
 return vec4(clamp(col,0.0,1.0),1.0);}`},
/* ---------------- LIGHT ---------------- */
{id:'streaks',n:'Light streaks',c:'Light',a:'anamorphic flare lens streak',p:[R('thr','Threshold',0,1,.01,.7),R('len','Length',0,1,.01,.5),R('str','Strength',0,3,.01,1.2),R('angle','Angle',0,180,1,0),C('tint','Tint','#9fd4ff'),S('mode','Shape',['Anamorphic','Cross','Six point'])],g:`
vec3 stk(vec2 uv,vec2 d){vec3 a=vec3(0.0);for(int i=1;i<24;i++){float f=float(i)/23.0;float w=pow(1.0-f,2.0);vec3 s1=T(uv+d*f).rgb;vec3 s2=T(uv-d*f).rgb;a+=(s1*smoothstep(P_thr,P_thr+0.15,luma(s1))+s2*smoothstep(P_thr,P_thr+0.15,luma(s2)))*w;}return a/24.0;}
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float a=radians(P_angle);vec2 asp=vec2(u_res.y/u_res.x,1.0);vec2 d=vec2(cos(a),sin(a))*P_len*0.5*asp;vec3 s=stk(uv,d);
 if(P_mode>0.5&&P_mode<1.5)s+=stk(uv,vec2(-d.y,d.x)*vec2(asp.x,1.0)/max(asp.x,0.01)*asp.x);
 if(P_mode>1.5){s+=stk(uv,vec2(cos(a+1.047),sin(a+1.047))*P_len*0.5*asp);s+=stk(uv,vec2(cos(a+2.094),sin(a+2.094))*P_len*0.5*asp);}
 return vec4(clamp(c+s*P_tint*P_str*2.0,0.0,1.0),1.0);}`},
{id:'starglow',n:'Star glow',c:'Light',a:'star burst star filter twinkle sparkle',p:[S('pts','Points',['4','6','8'],0),R('thr','Threshold',0,1,.01,.75),R('len','Length',0,1,.01,.35),R('str','Strength',0,3,.01,1.4),R('rot','Rotation',0,180,1,45),B('rainbow','Rainbow')],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float n=P_pts<0.5?2.0:P_pts<1.5?3.0:4.0;vec2 asp=vec2(u_res.y/u_res.x,1.0);vec3 acc=vec3(0.0);
 for(int k=0;k<4;k++){if(float(k)<n){float a=radians(P_rot)+float(k)*3.1416/n;vec2 d=vec2(cos(a),sin(a))*P_len*0.4*asp;
  for(int i=1;i<20;i++){float f=float(i)/19.0;float w=pow(1.0-f,3.0);vec3 s1=T(uv+d*f).rgb;vec3 s2=T(uv-d*f).rgb;vec3 tn=P_rainbow>0.5?hsv2rgb(vec3(f,0.7,1.0)):vec3(1.0);
   acc+=(s1*smoothstep(P_thr,P_thr+0.1,luma(s1))+s2*smoothstep(P_thr,P_thr+0.1,luma(s2)))*w*tn;}}}
 return vec4(clamp(c+acc/20.0*P_str*2.0,0.0,1.0),1.0);}`},
{id:'radiant',n:'Radiant',c:'Light',a:'god rays sun beams volumetric',p:[R('str','Strength',0,3,.01,1),R('len','Length',0,1,.01,.5),R('thr','Threshold',0,1,.01,.55),...CX(),C('tint','Tint','#fff1d6')],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec2 d=(uv-vec2(P_cx,P_cy))*P_len/48.0;vec3 a=vec3(0.0);float w=1.0;vec2 u=uv;
 for(int i=0;i<48;i++){u-=d;vec3 s=T(u).rgb;a+=s*smoothstep(P_thr,P_thr+0.2,luma(s))*w;w*=0.96;}return vec4(clamp(c+a/48.0*P_str*3.0*P_tint,0.0,1.0),1.0);}`},
{id:'prismstreak',n:'Prism streak',c:'Light',a:'rainbow flare dispersion',p:[R('thr','Threshold',0,1,.01,.6),R('len','Length',0,1,.01,.4),R('str','Strength',0,3,.01,1.3),R('angle','Angle',0,180,1,20)],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec2 d=vec2(cos(radians(P_angle)),sin(radians(P_angle)))*P_len*0.5*vec2(u_res.y/u_res.x,1.0);vec3 a=vec3(0.0);
 for(int i=1;i<28;i++){float f=float(i)/27.0;vec3 s=T(uv-d*f).rgb;a+=hsv2rgb(vec3(f*0.85,0.9,1.0))*luma(s)*smoothstep(P_thr,P_thr+0.15,luma(s))*(1.0-f);}
 return vec4(clamp(c+a/28.0*P_str*3.0,0.0,1.0),1.0);}`},
{id:'ghostglow',n:'Ghost glow',c:'Light',a:'y2k ghost glow dreamy echo',p:[R('glow','Glow',0,2,.01,.9),R('rad','Radius',2,60,.5,18),R('off','Ghost offset',0,80,.5,18),C('tint','Tint','#d4c2ff')],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 b=blurAt(uv,P_rad*PX);vec3 g=blurAt(uv-vec2(P_off*PX/u_res.x,P_off*0.5*PX/u_res.y),P_rad*0.5*PX)*P_tint*0.6;
 vec3 o=1.0-(1.0-c)*(1.0-b*P_glow*0.6);o=1.0-(1.0-o)*(1.0-g*P_glow);return vec4(clamp(o,0.0,1.0),1.0);}`},
{id:'flash',n:'Flash',c:'Light',a:'y2k flash direct flash camera',p:[R('str','Strength',0,1,.01,.6),R('fall','Falloff',.1,1.5,.01,.6),R('warm','Warmth',-1,1,.01,.15),R('con','Punch',0,1,.01,.5),...CX()],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float d=length((uv-vec2(P_cx,P_cy))*vec2(u_res.x/u_res.y,1.0));float f=1.0-smoothstep(0.0,P_fall,d);
 c=c*(1.0+f*P_str*1.2)*(1.0-(1.0-f)*P_str*0.45);c=mix(c,smoothstep(0.0,1.0,c),P_con);c*=vec3(1.0+P_warm*0.08,1.0,1.0-P_warm*0.08);return vec4(clamp(c,0.0,1.0),1.0);}`},
/* ---------------- PRINT ---------------- */
{id:'linehalf',n:'Line halftone',c:'Print',a:'engraving lines waves circles',p:[R('sp','Spacing',2,80,.5,8),R('angle','Angle',0,180,1,30),S('mode','Pattern',['Lines','Waves','Circles']),R('con','Contrast',.3,3,.01,1.1),C('ink','Ink','#141414'),C('paper','Paper','#f2eee4')],g:`
vec4 fx(vec2 uv){vec2 p=uv*u_res;float s=P_sp*PX;float v;if(P_mode<1.5){vec2 q=rot(radians(P_angle))*p;v=q.y/s;if(P_mode>0.5)v+=sin(q.x/s*0.5)*0.6;}else v=length(p-u_res*0.5)/s;
 float l=clamp((luma(T(uv).rgb)-0.5)*P_con+0.5,0.0,1.0);float th=(1.0-l);float d=abs(fract(v)-0.5)*2.0;float aa=2.0/s;return vec4(mix(P_paper,P_ink,1.0-smoothstep(th-aa,th+aa,d)),1.0);}`},
{id:'brokenhalf',n:'Broken halftone',c:'Print',a:'misprint distressed halftone',p:[R('size','Dot size',2,60,.5,9),R('jit','Jitter',0,1,.01,.4),R('drop','Missing dots',0,1,.01,.2),R('mis','Misregistration',0,30,.5,4),C('ink','Ink','#1a1a1a'),C('paper','Paper','#efe9dc'),C('ink2','Second ink','#e0332b')],g:`
vec4 fx(vec2 uv){float s=P_size*PX;float a=htm(uv,0.785,s,P_jit,1.1,P_drop);float b=htm(uv+vec2(P_mis*PX/u_res.x,P_mis*0.6*PX/u_res.y),0.26,s,P_jit,1.1,P_drop);
 vec3 c=P_paper;c=mix(c,c*P_ink2,b*0.8);c=mix(c,P_ink,a);return vec4(c,1.0);}`},
{id:'cottonhalf',n:'Cotton halftone',c:'Print',a:'soft fuzzy dots fabric',p:[R('size','Dot size',2,60,.5,10),R('soft','Softness',0,1,.01,.6),R('fuzz','Fuzz',0,1,.01,.5),C('ink','Ink','#2a2440'),C('paper','Paper','#f4efe6')],g:`
vec4 fx(vec2 uv){float s=P_size*PX;vec2 p=uv*u_res;vec2 q=rot(0.785)*p;vec2 id=floor(q/s);vec2 ce=(id+0.5)*s;vec2 pu=(ce*rot(0.785))/u_res;float v=1.0-luma(T(pu).rgb);
 float d=length(q-ce)/(s*0.5)+(fbm(p/(s*0.25))-0.5)*P_fuzz*0.8;float r=sqrt(v)*1.2;float w=0.05+P_soft*0.5;return vec4(mix(P_paper,P_ink,1.0-smoothstep(r-w,r+w,d)),1.0);}`},
{id:'rgbhatch',n:'RGB hatch',c:'Print',a:'colored lines channels',p:[R('sp','Spacing',2,40,.5,6),R('w','Line weight',0,1,.01,.6),S('mode','Mode',['Light on black','Ink on white'])],g:`
float hl(vec2 p,float a,float s,float v){vec2 q=rot(a)*p;float d=abs(fract(q.y/s)-0.5)*2.0;return 1.0-smoothstep(v-0.15,v+0.15,d);}
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec2 p=uv*u_res;float s=P_sp*PX;
 if(P_mode<0.5)return vec4(hl(p,0.26,s,c.r*P_w),hl(p,1.31,s,c.g*P_w),hl(p,2.36,s,c.b*P_w),1.0);
 vec3 o=vec3(1.0);o.r-=hl(p,0.26,s,(1.0-c.r)*P_w);o.g-=hl(p,1.31,s,(1.0-c.g)*P_w);o.b-=hl(p,2.36,s,(1.0-c.b)*P_w);return vec4(clamp(o,0.0,1.0),1.0);}`},
{id:'crosshatch',n:'Cross hatch',c:'Print',a:'pen ink drawing hatching',p:[R('sp','Spacing',2,40,.5,7),R('w','Line width',.3,5,.05,1),R('con','Contrast',.3,3,.01,1.2),C('ink','Ink','#1b1b1b'),C('paper','Paper','#f6f2ea')],g:`
float ln(vec2 p,float a,float s,float w){vec2 q=rot(a)*p;return 1.0-smoothstep(w*0.5,w*0.5+1.0,abs(mod(q.y,s)-s*0.5));}
vec4 fx(vec2 uv){vec2 p=uv*u_res;float s=P_sp*PX;float w=P_w*PX;float l=clamp((luma(T(uv).rgb)-0.5)*P_con+0.5,0.0,1.0);float h=0.0;
 if(l<0.8)h=max(h,ln(p,0.785,s,w));if(l<0.6)h=max(h,ln(p,-0.785,s,w));if(l<0.4)h=max(h,ln(p,0.0,s,w));if(l<0.2)h=max(h,ln(p,1.5708,s*0.5,w));return vec4(mix(P_paper,P_ink,h),1.0);}`},
{id:'cubehatch',n:'Cube hatch',c:'Print',a:'isometric cubes pattern',p:[R('size','Cube size',4,80,.5,18),R('con','Contrast',.3,3,.01,1.1),C('ink','Ink','#1b1b1b'),C('paper','Paper','#f3efe6')],g:`
vec4 fx(vec2 uv){vec2 p=uv*u_res/(P_size*PX);vec2 h=vec2(p.x*0.577*2.0,p.y+p.x*0.577);vec2 cell=floor(vec2(p.x/1.732,p.y));vec2 f=vec2(fract(p.x/1.732),fract(p.y+mod(cell.x,2.0)*0.5));
 vec2 q=f-0.5;float face=q.y>abs(q.x)*0.577?0.0:(q.x<0.0?1.0:2.0);float l=clamp((luma(T(uv).rgb)-0.5)*P_con+0.5,0.0,1.0);float sh=l-face*0.18;
 float ang=face<0.5?0.0:face<1.5?1.047:-1.047;vec2 rr=rot(ang)*q;float d=abs(fract(rr.y*mix(3.0,9.0,1.0-sh))-0.5)*2.0;float ink=(1.0-smoothstep(sh-0.1,sh+0.1,d))*step(sh,0.95);
 float edge=1.0-smoothstep(0.0,0.03,min(abs(q.y-abs(q.x)*0.577),abs(q.x)*step(q.y,abs(q.x)*0.577)));return vec4(mix(P_paper,P_ink,max(ink,edge*0.8)),1.0);}`},
{id:'stipple',n:'Stippling',c:'Print',a:'dots pen stipple',p:[R('cell','Density',2,30,.5,6),R('size','Dot size',.2,2,.01,1),R('con','Contrast',.3,3,.01,1.2),C('ink','Ink','#161616'),C('paper','Paper','#f6f2ea')],g:`
vec4 fx(vec2 uv){vec2 p=uv*u_res/(P_cell*PX);vec2 id=floor(p);float cov=0.0;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=id+vec2(float(i),float(j));vec2 o=vec2(hash(c+u_seed),hash(c+4.1));vec2 pt=c+o;vec3 s=T(pt*P_cell*PX/u_res).rgb;
  float v=1.0-clamp((luma(s)-0.5)*P_con+0.5,0.0,1.0);float r=0.32*P_size*sqrt(v);if(hash(c+9.0)<v*1.4)cov=max(cov,1.0-smoothstep(r-0.06,r+0.06,length(p-pt)));}
 return vec4(mix(P_paper,P_ink,cov),1.0);}`},
{id:'pointil',n:'Pointillism',c:'Print',a:'seurat dots painterly color dots',p:[R('cell','Dot size',2,40,.5,8),R('jit','Jitter',0,1,.01,.8),R('sat','Saturation',0,2,.01,1.3),C('paper','Canvas','#f2ede2')],g:`
vec4 fx(vec2 uv){vec2 p=uv*u_res/(P_cell*PX);vec2 id=floor(p);vec3 col=P_paper;float best=-1.0;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=id+vec2(float(i),float(j));vec2 pt=c+0.5+(vec2(hash(c+u_seed),hash(c+3.3))-0.5)*P_jit;float r=0.5+hash(c+7.7)*0.35;
  float d=length(p-pt);float z=hash(c+1.9);if(d<r&&z>best){best=z;vec3 s=T(pt*P_cell*PX/u_res).rgb;s=mix(vec3(luma(s)),s,P_sat);col=s*(0.9+0.2*hash(c+5.0));}}
 return vec4(clamp(col,0.0,1.0),1.0);}`},
{id:'dotmatrix',n:'Dot matrix',c:'Print',a:'printer dots led matrix',p:[R('size','Dot pitch',2,40,.5,8),S('shape','Dot',['Round','Square']),S('mode','Mode',['Printer ink','Glowing mono','Color']),C('on','Dot color','#ffb347'),C('off','Background','#141210'),R('gap','Gap',0,1,.01,.25)],g:`
vec4 fx(vec2 uv){float s=P_size*PX;vec2 p=uv*u_res/s;vec2 c=floor(p);vec2 f=fract(p)-0.5;vec3 col=T((c+0.5)*s/u_res).rgb;float l=luma(col);
 float d=P_shape<0.5?length(f):max(abs(f.x),abs(f.y));float r=0.5-P_gap*0.4;
 if(P_mode<0.5){float rr=r*sqrt(1.0-l)*1.15;return vec4(mix(vec3(0.95,0.94,0.9),vec3(0.08),1.0-smoothstep(rr-0.05,rr+0.05,d)),1.0);}
 float m=1.0-smoothstep(r-0.06,r+0.02,d);vec3 on=P_mode<1.5?P_on*l:col;return vec4(mix(P_off,on,m)+on*0.15*(1.0-smoothstep(r,r+0.3,d)),1.0);}`},
{id:'riso',n:'Risograph',c:'Print',a:'riso print grainy riso gritty risograph two ink',p:[C('i1','Ink one','#ff48b0'),C('i2','Ink two','#0078bf'),C('paper','Paper','#f3ece0'),R('mis','Misregistration',0,30,.5,4),R('grain','Grain',0,1,.01,.45),R('dot','Grain size',.5,8,.1,1.5),S('sep','Separation',['Color split','Light / shadow','One ink'])],g:`
float cov(vec2 uv,float k){vec3 c=T(uv).rgb;if(P_sep<0.5)return k<0.5?clamp(1.0-c.g*1.1+c.r*0.1-0.05,0.0,1.0):clamp(1.0-c.r*1.05-0.02,0.0,1.0);
 float l=luma(c);if(P_sep<1.5)return k<0.5?clamp((1.0-l)*1.1,0.0,1.0):clamp(pow(1.0-l,2.2)*1.3,0.0,1.0);return k<0.5?1.0-l:0.0;}
vec4 fx(vec2 uv){vec2 o=vec2(P_mis,P_mis*-0.6)*PX/u_res;vec2 gp=floor(uv*u_res/max(1.0,P_dot*PX));
 float a=cov(uv,0.0);float b=cov(uv+o,1.0);float n1=mix(0.5,hash(gp+u_seed),P_grain);float n2=mix(0.5,hash(gp+u_seed+7.0),P_grain);
 a=smoothstep(n1-0.15,n1+0.15,a*(0.85+0.3*fbm(uv*8.0)));b=smoothstep(n2-0.15,n2+0.15,b*(0.85+0.3*fbm(uv*8.0+3.0)));
 vec3 c=P_paper*mix(vec3(1.0),P_i1,a*0.95)*mix(vec3(1.0),P_i2,b*0.95);return vec4(c,1.0);}`},
{id:'xerox',n:'Xerox',c:'Print',a:'photocopy faded copy copier toner',p:[R('thr','Threshold',0,1,.01,.5),R('noise','Noise',0,1,.01,.45),R('toner','Toner specks',0,1,.01,.4),R('gen','Generation loss',0,1,.01,.3),R('streak','Streaks',0,1,.01,.3),C('ink','Toner','#151515'),C('paper','Paper','#ecebe6')],g:`
vec4 fx(vec2 uv){float l=luma(blurAt(uv,P_gen*5.0*PX));l+=(fbm(uv*u_res/(3.0*PX))-0.5)*P_noise*0.45;l+=(vnoise(vec2(uv.x*u_res.x/(2.0*PX),uv.y*3.0))-0.5)*P_streak*0.3;
 float v=smoothstep(P_thr-0.04,P_thr+0.04,l);float sp=step(1.0-P_toner*0.015,hash(floor(uv*u_res/max(1.0,1.5*PX))+u_seed));v=min(v,1.0-sp);return vec4(mix(P_ink,P_paper,v),1.0);}`},
{id:'stamp',n:'Print stamp',c:'Print',a:'rubber stamp ink',p:[R('thr','Threshold',0,1,.01,.5),R('rough','Roughness',0,1,.01,.5),R('uneven','Uneven ink',0,1,.01,.5),C('ink','Ink','#c8102e'),C('paper','Paper','#f5f0e6')],g:`
vec4 fx(vec2 uv){float l=luma(T(uv).rgb);float n=fbm(uv*u_res/(4.0*PX)+u_seed);float c=smoothstep(0.02,-0.02,l-P_thr+(n-0.5)*P_rough*0.4);
 float ink=1.0-P_uneven*0.6*fbm(uv*6.0+u_seed);ink*=1.0-step(0.85-P_rough*0.1,fbm(uv*u_res/(9.0*PX)))*0.8;return vec4(mix(P_paper,P_ink,c*clamp(ink,0.0,1.0)),1.0);}`},
{id:'inkbleed',n:'Ink bleed',c:'Print',a:'wet ink spread blot',p:[R('thr','Threshold',0,1,.01,.5),R('bleed','Bleed',0,30,.5,5),R('rough','Rough edges',0,1,.01,.5),C('ink','Ink','#1a1830'),C('paper','Paper','#f3efe5')],g:`
vec4 fx(vec2 uv){float l=luma(blurAt(uv,P_bleed*PX));l+=(fbm(uv*u_res/((P_bleed+3.0)*PX))-0.5)*P_rough*0.35;float c=smoothstep(P_thr+0.06,P_thr-0.06,l);float edge=c*(1.0-c)*4.0;
 vec3 ink=P_ink*(1.0-edge*0.3);return vec4(mix(P_paper,ink,c*(0.85+0.15*fbm(uv*20.0))),1.0);}`},
{id:'typedistress',n:'Type distress',c:'Print',a:'type distress worn letterpress eroded',p:[R('thr','Threshold',0,1,.01,.5),R('erode','Erosion',0,1,.01,.4),R('grit','Grit scale',1,20,.1,4),B('inv','Invert'),C('ink','Ink','#141414'),C('paper','Paper','#efe9dd')],g:`
vec4 fx(vec2 uv){float l=luma(T(uv).rgb);if(P_inv>0.5)l=1.0-l;float c=step(l,P_thr);float n=fbm(uv*u_res/(P_grit*PX)+u_seed);float n2=hash(floor(uv*u_res/max(1.0,PX*1.2)));
 c*=step(P_erode*0.6,n)*step(P_erode*0.3,n2+0.2);c=max(c,step(1.0-P_erode*0.01,n2)*step(l,P_thr+0.2));return vec4(mix(P_paper,P_ink,c),1.0);}`},
{id:'modulation',n:'Modulation',c:'Print',a:'line modulation wave lines scan lines plotter',p:[R('lines','Lines',10,400,1,90),R('amp','Wave',0,2,.01,.8),S('mode','Style',['Thickness','Wave','Both']),R('angle','Angle',0,180,1,0),C('ink','Ink','#121212'),C('paper','Paper','#f1ede4')],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 q=rot(radians(P_angle))*((uv-0.5)*asp);float l=luma(T(uv).rgb);float d=1.0-l;float v=q.y*P_lines;
 if(P_mode>0.5)v+=sin(q.x*P_lines*1.5)*d*P_amp*0.5;float w=P_mode==1.0?0.18:max(0.04,d*0.9);float f=abs(fract(v)-0.5)*2.0;float aa=1.5*PX*P_lines/u_res.y*2.0;
 return vec4(mix(P_paper,P_ink,1.0-smoothstep(w-aa,w+aa,f)),1.0);}`},
{id:'moddither',n:'Modulation dither',c:'Print',a:'line dither',p:[R('lines','Lines',10,400,1,120),R('scale','Dither scale',1,10,.1,2),C('ink','Ink','#121212'),C('paper','Paper','#f1ede4')],g:`
vec4 fx(vec2 uv){float l=luma(T(uv).rgb);float row=floor(uv.y*P_lines);float lc=fract(uv.y*P_lines);float th=b8(vec2(floor(uv.x*u_res.x/(P_scale*PX)),row));
 float on=step(th,1.0-l)*step(abs(lc-0.5),0.32);return vec4(mix(P_paper,P_ink,on),1.0);}`},
{id:'grungedither',n:'Grunge dither',c:'Print',a:'dirty dither',p:[R('scale','Pixel size',1,12,.5,2),R('levels','Levels',2,6,1,2),R('grunge','Grunge',0,1,.01,.5),C('dark','Dark','#151515'),C('light','Light','#e8e3d6')],g:`
vec4 fx(vec2 uv){float s=max(1.0,P_scale*PX);vec2 p=floor(uv*u_res/s);float th=b8(p)+(fbm(uv*u_res/(14.0*PX)+u_seed)-0.5)*P_grunge*1.2+(hash(p)-0.5)*P_grunge*0.4;
 float L=P_levels-1.0;float q=floor(luma(T((p+0.5)*s/u_res).rgb)*L+th)/L;float scr=step(0.995-P_grunge*0.01,vnoise(vec2(uv.x*400.0,uv.y*3.0+u_seed)));return vec4(mix(P_dark,P_light,clamp(q-scr,0.0,1.0)),1.0);}`},
{id:'vprint',n:'Vintage print',c:'Print',a:'vintage poster old editorial soft editorial faded copy thin paper print paper towel print',p:[S('mode','Style',['Vintage poster','Vintage print','Old editorial','Soft editorial','Faded copy']),R('amt','Strength',0,1,.01,1),R('grain','Paper grain',0,1,.01,.4),C('paper','Paper','#efe4cc')],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec3 o;float l=luma(c);float pg=(fbm(uv*u_res/(3.0*PX))-0.5)*P_grain*0.2;
 if(P_mode<0.5){vec3 q=floor(c*4.0+0.5)/4.0;q=mix(vec3(luma(q)),q,0.7);o=P_paper*mix(vec3(0.15,0.12,0.18),vec3(1.0),q);}
 else if(P_mode<1.5){float d=htm(uv,0.785,4.0*PX,0.1,1.0,0.0);o=mix(P_paper*mix(vec3(1.0),c,0.6),vec3(0.12,0.1,0.1),d*0.5);}
 else if(P_mode<2.5){vec2 q=rot(0.4)*(uv*u_res);float f=abs(fract(q.y/(4.0*PX))-0.5)*2.0;float ink=1.0-smoothstep((1.0-l)-0.2,(1.0-l)+0.2,f);o=mix(P_paper,vec3(0.1),ink);}
 else if(P_mode<3.5){o=mix(vec3(l),c,0.55);o=o*0.82+0.12;o*=vec3(1.03,1.0,0.94);}
 else{float v=smoothstep(0.2,0.8,l+(vnoise(vec2(uv.x*300.0,uv.y*2.0))-0.5)*0.2);o=mix(vec3(0.35),P_paper,v);}
 return vec4(clamp(mix(c,o+pg,P_amt),0.0,1.0),1.0);}`},
{id:'asciicut',n:'ASCII cut',c:'Print',a:'text cut letters knockout',p:[R('cell','Cell size',4,60,.5,12),S('set','Characters',['Classic','Blocks','Binary','Dense']),S('mode','Mode',['Image inside letters','Letters cut from image']),C('bg','Ground','#0a0a0a')],g:`
vec4 fx(vec2 uv){vec2 cs=vec2(P_cell*PX*0.6,P_cell*PX)/u_res;vec2 c=(floor(uv/cs)+0.5)*cs;float l=luma(T(c).rgb);float idx=floor(clamp(l,0.0,0.999)*16.0);vec2 f=fract(uv/cs);
 float g=texture2D(u_aux,vec2((idx+f.x)/16.0,1.0-(P_set+1.0-f.y)/4.0)).r;vec3 col=T(uv).rgb;if(P_mode>0.5)g=1.0-g;return vec4(mix(P_bg,col,g),1.0);}`},
{id:'text',n:'Text',c:'Print',a:'type title words caption overlay',p:[X('txt','Text','FXLYR'),S('font','Font',['Heavy sans','Serif','Mono','Condensed','Script']),R('size','Size',.02,1,.005,.2),R('x','Position X',0,1,.005,.5),R('y','Position Y',0,1,.005,.5),R('rot','Rotate',-180,180,1,0),S('mode','Mode',['Solid','Image inside text','Cut out of image','Invert']),C('col','Color','#ffffff'),C('bg','Ground','#000000')],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 p=rot(radians(P_rot))*((uv-vec2(P_x,P_y))*asp);vec2 t=p/vec2(P_size*u_txtA,P_size)+0.5;
 float a=(t.x<0.0||t.y<0.0||t.x>1.0||t.y>1.0)?0.0:texture2D(u_txt,t).r;
 if(P_mode<0.5)return vec4(mix(c,P_col,a),1.0);if(P_mode<1.5)return vec4(mix(P_bg,c,a),1.0);if(P_mode<2.5)return vec4(mix(c,P_bg,a),1.0);return vec4(mix(c,1.0-c,a),1.0);}`},
/* ---------------- PAPER ---------------- */
{id:'paper',n:'Paper texture',c:'Paper',a:'paper texture watercolor paper wet paper tracing paper thin paper paper towel newsprint fiber',p:[S('type','Paper',['Smooth','Rough fiber','Watercolor','Thin (show-through)','Tracing','Wet','Paper towel','Newsprint']),R('amt','Amount',0,1,.01,.6),R('scale','Texture scale',.3,4,.01,1),C('tint','Paper color','#f2ecdf'),R('light','Light angle',0,360,1,135)],g:`
float ph(vec2 p,float m){if(m<0.5)return fbm(p*0.6)*0.3;if(m<1.5)return fbm(p)*0.6+vnoise(vec2(p.x*8.0,p.y*0.6))*0.3;if(m<2.5)return fbm(p*0.5)+voro(p*0.8).x*0.4;
 if(m<3.5)return fbm(p*1.5)*0.3;if(m<4.5)return fbm(p*2.0)*0.2;if(m<5.5)return fbm(p*0.3)*0.9;if(m<6.5){vec2 q=rot(0.785)*p*0.35;vec2 f=abs(fract(q)-0.5);return smoothstep(0.0,0.35,min(f.x,f.y))*0.7+fbm(p)*0.3;}return fbm(p*2.5)*0.4+hash(floor(p*3.0))*0.15;}
vec4 fx(vec2 uv){vec2 p=uv*u_res/(6.0*PX*P_scale);float m=P_type;float h=ph(p,m);float e=0.5;vec2 g=vec2(ph(p+vec2(e,0.0),m)-h,ph(p+vec2(0.0,e),m)-h)/e;
 vec2 L=vec2(cos(radians(P_light)),sin(radians(P_light)));float sh=1.0+dot(g,L)*0.8;vec3 c=T(uv).rgb;
 if(m>2.5&&m<3.5)c=mix(c,T(vec2(1.0-uv.x,uv.y)).rgb,0.12);if(m>3.5&&m<4.5)c=mix(c,vec3(1.0),0.35)*0.95+blurAt(uv,2.0*PX)*0.05;
 if(m>4.5&&m<5.5){float w=smoothstep(0.45,0.7,fbm(uv*3.0+u_seed));c=mix(c,blurAt(uv,8.0*PX)*0.85,w);}
 vec3 o=c*mix(vec3(1.0),P_tint,0.8)*mix(1.0,sh*(0.95+h*0.1),1.0);return vec4(clamp(mix(c,o,P_amt),0.0,1.0),1.0);}`},
{id:'scan',n:'Paper scan',c:'Paper',a:'scanner smudged scan receipt scans photocopy',p:[S('type','Scan',['Clean scan','Smudged scan','Receipt scan']),R('dust','Dust',0,1,.01,.3),R('streaks','Streaks',0,1,.01,.3),R('skew','Skew',-5,5,.05,.6),R('shadow','Edge shadow',0,1,.01,.4),R('smudge','Smudge',0,1,.01,.3)],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 p=rot(radians(P_skew))*((uv-0.5)*asp)/asp+0.5;vec3 c=T(p).rgb;
 if(P_type>0.5&&P_type<1.5||P_smudge>0.0){float m=smoothstep(0.5,0.75,fbm(uv*vec2(2.0,6.0)+u_seed))*max(P_smudge,P_type>0.5&&P_type<1.5?0.6:0.0);vec3 s=vec3(0.0);for(int i=0;i<10;i++)s+=T(p+vec2(0.0,float(i)*0.003*m)).rgb;c=mix(c,s/10.0,m);}
 if(P_type>1.5){float l=luma(c);c=vec3(mix(0.35,0.97,smoothstep(0.25,0.7,l)))*vec3(1.0,0.99,0.96);c*=1.0-(vnoise(vec2(uv.y*50.0,1.0))-0.5)*0.08;}
 c*=1.0-(vnoise(vec2(uv.x*u_res.x/(2.0*PX),3.0))-0.5)*P_streaks*0.18;float sp=step(1.0-P_dust*0.008,hash(floor(uv*u_res/max(1.0,1.5*PX))));c=mix(c,vec3(0.1),sp);
 vec2 e=min(p,1.0-p);float sh=1.0-smoothstep(0.0,0.04,min(e.x,e.y));c*=1.0-sh*P_shadow*0.6;if(p.x<0.0||p.y<0.0||p.x>1.0||p.y>1.0)c=vec3(0.92,0.92,0.9)*(1.0-P_shadow*0.3);return vec4(c,1.0);}`},
{id:'crumpled',n:'Crumpled paper',c:'Paper',a:'wrinkled creased',p:[R('amt','Amount',0,1,.01,.6),R('scale','Crease scale',1,12,.1,3.5),R('light','Light angle',0,360,1,135),R('sharp','Sharpness',0,1,.01,.6)],g:`
float crh(vec2 p){vec4 v=voro(p);float a=v.x;vec4 w=voro(p*2.3+5.0);return mix(a,1.0-v.y,P_sharp)*0.7+w.x*0.3;}
vec4 fx(vec2 uv){vec2 p=uv*vec2(u_res.x/u_res.y,1.0)*P_scale+u_seed;float e=0.01;float h=crh(p);vec2 g=vec2(crh(p+vec2(e,0.0))-h,crh(p+vec2(0.0,e))-h)/e;
 vec2 L=vec2(cos(radians(P_light)),sin(radians(P_light)));float sh=dot(g,L)*0.12;vec3 c=T(uv+g*0.002*P_amt).rgb;return vec4(clamp(c*(1.0+sh*P_amt*2.0),0.0,1.0),1.0);}`},
{id:'folded',n:'Folded paper',c:'Paper',a:'fold creases letter',p:[R('fx','Folds across',0,6,1,2),R('fy','Folds down',0,6,1,1),R('depth','Depth',0,1,.01,.5),R('light','Light angle',0,360,1,135)],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float s=1.0;vec2 L=vec2(cos(radians(P_light)),sin(radians(P_light)));
 if(P_fx>0.0){float x=uv.x*(P_fx+1.0);float i=floor(x);float f=fract(x);float dir=mod(i,2.0)<0.5?1.0:-1.0;s+=dir*L.x*0.12*P_depth*(1.0-f*0.5);s-=(1.0-smoothstep(0.0,0.02,min(f,1.0-f)))*0.25*P_depth;}
 if(P_fy>0.0){float y=uv.y*(P_fy+1.0);float i=floor(y);float f=fract(y);float dir=mod(i,2.0)<0.5?1.0:-1.0;s+=dir*L.y*0.12*P_depth*(1.0-f*0.5);s-=(1.0-smoothstep(0.0,0.02,min(f,1.0-f)))*0.25*P_depth;}
 return vec4(clamp(c*s,0.0,1.0),1.0);}`},
{id:'torn',n:'Torn photo',c:'Paper',a:'ripped edge tear',p:[S('edge','Torn edge',['Bottom','Top','All sides','Diagonal']),R('depth','Depth',0,.4,.005,.1),R('rough','Roughness',0,1,.01,.6),C('paper','Paper edge','#fbfaf6'),C('bg','Background','#1c1b19'),R('shadow','Shadow',0,1,.01,.5)],g:`
float tm(vec2 uv){float n=fbm(vec2(uv.x,uv.y)*8.0*(0.5+P_rough)+u_seed)*P_depth;float d;
 if(P_edge<0.5)d=uv.y-(P_depth+n);else if(P_edge<1.5)d=(1.0-P_depth-n)-uv.y;else if(P_edge<2.5){vec2 e=min(uv,1.0-uv);d=min(e.x,e.y)-(P_depth*0.5+n*0.5);}else d=(uv.x+uv.y)*0.5-(0.3+n);return d;}
vec4 fx(vec2 uv){float d=tm(uv);if(d<0.0){float s=smoothstep(-0.03,0.0,tm(uv+vec2(-0.006,0.01)));return vec4(P_bg*(1.0-s*P_shadow*0.6),1.0);}
 float w=0.006+0.01*fbm(uv*60.0);vec3 c=T(uv).rgb;if(d<w)c=P_paper*(0.92+0.08*fbm(uv*200.0));return vec4(c,1.0);}`},
{id:'cracks',n:'Cracks',c:'Paper',a:'soft bleed cracks emulsion lift dry paint craquelure',p:[S('mode','Style',['Soft bleed cracks','Emulsion lift','Dry paint']),R('dens','Density',2,60,.5,12),R('w','Width',0,1,.01,.35),R('amt','Strength',0,1,.01,.7),C('col','Crack color','#2a1d14')],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 q=uv*asp*P_dens+u_seed+(vec2(fbm(uv*5.0),fbm(uv*5.0+3.0))-0.5)*1.5;vec4 v=voro(q);float e=1.0-smoothstep(0.0,P_w*0.12+0.005,v.y);vec3 c=T(uv).rgb;
 if(P_mode<0.5){vec3 b=blurAt(uv,6.0*PX);c=mix(c,b*0.8,e*P_amt);c=mix(c,P_col,e*P_amt*0.4);}
 else if(P_mode<1.5){vec2 o=(vec2(v.z,v.w)-0.5)*0.01*P_amt;c=T(uv+o).rgb;c=mix(c,vec3(luma(c)),0.2*P_amt);c=mix(c,vec3(0.95,0.92,0.85),e*P_amt);c*=1.0-(1.0-smoothstep(0.0,0.03,v.y))*0.1*P_amt;}
 else{c=mix(c,P_col,e*P_amt);c+=smoothstep(0.02,0.0,abs(v.y-P_w*0.12-0.01))*0.15*P_amt;}return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'grunge',n:'Grunge',c:'Texture',a:'dirt dust scratches stains rust distressed',p:[S('mode','Style',['Dirt','Rust','Dust & scratches']),R('amt','Amount',0,1,.01,.5),R('scale','Scale',.3,4,.01,1),R('scr','Scratches',0,1,.01,.4),C('col','Dirt color','#3b2f22')],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec2 p=uv*vec2(u_res.x/u_res.y,1.0)*4.0/P_scale+u_seed;float st=smoothstep(0.45,0.8,fbm(p))*P_amt;
 vec3 dc=P_mode>0.5&&P_mode<1.5?vec3(0.55,0.25,0.08):P_col;if(P_mode<1.5)c=mix(c,c*dc*1.6,st);else c=mix(c,c*0.8,st*0.4);
 float sc=step(0.997-P_scr*0.006,vnoise(vec2(uv.x*800.0+fbm(uv*3.0)*20.0,uv.y*4.0)));float dt=step(1.0-P_amt*0.004,hash(floor(uv*u_res/max(1.0,1.2*PX))+u_seed));
 c=mix(c,vec3(P_mode>1.5?0.95:0.1),max(sc*P_scr,dt));return vec4(clamp(c,0.0,1.0),1.0);}`},
/* ---------------- ART ---------------- */
{id:'pencil',n:'Pencil drawing',c:'Art',a:'sketch graphite',p:[R('str','Line strength',0,3,.01,1.2),R('w','Line width',1,10,.1,3),R('hatch','Shading',0,1,.01,.5),C('lead','Graphite','#2b2b2e'),C('paper','Paper','#f6f3ec'),B('color','Keep color')],g:`
vec4 fx(vec2 uv){float l=luma(T(uv).rgb);float b=luma(blurAt(uv,P_w*2.0*PX));float s=clamp(l/max(b,0.02),0.0,1.0);s=pow(s,P_str*3.0);
 vec2 q=rot(0.6)*(uv*u_res);float hl=vnoise(vec2(q.x/(1.5*PX),q.y/(18.0*PX)));float sh=step(hl,(1.0-l)*P_hatch*1.2);float v=s*(1.0-sh*0.5);
 vec3 base=P_color>0.5?mix(P_paper,T(uv).rgb,0.5):P_paper;return vec4(mix(P_lead,base,v),1.0);}`},
{id:'scribble',n:'Scribble',c:'Art',a:'scribble frames boiling lines doodle animated sketch',p:[R('dens','Line density',2,60,.5,10),R('chaos','Chaos',0,1,.01,.5),R('w','Line width',.1,1,.01,.35),B('frames','Animated frames'),R('fps','Frames per second',1,24,1,8),S('cm','Color',['Ink','Image colors']),C('ink','Ink','#16161a'),C('paper','Paper','#f4f1ea')],anim:v=>v.frames>.5,g:`
vec4 fx(vec2 uv){vec3 col=T(uv).rgb;float l=luma(col);float t=P_frames>0.5?floor(u_time*P_fps):0.0;vec2 p=uv*u_res/(P_dens*PX);float ink=0.0;
 for(int k=0;k<4;k++){float fk=float(k);if(l<0.85-fk*0.2){vec2 q=rot(fk*0.9+0.3+t*0.37)*p;float v=q.y+fbm(q*0.15+t*3.1+fk*5.0)*P_chaos*6.0;float d=abs(fract(v)-0.5)*2.0;ink=max(ink,1.0-smoothstep(P_w*0.5,P_w*0.5+0.15,d));}}
 vec3 ic=P_cm>0.5?col*0.8:P_ink;return vec4(mix(P_paper,ic,ink),1.0);}`},
{id:'painting',n:'Painting',c:'Art',a:'oil painting old painting kuwahara brush painterly impasto',p:[R('rad','Brush size',1,12,.1,4),R('canvas','Canvas texture',0,1,.01,.35),R('sat','Saturation',0,2,.01,1.1),R('varnish','Old varnish',0,1,.01,0)],g:`
vec4 fx(vec2 uv){vec2 s=P_rad*PX/u_res;vec3 m[4];vec3 v[4];vec3 bestM=vec3(0.0);float bestV=1e9;
 for(int q=0;q<4;q++){vec2 o=q==0?vec2(-1.0,-1.0):q==1?vec2(1.0,-1.0):q==2?vec2(-1.0,1.0):vec2(1.0,1.0);vec3 a=vec3(0.0),a2=vec3(0.0);
  for(int j=0;j<3;j++)for(int i=0;i<3;i++){vec3 c=T(uv+o*vec2(float(i),float(j))*s).rgb;a+=c;a2+=c*c;}a/=9.0;vec3 vv=a2/9.0-a*a;float tv=vv.r+vv.g+vv.b;if(tv<bestV){bestV=tv;bestM=a;}}
 vec3 c=mix(vec3(luma(bestM)),bestM,P_sat);vec2 w=uv*u_res/(2.5*PX);float cv=(sin(w.x)*sin(w.y))*0.5+0.5;c*=1.0-P_canvas*0.12*cv;
 c=mix(c,c*vec3(1.05,0.95,0.7),P_varnish);c=mix(c,c*0.85+0.08*vec3(0.6,0.45,0.2),P_varnish*smoothstep(0.4,0.8,fbm(uv*5.0)));return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'watercolor',n:'Watercolor',c:'Art',a:'aquarelle paint wash',p:[R('bleed','Bleed',1,30,.5,8),R('edge','Edge darkening',0,1,.01,.5),R('gran','Pigment granulation',0,1,.01,.4),R('levels','Color steps',2,16,1,7),C('paper','Paper','#f7f3ea')],g:`
vec4 fx(vec2 uv){vec2 wob=(vec2(fbm(uv*12.0),fbm(uv*12.0+3.0))-0.5)*0.006;vec3 a=blurAt(uv+wob,P_bleed*PX);vec3 b=blurAt(uv+wob,P_bleed*2.5*PX);
 vec3 c=floor(a*P_levels+0.5)/P_levels;float e=clamp(length(a-b)*4.0,0.0,1.0);c*=1.0-e*P_edge*0.5;c*=1.0-(fbm(uv*u_res/(3.0*PX))-0.5)*P_gran*0.4;
 c=mix(P_paper,c,0.85+0.15*fbm(uv*4.0));return vec4(clamp(c*mix(vec3(1.0),P_paper,0.3),0.0,1.0),1.0);}`},
{id:'spray',n:'Spray paint',c:'Art',a:'stencil graffiti street art aerosol drips',p:[R('thr','Threshold',0,1,.01,.45),R('spray','Overspray',0,30,.5,6),R('drips','Drips',0,1,.01,.4),C('paint','Paint','#151515'),S('bgm','Ground',['Wall','Image','Plain']),C('wall','Wall color','#d9d2c3')],g:`
float cov(vec2 uv){return step(luma(T(uv).rgb),P_thr);}
vec4 fx(vec2 uv){vec2 j=(vec2(hash(uv*u_res+u_seed),hash(uv*u_res+u_seed+3.1))-0.5)*P_spray*PX/u_res*2.0;float c=cov(uv+j);
 float dr=0.0;float col=floor(uv.x*u_res.x/(3.0*PX));if(hash(vec2(col,u_seed))<P_drips*0.3){float len=hash(vec2(col,1.0+u_seed))*0.15;for(int i=1;i<8;i++){dr=max(dr,cov(uv+vec2(0.0,len*float(i)/7.0)));}}
 c=max(c,dr*step(abs(fract(uv.x*u_res.x/(3.0*PX))-0.5),0.3));vec3 bg=P_bgm<0.5?P_wall*(0.85+0.15*fbm(uv*u_res/(8.0*PX))):P_bgm<1.5?T(uv).rgb:vec3(0.95);return vec4(mix(bg,P_paint,c*(0.85+0.15*hash(uv*u_res))),1.0);}`},
{id:'papercut',n:'Paper cutout',c:'Art',a:'paper cut layers collage shadow',p:[R('layers','Layers',2,8,1,4),R('shadow','Shadow',0,30,.5,8),R('so','Shadow strength',0,1,.01,.5),S('pal','Palette',['Image colors','Warm','Cool','Mono'])],g:`
float lv(vec2 uv){return floor(luma(blurAt(uv,2.5*PX))*P_layers);}
vec4 fx(vec2 uv){float k=lv(uv);vec3 c;float t=k/(P_layers-1.0);
 if(P_pal<0.5){vec3 b=blurAt(uv,3.0*PX);c=floor(b*P_layers)/P_layers+0.08;}else if(P_pal<1.5)c=mix(vec3(0.4,0.1,0.1),vec3(1.0,0.85,0.6),t);else if(P_pal<2.5)c=mix(vec3(0.05,0.15,0.3),vec3(0.75,0.92,0.95),t);else c=vec3(0.15+t*0.8);
 float s=lv(uv+vec2(-0.5,0.8)*P_shadow*PX/u_res)>k?1.0:0.0;c*=1.0-s*P_so*0.5;c*=0.96+0.04*fbm(uv*u_res/(4.0*PX));return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'emboss',n:'Emboss',c:'Art',a:'relief emboss dirt stamped',p:[R('str','Strength',0,10,.05,3),R('angle','Light angle',0,360,1,135),R('d','Depth',.5,8,.1,1.5),S('mode','Style',['Gray relief','Color relief','Emboss dirt']),R('dirt','Dirt',0,1,.01,.5)],g:`
vec4 fx(vec2 uv){vec2 d=vec2(cos(radians(P_angle)),sin(radians(P_angle)))*P_d*PX/u_res;float e=luma(T(uv-d).rgb)-luma(T(uv+d).rgb);vec3 c;
 if(P_mode<0.5)c=vec3(0.5+e*P_str);else if(P_mode<1.5)c=T(uv).rgb+e*P_str*0.5;else{c=vec3(0.55+e*P_str)*vec3(0.95,0.9,0.82);c*=1.0-smoothstep(0.4,0.8,fbm(uv*u_res/(30.0*PX)+u_seed))*P_dirt*0.5;c*=1.0-(fbm(uv*u_res/(3.0*PX))-0.5)*P_dirt*0.3;}
 return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'bevel',n:'Bevel',c:'Art',a:'bevel wave ribs tiles lens 3d relief',p:[S('mode','Shape',['Tiles','Wave ribs','Bubble lens']),R('count','Count',1,60,.5,8),R('size','Bevel size',0,1,.01,.3),R('str','Light',0,1,.01,.6),R('refr','Refraction',0,1,.01,.3),R('angle','Light angle',0,360,1,135)],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 p=uv*asp*P_count;vec2 n=vec2(0.0);vec2 f=fract(p)-0.5;
 if(P_mode<0.5){vec2 a=abs(f);float e=max(a.x,a.y);float b=smoothstep(0.5-P_size*0.5,0.5,e);n=(a.x>a.y?vec2(sign(f.x),0.0):vec2(0.0,sign(f.y)))*b;}
 else if(P_mode<1.5){float y=p.y+sin(p.x*0.8)*0.5;float s=sin(y*6.2832);n=vec2(0.0,cos(y*6.2832))*(0.3+P_size);n.x=n.y*cos(p.x*0.8)*0.4;}
 else{float r=length(f)*2.0;n=r<1.0?f*2.0*pow(r,1.0+P_size*3.0)/max(r,1e-3):vec2(0.0);}
 vec2 L=vec2(cos(radians(P_angle)),sin(radians(P_angle)));vec3 c=T(uv-n/asp/P_count*P_refr*0.5).rgb;c*=1.0+dot(n,L)*P_str*0.6;return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'contour',n:'Contour lines',c:'Art',a:'topographic iso lines map',p:[R('levels','Levels',2,60,1,14),R('w','Line width',.5,6,.1,1.2),S('mode','Style',['Lines on paper','Lines over image','Filled bands']),R('smooth','Smoothing',0,20,.5,4),C('lc','Line color','#1b2a3a'),C('paper','Paper','#f2eee3')],g:`
float lvl(vec2 uv){return floor(luma(blurAt(uv,P_smooth*PX))*P_levels);}
vec4 fx(vec2 uv){vec2 e=P_w*PX/u_res;float a=lvl(uv);float ln=(lvl(uv+vec2(e.x,0.0))!=a||lvl(uv+vec2(0.0,e.y))!=a)?1.0:0.0;
 vec3 base=P_mode<0.5?P_paper:P_mode<1.5?T(uv).rgb:mix(P_paper,P_lc,a/P_levels*0.8);return vec4(mix(base,P_lc,ln),1.0);}`},
{id:'mixedmedia',n:'Mixed media',c:'Art',a:'collage cut regions',p:[R('cells','Pieces',2,20,.5,5),R('edge','Torn edges',0,1,.01,.5),R('seed','Shuffle',0,100,1,7)],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 q=uv*asp*P_cells+P_seed+(vec2(fbm(uv*9.0),fbm(uv*9.0+2.0))-0.5)*P_edge*0.8;vec4 v=voro(q);float k=floor(v.z*6.0);vec3 c=T(uv).rgb;float l=luma(c);
 if(k<0.5)c=c;else if(k<1.5)c=mix(vec3(0.95,0.93,0.88),vec3(0.1),1.0-smoothstep(sqrt(1.0-l)*1.1-0.1,sqrt(1.0-l)*1.1+0.1,length(fract(uv*u_res/(6.0*PX))-0.5)*2.0));
 else if(k<2.5)c=floor(c*3.0+0.5)/3.0;else if(k<3.5)c=1.0-c;else if(k<4.5)c=vec3(step(0.5,l))*vec3(0.95,0.2,0.25)+vec3(0.05);else c=T(uv+(vec2(v.z,v.w)-0.5)*0.05).rgb*vec3(0.8,0.9,1.1);
 c=mix(c,vec3(0.97,0.96,0.92),(1.0-smoothstep(0.0,0.02+P_edge*0.03,v.y))*step(0.01,P_edge));return vec4(clamp(c,0.0,1.0),1.0);}`},
{id:'stitch',n:'Digital tapestry',c:'Art',a:'digital gobelen cross stitch embroidery knit weave',p:[R('size','Stitch size',3,40,.5,8),S('style','Style',['Cross stitch','Tapestry weave','Knit']),R('levels','Color steps',2,32,1,10),R('thread','Thread shading',0,1,.01,.6),C('bg','Fabric','#e8e0d0')],g:`
vec4 fx(vec2 uv){float s=P_size*PX;vec2 p=uv*u_res/s;vec2 cell=floor(p);vec2 f=fract(p);vec3 col=floor(T((cell+0.5)*s/u_res).rgb*P_levels+0.5)/P_levels;float m;float sh;
 if(P_style<0.5){float d1=abs(f.x-f.y);float d2=abs(f.x+f.y-1.0);m=max(1.0-smoothstep(0.12,0.2,d1),1.0-smoothstep(0.12,0.2,d2));sh=1.0-min(d1,d2)*3.0;}
 else if(P_style<1.5){bool hz=mod(cell.x+cell.y,2.0)<0.5;float t=hz?f.y:f.x;m=1.0;sh=sin(t*3.1416)*0.8+0.2;sh*=0.85+0.15*sin((hz?f.x:f.y)*25.0);}
 else{vec2 g=vec2(abs(f.x-0.5)*2.0,f.y);float v=abs(g.y-g.x*0.6-0.2);m=1.0-smoothstep(0.35,0.45,v);sh=1.0-v*1.5;}
 return vec4(mix(P_bg*(0.9+0.1*hash(floor(uv*u_res/max(1.0,PX)))),col*mix(1.0,sh,P_thread),m),1.0);}`},
/* ---------------- RETRO ---------------- */
{id:'retro',n:'Retro device',c:'Retro',a:'gameboy camera handheld 4-shade macpaint 1-bit apple ii early computer nokia 3310 phone lcd ps1 32-bit console receipt thermal printer msx ascii 8-bit micro',p:[S('dev','Device',['Handheld 4-shade camera','1-bit paint program','Early home computer','Phone LCD','32-bit console','Thermal receipt','8-bit micro text']),R('px','Pixel size',1,16,.5,4),R('con','Contrast',.3,3,.01,1.15),B('dith','Dither',1),R('wobble','Wobble',0,1,.01,.4)],anim:v=>v.dev==4&&v.wobble>0,g:`
vec3 near6(vec3 c){vec3 p0=vec3(0.0),p1=vec3(1.0),p2=vec3(0.08,0.8,0.1),p3=vec3(0.75,0.1,0.95),p4=vec3(1.0,0.45,0.05),p5=vec3(0.1,0.45,1.0);vec3 b=p0;float d=distance(c,p0);
 float e=distance(c,p1);if(e<d){d=e;b=p1;}e=distance(c,p2);if(e<d){d=e;b=p2;}e=distance(c,p3);if(e<d){d=e;b=p3;}e=distance(c,p4);if(e<d){d=e;b=p4;}e=distance(c,p5);if(e<d){b=p5;}return b;}
vec4 fx(vec2 uv){float s=max(1.0,P_px*PX);vec2 sz=vec2(s);if(P_dev>1.5&&P_dev<2.5)sz.x*=2.0;
 vec2 u=uv;if(P_dev>3.5&&P_dev<4.5){vec2 blk=floor(uv*16.0);u+=(vec2(hash(blk+floor(u_time*8.0)),hash(blk+3.0+floor(u_time*8.0)))-0.5)*0.004*P_wobble;}
 vec2 p=floor(u*u_res/sz);vec2 cu=(p+0.5)*sz/u_res;vec3 c=clamp((T(cu).rgb-0.5)*P_con+0.5,0.0,1.0);float l=luma(c);float th=P_dith>0.5?b4(p)-0.5:0.0;
 if(P_dev<0.5){float q=clamp(floor(l*3.0+th+0.5),0.0,3.0);vec3 a=vec3(0.06,0.22,0.06),b=vec3(0.19,0.38,0.19),cc=vec3(0.55,0.67,0.06),d=vec3(0.61,0.74,0.06);return vec4(q<0.5?a:q<1.5?b:q<2.5?cc:d,1.0);}
 if(P_dev<1.5){float q=step(b8(p),l);return vec4(vec3(q),1.0);}
 if(P_dev<2.5)return vec4(near6(c+th*0.3),1.0);
 if(P_dev<3.5){float q=step(P_dith>0.5?b4(p):0.5,l);vec2 f=fract(u*u_res/sz);float g=step(0.12,f.x)*step(0.12,f.y);return vec4(mix(vec3(0.78,0.81,0.63),mix(vec3(0.26,0.32,0.24),vec3(0.78,0.81,0.63),q),g),1.0);}
 if(P_dev<4.5){vec3 q=floor(c*31.0+th*0.8+0.5)/31.0;return vec4(q,1.0);}
 if(P_dev<5.5){float q=step(b8(p),l*1.1);float fade=0.85+0.15*vnoise(vec2(uv.y*40.0,2.0));vec3 ink=vec3(0.22)*fade+0.1;return vec4(mix(ink,vec3(0.97,0.96,0.93),q),1.0);}
 vec2 cs=vec2(8.0,8.0)*s/u_res*1.0;vec2 cc2=(floor(uv/cs)+0.5)*cs;vec3 col=T(cc2).rgb;float li=luma(col);float idx=floor(clamp(li,0.0,0.999)*16.0);vec2 f=fract(uv/cs);
 float g=texture2D(u_aux,vec2((idx+f.x)/16.0,1.0-(1.0+1.0-f.y)/4.0)).r;vec3 pc=floor(col*3.0+0.5)/3.0;return vec4(mix(vec3(0.0,0.0,0.4),pc,g),1.0);}`},
{id:'led',n:'LED screen',c:'Retro',a:'led wall pink led jumbotron billboard',p:[R('size','LED pitch',2,40,.5,8),S('mode','Mode',['Full color','Single color']),C('tint','LED color','#ff3aa0'),R('glow','Glow',0,2,.01,.8),R('gap','Gap',0,1,.01,.35),R('off','Off brightness',0,.3,.005,.06)],g:`
vec4 fx(vec2 uv){float s=P_size*PX;vec2 p=uv*u_res/s;vec2 c=floor(p);vec2 f=fract(p)-0.5;vec3 col=T((c+0.5)*s/u_res).rgb;if(P_mode>0.5)col=P_tint*luma(col)*1.3;
 float r=0.5-P_gap*0.35;float d=length(f);float m=1.0-smoothstep(r-0.05,r,d);float g=(1.0-smoothstep(r,0.75,d))*P_glow*0.35;vec3 base=(P_mode>0.5?P_tint:vec3(1.0))*P_off;
 return vec4(clamp(mix(base*m,col,m)+col*g,0.0,1.0),1.0);}`},
{id:'tv',n:'TV set',c:'Retro',a:'tv television old set bezel screen',p:[S('mode','Set',['Old set','Portable','Monitor']),R('curve','Curvature',0,1,.01,.5),R('scan','Scanlines',0,1,.01,.45),R('noise','Noise',0,1,.01,.15),C('bez','Bezel','#2a2622'),R('glare','Glare',0,1,.01,.35)],anim:v=>v.noise>0,g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);float m=P_mode<0.5?0.1:P_mode<1.5?0.16:0.05;vec2 p=(uv-0.5)/(1.0-m*2.0);vec2 q=p*(1.0+P_curve*0.3*dot(p,p));vec2 s=q+0.5;
 vec2 b=abs(q)*2.0;float rr=P_mode<1.5?0.18:0.06;vec2 dd=max(b-(1.0-rr),0.0);float inside=1.0-smoothstep(rr-0.01,rr,length(dd));
 vec3 bez=P_bez*(0.85+0.15*fbm(uv*u_res/(6.0*PX)));bez*=1.0+0.25*smoothstep(0.08,0.0,abs(length(dd)-rr-0.02));
 if(inside<0.01)return vec4(bez,1.0);vec3 c=T(clamp(s,0.0,1.0)).rgb;c*=1.0-P_scan*0.5*step(0.5,fract(s.y*u_res.y/(3.0*PX)));
 c+=(hash(uv*u_res+fract(u_time)*99.0)-0.5)*P_noise*0.3;c*=1.0-smoothstep(0.6,1.2,length(q*1.4));c+=P_glare*0.25*smoothstep(0.35,0.0,length(q-vec2(-0.25,0.3))*1.2);
 return vec4(mix(bez,clamp(c,0.0,1.0),inside),1.0);}`},
{id:'photobooth',n:'Photo booth',c:'Retro',a:'photo strip four frames',p:[S('layout','Layout',['Strip of 4','2 × 2','Strip of 3']),S('tone','Tone',['Black & white','Mixed tints','Original']),R('gap','Border',0,60,.5,16),C('border','Border color','#f4f1ea'),R('vary','Frame variation',0,1,.01,.4)],g:`
vec4 fx(vec2 uv){vec2 n=P_layout<0.5?vec2(1.0,4.0):P_layout<1.5?vec2(2.0,2.0):vec2(1.0,3.0);vec2 cell=floor(uv*n);vec2 f=fract(uv*n);vec2 gp=P_gap*PX*n/u_res;
 if(f.x<gp.x||f.y<gp.y*0.5||f.x>1.0-gp.x||f.y>1.0-gp.y*0.5)return vec4(P_border,1.0);float h=hash(cell+u_seed);vec2 g=(f-gp*vec2(1.0,0.5))/(1.0-gp*vec2(2.0,1.0));
 vec2 frame=n.x/n.y*u_res.x/u_res.y>1.0?vec2(1.0,n.y/n.x*u_res.y/u_res.x*n.x/n.y):vec2(1.0);vec2 u=0.5+(g-0.5)/(1.0+h*P_vary*0.3)+(vec2(h,hash(cell+2.0))-0.5)*P_vary*0.1;
 vec3 c=T(u).rgb;if(P_tone<0.5)c=vec3(luma(c))*1.05;else if(P_tone<1.5)c=mix(vec3(luma(c)),c,0.3)*hsv2rgb(vec3(h,0.25,1.0));return vec4(c,1.0);}`},
{id:'windows',n:'Window cascade',c:'Retro',a:'messy desktop windows pop ups os',p:[R('count','Windows',1,12,1,6),R('scale','Window size',.2,1,.01,.55),R('spread','Spread',0,1,.01,.6),C('bar','Title bar','#1f3fbf'),C('bg','Desktop','#3a8a8a')],g:`
vec4 fx(vec2 uv){vec3 c=P_bg;for(int i=0;i<12;i++){float fi=float(i);if(fi<P_count){vec2 sz=vec2(P_scale,P_scale)*(0.75+hash(vec2(fi,u_seed))*0.5);vec2 pos=0.5-sz*0.5+(vec2(hash(vec2(fi,1.0+u_seed)),hash(vec2(fi,2.0+u_seed)))-0.5)*P_spread*(1.0-sz);
  vec2 f=(uv-pos)/sz;vec2 sf=(uv-pos-vec2(0.008,-0.012))/sz;if(sf.x>0.0&&sf.y>0.0&&sf.x<1.0&&sf.y<1.0&&!(f.x>0.0&&f.y>0.0&&f.x<1.0&&f.y<1.0))c*=0.6;
  if(f.x>0.0&&f.y>0.0&&f.x<1.0&&f.y<1.0){float bar=0.07;if(f.y>1.0-bar)c=P_bar*(0.8+0.4*f.x);else{vec2 g=vec2(f.x,f.y/(1.0-bar));c=T(pos+g*sz).rgb;}
   vec2 e=min(f,1.0-f)*u_res*sz/PX;if(min(e.x,e.y)<2.0)c=vec3(0.85);}}}return vec4(c,1.0);}`},
/* ---------------- PATTERN / OVERLAY ---------------- */
{id:'stripe',n:'Stripe',c:'Pattern',a:'lines stripes bands',p:[R('w','Stripe width',2,120,.5,14),R('angle','Angle',0,180,1,45),S('mode','Mode',['Width by brightness','Two colors','Image in stripes','Shifted stripes']),C('c1','Color one','#141414'),C('c2','Color two','#f3efe6'),R('shift','Shift',0,60,.5,10)],g:`
vec4 fx(vec2 uv){vec2 q=rot(radians(P_angle))*(uv*u_res);float s=P_w*PX;float f=fract(q.y/s);float id=floor(q.y/s);vec3 c=T(uv).rgb;float l=luma(c);
 if(P_mode<0.5)return vec4(mix(P_c2,P_c1,step(f,1.0-l)),1.0);if(P_mode<1.5)return vec4(mix(P_c1,P_c2,step(0.5,fract(q.y/s+l))),1.0);
 if(P_mode<2.5)return vec4(mix(P_c2,c,step(0.5,f)),1.0);vec2 dir=rot(-radians(P_angle))*vec2(1.0,0.0);return T(uv+dir*(mod(id,2.0)-0.5)*P_shift*PX/u_res*2.0);}`},
{id:'confetti',n:'Star confetti',c:'Pattern',a:'sparkles glitter stars overlay',p:[S('shape','Shape',['Stars','Sparkles','Confetti']),R('dens','Density',0,1,.01,.3),R('size','Size',2,80,.5,16),S('cm','Colors',['Image colors','Gold','Rainbow','White']),SPD(0)],anim:v=>v.speed>0,g:`
float star5(vec2 p,float r){float a=atan(p.x,p.y);float s=6.2832/5.0;a=mod(a+s*0.5,s)-s*0.5;vec2 q=length(p)*vec2(cos(a),abs(sin(a)));return q.x*0.8+q.y*2.0-r;}
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float s=P_size*PX*2.5;vec2 p=uv*u_res/s;p.y+=u_time*P_speed*0.5;vec2 id=floor(p);vec2 f=fract(p)-0.5;float h=hash(id+u_seed);if(h>P_dens)return vec4(c,1.0);
 f+=(vec2(hash(id+1.0),hash(id+2.0))-0.5)*0.4;f=rot(hash(id+3.0)*6.28+u_time*P_speed)*f;float sz=0.12+hash(id+4.0)*0.2;float m;
 if(P_shape<0.5)m=1.0-smoothstep(-0.01,0.01,star5(f,sz));else if(P_shape<1.5){float d=min(abs(f.x)*6.0+abs(f.y),abs(f.y)*6.0+abs(f.x));m=1.0-smoothstep(sz*0.8,sz,d);}else{m=step(abs(f.x),sz*0.5)*step(abs(f.y),sz*0.2);}
 vec3 col=P_cm<0.5?T((id+0.5)*s/u_res).rgb*1.3:P_cm<1.5?vec3(1.0,0.82,0.35)*(0.8+0.4*h):P_cm<2.5?hsv2rgb(vec3(hash(id+5.0),0.8,1.0)):vec3(1.0);return vec4(mix(c,col,m),1.0);}`},
{id:'blobtrack',n:'Blob tracker',c:'Pattern',a:'tracking boxes hud computer vision annotations',p:[R('thr','Threshold',0,1,.01,.6),R('cells','Grid',4,40,1,12),R('box','Box size',.2,1,.01,.6),S('mode','Track',['Bright areas','Dark areas','Edges']),C('col','Color','#39ff88'),B('links','Connect boxes',1)],g:`
float sc(vec2 c,vec2 n){vec3 s=T((c+0.5)/n).rgb;float l=luma(s);if(P_mode<0.5)return l;if(P_mode<1.5)return 1.0-l;vec2 e=0.5/n;return clamp(abs(luma(T((c+0.5)/n+vec2(e.x,0.0)).rgb)-luma(T((c+0.5)/n-vec2(e.x,0.0)).rgb))*6.0,0.0,1.0);}
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec2 n=vec2(P_cells*u_res.x/u_res.y,P_cells);vec2 cell=floor(uv*n);vec2 f=fract(uv*n)-0.5;float v=sc(cell,n);float on=step(P_thr,v)*step(0.4,hash(cell+u_seed));
 float w=PX*1.5*n.y/u_res.y;float b=P_box*0.5*(0.6+0.4*v);vec2 a=abs(f);float box=on*step(max(a.x,a.y),b)*step(b-w,max(a.x,a.y));
 float ln=0.0;if(P_links>0.5&&on>0.5){vec2 r=cell+vec2(1.0,0.0);if(step(P_thr,sc(r,n))*step(0.4,hash(r+u_seed))>0.5)ln=step(abs(f.y),w*0.5)*step(b,f.x);}
 float dot1=on*(1.0-step(w*1.5,length(f)));return vec4(mix(c,P_col,clamp(box+ln+dot1,0.0,1.0)),1.0);}`},
{id:'liquidlines',n:'Liquid lines',c:'Pattern',a:'flowing lines displaced lines',p:[R('lines','Lines',5,200,1,60),R('amp','Flow',0,2,.01,.6),R('w','Line weight',0,1,.01,.5),S('mode','Color',['Ink on paper','Image colors']),C('ink','Ink','#101418'),C('paper','Paper','#f1eee6'),SPD(0)],anim:v=>v.speed>0,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float l=luma(blurAt(uv,3.0*PX));float v=(uv.y+(l-0.5)*P_amp*0.15+(fbm(uv*3.0+u_time*P_speed*0.2)-0.5)*P_amp*0.08)*P_lines;
 float w=P_w*(1.0-l)*0.9+0.05;float d=abs(fract(v)-0.5)*2.0;float m=1.0-smoothstep(w-0.1,w+0.1,d);vec3 ink=P_mode<0.5?P_ink:c;return vec4(mix(P_mode<0.5?P_paper:vec3(0.04),ink,m),1.0);}`},
{id:'linestretch',n:'1D stretch',c:'Pattern',a:'1d slit scan line stretch pixel stretch',p:[S('mode','Mode',['Stretch row','Stretch column','Slit scan (time)']),R('pos','Position',0,1,.005,.5),R('start','Start',0,1,.005,.5),R('speed','Scan speed',0.5,10,.1,2)],h:true,anim:v=>v.mode>1.5,g:`
vec4 fx(vec2 uv){if(P_mode<0.5)return uv.y<P_start?T(vec2(uv.x,P_pos)):T(uv);if(P_mode<1.5)return uv.x>P_start?T(vec2(P_pos,uv.y)):T(uv);
 float dx=P_speed*PX/u_res.x;if(uv.x<dx)return T(vec2(P_pos,uv.y));return texture2D(u_prev,uv-vec2(dx,0.0));}`},
{id:'selfblend',n:'Layer mix',c:'Pattern',a:'self blend double exposure mirror blend',p:[S('xf','Copy',['Flip horizontal','Flip vertical','Rotate 180°','Offset','Zoomed']),S('bm','Blend',['Screen','Multiply','Difference','Overlay','Add','Lighten','Darken']),R('amt','Amount',0,1,.01,.6),R('off','Offset',0,1,.01,.2)],g:`
vec4 fx(vec2 uv){vec3 a=T(uv).rgb;vec2 u=P_xf<0.5?vec2(1.0-uv.x,uv.y):P_xf<1.5?vec2(uv.x,1.0-uv.y):P_xf<2.5?1.0-uv:P_xf<3.5?fract(uv+P_off):0.5+(uv-0.5)/(1.0+P_off*2.0);vec3 b=T(u).rgb;vec3 o;
 if(P_bm<0.5)o=1.0-(1.0-a)*(1.0-b);else if(P_bm<1.5)o=a*b;else if(P_bm<2.5)o=abs(a-b);else if(P_bm<3.5)o=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,a));else if(P_bm<4.5)o=min(a+b,1.0);else if(P_bm<5.5)o=max(a,b);else o=min(a,b);
 return vec4(mix(a,o,P_amt),1.0);}`},
/* ---------------- TEXTURE ---------------- */
{id:'noise',n:'Noise',c:'Texture',a:'white noise color noise perlin',p:[S('type','Type',['White','Color','Soft (value)','Clouds']),R('amt','Amount',0,1,.01,.3),R('scale','Scale',.5,40,.1,1),S('blend','Apply',['Add','Overlay','Multiply']),B('live','Animated',1)],anim:v=>v.live>.5,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float t=P_live>0.5?floor(u_time*24.0):0.0;vec2 p=uv*u_res/(P_scale*PX);vec3 n;
 if(P_type<0.5)n=vec3(hash(floor(p)+t));else if(P_type<1.5)n=vec3(hash(floor(p)+t),hash(floor(p)+t+3.1),hash(floor(p)+t+7.7));else if(P_type<2.5)n=vec3(vnoise(p*0.5+t));else n=vec3(fbm(p*0.05+t*0.05));
 vec3 o=P_blend<0.5?c+(n-0.5)*P_amt:P_blend<1.5?mix(c,mix(2.0*c*n,1.0-2.0*(1.0-c)*(1.0-n),step(0.5,c)),P_amt):c*mix(vec3(1.0),n,P_amt);return vec4(clamp(o,0.0,1.0),1.0);}`},
{id:'static',n:'Static grain',c:'Texture',a:'tv static snow interference',p:[R('amt','Amount',0,1,.01,.4),R('size','Size',.5,8,.1,1.5),R('flicker','Flicker',0,1,.01,.3),R('lines','Line noise',0,1,.01,.3)],anim:always,g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;float t=floor(u_time*30.0);float n=hash(floor(uv*u_res/max(1.0,P_size*PX))+t*13.7);float row=hash(vec2(floor(uv.y*u_res.y/(2.0*PX)),t));
 c=mix(c,vec3(n),P_amt*0.6);c+=(row-0.5)*P_lines*0.25;c*=1.0+(hash(vec2(t,4.0))-0.5)*P_flicker*0.3;return vec4(clamp(c,0.0,1.0),1.0);}`},
];
return L;})();

/* Variants: each becomes its own tile in the picker, sharing its base shader. [base id, name, preset values, extra search words, category] */
window.FXVARIANTS=(function(){
const V=[];const add=(b,n,v,a,c)=>V.push({b,n,v,a:a||'',c});
const lib=Object.fromEntries(window.FXMORE.map(f=>[f.id,f]));
const opts=(id,k)=>lib[id].p.find(p=>p.k===k).o;
// every option of a dropdown as its own tile
const each=(id,k,name,skip,extra)=>opts(id,k).forEach((o,i)=>{if(i===skip)return;add(id,name(o),Object.assign({[k]:i},extra||{}))});
each('looks','look',o=>o,1);
each('film','stock',o=>o==='Black & white'?'Black & white film':o==='Infrared'?'Infrared film':o==='Vintage'?'Vintage film':o,0);
each('retro','dev',o=>o,0);
each('paper','type',o=>({'Smooth':'Smooth paper','Rough fiber':'Rough paper','Watercolor':'Watercolor paper','Thin (show-through)':'Thin paper print','Tracing':'Tracing paper','Wet':'Wet paper','Paper towel':'Paper towel print','Newsprint':'Newsprint paper'})[o],0);
each('scan','type',o=>o,0);
each('vprint','mode',o=>o,0);
each('cracks','mode',o=>o,0);
each('texdisp','tex',o=>o+' displacement',0);
each('tileshift','mode',o=>'Tile '+o.toLowerCase(),0);
each('gridsplit','mode',o=>'Grid '+o.toLowerCase(),0);
each('stitch','style',o=>o,0);
each('noise','type',o=>o+' noise',0);
each('strobe','mode',o=>o+' strobe',0);
each('trails','mode',o=>o+' trails',0);
each('lumapulse','mode',o=>o,0);
each('tv','mode',o=>o+' TV',0);
each('photobooth','layout',o=>'Photo booth '+o.toLowerCase(),0);
each('grunge','mode',o=>o,0);
each('stripe','mode',o=>o+' stripes',0);
each('confetti','shape',o=>o,0);
each('blobtrack','mode',o=>'Tracker: '+o.toLowerCase(),0);
each('cubify','mode',o=>o,0);
each('texblur','mode',o=>o+' blur',0);
each('interlace','mode',o=>o+' interlace',0);
each('scatter','mode',o=>o+' scatter',0);
each('solarize','mode',o=>o+' solarize',0);
each('modulation','mode',o=>o+' modulation',0);
each('contour','mode',o=>'Contour '+o.toLowerCase(),0);
each('selfblend','bm',o=>o+' self blend',0);
each('papercut','pal',o=>o+' paper cutout',0);
each('dotmatrix','mode',o=>'Dot matrix: '+o.toLowerCase(),0);
each('jpeg','mode',o=>o==='Damaged'?'Damaged JPEG':'JPEG '+o.toLowerCase(),0);
add('jpeg','JPEG compression',{mode:0});
each('thermal','pal',o=>'Thermal '+o.toLowerCase(),0);
add('thermal','Thermal camera',{hud:1,pal:0},'camera hud');add('thermal','Thermal scan',{scan:.6,pal:1},'scanner');
add('riso','Grainy riso',{grain:.75,dot:2});add('riso','Gritty risograph',{grain:.95,dot:3.5,mis:8});add('riso','Riso print (light / shadow)',{sep:1});add('riso','One-ink riso',{sep:2});
add('emboss','Color emboss',{mode:1});add('emboss','Emboss dirt',{mode:2});
add('bevel','Bevel wave',{mode:1,count:6});add('bevel','Bubble lens',{mode:2});
add('scribble','Scribble frames',{frames:1});add('scribble','Color scribble',{cm:1});
add('starglow','Star burst',{pts:2,len:.6,str:2});add('starglow','Six-point star',{pts:1});add('starglow','Rainbow star',{rainbow:1});
add('dof','Tilt shift',{mode:0,range:.08});add('dof','Center focus',{mode:1});add('dof','Screen DOF',{mode:2});
add('streaks','Cross streaks',{mode:1});add('streaks','Six-point streaks',{mode:2});
add('led','Pink LED',{mode:1,tint:'#ff3aa0'});add('led','Mono LED',{mode:1,tint:'#ffb000'});
add('linehalf','Wave halftone',{mode:1});add('linehalf','Circle halftone',{mode:2});
add('rgbhatch','RGB hatch on white',{mode:1});
add('text','Image in text',{mode:1});add('text','Text cutout',{mode:2});add('text','Inverted text',{mode:3});
add('framedrop','Choppy video',{rate:4,chaos:.5});
add('freeze','Freeze moving areas',{mode:1});
add('orb','Dark orb',{out:1});add('orb','Blurred orb',{out:2});
add('rect2polar','Inverted polar',{inv:1});
add('displace','Saturation displacement',{src:4});add('displace','Red channel displacement',{src:1});
add('spray','Spray over image',{bgm:1});add('spray','Plain stencil',{bgm:2});
add('painting','Old painting',{varnish:.7,canvas:.5},'old master');
add('pencil','Color pencil',{color:1});
add('squeegee','Horizontal squeegee',{dir:1});
add('pixelsort','Pixel sort up',{dir:1});add('pixelsort','Pixel sort sideways',{dir:2});
add('camshake','Heavy shake',{amt:.8,speed:10});
add('spin','Static spin',{speed:0,angle:90});
add('transform','Tile repeat',{tile:1,sc:.5});add('transform','Mirror tile',{tile:2,sc:.5});
add('perspective','Floor perspective',{ty:.7,tx:0});
add('tonal','Reinhard tone map',{mode:1});add('tonal','Flatten tones',{mode:2});
add('contrast','S-curve contrast',{mode:1});
add('mono','Red filter B&W',{mode:2,con:1.3});add('mono','Blue filter B&W',{mode:4});
add('huesat','Colorize',{colorize:1});
add('filmgrain','Color film grain',{color:1});add('filmgrain','Shadow grain',{resp:1});
add('ntsc','Heavy NTSC',{bleed:.9,crawl:.8,ring:.6});
return V;})();
