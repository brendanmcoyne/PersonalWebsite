import { useEffect, useRef } from 'react'
import { useFrame, Canvas } from '@react-three/fiber'
import { useGLTF, Bounds } from '@react-three/drei'
import * as THREE from 'three'

function Coin() {
    const { scene } = useGLTF('/coyne.glb')
    const coinRef = useRef<THREE.Group>(null)

    useEffect(() => {
        scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                const materials = Array.isArray(child.material)
                    ? child.material
                    : [child.material]

                materials.forEach((material) => {
                    if (material instanceof THREE.MeshStandardMaterial || material instanceof THREE.MeshPhysicalMaterial) {
                        material.color.set('#A67C2E')
                        material.metalness = 1
                        material.roughness = 0.45
                        material.needsUpdate = true
                    }
                })
            }
        })
    }, [scene])

    useFrame((_, delta) => {
        if (coinRef.current) {
            coinRef.current.rotation.y += delta * 1.2
        }
    })

    return (
        <group ref={coinRef}>
            <primitive object={scene} />
        </group>
    )
}

export default function LoadingScreen() {
    return (
        <div style={{position: 'fixed', inset: 0, width: '100vw', height: '100vh', background: '#111111', overflow: 'hidden',}}>
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <ambientLight intensity={3} />

                <directionalLight position={[5, 2, 5]} intensity={3}/>

                <Bounds fit clip observe margin={1.3}>
                    <Coin />
                </Bounds>

            </Canvas>
        </div>
    )
}

useGLTF.preload('/coyne.glb')