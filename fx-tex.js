/* FXLYR: upgraded texture + artistic effects. Replaces entries in window.FXMORE by id (keeps param keys so tiles/variants stay valid).
   u_tex2 = texture bank: R paper fibers, G crumple height, B stains/splatter, A scratches/dust. */
(function(){
const R=(k,l,min,max,step,v)=>({k,l,t:'r',min,max,step,v});
const S=(k,l,o,v=0)=>({k,l,t:'s',o,v});
const C=(k,l,v)=>({k,l,t:'c',v});
const B=(k,l,v=0)=>({k,l,t:'b',v});
const CX=()=>[R('cx','Center X',0,1,.01,.5),R('cy','Center Y',0,1,.01,.5)];
const NEW={
paper:{p:[S('type','Paper',['Smooth','Rough fiber','Watercolor','Thin (show-through)','Tracing','Wet','Paper towel','Newsprint']),R('amt','Amount',0,1,.01,.75),R('scale','Texture scale',.3,4,.01,1),C('tint','Paper color','#f2ecdf'),R('light','Light angle',0,360,1,135),R('relief','Relief',0,3,.01,1)],g:`
float ph(vec2 q,float m){vec4 t=TBm(q);
 if(m<0.5)return t.r*0.35;if(m<1.5)return t.r;if(m<2.5)return t.r*0.3+vnoise(q*70.0)*0.45+vnoise(q*160.0)*0.25;
 if(m<3.5)return t.r*0.5;if(m<4.5)return t.r*0.25;if(m<5.5)return t.r*0.4+TBm(q*0.5+0.3).g*0.9;
 if(m<6.5){vec2 r=rot(0.785)*q*14.0;vec2 f=abs(fract(r)-0.5);return smoothstep(0.0,0.4,min(f.x,f.y))*0.8+t.r*0.35;}return t.r*0.6;}
vec4 fx(vec2 uv){float m=P_type;vec2 q=uv*vec2(u_res.x/u_res.y,1.0)/P_scale;float e=1.5/1024.0;float h=ph(q,m);
 vec2 g=vec2(ph(q+vec2(e,0.0),m)-h,ph(q+vec2(0.0,e),m)-h)/e*0.0045;vec2 L=vec2(cos(radians(P_light)),sin(radians(P_light)));float sh=1.0+dot(g,L)*P_relief;
 vec4 t=TBm(q);vec3 paper=P_tint*(0.93+0.09*t.r)*sh;vec3 c=T(uv).rgb;
 if(m>2.5&&m<3.5){c=mix(c,T(vec2(1.0-uv.x,uv.y)).rgb,0.16);c=mix(c,vec3(1.0),0.08);}
 if(m>3.5&&m<4.5){c=mix(c,blurAt(uv,3.0*PX),0.35);c=mix(c,vec3(1.0),0.38+0.18*t.b);}
 if(m>4.5&&m<5.5){float w=smoothstep(0.3,0.75,t.b*0.55+TBm(q*0.4+0.6).b*0.65);c=mix(c,blurAt(uv,10.0*PX)*0.8,w*0.85);paper*=1.0-w*0.14;c*=1.0-smoothstep(0.0,0.08,abs(w-0.5))*0.12;}
 if(m>6.5){paper=mix(paper,vec3(luma(paper))*vec3(0.96,0.94,0.9),0.6);c=mix(c,vec3(luma(c)),0.25);paper*=1.0-TBm(q*1.7+0.2).a*0.5;}
 vec3 o=c*paper*1.04;return vec4(clamp(mix(c,o,P_amt),0.0,1.0),1.0);}`},
scan:{p:[S('type','Scan',['Clean scan','Smudged scan','Receipt scan']),R('dust','Dust & hairs',0,1,.01,.35),R('streaks','Streaks',0,1,.01,.3),R('skew','Skew',-5,5,.05,.6),R('shadow','Edge shadow',0,1,.01,.4),R('smudge','Smudge',0,1,.01,.3),R('lamp','Uneven lamp',0,1,.01,.35)],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 p=rot(radians(P_skew))*((uv-0.5)*asp)/asp+0.5;vec2 q=uv*asp;vec3 c=T(p).rgb;
 float sm=max(P_smudge,(P_type>0.5&&P_type<1.5)?0.7:0.0);if(sm>0.0){float m=smoothstep(0.4,0.8,TBm(q*0.6+u_seed*0.01).b)*sm;vec3 s=vec3(0.0);for(int i=0;i<12;i++)s+=T(p+vec2(0.0,float(i)*0.004*m)).rgb;c=mix(c,s/12.0+0.04*m,m);}
 if(P_type>1.5){float l=luma(c);float fade=0.75+0.25*smoothstep(0.0,0.6,abs(uv.x-0.5)*-1.0+0.6);c=vec3(mix(0.28,0.98,smoothstep(0.15,0.75,l/fade)));c*=vec3(1.0,0.99,0.965);c*=0.94+0.06*cos((uv.x-0.5)*3.0);}
 c*=1.0-(vnoise(vec2(uv.x*u_res.x/(1.5*PX),3.0))-0.5)*P_streaks*0.16-(vnoise(vec2(uv.x*40.0,7.0))-0.5)*P_streaks*0.08;
 c*=1.0-P_lamp*0.12*(1.0-sin(uv.y*3.1416))+P_lamp*0.04*sin(uv.x*6.0);
 float d=TBm(q*1.2+0.37).a;c=mix(c,vec3(0.07),d*P_dust*1.3);c*=0.975+0.04*TBm(q).r;
 vec2 e=min(p,1.0-p);float sh=1.0-smoothstep(0.0,0.05,min(e.x,e.y));c*=1.0-sh*P_shadow*0.6;
 if(p.x<0.0||p.y<0.0||p.x>1.0||p.y>1.0)c=vec3(0.93,0.93,0.91)*(1.0-P_shadow*0.25*(1.0-smoothstep(0.0,0.06,max(max(-p.x,-p.y),max(p.x-1.0,p.y-1.0)))));return vec4(clamp(c,0.0,1.0),1.0);}`},
crumpled:{p:[R('amt','Amount',0,1,.01,.7),R('scale','Crease scale',1,12,.1,3.5),R('light','Light angle',0,360,1,135),R('sharp','Crease lines',0,1,.01,.6),R('fiber','Paper fiber',0,1,.01,.4)],g:`
float ch(vec2 q){return TBm(1.0-abs(mod(q,2.0)-1.0)).g;}
vec4 fx(vec2 uv){vec2 q=(uv-0.5)*vec2(u_res.x/u_res.y,1.0)*P_scale/3.5+0.5+u_seed*0.003;float e=1.5/1024.0;float h=ch(q);
 vec2 g=vec2(ch(q+vec2(e,0.0))-ch(q-vec2(e,0.0)),ch(q+vec2(0.0,e))-ch(q-vec2(0.0,e)))/(2.0*e);float lap=(ch(q+vec2(e,0.0))+ch(q-vec2(e,0.0))+ch(q+vec2(0.0,e))+ch(q-vec2(0.0,e))-4.0*h)/(e*e);
 vec3 n=normalize(vec3(-g*0.05,1.0));vec3 L=normalize(vec3(cos(radians(P_light)),sin(radians(P_light)),0.9));float sh=dot(n,L)/0.74;
 vec3 c=T(uv+g*0.00012*P_amt).rgb;c*=mix(1.0,sh,P_amt);c+=clamp(-lap*0.0000006,0.0,0.25)*P_sharp*P_amt;c-=clamp(lap*0.0000006,0.0,0.25)*P_sharp*P_amt;
 c*=1.0-(TBm(uv*vec2(u_res.x/u_res.y,1.0)).r-0.5)*0.1*P_fiber;return vec4(clamp(c,0.0,1.0),1.0);}`},
torn:{p:[S('edge','Torn edge',['Bottom','Top','All sides','Diagonal']),R('depth','Depth',0,.4,.005,.1),R('rough','Roughness',0,1,.01,.6),C('paper','Paper edge','#fbfaf6'),C('bg','Background','#1c1b19'),R('shadow','Shadow',0,1,.01,.5),R('fringe','Fibers',0,1,.01,.6)],g:`
float tm(vec2 uv){vec2 q=uv*vec2(u_res.x/u_res.y,1.0);float along=P_edge<1.5?q.x:P_edge<2.5?(q.x+q.y):q.x-q.y;
 float n=(fbm(vec2(along*6.0*(0.5+P_rough),u_seed))*0.8+vnoise(vec2(along*55.0,u_seed+3.0))*0.2*P_rough)*P_depth;float d;
 if(P_edge<0.5)d=uv.y-(P_depth*0.4+n);else if(P_edge<1.5)d=(1.0-P_depth*0.4-n)-uv.y;else if(P_edge<2.5){vec2 e=min(uv,1.0-uv);d=min(e.x,e.y)-(P_depth*0.3+n*0.6);}else d=(uv.x+uv.y)*0.5-(0.3+n);return d;}
vec4 fx(vec2 uv){float d=tm(uv);vec2 q=uv*vec2(u_res.x/u_res.y,1.0);float fib=TBm(q*2.2).r;float fr=smoothstep(0.55,0.75,fib)*P_fringe*0.012;
 if(d<-fr){float s=smoothstep(-0.035,0.0,tm(uv+vec2(-0.006,0.012)));return vec4(P_bg*(1.0-s*P_shadow*0.65)*(0.92+0.08*TBm(q*0.5).b),1.0);}
 if(d<0.0)return vec4(P_paper*(0.86+0.14*fib),1.0);
 float w=0.006+0.012*vnoise(vec2(q.x*30.0,q.y*30.0));vec3 c=T(uv).rgb;if(d<w)c=P_paper*(0.9+0.1*fib);else c*=1.0-0.12*(1.0-smoothstep(w,w+0.01,d));return vec4(c,1.0);}`},
grunge:{p:[S('mode','Style',['Dirt','Rust','Dust & scratches']),R('amt','Amount',0,1,.01,.55),R('scale','Scale',.3,4,.01,1),R('scr','Scratches',0,1,.01,.45),C('col','Dirt color','#3b2f22')],g:`
vec4 fx(vec2 uv){vec3 c=T(uv).rgb;vec2 q=uv*vec2(u_res.x/u_res.y,1.0)/P_scale+u_seed*0.01;vec4 t1=TBm(q);vec4 t2=TBm(q*0.37+0.21);
 float st=clamp(t1.b*0.75+t2.b*0.7-0.45,0.0,1.0)*P_amt*1.7;
 if(P_mode<0.5){vec3 dc=P_col/max(luma(P_col),0.05)*0.5;c=mix(c,c*dc,clamp(st,0.0,1.0));c*=1.0-(t1.r-0.5)*0.12*P_amt;}
 else if(P_mode<1.5){vec3 rc=mix(vec3(0.3,0.1,0.03),vec3(0.82,0.42,0.12),t2.b*0.6+t1.r*0.4);float m=clamp(st*1.3,0.0,1.0);c=mix(c,c*0.35+rc*0.75,m);c*=1.0-step(0.62,t1.r)*m*0.25;}
 else{c*=1.0-st*0.15;}
 float sc=TBm(q*1.15+0.5).a;float sc2=TBm(q*0.6+0.13).a;c=mix(c,vec3(P_mode>1.5?0.95:0.12),clamp(sc*P_scr*1.2,0.0,1.0));c=mix(c,vec3(P_mode>1.5?0.1:0.9),clamp(sc2*P_scr*0.5,0.0,1.0));return vec4(clamp(c,0.0,1.0),1.0);}`},
cracks:{p:[S('mode','Style',['Soft bleed cracks','Emulsion lift','Dry paint']),R('dens','Density',2,60,.5,10),R('w','Width',0,1,.01,.35),R('amt','Strength',0,1,.01,.75),C('col','Crack color','#2a1d14'),R('fine','Fine cracks',0,1,.01,.5)],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 q=uv*asp*P_dens+u_seed+(vec2(fbm(uv*4.0+u_seed),fbm(uv*4.0+3.0+u_seed))-0.5)*1.4;vec4 v=voro(q);
 float jag=(vnoise(q*7.0)-0.5)*0.06+(vnoise(q*23.0)-0.5)*0.025;float e=v.y+jag;float W=P_w*0.09+0.004;float cr=1.0-smoothstep(0.0,W,e);
 vec4 v2=voro(q*3.1+7.0);float cr2=(1.0-smoothstep(0.0,W*0.45,v2.y+jag*0.5))*step(0.45,hash(floor(q*1.5)))*P_fine;float crack=max(cr,cr2*0.8);vec3 c=T(uv).rgb;
 if(P_mode<0.5){vec3 b=blurAt(uv,7.0*PX);float soft=1.0-smoothstep(0.0,W*4.0,e);c=mix(c,b*0.72,soft*P_amt*0.6);c=mix(c,P_col,crack*P_amt*0.55);}
 else if(P_mode<1.5){bool lift=v.z<P_amt*0.55;vec2 o=(vec2(v.z,v.w)-0.5)*0.014;if(lift){c=T(uv+o).rgb;c=mix(c,vec3(luma(c)),0.25)*1.06+0.03;float edgeS=1.0-smoothstep(0.0,W*3.0,e);c*=1.0-edgeS*0.25;}
  c=mix(c,vec3(0.93,0.9,0.82)*(0.9+0.1*TBm(uv*asp).r),cr*P_amt);c=mix(c,c*0.7,cr2*0.5*P_amt);}
 else{c=mix(c,P_col,crack*P_amt);c+=(1.0-smoothstep(0.0,W*0.6,abs(e-W*1.3)))*0.12*P_amt;}return vec4(clamp(c,0.0,1.0),1.0);}`},
painting:{p:[R('rad','Brush size',1,12,.1,4),R('canvas','Canvas texture',0,1,.01,.35),R('sat','Saturation',0,2,.01,1.1),R('varnish','Old varnish',0,1,.01,0),R('strokes','Brush strokes',0,1,.01,.65),R('len','Stroke length',2,40,.5,12),R('impasto','Impasto',0,1,.01,.5)],g:`
vec4 fx(vec2 uv){vec2 s=P_rad*PX/u_res;vec3 bestM=vec3(0.0);float bestV=1e9;
 for(int qd=0;qd<4;qd++){vec2 o=qd==0?vec2(-1.0,-1.0):qd==1?vec2(1.0,-1.0):qd==2?vec2(-1.0,1.0):vec2(1.0,1.0);vec3 a=vec3(0.0),a2=vec3(0.0);
  for(int j=0;j<3;j++)for(int i=0;i<3;i++){vec3 c=T(uv+o*vec2(float(i),float(j))*s).rgb;a+=c;a2+=c*c;}a/=9.0;vec3 vv=a2/9.0-a*a;float tv=vv.r+vv.g+vv.b;if(tv<bestV){bestV=tv;bestM=a;}}
 vec2 e=P_rad*2.5*PX/u_res;float gx=luma(T(uv+vec2(e.x,0.0)).rgb)-luma(T(uv-vec2(e.x,0.0)).rgb);float gy=luma(T(uv+vec2(0.0,e.y)).rgb)-luma(T(uv-vec2(0.0,e.y)).rgb);
 vec2 dir=vec2(-gy,gx);float gl=length(dir);float na=fbm(uv*3.0+u_seed)*6.2832;dir=gl>0.015?dir/gl:vec2(cos(na),sin(na));
 vec3 lc=vec3(0.0);for(int i=0;i<12;i++)lc+=T(uv+dir*(float(i)/11.0-0.5)*P_len*PX/u_res*2.0).rgb;lc/=12.0;vec3 col=mix(bestM,lc,P_strokes*0.5);
 vec2 pp=uv*u_res/PX;vec2 sd=vec2(dot(pp,dir),dot(pp,vec2(-dir.y,dir.x)));float n1=vnoise(vec2(sd.x/(P_len*2.5),sd.y/2.2));float n2=vnoise(vec2(sd.x/(P_len*2.5),(sd.y+1.0)/2.2));
 col*=1.0+(n2-n1)*P_impasto*0.9*P_strokes+(n1-0.5)*0.08*P_strokes;col=mix(vec3(luma(col)),col,P_sat);
 vec2 w=uv*u_res/(2.5*PX);float cv=(sin(w.x)*sin(w.y))*0.5+0.5;col*=1.0-P_canvas*0.14*cv*(0.7+0.6*TBm(uv*vec2(u_res.x/u_res.y,1.0)).r);
 col=mix(col,col*vec3(1.05,0.95,0.7),P_varnish);col=mix(col,col*0.85+0.08*vec3(0.6,0.45,0.2),P_varnish*smoothstep(0.4,0.8,TBm(uv*0.8).b));return vec4(clamp(col,0.0,1.0),1.0);}`},
watercolor:{p:[R('bleed','Bleed',1,30,.5,8),R('edge','Edge darkening',0,1,.01,.55),R('gran','Pigment granulation',0,1,.01,.45),R('levels','Color steps',2,16,1,7),C('paper','Paper','#f7f3ea'),R('wobble','Wobble',0,1,.01,.5),R('whites','Paper whites',0,1,.01,.5)],g:`
vec4 fx(vec2 uv){vec2 asp=vec2(u_res.x/u_res.y,1.0);vec2 q=uv*asp;vec2 wob=(vec2(fbm(uv*4.0+u_seed),fbm(uv*4.0+7.0+u_seed))-0.5)*0.014*P_wobble;float r=P_bleed*(0.55+0.9*fbm(uv*3.0+u_seed));
 vec3 a=blurAt(uv+wob,r*PX);vec3 b=blurAt(uv+wob,r*2.6*PX);vec3 c=mix(a,floor(a*P_levels+0.5)/P_levels,0.65);
 float e=clamp(length(a-b)*5.0,0.0,1.0);c*=1.0-e*P_edge*0.55;vec4 t=TBm(q);vec4 t2=TBm(q*0.45+0.3);
 c*=1.0-(t.r-0.5)*P_gran*0.55-(t2.b-0.3)*P_gran*0.25;c=mix(c,P_paper,smoothstep(0.72,0.95,luma(a))*P_whites);
 vec3 paper=P_paper*(0.94+0.08*t.r);return vec4(clamp(c*mix(vec3(1.0),paper,0.45)+(1.0-luma(c))*0.0,0.0,1.0),1.0);}`},
pencil:{p:[R('str','Line strength',0,3,.01,1.2),R('w','Line width',1,10,.1,3),R('hatch','Shading',0,1,.01,.6),C('lead','Graphite','#2b2b2e'),C('paper','Paper','#f6f3ec'),B('color','Keep color'),R('tooth','Paper tooth',0,1,.01,.5),R('dens','Stroke density',.5,4,.05,1.4)],g:`
vec4 fx(vec2 uv){vec3 col=T(uv).rgb;float l=luma(col);float b=luma(blurAt(uv,P_w*2.0*PX));float s=clamp(l/max(b,0.02),0.0,1.0);s=pow(s,P_str*3.0);
 vec2 e=3.0*PX/u_res;float gx=luma(blurAt(uv+vec2(e.x,0.0),3.0*PX))-luma(blurAt(uv-vec2(e.x,0.0),3.0*PX));float gy=luma(blurAt(uv+vec2(0.0,e.y),3.0*PX))-luma(blurAt(uv-vec2(0.0,e.y),3.0*PX));
 vec2 dir=vec2(-gy,gx);dir=length(dir)>0.01?normalize(dir):normalize(vec2(1.0,1.0));vec2 pp=uv*u_res/PX;
 float d=1.0-l;float h=0.0;
 vec2 sd=vec2(dot(pp,dir),dot(pp,vec2(-dir.y,dir.x)));float st1=vnoise(vec2(sd.x/40.0,sd.y/(1.3/P_dens)));h=max(h,smoothstep(1.0-d*P_hatch*1.3,1.0-d*P_hatch*1.3+0.15,st1));
 vec2 d2=rot(1.0)*dir;vec2 sd2=vec2(dot(pp,d2),dot(pp,vec2(-d2.y,d2.x)));float st2=vnoise(vec2(sd2.x/40.0,sd2.y/(1.3/P_dens)));h=max(h,smoothstep(1.0-(d-0.4)*P_hatch*1.6,1.0-(d-0.4)*P_hatch*1.6+0.15,st2)*step(0.4,d));
 float tooth=TBm(uv*vec2(u_res.x/u_res.y,1.0)*1.5).r;float gr=((1.0-s)*1.4+h*0.75+d*0.18*P_hatch);gr*=mix(1.0,smoothstep(0.25,0.7,tooth),P_tooth);
 vec3 base=P_color>0.5?mix(P_paper,col,0.55):P_paper*(0.95+0.06*tooth);return vec4(mix(base,P_lead,clamp(gr,0.0,1.0)),1.0);}`},
spin:{p:[R('speed','Spin speed',-10,10,.05,2),R('angle','Angle',-180,180,1,0),R('radius','Radius',.05,1,.01,.3),R('feather','Feather',0,.5,.01,.05),...CX(),B('auto','Find face automatically',1)],faces:true},
};
for(const f of window.FXMORE){const n=NEW[f.id];if(!n)continue;f.p=n.p;if(n.g)f.g=n.g;f.tex=true;if(n.faces)f.faces=true}
})();
