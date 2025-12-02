import { useRef, useState } from "react";

import { Canvas, events, useFrame } from "@react-three/fiber";
import "../App.css";
import { MeshWobbleMaterial, OrbitControls, useHelper } from "@react-three/drei";
import { DirectionalLightHelper } from "three";
import { useControls } from "leva";

const Shapes = () => {
    const Pyramid=({position,args,color})=>{
  const ref=useRef();
  useFrame((state,delta)=>{
    ref.current.rotation.x += delta*5;
    ref.current.rotation.y += delta *3;
  })

return(
  <mesh position={position} ref={ref}>
    <tetrahedronGeometry args={args}/>
    <meshStandardMaterial color={color}/>
  </mesh>
)
}
const Cube = ({position, side, color}) => {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.x += delta*6;
    // ref.current.rotation.y += delta;
    // ref.current.rotation.z += delta;
  })
  return (

    <mesh position={position} ref={ref}>
      <boxGeometry args={side} />
      
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
const Sphere = ({position, radius, color}) => {
  const ref = useRef();
  const [isHovered, setIsHovered] = useState(false)
  const [isClicked, setIsClicked] = useState(false)

  useFrame((state, delta) => {
    const speed= isHovered ? 2 : 1;
    // ref.current.rotation.x += delta;
    ref.current.rotation.y += delta * speed ;
   
  }
  )
  return (
    <mesh position={position} ref={ref}
    onPointerEnter={(event)=>{event.stopPropagation(),setIsHovered(true),setIsClicked(!isClicked)}}
    onPointerLeave={()=>{setIsHovered(false),setIsClicked(false)}}
    // onClick={()=>{setIsClicked(!isClicked)}}
    
    scale={isClicked?0.5:1}
    >
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial color={isHovered?"green":"purple"} wireframe />
    </mesh>
  );
} 
const Donut = ({position, radius, tube, color}) => {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.position.x += Math.sin(state.clock.elapsedTime)*0.05;
    ref.current.rotation.y += delta ;
    ref.current.position.z += Math.sin(state.clock.elapsedTime)*0.05;
  }
  )
  return (
    <mesh position={position} ref={ref}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
const DonutKnot = ({position, radius, tube, color}) => {
  const ref = useRef();
  useFrame((state, delta) => {
    // ref.current.rotation.x += delta;
    // ref.current.rotation.y += delta ;
    // ref.current.rotation.z += delta;
  }
  )
  return (
    <mesh position={position} ref={ref}>
      <torusKnotGeometry args={[radius, tube, 100, 16]} />
      <MeshWobbleMaterial factor={5} speed={2} color={color} />
    </mesh>
  );
}
const DoublePyramid=({position,args,color})=>{
  const ref=useRef();
  useFrame((state,delta)=>{
    ref.current.rotation.x += delta;
    ref.current.rotation.y += delta ;
  })
  
return(
  <mesh position={position} ref={ref}>
    <octahedronGeometry args={args}/>
    <meshStandardMaterial color={color}/>
  </mesh>
)
}
const Capsule=({position,radius,height,color})=>{
  const ref=useRef();
  useFrame((state,delta)=>{
    ref.current.rotation.x += delta;
    ref.current.rotation.y += delta ;
  })
  
return(
  <mesh position={position} ref={ref}>
    <capsuleGeometry args={[radius,height,4,8]}/>
    <meshStandardMaterial color={color} wireframe/>
  </mesh>
)
}
const Scene= () => {
  const directionalLightRef = useRef();
  useHelper(directionalLightRef, DirectionalLightHelper, 0.5, "white");
  const {lightColor, lightIntentsity}= useControls({lightColor:"white",lightIntentsity:{value:0.5,min:0,max:10}})
  
  return (
  <>
   <directionalLight position={[0, 1, 1]} ref={directionalLightRef} color={lightColor} intensity={lightIntentsity}/>
      <ambientLight intensity={0.1} />
      {/* <group position={[0,-1,0]}>
    <Cube  position={[1,0,0]} slide={[1,1,1]} color={"green"} />
      <Cube  position={[1,2,0]} slide={[1,1,1]} color={"blue"} />
    <Cube  position={[-1,0,0]} slide={[1,1,1]} color={"red"} />
      <Cube  position={[-1,2,0]} slide={[1,1,1]} color={"yellow"} />
      </group> */}
{/* 
      <Cube position={[-2, 0, 0]} side={[1, 1, 1]} color={"orange"} />
      <Pyramid position={[2,0,0]} args={[1]} color={"green"}/> 
      <Capsule position={[-2,-2,0]} radius={0.3} height={1} color={"magenta"}/> 
       <Donut position={[-3, 0, 0]} radius={0.7} tube={0.3} color={"pink"} />

      <DoublePyramid position={[-2,2,0]} args={[1]} color={"lime"}/> */}

      <DonutKnot position={[0, 0, 0]} radius={0.7} tube={0.2}  />
      <OrbitControls />

      {/* <Sphere position={[2, 0, 0]} radius={2} /> */}
  </>
  )}
  return (
       <Canvas>
     <Scene />
    </Canvas>
  )
}

export default Shapes