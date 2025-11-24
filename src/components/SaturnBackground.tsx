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

    // Enhanced lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    const sunLight = new THREE.DirectionalLight(0xffdbac, 2.5)
    sunLight.position.set(200, 100, 150)
    sunLight.castShadow = true
    sunLight.shadow.mapSize.width = 2048
    sunLight.shadow.mapSize.height = 2048
    
    const rimLight = new THREE.SpotLight(0xffffff, 3.0) 
    rimLight.position.set(-100, 50, -50)
    rimLight.target.position.set(0, 0, 0)
    scene.add(rimLight.target)
    scene.add(ambientLight, sunLight, rimLight)

    // Create Jupiter-like planet texture with horizontal bands and Great Red Spot
    const createJupiterTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 1024
      canvas.height = 1024
      const context = canvas.getContext('2d')!
      
      // Base color - Jupiter's orange/brown base
      const baseGradient = context.createLinearGradient(0, 0, 0, canvas.height)
      baseGradient.addColorStop(0, '#d4a373') // Light orange
      baseGradient.addColorStop(0.5, '#b8860b') // Gold
      baseGradient.addColorStop(1, '#8b4513') // Darker brown
      context.fillStyle = baseGradient
      context.fillRect(0, 0, canvas.width, canvas.height)
      
      // Create horizontal cloud bands (Jupiter's characteristic feature)
      const bandColors = [
        { color: '#f4a460', width: 0.08 }, // Light cream band
        { color: '#cd853f', width: 0.12 }, // Medium brown band
        { color: '#daa520', width: 0.10 }, // Gold band
        { color: '#8b7355', width: 0.15 }, // Dark brown band
        { color: '#d2b48c', width: 0.09 }, // Tan band
        { color: '#a0522d', width: 0.11 }, // Sienna band
      ]
      
      let currentY = 0
      let bandIndex = 0
      
      while (currentY < canvas.height) {
        const band = bandColors[bandIndex % bandColors.length]
        const bandHeight = canvas.height * band.width
        
        // Create gradient for each band for smooth transitions
        const bandGradient = context.createLinearGradient(0, currentY, 0, currentY + bandHeight)
        bandGradient.addColorStop(0, band.color + '80') // Semi-transparent start
        bandGradient.addColorStop(0.5, band.color) // Full color middle
        bandGradient.addColorStop(1, band.color + '80') // Semi-transparent end
        
        context.fillStyle = bandGradient
        context.fillRect(0, currentY, canvas.width, bandHeight)
        
        // Add subtle variations within bands
        for (let i = 0; i < 5; i++) {
          const x = Math.random() * canvas.width
          const y = currentY + Math.random() * bandHeight
          const radius = Math.random() * 20 + 10
          const opacity = Math.random() * 0.3 + 0.1
          
          const spotGradient = context.createRadialGradient(x, y, 0, x, y, radius)
          spotGradient.addColorStop(0, band.color + Math.floor(opacity * 255).toString(16).padStart(2, '0'))
          spotGradient.addColorStop(1, 'transparent')
          context.fillStyle = spotGradient
          context.beginPath()
          context.arc(x, y, radius, 0, Math.PI * 2)
          context.fill()
        }
        
        currentY += bandHeight
        bandIndex++
      }
      
      // Add the Great Red Spot - Jupiter's famous storm
      // Position it in the southern hemisphere, slightly off-center
      const redSpotX = canvas.width * 0.65
      const redSpotY = canvas.height * 0.6
      const redSpotWidth = canvas.width * 0.042
      const redSpotHeight = canvas.height * 0.025
      
      // Outer glow of the red spot
      const redSpotGradient = context.createRadialGradient(
        redSpotX, redSpotY, 0,
        redSpotX, redSpotY, redSpotWidth
      )
      redSpotGradient.addColorStop(0, '#8b0000') // Dark red center
      redSpotGradient.addColorStop(0.3, '#cd5c5c') // Medium red
      redSpotGradient.addColorStop(0.6, '#dc143c') // Bright red
      redSpotGradient.addColorStop(1, 'transparent')
      
      context.fillStyle = redSpotGradient
      context.beginPath()
      context.ellipse(redSpotX, redSpotY, redSpotWidth, redSpotHeight, 0, 0, Math.PI * 2)
      context.fill()
      
      // Inner darker core of the storm
      const coreGradient = context.createRadialGradient(
        redSpotX, redSpotY, 0,
        redSpotX, redSpotY, redSpotWidth * 0.5
      )
      coreGradient.addColorStop(0, '#5a0000') // Very dark red
      coreGradient.addColorStop(1, '#8b0000') // Dark red
      
      context.fillStyle = coreGradient
      context.beginPath()
      context.ellipse(redSpotX, redSpotY, redSpotWidth * 0.5, redSpotHeight * 0.5, 0, 0, Math.PI * 2)
      context.fill()
      
      // Add swirling cloud patterns around the red spot
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2
        const distance = redSpotWidth * 0.7
        const swirlX = redSpotX + Math.cos(angle) * distance
        const swirlY = redSpotY + Math.sin(angle) * distance * 0.6
        const swirlRadius = redSpotWidth * 0.15
        
        const swirlGradient = context.createRadialGradient(swirlX, swirlY, 0, swirlX, swirlY, swirlRadius)
        swirlGradient.addColorStop(0, '#cd5c5c80')
        swirlGradient.addColorStop(1, 'transparent')
        context.fillStyle = swirlGradient
        context.beginPath()
        context.arc(swirlX, swirlY, swirlRadius, 0, Math.PI * 2)
        context.fill()
      }
      
      // Add smaller cloud details and storms
      for (let i = 0; i < 30; i++) {
        const x = Math.random() * canvas.width
        const y = Math.random() * canvas.height
        // Avoid overlapping with the Great Red Spot
        const distFromRedSpot = Math.sqrt(Math.pow(x - redSpotX, 2) + Math.pow(y - redSpotY, 2))
        if (distFromRedSpot < redSpotWidth * 1.5) continue
        
        const radius = Math.random() * 15 + 5
        const opacity = Math.random() * 0.4 + 0.2
        const color = Math.random() > 0.7 ? '#cd5c5c' : '#8b7355'
        
        const detailGradient = context.createRadialGradient(x, y, 0, x, y, radius)
        detailGradient.addColorStop(0, color + Math.floor(opacity * 255).toString(16).padStart(2, '0'))
        detailGradient.addColorStop(1, 'transparent')
        context.fillStyle = detailGradient
        context.beginPath()
        context.arc(x, y, radius, 0, Math.PI * 2)
        context.fill()
      }

      const texture = new THREE.CanvasTexture(canvas)
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.ClampToEdgeWrapping // Prevent vertical tiling
      return texture
    }

    // Create normal map for 3D surface detail with band depth
    const createNormalMap = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = 512
      const context = canvas.getContext('2d')!
      
      // Create horizontal band pattern in normal map
      for (let y = 0; y < canvas.height; y += 40) {
        const gradient = context.createLinearGradient(0, y, 0, y + 40)
        gradient.addColorStop(0, 'rgba(128, 128, 255, 0.3)')
        gradient.addColorStop(0.5, 'rgba(128, 128, 255, 0.8)')
        gradient.addColorStop(1, 'rgba(128, 128, 255, 0.3)')
        context.fillStyle = gradient
        context.fillRect(0, y, canvas.width, 40)
      }
      
      // Add detail for Great Red Spot
      const redSpotX = canvas.width * 0.65
      const redSpotY = canvas.height * 0.6
      const redSpotRadius = canvas.width * 0.02
      
      const spotGradient = context.createRadialGradient(redSpotX, redSpotY, 0, redSpotX, redSpotY, redSpotRadius)
      spotGradient.addColorStop(0, 'rgba(128, 128, 255, 1.0)')
      spotGradient.addColorStop(1, 'rgba(128, 128, 255, 0.3)')
      context.fillStyle = spotGradient
      context.beginPath()
      context.arc(redSpotX, redSpotY, redSpotRadius, 0, Math.PI * 2)
      context.fill()
      
      const texture = new THREE.CanvasTexture(canvas)
      return texture
    }

    // Enhanced Planet with Jupiter textures
    const planetGeometry = new THREE.SphereGeometry(10, 128, 128)
    const planetMaterial = new THREE.MeshStandardMaterial({
      map: createJupiterTexture(),
      normalMap: createNormalMap(),
      normalScale: new THREE.Vector2(0.6, 0.6),
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0.1,
      emissive: 0x3d2817,
      emissiveIntensity: 0.1,
    })
    const planet = new THREE.Mesh(planetGeometry, planetMaterial)
    planet.castShadow = true
    planet.receiveShadow = true
    scene.add(planet)

    // Add atmospheric glow around planet
    const atmosphereGeometry = new THREE.SphereGeometry(10.5, 64, 64)
    const atmosphereMaterial = new THREE.MeshBasicMaterial({
      color: 0xd4a373,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    })
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial)
    scene.add(atmosphere)

    // 2. The Rings
    const ringGroup = new THREE.Group()
    const ringCount = 60
    const ringColors = [0x594636, 0x8c6e54, 0xd9bda8, 0x2e241e]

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

    ringGroup.rotation.x = 0.6
    ringGroup.rotation.z = 0.1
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
      opacity: 0.6,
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
      atmosphere.rotation.y = time * 0.03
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
      planetGeometry.dispose()
      planetMaterial.dispose()
      if (planetMaterial.map) planetMaterial.map.dispose()
      if (planetMaterial.normalMap) planetMaterial.normalMap.dispose()
      atmosphereGeometry.dispose()
      atmosphereMaterial.dispose()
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
