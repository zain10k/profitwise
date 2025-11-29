import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function GlobeBackground() {
  const mountRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>()
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // 1. Scene Setup
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0a0806, 0.02)

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 70
    camera.position.y = 10

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.domElement.style.pointerEvents = 'none'
    mount.appendChild(renderer.domElement)

    // 2. The Globe Group
    const globeGroup = new THREE.Group()
    scene.add(globeGroup)

    // 3. Inner Sphere (Dark Core) - adds solidity
    const coreGeometry = new THREE.SphereGeometry(19.5, 32, 32)
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x0a0806,
      transparent: true,
      opacity: 0.9
    })
    const core = new THREE.Mesh(coreGeometry, coreMaterial)
    globeGroup.add(core)

    // 4. Particles on Sphere Surface (Fibonacci Sphere for even distribution)
    const particleCount = 800
    const particlesGeometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    
    const phi = Math.PI * (3 - Math.sqrt(5)) // golden angle
    const radius = 20

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2 // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y) // radius at y
      
      const theta = phi * i
      
      const x = Math.cos(theta) * radiusAtY
      const z = Math.sin(theta) * radiusAtY
      
      positions[i * 3] = x * radius
      positions[i * 3 + 1] = y * radius
      positions[i * 3 + 2] = z * radius

      // Color gradient: Gold near equator, White/Grey near poles
      // Just a subtle variation
      const isGold = Math.random() > 0.3
      colors[i * 3] = isGold ? 0.83 : 0.8 // R
      colors[i * 3 + 1] = isGold ? 0.63 : 0.8 // G
      colors[i * 3 + 2] = isGold ? 0.22 : 0.9 // B
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.35,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    })

    const particles = new THREE.Points(particlesGeometry, particlesMaterial)
    globeGroup.add(particles)

    // 5. Connections (Lines between close particles)
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xd4a037,
      transparent: true,
      opacity: 0.1, // Faint connections
      blending: THREE.AdditiveBlending
    })

    const lineGeometry = new THREE.BufferGeometry()
    // We'll calculate connections once to save static performance
    const connections = []
    const connectionDistance = 4.5

    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positions[i * 3] - positions[j * 3]
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
        const distSq = dx * dx + dy * dy + dz * dz

        if (distSq < connectionDistance * connectionDistance) {
          connections.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          )
        }
      }
    }

    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(connections, 3))
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial)
    globeGroup.add(lines)

    // 6. Floating "Satellites" or Data Points around the globe
    const satelliteCount = 20
    const satellitesGroup = new THREE.Group()
    const satelliteGeo = new THREE.SphereGeometry(0.2, 8, 8)
    const satelliteMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
    
    for(let i = 0; i < satelliteCount; i++) {
      const satellite = new THREE.Mesh(satelliteGeo, satelliteMat)
      // Random orbit parameters
      satellite.userData = {
        radius: 24 + Math.random() * 10,
        speed: 0.002 + Math.random() * 0.005,
        angle: Math.random() * Math.PI * 2,
        inclination: (Math.random() - 0.5) * Math.PI // Random tilt
      }
      satellitesGroup.add(satellite)
    }
    globeGroup.add(satellitesGroup)

    // 7. Ambient Glow (Atmosphere)
    const atmosphereGeo = new THREE.SphereGeometry(22, 32, 32)
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0xd4a037,
      transparent: true,
      opacity: 0.03,
      side: THREE.BackSide
    })
    const atmosphere = new THREE.Mesh(atmosphereGeo, atmosphereMat)
    scene.add(atmosphere)


    // Interaction & Animation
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

    const animate = () => {
      // Rotate Globe
      globeGroup.rotation.y += 0.001
      globeGroup.rotation.x = Math.sin(Date.now() * 0.0005) * 0.1 // Gentle tilt

      // Animate Satellites
      satellitesGroup.children.forEach((sat) => {
        const data = sat.userData
        data.angle += data.speed
        
        // Calculate position based on orbital params
        const x = Math.cos(data.angle) * data.radius
        const z = Math.sin(data.angle) * data.radius
        
        // Apply inclination
        const y = z * Math.sin(data.inclination)
        const newZ = z * Math.cos(data.inclination)
        
        sat.position.set(x, y, newZ)
      })

      // Camera Mouse Interaction
      // Smoothly interpolate camera position
      const targetX = mouseRef.current.x * 5
      const targetY = 10 + (mouseRef.current.y * 5)
      
      camera.position.x += (targetX - camera.position.x) * 0.05
      camera.position.y += (targetY - camera.position.y) * 0.05
      camera.lookAt(0, 0, 0)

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
      particlesGeometry.dispose()
      lineGeometry.dispose()
    }
  }, [])

  return <div ref={mountRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
}


