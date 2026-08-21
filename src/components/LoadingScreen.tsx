import { useEffect, useRef } from 'react'
import { useFrame, Canvas } from '@react-three/fiber'
import { useGLTF, Bounds } from '@react-three/drei'
import * as THREE from 'three'

function Coin() {
    const { scene } = useGLTF('/coyne.glb')
    const spinRef = useRef<THREE.Group>(null)

    useEffect(() => {
        scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                const materials = Array.isArray(child.material)
                    ? child.material
                    : [child.material]

                materials.forEach((material) => {
                    if (
                        material instanceof THREE.MeshStandardMaterial ||
                        material instanceof THREE.MeshPhysicalMaterial
                    ) {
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
        if (spinRef.current) {
            spinRef.current.rotation.z += delta * 1.2
        }
    })

    return (
        <group rotation={[Math.PI / 2, 0, 0]} ref={spinRef}>
            <primitive object={scene} />
        </group>
    )
}

export default function LoadingScreen() {
    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '32px',
                background: '#111111',
            }}
        >
            <div
                style={{
                    width: 'clamp(140px, 18vw, 240px)',
                    height: 'clamp(140px, 18vw, 240px)',
                }}
            >
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <ambientLight intensity={3} />

                <directionalLight position={[0, 0, 5]} intensity={3}/>

                <Bounds fit clip observe margin={1.3}>
                    <Coin />
                </Bounds>

            </Canvas>
            </div>
            <div style={{fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 500, color: '#D8C38A',}}>
                Loading...
            </div>
        </div>
    )
}

useGLTF.preload('/coyne.glb')