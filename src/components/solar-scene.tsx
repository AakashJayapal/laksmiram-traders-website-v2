"use client";

import { useEffect, useRef, useState } from "react";
import { Sun, Zap } from "lucide-react";

export default function SolarScene() {
  const host = useRef<HTMLDivElement>(null);
  const [night, setNight] = useState(false);

  useEffect(() => {
    let disposed = false;
    let frame = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let cleanup: (() => void) | undefined;
    let previousNight = false;

    async function start() {
      const T = await import("three");
      if (disposed || !host.current) return;

      const scene = new T.Scene();
      scene.background = new T.Color("#91b4c4");
      scene.fog = new T.Fog("#91b4c4", 18, 42);
      const camera = new T.PerspectiveCamera(31, 1, .1, 100);
      camera.position.set(9.8, 7.2, 12.5);
      camera.lookAt(0, 1.35, 0);

      renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = T.PCFSoftShadowMap;
      renderer.outputColorSpace = T.SRGBColorSpace;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      host.current.appendChild(renderer.domElement);

      const hemi = new T.HemisphereLight("#d9efff", "#35434a", 1.55);
      scene.add(hemi);
      const sun = new T.DirectionalLight("#ffe4b2", 4.1);
      sun.position.set(-7, 12, 7); sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.camera.left = -12; sun.shadow.camera.right = 12;
      sun.shadow.camera.top = 12; sun.shadow.camera.bottom = -12;
      sun.shadow.bias = -.00025;
      scene.add(sun);

      const mat = (color: string, roughness = .7, metalness = 0) =>
        new T.MeshStandardMaterial({ color, roughness, metalness });
      const addBox = (w:number,h:number,d:number,x:number,y:number,z:number,m:import("three").Material,cast=true) => {
        const mesh = new T.Mesh(new T.BoxGeometry(w,h,d),m);
        mesh.position.set(x,y,z); mesh.castShadow=cast; mesh.receiveShadow=true; scene.add(mesh); return mesh;
      };

      // Landscape plinth and architectural site
      const terrain = new T.Mesh(new T.PlaneGeometry(70,70),mat("#52665e",.95));
      terrain.rotation.x=-Math.PI/2; terrain.position.y=-.18; terrain.receiveShadow=true; scene.add(terrain);
      addBox(11,.32,9,0,0,0,mat("#b6b5a9",.85));
      addBox(10.65,.12,8.65,0,.2,0,mat("#777f7b",.9));
      const path = addBox(2.1,.07,3.2,-2.5,.29,3.2,mat("#a7a69b",.9),false);
      path.rotation.y=-.12;

      // Contemporary villa: layered volumes, concrete render and timber accents
      const wall = mat("#dedbd0",.82), wallShade=mat("#b9c2c0",.8);
      addBox(5.4,2.65,4.15,-.35,1.62,-.35,wall);
      addBox(2.1,2.35,2.25,2.65,1.47,-.72,wallShade);
      addBox(5.55,.16,4.3,-.35,2.98,-.35,mat("#303d45",.65));
      addBox(2.2,.16,2.35,2.65,2.72,-.72,mat("#303d45",.65));

      // Flat roof with a raised parapet and rooftop solar array
      const roof=mat("#263844",.34,.35);
      addBox(5.72,.18,4.48,-.35,3.12,-.35,roof);
      addBox(5.72,.28,.12,-.35,3.29,-2.55,mat("#3e505a",.45));
      addBox(5.72,.28,.12,-.35,3.29,1.85,mat("#3e505a",.45));
      addBox(.12,.28,4.4,-3.15,3.29,-.35,mat("#3e505a",.45));
      addBox(.12,.28,4.4,2.45,3.29,-.35,mat("#3e505a",.45));

      // Solar modules: reflective glass, fine cell divisions and aluminium rails
      const solarGroup = new T.Group();
      solarGroup.position.set(-.25,3.25,-.25);
      const glass = new T.MeshPhysicalMaterial({color:"#123d5c",metalness:.48,roughness:.19,clearcoat:1,clearcoatRoughness:.08});
      const module = new T.Mesh(new T.BoxGeometry(3.55,.075,2.7),glass);
      module.position.set(0,.09,0); module.castShadow=true; solarGroup.add(module);
      const silver=mat("#aab9bf",.28,.82);
      for(const x of [-1.78,1.78]) { const rail=new T.Mesh(new T.BoxGeometry(.055,.07,2.82),silver); rail.position.set(x,.14,0); solarGroup.add(rail); }
      for(let x=0;x<=6;x++){const line=new T.Mesh(new T.BoxGeometry(.012,.012,2.62),new T.MeshBasicMaterial({color:"#80a9bc"}));line.position.set(-1.48+x*.493,.132,0);solarGroup.add(line);}
      for(let z=0;z<=4;z++){const line=new T.Mesh(new T.BoxGeometry(3.48,.012,.012),new T.MeshBasicMaterial({color:"#80a9bc"}));line.position.set(0,.134,-1.3+z*.65);solarGroup.add(line);}
      scene.add(solarGroup);

      // Tall glazing, dark slim frames and warm interior surfaces
      const glassWindow=new T.MeshPhysicalMaterial({color:"#254b5d",metalness:.22,roughness:.12,transparent:true,opacity:.9,emissive:"#000000"});
      const windowFrameMat=mat("#26343b",.38,.5);
      const windows:import("three").Mesh[]=[];
      for(const x of [-1.9,-.65,.6]){
        addBox(.94,1.45,.12,x,1.75,1.77,windowFrameMat);
        const pane=addBox(.79,1.29,.035,x,1.75,1.84,glassWindow,false); windows.push(pane);
        addBox(.035,1.32,.045,x,1.75,1.87,windowFrameMat,false);
        addBox(.82,.035,.045,x,1.75,1.87,windowFrameMat,false);
      }
      const doorMat=mat("#6c5140",.48);
      addBox(.88,2.15,.12,2.05,1.38,1.78,windowFrameMat);
      addBox(.72,1.98,.05,2.05,1.38,1.87,doorMat);
      const handle=new T.Mesh(new T.SphereGeometry(.045,12,12),mat("#d9b86b",.25,.8));handle.position.set(2.31,1.35,1.92);scene.add(handle);
      addBox(1.2,.18,.55,2.05,.3,2.12,mat("#9b9f9b",.8));

      // Battery cabinet and inverter, with status indicators
      const cabinet=mat("#182b37",.32,.42), inset=mat("#263f4c",.35,.35);
      addBox(.92,1.55,.72,4.05,1.05,-1.35,cabinet);
      addBox(.72,1.18,.035,4.05,1.08,-.975,inset,false);
      addBox(.48,.035,.035,4.05,1.48,-.94,mat("#79d9a0",.3,.1),false);
      const led=new T.PointLight("#5fe5a0",2.2,3);led.position.set(4.05,1.52,-.72);scene.add(led);
      addBox(.7,.48,.35,4.05,2.1,-1.35,mat("#e0e4df",.45,.2));
      addBox(.34,.035,.025,4.05,2.12,-1.16,mat("#4e9eb4",.3,.1),false);

      // Architectural landscape: planted beds, ornamental trees and path lights
      const soil=mat("#3d5148",.95), foliage=mat("#315c50",.85), foliage2=mat("#527a62",.85);
      for(const [x,z] of [[-4,-2.8],[4.2,2.9],[-4,2.7],[4,-3]] as number[][]){
        addBox(1.25,.22,1.05,x,.42,z,soil,false);
        const trunk=new T.Mesh(new T.CylinderGeometry(.09,.13,1.1,10),mat("#725641"));trunk.position.set(x,.98,z);trunk.castShadow=true;scene.add(trunk);
        const crown=new T.Mesh(new T.SphereGeometry(.72,20,16),foliage);crown.position.set(x,1.72,z);crown.scale.set(1,1.25,1);crown.castShadow=true;scene.add(crown);
        const crown2=new T.Mesh(new T.SphereGeometry(.43,16,12),foliage2);crown2.position.set(x+.28,2.05,z-.1);crown2.castShadow=true;scene.add(crown2);
      }
      for(const [x,z] of [[-3.2,2.8],[3.1,2.8],[-3.8,-2.6],[3.8,-2.8]] as number[][]){
        const pole=addBox(.055,.55,.055,x,.58,z,mat("#273943",.4,.6),false);
        const lamp=new T.PointLight("#ffd99b",.5,2);lamp.position.set(x,.95,z);scene.add(lamp);
        addBox(.18,.08,.18,x,.9,z,mat("#f5d99b",.25,.1),false);
      }

      const sunOrb=new T.Mesh(new T.SphereGeometry(.48,32,24),new T.MeshBasicMaterial({color:"#ffe0a0"}));
      sunOrb.position.set(-7,6,-8);scene.add(sunOrb);
      const sunGlow=new T.PointLight("#ffc77e",5,22);sunGlow.position.copy(sunOrb.position);scene.add(sunGlow);
      const starPositions:number[]=[];
      for(let i=0;i<180;i++)starPositions.push((Math.random()-.5)*36,4+Math.random()*13,-10-Math.random()*20);
      const starGeo=new T.BufferGeometry();starGeo.setAttribute("position",new T.Float32BufferAttribute(starPositions,3));
      const starMat=new T.PointsMaterial({color:"#e4f0ff",size:.055,transparent:true,opacity:0});
      const stars=new T.Points(starGeo,starMat);scene.add(stars);

      const resize=()=>{if(!host.current||!renderer)return;const w=host.current.clientWidth,h=host.current.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
      resize();window.addEventListener("resize",resize);
      const clock=new T.Clock();
      const animate=()=>{
        if(disposed||!renderer)return;
        frame=requestAnimationFrame(animate);
        const phase=(clock.getElapsedTime()%32)/32;
        const isNight=phase>.58||phase<.08;
        const daylight=Math.max(0,Math.sin((phase-.08)*Math.PI*1.9));
        if(isNight!==previousNight){previousNight=isNight;setNight(isNight);}
        sunOrb.position.set(-8+16*phase,1.7+5*Math.sin(phase*Math.PI),-8);
        sunGlow.position.copy(sunOrb.position);sunGlow.intensity=daylight*5;
        sun.intensity=.28+daylight*3.8;hemi.intensity=isNight?.35:1.55;
        scene.background=new T.Color(isNight?"#071626":"#91b4c4");
        if(scene.fog)scene.fog.color.set(isNight?"#071626":"#91b4c4");
        stars.visible=isNight;starMat.opacity=isNight?.95:0;
        glassWindow.emissive.set(isNight?"#f4a94e":"#000000");glassWindow.emissiveIntensity=isNight?1.25:0;
        led.intensity=isNight?2.8:1.2;
        renderer.render(scene,camera);
      };
      animate();
      cleanup=()=>{window.removeEventListener("resize",resize);cancelAnimationFrame(frame);renderer?.dispose();scene.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.Points){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(v=>v.dispose());else m.dispose();}});};
    }
    start().catch(()=>{});
    return()=>{disposed=true;cleanup?.();};
  },[]);

  return <div className="hero-aside cinematic-solar" aria-label="Architectural 3D solar home simulation">
    <div className="cinema-label"><span><i/> ARCHITECTURAL SOLAR VISUALIZATION</span><span>{night?"NIGHT · BATTERY":"DAY · SOLAR"}</span></div>
    <div className="cinema-canvas" ref={host}/>
    <div className="cinema-footer"><div><Sun size={15}/><b>DAY</b><small>Rooftop solar generation</small></div><div><Zap size={15}/><b>NIGHT</b><small>Battery backup · Home powered</small></div></div>
  </div>;
}
