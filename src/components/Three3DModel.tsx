import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import gsap from 'gsap'

export function Three3DModel() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const modelRef = useRef<THREE.Object3D | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const animationRef = useRef<gsap.core.Tween | null>(null)
  const controlsRef = useRef({
    isDragging: false,
    previousMousePosition: { x: 0, y: 0 },
  })

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const width = canvas.clientWidth
    const height = canvas.clientHeight

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0a0e27)
    sceneRef.current = scene

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    camera.position.z = 3
    cameraRef.current = camera

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      canvas, 
      antialias: true, 
      alpha: true 
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) // Limitar pixel ratio para rendimiento
    renderer.outputColorSpace = THREE.SRGBColorSpace
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0x00d9ff, 1)
    directionalLight.position.set(5, 5, 5)
    scene.add(directionalLight)

    const pointLight1 = new THREE.PointLight(0x6c5ce7, 0.8)
    pointLight1.position.set(-5, 3, 5)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x00d9ff, 0.5)
    pointLight2.position.set(5, -2, 5)
    scene.add(pointLight2)

    // Crear modelo fallback (cubo con bordes)
    const createFallbackModel = () => {
      const group = new THREE.Group()
      
      // Cubo principal
      const geometry = new THREE.BoxGeometry(1, 1, 1)
      const material = new THREE.MeshPhongMaterial({
        color: 0x00d9ff,
        emissive: 0x003344,
        shininess: 100,
        transparent: true,
        opacity: 0.8
      })
      const mesh = new THREE.Mesh(geometry, material)
      group.add(mesh)

      // Bordes
      const edges = new THREE.EdgesGeometry(geometry)
      const line = new THREE.LineSegments(
        edges, 
        new THREE.LineBasicMaterial({ color: 0x00ffff })
      )
      group.add(line)

      return group
    }

    // Cargar modelo GLB
    const loader = new GLTFLoader()
    
    loader.load(
      '/models/rog_9.glb',
      (gltf) => {
        console.log('✅ Modelo GLB cargado exitosamente')
        const model = gltf.scene
        
        // Centrar y escalar el modelo
        const box = new THREE.Box3().setFromObject(model)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        
        const maxDim = Math.max(size.x, size.y, size.z)
        const scale = 2 / maxDim
        model.scale.setScalar(scale)
        
        // Centrar el modelo
        model.position.sub(center.multiplyScalar(scale))
        
        modelRef.current = model
        scene.add(model)

        // Animación de rotación
        animateModel(model)
      },
      (progress) => {
        const percent = (progress.loaded / progress.total) * 100
        console.log(`📦 Cargando modelo: ${Math.round(percent)}%`)
      },
      (error) => {
        console.warn('⚠️ Error cargando GLB, usando fallback:', error)
        const fallbackModel = createFallbackModel()
        modelRef.current = fallbackModel
        scene.add(fallbackModel)
        animateModel(fallbackModel)
      }
    )

    // Función para animar el modelo
    const animateModel = (model: THREE.Object3D) => {
      // Detener animación anterior si existe
      if (animationRef.current) {
        animationRef.current.kill()
      }

      // Crear nueva animación
      animationRef.current = gsap.to(model.rotation, {
        y: Math.PI * 2,
        duration: 10,
        repeat: -1,
        ease: "none"
      })
    }

    // Mouse controls
    const onMouseDown = (e: MouseEvent) => {
      controlsRef.current.isDragging = true
      controlsRef.current.previousMousePosition = { 
        x: e.clientX, 
        y: e.clientY 
      }
      
      // Pausar animación al arrastrar
      if (animationRef.current) {
        animationRef.current.pause()
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!controlsRef.current.isDragging || !modelRef.current) return

      const deltaX = e.clientX - controlsRef.current.previousMousePosition.x
      const deltaY = e.clientY - controlsRef.current.previousMousePosition.y

      modelRef.current.rotation.y += deltaX * 0.01
      modelRef.current.rotation.x += deltaY * 0.01

      controlsRef.current.previousMousePosition = { 
        x: e.clientX, 
        y: e.clientY 
      }
    }

    const onMouseUp = () => {
      if (controlsRef.current.isDragging) {
        controlsRef.current.isDragging = false
        // Reanudar animación después de soltar
        if (animationRef.current) {
          animationRef.current.resume()
        }
      }
    }

    // Touch controls para móviles
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        controlsRef.current.isDragging = true
        controlsRef.current.previousMousePosition = { 
          x: e.touches[0].clientX, 
          y: e.touches[0].clientY 
        }
        if (animationRef.current) {
          animationRef.current.pause()
        }
      }
    }

    const onTouchMove = (e: TouchEvent) => {
      if (!controlsRef.current.isDragging || !modelRef.current || e.touches.length !== 1) return

      const deltaX = e.touches[0].clientX - controlsRef.current.previousMousePosition.x
      const deltaY = e.touches[0].clientY - controlsRef.current.previousMousePosition.y

      modelRef.current.rotation.y += deltaX * 0.01
      modelRef.current.rotation.x += deltaY * 0.01

      controlsRef.current.previousMousePosition = { 
        x: e.touches[0].clientX, 
        y: e.touches[0].clientY 
      }
    }

    const onTouchEnd = () => {
      if (controlsRef.current.isDragging) {
        controlsRef.current.isDragging = false
        if (animationRef.current) {
          animationRef.current.resume()
        }
      }
    }

    // Event listeners
    canvas.addEventListener('mousedown', onMouseDown)
    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('mouseup', onMouseUp)
    canvas.addEventListener('mouseleave', onMouseUp)
    canvas.addEventListener('touchstart', onTouchStart)
    canvas.addEventListener('touchmove', onTouchMove)
    canvas.addEventListener('touchend', onTouchEnd)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current)
      }
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (!canvas || !cameraRef.current || !rendererRef.current) return
      
      const newWidth = canvas.clientWidth
      const newHeight = canvas.clientHeight
      
      if (newWidth > 0 && newHeight > 0) {
        cameraRef.current.aspect = newWidth / newHeight
        cameraRef.current.updateProjectionMatrix()
        rendererRef.current.setSize(newWidth, newHeight)
      }
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('mousedown', onMouseDown)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseup', onMouseUp)
      canvas.removeEventListener('mouseleave', onMouseUp)
      canvas.removeEventListener('touchstart', onTouchStart)
      canvas.removeEventListener('touchmove', onTouchMove)
      canvas.removeEventListener('touchend', onTouchEnd)
      
      if (animationRef.current) {
        animationRef.current.kill()
      }
      
      rendererRef.current?.dispose()
      sceneRef.current?.clear()
    }
  }, [])

  return (
    <div className="three-d-wrapper">
      <canvas ref={canvasRef} id="modelCanvas"></canvas>
      <div className="model-info">
        <p>🖱️ Arrastra para girar • Rotación 360°</p>
      </div>
    </div>
  )
}