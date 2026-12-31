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
      const THREE = await import("three");
      if (disposed || !host.current) return;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#172a3b");
      scene.fog = new THREE.Fog("#172a3b", 12, 28);
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
      camera.position.set(7.8, 5.6, 10.5);
      camera.lookAt(0, 1.05, 0);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      host.current.appendChild(renderer.domElement);

      scene.add(new THREE.HemisphereLight("#c7e3ff", "#26303a", 1.5));
      const sunLight = new THREE.DirectionalLight("#ffe2a0", 3.2);
      sunLight.position.set(-5, 9, 5);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.camera.left = -9; sunLight.shadow.camera.right = 9;
      sunLight.shadow.camera.top = 9; sunLight.shadow.camera.bottom = -9;
      scene.add(sunLight);

      const groundMat = new THREE.MeshStandardMaterial({ color: "#344b50", roughness: 0.92 });
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), groundMat);
      ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

      const base = new THREE.Mesh(new THREE.BoxGeometry(8.8, .22, 7.2), new THREE.MeshStandardMaterial({ color: "#243c43", roughness: .8 }));
      base.position.set(0, .08, 0); base.receiveShadow = true; base.castShadow = true; scene.add(base);

      const wallMat = new THREE.MeshStandardMaterial({ color: "#c8c5b7", roughness: .8 });
      const house = new THREE.Mesh(new THREE.BoxGeometry(3.5, 2.25, 2.8), wallMat);
      house.position.set(-.6, 1.28, -.55); house.castShadow = true; house.receiveShadow = true; scene.add(house);

      const roofMat = new THREE.MeshStandardMaterial({ color: "#39424b", roughness: .72 });
      const roofGeo = new THREE.BufferGeometry();
      const roofVertices = new Float32Array([
        -2.55,2.45,-2.15, 1.35,2.45,-2.15, -.6,3.55,-.55,
        -2.55,2.45,1.05, -.6,3.55,-.55, 1.35,2.45,1.05,
        -2.55,2.45,-2.15, -.6,3.55,-.55, -2.55,2.45,1.05,
        1.35,2.45,-2.15, 1.35,2.45,1.05, -.6,3.55,-.55
      ]);
      roofGeo.setAttribute("position", new THREE.BufferAttribute(roofVertices, 3)); roofGeo.computeVertexNormals();
      const roof = new THREE.Mesh(roofGeo, roofMat); roof.castShadow = true; scene.add(roof);

      const windowMat = new THREE.MeshStandardMaterial({ color: "#263b48", emissive: "#000000", emissiveIntensity: 0 });
      const windows: import("three").Mesh[] = [];
      for (const x of [-1.65, -.55, .55]) {
        const w = new THREE.Mesh(new THREE.BoxGeometry(.48, .58, .055), windowMat);
        w.position.set(x, 1.48, .88); scene.add(w); windows.push(w);
      }
      const door = new THREE.Mesh(new THREE.BoxGeometry(.62, 1.22, .07), new THREE.MeshStandardMaterial({ color: "#624b3b", roughness: .8 }));
      door.position.set(-.6, .82, .9); scene.add(door);

      const panelGroup = new THREE.Group();
      panelGroup.position.set(2.2, .55, 1.55);
      panelGroup.rotation.x = -.23; panelGroup.rotation.z = -.12;
      const panelMat = new THREE.MeshPhysicalMaterial({ color: "#123c5a", metalness: .68, roughness: .24, clearcoat: 1, clearcoatRoughness: .18 });
      const panel = new THREE.Mesh(new THREE.BoxGeometry(2.5, .09, 1.55), panelMat);
      panel.castShadow = true; panel.receiveShadow = true; panelGroup.add(panel);
      const gridMat = new THREE.MeshBasicMaterial({ color: "#73a8bd" });
      for (let x=0;x<5;x++) for(let z=0;z<3;z++) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(.012,.012,1.48), gridMat);
        line.position.set(-1+x*.5,.055,0); panelGroup.add(line);
      }
      for (let z=0;z<4;z++) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(2.42,.012,.012), gridMat);
        line.position.set(0,.056,-.58+z*.39); panelGroup.add(line);
      }
      const legMat = new THREE.MeshStandardMaterial({color:"#8d9da1",metalness:.75,roughness:.3});
      for(const x of [-.9,.9]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(.07,.55,.07),legMat);
        leg.position.set(x,-.29,.35); panelGroup.add(leg);
      }
      scene.add(panelGroup);

      const battery = new THREE.Mesh(new THREE.BoxGeometry(.65,1.05,.5),new THREE.MeshStandardMaterial({color:"#172c39",metalness:.35,roughness:.4}));
      battery.position.set(2.7,.72,-1.15); battery.castShadow=true; scene.add(battery);
      const batteryLed = new THREE.PointLight("#69e6a0",2,2.5); batteryLed.position.set(2.7,1.1,-.8); scene.add(batteryLed);

      const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(.52,40,40),new THREE.MeshBasicMaterial({color:"#ffd88b"}));
      sunOrb.position.set(-4,4.6,-3.5); scene.add(sunOrb);
      const sunGlow = new THREE.PointLight("#ffc36c",5,16); sunGlow.position.copy(sunOrb.position); scene.add(sunGlow);
      const stars = new THREE.Group();
      const starMat = new THREE.PointsMaterial({color:"#dcecff",size:.045,transparent:true,opacity:.0});
      const starPos = [];
      for(let i=0;i<100;i++) starPos.push((Math.random()-.5)*20,3+Math.random()*8,-5-Math.random()*9);
      const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute("position",new THREE.Float32BufferAttribute(starPos,3));
      const starPoints = new THREE.Points(starGeo,starMat); stars.add(starPoints); scene.add(stars);

      const resize = () => {
        if (!host.current || !renderer) return;
        const width = host.current.clientWidth; const height = host.current.clientHeight;
        renderer.setSize(width,height,false); camera.aspect=width/height; camera.updateProjectionMatrix();
      };
      resize(); window.addEventListener("resize",resize);
      const clock = new THREE.Clock();
      const animate = () => {
        if(disposed || !renderer) return;
        frame=requestAnimationFrame(animate);
        const t=(clock.getElapsedTime()%24)/24;
        const isNight=t>.53 || t<.08;
        const daylight=Math.max(0,Math.sin((t-.08)*Math.PI*1.8));
        if (isNight !== previousNight) { previousNight = isNight; setNight(isNight); }
        sunOrb.position.set(-4+8*t,1.4+4*Math.sin(t*Math.PI),-3.5);
        sunGlow.position.copy(sunOrb.position);
        sunGlow.intensity=daylight*5;
        sunLight.intensity=.35+daylight*3;
        scene.background = new THREE.Color(isNight?"#071525":"#8ca8b5");
        scene.fog!.color.set(isNight?"#071525":"#8ca8b5");
        stars.visible=isNight; starMat.opacity=isNight?.9:0;
        windowMat.emissive.set(isNight?"#ffbd58":"#000000");
        windowMat.emissiveIntensity=isNight?2.1:0;
        windowMat.color.set(isNight?"#ffe2a0":"#263b48");
        renderer.render(scene,camera);
      };
      animate();
      cleanup=()=>{window.removeEventListener("resize",resize);cancelAnimationFrame(frame);renderer?.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose();}});};
    }
    start().catch(()=>{});
    return ()=>{disposed=true;cleanup?.();};
  }, []);

  return <div className="hero-aside cinematic-solar" aria-label="Cinematic 3D solar home animation">
    <div className="cinema-label"><span><i/> LIVE SOLAR SIMULATION</span><span>{night?"NIGHT · BATTERY":"DAY · SOLAR"}</span></div>
    <div className="cinema-canvas" ref={host}/>
    <div className="cinema-footer"><div><Sun size={15}/><b>DAY</b><small>Solar generation</small></div><div><Zap size={15}/><b>NIGHT</b><small>Battery backup · Home lights on</small></div></div>
  </div>;
}
