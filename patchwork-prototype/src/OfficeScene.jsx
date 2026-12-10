import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { BoxGeometry, Shape, ExtrudeGeometry, CanvasTexture, SRGBColorSpace } from 'three';
import { agents } from './agents';

function Block({size=[1,1,1],position=[0,0,0],color='#ffffff',rotation,rounded=false,...props}) {
  const geometry = useMemo(()=> {
    if (!rounded) return new BoxGeometry(...size);
    const [w,h,d]=size, r=Math.min(w,h,d)*.14;
    const s=new Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
    const g=new ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:r/2,bevelThickness:r,curveSegments:3});g.translate(0,0,-d/2+r);return g;
  },[...size,rounded]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  return <mesh geometry={geometry} position={position} rotation={rotation} castShadow receiveShadow {...props}><meshStandardMaterial color={color} roughness={.65}/></mesh>;
}
function Label({text,position,rotation=[0,0,0],width=2,color='#324d53',background='#e8f1ed'}) {
  const texture=useMemo(()=>{const c=document.createElement('canvas');c.width=512;c.height=100;const ctx=c.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,512,100);ctx.font='600 36px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(text,256,52);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t;},[text,color,background]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  return <mesh position={position} rotation={rotation}><planeGeometry args={[width,width/5.12]}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>;
}
function Plant({position,scale=1}) {
  return <group position={position} scale={scale}><mesh position={[0,.27,0]} castShadow><cylinderGeometry args={[.28,.2,.5,8]}/><meshStandardMaterial color="#e6d8c4"/></mesh>{[0,1,2,3,4].map(i=><mesh key={i} position={[Math.sin(i*2)*.13,.64+(i%2)*.18,Math.cos(i*2)*.13]} rotation={[.18*i,i,.3]} castShadow><dodecahedronGeometry args={[.29,0]}/><meshStandardMaterial color={i%2?'#4d8d71':'#77a789'}/></mesh>)}</group>;
}
function Desk({position,color,label,side=false}) {
  return <group position={position} rotation={[0,side?-.22:.08,0]}>
    <Block size={[2.05,.15,1.06]} position={[0,1,0]} color="#e9d8b7" rounded/>
    {[-.8,.8].map(x=><Block key={x} size={[.1,.8,.7]} position={[x,.55,0]} color="#85969c"/>)}
    <Block size={[1.04,.68,.09]} position={[0,1.52,-.27]} color="#334d56" rounded/>
    <Block size={[.91,.54,.012]} position={[0,1.53,-.215]} color="#172f3b"/>
    {[0,1,2,3].map(i=><Block key={i} size={[i%2?.43:.65,.035,.016]} position={[-.05+(i%2)*.09,1.7-i*.1,-.203]} color={i===0?color:'#477280'}/>)}
    <Block size={[.1,.19,.1]} position={[0,1.16,-.27]} color="#334d56"/>
    <Block size={[.5,.035,.28]} position={[0,1.105,-.27]} color="#334d56" rounded/>
    <Block size={[.73,.035,.24]} position={[-.04,1.1,.23]} color="#ced6d1" rounded/>
    <Block size={[.16,.05,.24]} position={[.6,1.1,.23]} color={color} rounded/>
    <mesh position={[-.78,1.19,.1]} castShadow><cylinderGeometry args={[.09,.085,.18,12]}/><meshStandardMaterial color="#f8f5ee"/></mesh>
    <Label text={label} position={[0,.77,.555]} width={1.28} background="#edf1e8"/>
    <Block size={[.56,.1,.5]} position={[.28,.55,1]} color={color} rounded/>
    <Block size={[.56,.5,.1]} position={[.28,.82,1.24]} color={color} rounded/>
    <Block size={[.08,.47,.08]} position={[.28,.27,1]} color="#647f84"/>
  </group>;
}
const homes=[ [0,.32,.2],[-3.6,.3,-.9],[2.65,.3,-.25],[-2.6,.3,2.6],[3.7,.3,2.1] ];
function Robot({index,selected,onSelect,paused,phase}) {
  const root=useRef(),head=useRef(),left=useRef(),right=useRef(),armL=useRef(),armR=useRef(),time=useRef(index*1.7);
  const a=agents[index], home=homes[index];
  useFrame((_,delta)=>{
    if(paused||!root.current)return;
    time.current+=Math.min(delta,.05);const t=time.current;
    const walking=index!==0 && Math.sin(t*.42+index)>.05;
    const stride=walking?Math.sin(t*7)*.5:0;
    const travel=walking?Math.sin(t*.65+index)*.45:root.current.position.x-home[0];
    root.current.position.x+=(home[0]+travel-root.current.position.x)*.06;
    root.current.position.z=home[2]+(index===0?0:Math.cos(t*.4+index)*.25);
    root.current.position.y=home[1]+(walking?Math.abs(Math.sin(t*7))*.055:Math.sin(t*2)*.015);
    root.current.rotation.y=Math.sin(t*.4+index)*.28;
    left.current.rotation.x=stride;right.current.rotation.x=-stride;
    armL.current.rotation.x=-stride*.7;armR.current.rotation.x=stride*.7;
    head.current.rotation.z=Math.sin(t*1.2)*.045;
  });
  return <group ref={root} position={home} onClick={e=>{e.stopPropagation();onSelect(a.id)}} onPointerOver={e=>{e.stopPropagation();document.body.style.cursor='pointer'}} onPointerOut={()=>document.body.style.cursor=''}>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.025,0]}><ringGeometry args={[.48,.52,32]}/><meshBasicMaterial color={selected===a.id?'#16776c':a.color} transparent opacity={selected===a.id?.9:.22}/></mesh>
    <group ref={left} position={[-.17,.26,0]}><Block size={[.2,.27,.24]} position={[0,-.12,0]} color="#415763" rounded/><Block size={[.26,.12,.37]} position={[0,-.23,.055]} color="#28414d" rounded/></group>
    <group ref={right} position={[.17,.26,0]}><Block size={[.2,.27,.24]} position={[0,-.12,0]} color="#415763" rounded/><Block size={[.26,.12,.37]} position={[0,-.23,.055]} color="#28414d" rounded/></group>
    <Block size={[.67,.54,.46]} position={[0,.56,0]} color={a.color} rounded/>
    <Block size={[.25,.22,.025]} position={[0,.57,.25]} color="#f4f3e6" rounded/>
    <Block size={[.1,.075,.03]} position={[0,.57,.27]} color={index===0?'#b79a48':'#497b80'}/>
    <Block size={[.36,.38,.16]} position={[0,.54,-.29]} color="#52666b" rounded/>
    <group ref={armL} position={[-.43,.74,0]}><Block size={[.18,.4,.2]} position={[0,-.2,0]} color={a.color} rounded/><Block size={[.18,.16,.2]} position={[0,-.41,.025]} color="#344e59" rounded/></group>
    <group ref={armR} position={[.43,.74,0]}><Block size={[.18,.4,.2]} position={[0,-.2,0]} color={a.color} rounded/><Block size={[.18,.16,.2]} position={[0,-.41,.025]} color="#344e59" rounded/></group>
    <group ref={head} position={[0,1.04,0]}>
      <Block size={[.8,.57,.57]} color={a.color} rounded/>
      <Block size={[.65,.31,.04]} position={[0,.005,.3]} color="#203b49" rounded/>
      {[-.18,.18].map(x=><Block key={x} size={[.09,.12,.025]} position={[x,.025,.33]} color="#cef3e8" rounded/>)}
      <Block size={[.055,.2,.055]} position={[0,.35,0]} color="#405d62"/>
      <mesh position={[0,.48,0]}><sphereGeometry args={[.075,12,8]}/><meshStandardMaterial color={a.color} emissive={a.color} emissiveIntensity={.25}/></mesh>
    </group>
  </group>;
}
function Scene({selected,onSelect,paused,rotation,phase}) {
  const world=useRef(), orb=useRef();const {camera,size,invalidate}=useThree();
  useEffect(()=>{camera.position.set(11,12,15);camera.lookAt(0,.1,0);camera.zoom=Math.min(size.width/14.7,size.height/10.5);camera.updateProjectionMatrix();invalidate();},[camera,size.width,size.height,invalidate]);
  useEffect(()=>{invalidate()},[rotation,selected,phase,paused,invalidate]);
  useFrame((_,delta)=>{if(!world.current)return;const diff=rotation-world.current.rotation.y;world.current.rotation.y+=diff*Math.min(1,delta*7);if(Math.abs(diff)>.001)invalidate();if(!paused&&orb.current){orb.current.rotation.y+=delta*.7;}});
  return <>
    <ambientLight intensity={1.1}/><hemisphereLight args={['#effaff','#b3c8bd',1.1]}/>
    <directionalLight position={[-4,12,7]} intensity={2.3} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-bias={-.001}/>
    <group ref={world}>
      <Block size={[11.2,.36,7.8]} position={[0,-.12,0]} color="#a8c5be" rounded/>
      <Block size={[10.95,.12,7.54]} position={[0,.12,0]} color="#e3ece5" rounded/>
      {Array.from({length:11},(_,i)=><Block key={'x'+i} size={[.016,.007,7.4]} position={[i-5,.185,0]} color="#cadcd3"/>)}
      {Array.from({length:8},(_,i)=><Block key={'z'+i} size={[10.8,.007,.016]} position={[0,.186,i-3.5]} color="#cadcd3"/>)}
      <Block size={[11,.67,.16]} position={[0,.49,-3.75]} color="#d0e2da" rounded/>
      <Block size={[.14,.65,5]} position={[-5.43,.49,-1.2]} color="#d0e2da" rounded/>
      <Block size={[3.3,1.1,.13]} position={[0,1.31,-3.76]} color="#234b50" rounded/>
      <Label text="P A T C H W O R K" position={[0,1.35,-3.677]} width={2.8} background="#234b50" color="#d7ede1"/>
      <Label text="QUALITY CONTROL / FLOOR 01" position={[0,.32,3.88]} width={3.6} background="#a8c5be"/>
      <Desk position={[-3.2,.19,-2.35]} color={agents[1].color} label="PLANNING"/>
      <Desk position={[3.05,.19,-2.35]} color={agents[2].color} label="TEST LAB" side/>
      <Desk position={[-3.3,.19,.8]} color={agents[3].color} label="BUILD STUDIO"/>
      <Desk position={[3.1,.19,.8]} color={agents[4].color} label="VERIFICATION" side/>
      <Plant position={[-4.85,.2,-3.02]} scale={1.15}/><Plant position={[4.85,.2,-3.02]}/><Plant position={[4.8,.2,3]} scale={.8}/><Plant position={[-4.8,.2,3]} scale={.8}/>
      <mesh position={[0,.2,.1]} receiveShadow><cylinderGeometry args={[1.06,1.13,.1,6]}/><meshStandardMaterial color="#b7d8cb"/></mesh>
      <mesh position={[0,.26,.1]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[.91,.94,6]}/><meshBasicMaterial color="#6fa593"/></mesh>
      <Block size={[.8,.55,.7]} position={[0,.46,-1.56]} color="#477c76" rounded/>
      <group ref={orb} position={[0,1.2,-1.56]}><mesh><icosahedronGeometry args={[.35,0]}/><meshStandardMaterial color={phase===2?'#e99770':phase===4?'#72b596':'#a9dacf'} roughness={.25} metalness={.15}/></mesh><mesh><icosahedronGeometry args={[.44,0]}/><meshBasicMaterial color="#83bbaa" wireframe transparent opacity={.5}/></mesh></group>
      <Label text="MISSION CONTROL" position={[0,.198,1.7]} rotation={[-Math.PI/2,0,0]} width={2.1}/>
      <Block size={[2.5,.012,.06]} position={[0,.202,-.8]} color="#98bdae"/>
      {agents.map((a,i)=><Robot key={a.id} index={i} selected={selected} onSelect={onSelect} paused={paused} phase={phase}/>)}
      <Block size={[.7,.11,.4]} position={[-4.03,1.4,-2.3]} color="#aaa1cc"/>
      <Block size={[.65,.09,.4]} position={[-4.03,1.49,-2.3]} color="#e8b97d"/>
      <Block size={[.65,.08,.4]} position={[3.88,1.39,.9]} color="#8eb4a3"/>
    </group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.37,0]} receiveShadow><planeGeometry args={[200,200]}/><shadowMaterial transparent opacity={.13}/></mesh>
  </>;
}
export default function OfficeScene(props) {
  const ref=useRef();const [visible,setVisible]=useState(true);
  useEffect(()=>{const ob=new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{rootMargin:'80px'});ob.observe(ref.current);const hide=()=>setVisible(!document.hidden);document.addEventListener('visibilitychange',hide);return()=>{ob.disconnect();document.removeEventListener('visibilitychange',hide);document.body.style.cursor=''};},[]);
  const paused=props.paused||!visible;
  return <div className="canvas-wrap" ref={ref} data-testid="office-3d"><Canvas orthographic shadows dpr={[1,1.5]} frameloop={paused?'demand':'always'} camera={{position:[11,12,15],zoom:45,near:.1,far:200}} gl={{antialias:true,alpha:true,powerPreference:'low-power'}} onCreated={({gl})=>{gl.domElement.setAttribute('aria-hidden','true')}}><Suspense fallback={null}><Scene {...props} paused={paused}/></Suspense></Canvas></div>;
}
