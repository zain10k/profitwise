import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function SaturnBackground() {
  const mountRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>()
  const mouseRef = useRef({ x: 0, y: 0 })
  const halfRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    halfRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 }

    const scene = new THREE.Scene()
    // Adjusted fog color to be slightly lighter to help with contrast if needed, but main fix is rings
    scene.fog = new THREE.FogExp2(0x16110d, 0.001)

    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 2000)
    camera.position.set(0, 20, 120)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.domElement.style.pointerEvents = 'none'
    mount.appendChild(renderer.domElement)

    // Keep existing lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2)
    const sunLight = new THREE.PointLight(0xffdbac, 3.0)
    sunLight.castShadow = true
    sunLight.position.set(200, 100, 150)
    
    const rimLight = new THREE.SpotLight(0xffffff, 4.0) 
    rimLight.position.set(-100, 50, -50)
    rimLight.target.position.set(0, 0, 0)
    scene.add(rimLight.target)
    scene.add(ambientLight, sunLight, rimLight)

    // 1. The Planet (J1407b)
    const geometry = new THREE.SphereGeometry(10, 64, 64)
    const material = new THREE.MeshStandardMaterial({
        color: 0x8c4b28, 
        roughness: 0.7,
        metalness: 0.1,
    })
    const planet = new THREE.Mesh(geometry, material)
    planet.castShadow = true
    planet.receiveShadow = true
    scene.add(planet)

    // 2. The Rings
    const ringGroup = new THREE.Group()
    const ringCount = 60 

    // Changed colors to include more darker transparent bands to reduce visual clutter behind text
    // and reduced the overall opacity multipliers
    const ringColors = [0x594636, 0x8c6e54, 0xd9bda8, 0x2e231e]

    for (let i = 0; i < ringCount; i++) {
        const innerR = 16 + (i * 1.2) + (Math.random() * 2)
        const width = 0.5 + Math.random()
        const outerR = innerR + width
        const ringGeo = new THREE.RingGeometry(innerR, outerR, 128)

        const pos = ringGeo.attributes.position
        const v3 = new THREE.Vector3()
        for (let j = 0; j < pos.count; j++){
            v3.fromBufferAttribute(pos, j)
            const radius = v3.length()
            ringGeo.attributes.uv.setXY(j, radius < (innerR+outerR)/2 ? 0 : 1, 1)
        }

        const color = ringColors[Math.floor(Math.random() * ringColors.length)]
        // REDUCED OPACITY: Changed 0.3 + 0.5 (max 0.8) to 0.1 + 0.3 (max 0.4)
        const opacity = 0.1 + Math.random() * 0.3 
        
        const ringMat = new THREE.MeshBasicMaterial({
            color: color,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: opacity,
            depthWrite: false, 
            blending: THREE.AdditiveBlending 
        })
        const ring = new THREE.Mesh(ringGeo, ringMat)
        ring.rotation.x = Math.PI / 2
        ringGroup.add(ring)
    }

    ringGroup.rotation.x = 0.4
    ringGroup.rotation.z = 0.1
    
    // MOVED rings slightly back or adjusted position to not overlap center content as much?
    // Or simply making them fainter is enough.
    // Let's tilt them slightly more to open up the visual space in the center
    ringGroup.rotation.x = 0.6 
    
    scene.add(ringGroup)

    // 3. Starfield Background
    const starGeometry = new THREE.BufferGeometry()
    const starCount = 3000
    const starPositions = new Float32Array(starCount * 3)
    const starSizes = new Float32Array(starCount)

    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 600
      starPositions[i + 1] = (Math.random() - 0.5) * 600
      starPositions[i + 2] = (Math.random() - 0.5) * 600
      starSizes[i/3] = Math.random() * 0.7
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    starGeometry.setAttribute('size', new THREE.BufferAttribute(starSizes, 1))
    
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.5,
      transparent: true,
      opacity: 0.6, // Slightly reduced star brightness too
      sizeAttenuation: true,
    })
    const starField = new THREE.Points(starGeometry, starMaterial)
    scene.add(starField)

    const clock = new THREE.Clock()

    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = {
        x: (event.clientX - halfRef.current.x) * 0.0005,
        y: (event.clientY - halfRef.current.y) * 0.0005,
      }
    }

    const handleResize = () => {
      halfRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)

    const animate = () => {
      const time = clock.getElapsedTime()

      planet.rotation.y = time * 0.05
      ringGroup.rotation.z = time * 0.002
      starField.rotation.y = time * 0.005

      const { x, y } = mouseRef.current
      camera.position.x += (x * 100 - camera.position.x) * 0.05
      camera.position.y += (-y * 100 + 20 - camera.position.y) * 0.05
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
      rafRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
      ringGroup.children.forEach((child) => {
         if (child instanceof THREE.Mesh) {
             child.geometry.dispose()
             if (Array.isArray(child.material)) {
                 child.material.forEach((m: THREE.Material) => m.dispose())
             } else {
                 child.material.dispose()
             }
         }
      })
      starGeometry.dispose()
      starMaterial.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
}
