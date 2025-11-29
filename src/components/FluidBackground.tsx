import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function FluidBackground() {
  const mountRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>()
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // 1. Scene Setup
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0a0806, 0.02) // Dark fog matching bg

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.set(0, 15, 40)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.domElement.style.pointerEvents = 'none'
    mount.appendChild(renderer.domElement)

    // 2. Geometry: A dense grid of particles
    const countX = 80
    const countZ = 80
    const numParticles = countX * countZ
    
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(numParticles * 3)
    const colors = new Float32Array(numParticles * 3)
    const scales = new Float32Array(numParticles)
    
    const separation = 1.2
    
    let i = 0
    for (let ix = 0; ix < countX; ix++) {
      for (let iz = 0; iz < countZ; iz++) {
        const x = (ix - countX / 2) * separation
        const z = (iz - countZ / 2) * separation
        const y = 0

        positions[i] = x
        positions[i + 1] = y
        positions[i + 2] = z
        
        scales[i / 3] = 1
        
        i += 3
      }
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1))

    // 3. Material: Custom shader for glowing dots
    // Using standard PointsMaterial for better compatibility but customizing size
    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.4,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // 4. Mouse Interaction
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1
      }
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)

    // 5. Animation Loop
    let time = 0
    const animate = () => {
      time += 0.015
      
      const positions = particles.geometry.attributes.position.array as Float32Array
      const colors = particles.geometry.attributes.color.array as Float32Array
      // const scales = particles.geometry.attributes.scale.array as Float32Array
      
      let i = 0
      for (let ix = 0; ix < countX; ix++) {
        for (let iz = 0; iz < countZ; iz++) {
          
          // Calculate wave height based on position and time
          // Using multiple sine waves for a more organic "fluid" look
          const x = positions[i]
          const z = positions[i + 2]
          
          const wave1 = Math.sin((x * 0.2) + time)
          const wave2 = Math.sin((z * 0.15) + (time * 0.8))
          const wave3 = Math.sin(((x + z) * 0.1) + (time * 1.2))
          
          // Combine waves
          const y = (wave1 + wave2 + wave3) * 2.5
          
          positions[i + 1] = y
          
          // Dynamic Coloring
          // Gold: #d4a037 (R:0.83, G:0.63, B:0.22)
          // Darker Bronze: #8b4513
          
          // Normalize height for color interpolation
          const heightFactor = (y + 5) / 10 // approx 0 to 1
          
          // Mix between Gold and a dark bronze/faded color
          const r = 0.83 + (heightFactor * 0.1)
          const g = 0.5 + (heightFactor * 0.3)
          const b = 0.2 + (heightFactor * 0.2)
          
          colors[i] = r
          colors[i + 1] = g
          colors[i + 2] = b
          
          i += 3
        }
      }
      
      particles.geometry.attributes.position.needsUpdate = true
      particles.geometry.attributes.color.needsUpdate = true
      
      // Gentle camera movement
      const targetX = mouseRef.current.x * 5
      const targetY = 15 + (mouseRef.current.y * 5)
      
      camera.position.x += (targetX - camera.position.x) * 0.02
      camera.position.y += (targetY - camera.position.y) * 0.02
      camera.lookAt(0, 0, 0)
      
      // Rotate the whole system slowly
      particles.rotation.y = time * 0.05

      renderer.render(scene, camera)
      rafRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
      renderer.dispose()
      geometry.dispose()
      material.dispose()
    }
  }, [])

  return <div ref={mountRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
}


