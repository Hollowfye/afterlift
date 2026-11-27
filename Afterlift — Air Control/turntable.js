/* Afterlift's original turntable studies. Geometry is built locally from cross-sections;
   each vertex carries a normal, material color, and two surface coordinates. */
"use strict";
const GearStudio = (() => {
  const tau = Math.PI * 2;
  const clamp = (value,min,max) => Math.min(max,Math.max(min,value));
  const mix = (a,b,t) => a+(b-a)*t;
  const normalize = v => {const d=Math.hypot(...v)||1;return v.map(n=>n/d);};
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const minus = (a,b) => a.map((n,i)=>n-b[i]);
  const colors = {olive:[.36,.40,.25],darkOlive:[.23,.26,.16],seam:[.20,.22,.15],rubber:[.105,.12,.12],black:[.055,.065,.063],steel:[.67,.70,.68],ivory:[.88,.89,.80],red:[.78,.23,.11]};
  function build(kind) {
    const vertices=[];
    function surface(cols,rows,point,color,material=0) {
      const grid=[];
      for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++) {
        const u=i/cols,v=j/rows,eps=.0002,p=point(u,v);
        const du=minus(point(Math.min(1,u+eps),v),point(Math.max(0,u-eps),v));
        const dv=minus(point(u,Math.min(1,v+eps)),point(u,Math.max(0,v-eps)));
        const normal=normalize(cross(du,dv));
        const tint=typeof color==="function"?color(u,v):color;
        grid.push([...p,...normal,...tint,u,v,material]);
      }
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
        const a=j*(cols+1)+i,b=a+1,c=a+cols+1,d=c+1;
        for(const index of [a,b,c,b,d,c])vertices.push(...grid[index]);
      }
    }
    function ellipsoid(center,radius,color,material=0,segments=20) {
      surface(segments,Math.max(5,Math.round(segments*.6)),(u,v)=>{const a=tau*u,b=(v-.5)*Math.PI;return [center[0]+radius[0]*Math.cos(b)*Math.cos(a),center[1]+radius[1]*Math.sin(b),center[2]+radius[2]*Math.cos(b)*Math.sin(a)];},color,material);
    }
    // A swept cord with a circular section, used for piping, fasteners, and drawcords.
    function cord(points,radius,color,material=0) {
      const segments=points.length-1;
      for(let i=0;i<segments;i++){
        const a=points[i],b=points[i+1],dir=normalize(minus(b,a));
        const side=normalize(cross(dir,Math.abs(dir[1])<.9?[0,1,0]:[1,0,0]));
        const up=cross(dir,side);
        surface(7,1,(u,v)=>a.map((n,k)=>mix(n,b[k],v)+radius*(side[k]*Math.cos(tau*u)+up[k]*Math.sin(tau*u))),color,material);
      }
    }
    function rings(levels,color,material,fold=0) {
      for(let j=0;j<levels.length-1;j++){
        const a=levels[j],b=levels[j+1];
        surface(36,3,(u,v)=>{
          const angle=tau*u, dims=a.map((n,k)=>mix(n,b[k],v));
          const [y,cx,cz,rx,rz]=dims;
          const crease=Math.exp(-Math.pow((y+.54+.17*Math.sin(angle*2.4))/.068,2));
          const wrinkle=fold*(.64*Math.sin(angle*7+y*4)+.51*Math.sin(angle*11-y*8)+.39*Math.sin(angle*3+y*10)-1.6*crease);
          return [cx+Math.sin(angle)*(rx+wrinkle),y,cz+Math.cos(angle)*(rz+wrinkle*.66)];
        },color,material);
      }
    }
    if(kind==="board"){
      const width=t=>{const a=Math.abs(2*t-1);return (.274+.075*a*a)*Math.sqrt(Math.max(.00008,1-Math.pow(a,18)));};
      const center=t=>.032*Math.cos((t-.5)*tau)+.17*Math.pow(Math.abs(2*t-1),7);
      for(const back of [false,true]){
        surface(10,78,(u,v)=>[(2*u-1)*width(v),(v-.5)*3.55,center(v)+(back?-.021:.021)],back?[.13,.16,.14]:colors.ivory,back?3:2);
      }
      for(const side of [-1,1])surface(1,78,(u,v)=>[side*width(v),(v-.5)*3.55,center(v)+(u-.5)*.046],colors.steel,4);
      for(const sign of [-1,1])for(const yy of [.38,.48,.58,.68])for(const xx of [-.09,.09]){
        const y=sign*yy;ellipsoid([xx,y,center(y/3.55+.5)+.024],[.014,.014,.004],colors.rubber,0,8);
      }
    }
    if(kind==="jacket"){
      // Bell-shaped hem, tapered collar, and loose sleeve blocks sit on separate cloth shells.
      rings([[-1.11,0,0,.59,.33],[-1.01,0,.01,.67,.37],[-.77,0,.02,.64,.39],[-.45,0,.02,.62,.37],[-.10,0,0,.64,.36],[.22,0,0,.66,.37],[.47,0,-.01,.67,.34],[.58,0,0,.49,.29],[.63,0,0,.25,.21]],colors.olive,1,.021);
      rings([[-1.12,0,0,.58,.32],[-1.075,0,0,.635,.345]],colors.darkOlive,1,.009);
      for(const side of [-1,1]){
        rings([[-.94,side*.84,.09,.129,.146],[-.84,side*.86,.085,.167,.176],[-.71,side*.86,.07,.179,.19],[-.62,side*.83,.065,.19,.185],[-.43,side*.82,.04,.175,.19],[-.29,side*.82,.012,.19,.20],[-.08,side*.77,-.005,.18,.21],[.12,side*.72,0,.195,.216],[.34,side*.64,0,.199,.212],[.49,side*.56,-.005,.175,.177],[.55,side*.48,0,.12,.12]],colors.olive,1,.014);
        rings([[-.98,side*.84,.09,.121,.14],[-.90,side*.85,.09,.147,.157]],colors.rubber,1,.004);
        ellipsoid([side*.84,-.966,.09],[.122,.02,.131],colors.black);
        cord([[side*.23,.59,.16],[side*.42,.46,.267],[side*.57,.22,.24],[side*.62,.09,.18]],.008,colors.seam);
        cord([[side*.30,.52,.215],[side*.33,.34,.36],[side*.33,.15,.366]],.011,colors.black);
        ellipsoid([side*.33,.13,.366],[.02,.043,.018],colors.rubber);
      }
      // Open, hollow hood with deep lining, a rounded crown and a rolled face opening.
      const hood=(u,v,inside=false)=>{
        const a=tau*u;const theta=(.0001+v*1.9),sx=Math.sin(theta);
        const k=inside?.94:1;
        return [k*.40*sx*Math.cos(a),.78+k*.44*sx*Math.sin(a)-.08*v,.015-.30*Math.cos(theta)+.207*v+.055*v*Math.sin(a)];
      };
      surface(42,21,(u,v)=>hood(u,v),colors.olive,1);
      surface(42,21,(u,v)=>hood(u,v,true),[.14,.16,.115],1);
      surface(42,2,(u,v)=>hood(u,1).map((n,k)=>mix(n,hood(u,1,true)[k],v)),colors.darkOlive,1);
      ellipsoid([0,.64,.04],[.29,.13,.22],colors.darkOlive,1);
      // Front chest panel, pocket flap, storm zipper and contrast fasteners.
      const patch=(x0,x1,y0,y1,lift,color)=>{
        surface(18,8,(u,v)=>{const x=mix(x0,x1,u), y=mix(y0,y1,v);return [x,y,.025+.382*Math.sqrt(Math.max(.04,1-(x/.655)**2))+lift+.014*Math.sin(Math.PI*v)];},color,1);
      };
      patch(-.455,.455,-.77,-.40,.024,colors.darkOlive);patch(-.465,.465,-.46,-.355,.045,colors.olive);
      cord([[0,.53,.278],[0,.38,.358],[0,.24,.386],[0,.06,.393]],.013,colors.rubber);
      ellipsoid([.012,.14,.402],[.015,.046,.012],colors.steel);
      for(const s of [-1,1])ellipsoid([s*.36,-.415,.39],[.016,.016,.012],colors.black);
      patch(-.032,.15,.005,.066,.018,colors.rubber);
      for(let i=0;i<5;i++)cord([[-.007+i*.026,.018,.431],[.005+i*.026,.052,.431]],.0045,colors.ivory);
      cord([[-.55,.21,-.18],[-.38,.19,-.30],[0,.17,-.378],[.38,.19,-.30],[.55,.21,-.18]],.01,colors.seam);
    }
    if(kind==="goggles"){
      const lens=(u,v,scale=1,offset=0)=>{
        const a=(u-.5)*2;const rounded=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(a),12)));
        const top=.42*rounded+.005,base=-.405*rounded+.218*Math.exp(-a*a/.019);
        return [Math.sin(a*1.04)*1.42*scale,mix(base,top,v)*scale,.19+.49*Math.cos(a*1.14)+.045*Math.sin(Math.PI*v)+offset];
      };
      // Continuous band loops behind the frame; the rear buckle has physical depth.
      surface(82,5,(u,v)=>{const a=.98+u*(tau-1.96);return [1.26*Math.sin(a),(v-.5)*.37+.02, -.31+ .94*Math.cos(a)];},(u,v)=>v<.15||v>.85?[.115,.125,.12]:colors.black,5);
      surface(16,3,(u,v)=>[(u-.5)*.52,(v-.5)*.426,-1.263-.022*Math.cos((u-.5)*Math.PI)],[.19,.21,.2],4);
      for(const x of [-.23,.23])cord([[x,-.20,-1.25],[x,.20,-1.25]],.023,colors.black);
      const rim=(u,v)=>{const t=u*4;let x,y;if(t<1){x=t;y=0;}else if(t<2){x=1;y=t-1;}else if(t<3){x=3-t;y=1;}else{x=0;y=4-t;}return lens(x,y,mix(.91,1.09,v),mix(-.24,-.02,v));};
      surface(144,8,rim,colors.rubber);
      surface(54,16,(u,v)=>lens(u,v,1.055,-.025),colors.black);
      surface(54,16,(u,v)=>lens(u,v,.985,.004),colors.red,6);
      for(const s of [-1,1]){
        ellipsoid([s*1.13,.007,.299],[.135,.226,.17],colors.rubber);
        for(let j=0;j<3;j++)cord([[s*1.231,.1-j*.062,.27],[s*1.253,.1-j*.062,.36]],.012,colors.steel);
      }
    }
    return new Float32Array(vertices);
  }
  const vertexShader=`
    attribute vec3 pos,normal,tint;attribute vec2 uv;attribute float material;
    uniform vec3 rot;uniform vec2 fit;varying vec3 n,c;varying vec2 tex;varying float m;
    vec3 transform(vec3 p){
      float a=cos(rot.x),b=sin(rot.x),g=cos(rot.y),h=sin(rot.y),k=cos(rot.z),l=sin(rot.z);
      vec3 q=vec3(a*p.x+b*p.z,p.y,-b*p.x+a*p.z);
      vec3 r=vec3(q.x,g*q.y-h*q.z,h*q.y+g*q.z);
      return vec3(k*r.x-l*r.y,l*r.x+k*r.y,r.z);}
    void main(){vec3 q=transform(pos);float depth=1.-q.z*.105;
      gl_Position=vec4(q.xy*fit,-q.z*.18,depth);n=transform(normal);c=tint;tex=uv;m=material;}`;
  const fragmentShader=`
    precision mediump float;varying vec3 n,c;varying vec2 tex;varying float m;
    void main(){vec3 N=normalize(n);if(N.z<0.)N=-N;
      vec3 L=normalize(vec3(-.5,.75,.9));float diff=max(dot(N,L),0.);
      vec3 col=c*(.52+.58*diff)+vec3(.06,.074,.095)*max(dot(N,normalize(vec3(1.,.3,-.2))),0.);
      float highlight=pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),28.);
      if(m>.5 && m<1.5){float weave=sin(tex.x*690.)*sin(tex.y*130.);col*=.985+.015*weave;col+=.036*highlight;}
      if(m>1.5 && m<3.5){vec2 p=tex;float sw=sin(p.y*41.+6.*sin(p.y*17.)+p.x*4.+sin(7.*p.x));
        float web=sin(p.y*170.+sw*5.+p.x*19.);float printInk=smoothstep(.1,.35,sw+.20*web);
        vec3 bone=vec3(.85,.85,.76);vec3 ink=vec3(.12,.15,.13);
        if(m<2.5){col=mix(bone,ink,printInk*.94);if(abs(p.y-.52)<.024)col=vec3(.69,.86,.28);}
        else{col=mix(ink,bone,smoothstep(.72,.88,sw)*.9);if(p.y>.22 && p.y<.28)col=vec3(.69,.86,.28);}
        col*=.77+.26*diff;col+=highlight*.13;}
      if(m>3.5 && m<4.5)col+=.32*highlight;
      if(m>4.5 && m<5.5){col*=.89+.11*sin(tex.x*400.);if(abs(tex.y-.26)<.028||abs(tex.y-.73)<.028)col+=.12;}
      if(m>5.5){vec3 R=reflect(vec3(0.,0.,-1.),N);float t=.5+.5*R.x;
        col=mix(vec3(.30,.035,.12),vec3(1.,.51,.075),t);
        col=mix(col,vec3(.64,.13,.40),smoothstep(.48,.96,tex.y)*.73);
        float ridge=-.28+.07*sin(R.x*18.)+.047*sin(R.x*31.);
        col*=.55+.48*smoothstep(ridge-.02,ridge+.02,R.y);
        col+=vec3(.85,.74,.67)*.64*exp(-15.*abs(R.x+.45+R.y*.37));
        col+=vec3(.45,.6,.78)*.3*pow(1.-max(N.z,0.),2.);}
      gl_FragColor=vec4(col,1.);}`;
  const meshes=new Map();
  function mesh(kind){if(!meshes.has(kind))meshes.set(kind,build(kind));return meshes.get(kind);}
  function webRenderer(canvas,kind) {
    const gl=canvas.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:false});
    if(!gl)return null;
    function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
    const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertexShader));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragmentShader));gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    let count=0;
    function change(type){const data=mesh(type);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);count=data.length/12;}
    change(kind);
    for(const [name,size,offset] of [["pos",3,0],["normal",3,3],["tint",3,6],["uv",2,9],["material",1,11]]){
      const index=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(index);gl.vertexAttribPointer(index,size,gl.FLOAT,false,48,offset*4);}
    const rotation=gl.getUniformLocation(program,"rot"),scale=gl.getUniformLocation(program,"fit");
    gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
    return {change,draw(yaw,pitch,roll,sx,sy){gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(rotation,yaw,pitch,roll);gl.uniform2f(scale,sx,sy);gl.drawArrays(gl.TRIANGLES,0,count);}};
  }
  // Software projection lets the same models turn on devices without WebGL.
  function flatRenderer(canvas,kind) {
    const ctx=canvas.getContext("2d");let data=mesh(kind);
    return {change(type){data=mesh(type);},draw(yaw,pitch,roll,sx,sy){
      const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch),cc=Math.cos(roll),sc=Math.sin(roll);
      const w=canvas.width/2,h=canvas.height/2,triangles=[];
      function rotate(x,y,z){const xx=ca*x+sa*z,zz=-sa*x+ca*z,yy=cb*y-sb*zz;return [cc*xx-sc*yy,sc*xx+cc*yy,sb*y+cb*zz];}
      for(let i=0;i<data.length;i+=36){
        const points=[];let depth=0;
        for(let j=i;j<i+36;j+=12){const p=rotate(data[j],data[j+1],data[j+2]),d=1-.105*p[2];depth+=p[2];points.push(w+w*p[0]*sx/d,h-h*p[1]*sy/d);}
        const normal=rotate(data[i+3],data[i+4],data[i+5]),direction=normal[2]<0?-1:1;
        const light=.53+.47*Math.max(0,direction*(-.48*normal[0]+.64*normal[1]+.60*normal[2]));
        let rgb=[data[i+6],data[i+7],data[i+8]],u=data[i+9],v=data[i+10],m=data[i+11];
        if(m===2||m===3){const ink=Math.sin(v*41+6*Math.sin(v*17)+u*4+Math.sin(u*7))>.15;
          rgb=ink===(m===2)?[.15,.16,.15]:[.83,.84,.75];if(Math.abs(v-.52)<.025)rgb=[.7,.84,.22];}
        if(m===6)rgb=[.62+.27*Math.cos(yaw+u*3),.10+.32*u,.13+.15*v];
        triangles.push([depth,points,"rgb("+rgb.map(v=>Math.round(255*clamp(v*light,0,1))).join(",")+")"]);
      }
      triangles.sort((a,b)=>a[0]-b[0]);ctx.clearRect(0,0,w*2,h*2);ctx.lineWidth=.6;
      for(const [,p,color] of triangles){ctx.fillStyle=ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[2],p[3]);ctx.lineTo(p[4],p[5]);ctx.closePath();ctx.fill();ctx.stroke();}
    }};
  }
  const views=[];
  function makeView(canvas,kind,onChange=()=>{}) {
    let renderer,software=false;
    try{renderer=webRenderer(canvas,kind);}catch(e){console.warn("Model shading unavailable",e.message);}
    if(!renderer) {
      // A canvas which already owns WebGL cannot acquire a 2D context.
      if(!canvas.getContext("2d")){const next=canvas.cloneNode(false);canvas.replaceWith(next);canvas=next;}
      renderer=flatRenderer(canvas,kind);
      software=true;
    }
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const state={kind,yaw:0,pitch:0,zoom:1,spin:!motion.matches,visible:false,dirty:true};
    function reset(type){state.kind=type;state.yaw=type==="goggles"?-.44:.30;state.pitch=type==="goggles"?.22:.06;state.zoom=1;state.spin=!motion.matches;state.dirty=true;renderer.change(type);}
    reset(kind);
    function update(){state.dirty=true;onChange(state);}
    let drag=null;
    canvas.addEventListener("pointerdown",e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId);});
    canvas.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!dx&&!dy)return;
      state.spin=false;state.yaw+=dx*.014;state.pitch=clamp(state.pitch+dy*.009,-1.32,1.32);drag.x=e.clientX;drag.y=e.clientY;update();});
    const release=()=>{drag=null;};canvas.addEventListener("pointerup",release);canvas.addEventListener("lostpointercapture",release);
    canvas.addEventListener("keydown",e=>{const keys=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"," "];if(!keys.includes(e.key))return;e.preventDefault();
      if(e.key===" "){state.spin=!state.spin;}else {state.spin=false;if(e.key==="Home"){state.yaw=state.pitch=0;state.zoom=1;}
        if(e.key==="ArrowLeft")state.yaw-=.18;if(e.key==="ArrowRight")state.yaw+=.18;
        if(e.key==="ArrowUp")state.pitch=clamp(state.pitch-.15,-1.32,1.32);if(e.key==="ArrowDown")state.pitch=clamp(state.pitch+.15,-1.32,1.32);}
      update();});
    motion.addEventListener("change",e=>{if(e.matches){state.spin=false;update();}});
    const resize=new ResizeObserver(()=>state.dirty=true);resize.observe(canvas);
    const observer=new IntersectionObserver(entries=>{state.visible=entries[0].isIntersecting;state.dirty=true;});observer.observe(canvas);
    let elapsed=0;
    function draw(dt){if(!state.visible||canvas.closest("[hidden]")||document.querySelector("dialog[open]")&&!canvas.closest("dialog"))return;
      if(!state.spin&&!state.dirty)return;
      elapsed+=dt;
      if(software&&!state.dirty&&elapsed<.10)return;
      state.yaw+=state.spin?elapsed*.26:0;state.dirty=false;elapsed=0;
      const width=canvas.clientWidth,height=canvas.clientHeight;if(!width||!height)return;
      const ratio=Math.min(devicePixelRatio||1,1.75);const w=Math.round(width*ratio),h=Math.round(height*ratio);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      const aspect=w/h;const fit=(state.kind==="board"?.49:state.kind==="jacket"?.69:.70)*state.zoom;
      const sx=fit/Math.max(1,aspect),sy=fit*Math.min(1,aspect);
      renderer.draw(state.yaw,state.pitch,state.kind==="board"?-.34:state.kind==="goggles"?-.09:0,sx,sy);}
    const view={state,draw,reset,setAngle(angle){state.spin=false;state.yaw=angle;state.pitch=0;update();},redraw:update};views.push(view);return view;
  }
  let last=0;
  function animate(t){if(t-last>=33&&!document.hidden){const dt=Math.min(.08,(t-last)/1000);last=t;for(const v of views)v.draw(dt);}requestAnimationFrame(animate);}
  requestAnimationFrame(animate);
  return {makeView};
})();
