import { Component, useEffect, useMemo, useRef } from 'react'
import { Html, useGLTF, useProgress } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Box3, Color, Vector3 } from 'three'

const MODEL_PATHS = ['/models/tshirt.glb', '/models/hoodie.glb', '/models/cap.glb']
MODEL_PATHS.forEach((path) => useGLTF.preload(path))

export function ModelLoading() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="model-loading" role="status">
        <span className="loading-spinner" />
        <span>SETTING THE SCENE {Math.round(progress)}%</span>
      </div>
    </Html>
  )
}

export class ModelErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('Unable to load product model. Showing procedural fallback.', error)
  }

  render() {
    if (this.state.hasError) {
      return <ProceduralFallback type={this.props.fallbackType} color={this.props.color} />
    }
    return this.props.children
  }
}

function ProceduralFallback({ type = 'box', color = '#d8d2c8' }) {
  const material = <meshStandardMaterial color={color} roughness={0.78} />

  if (type === 'sphere') {
    return <mesh castShadow receiveShadow><sphereGeometry args={[0.8, 32, 24]} />{material}</mesh>
  }
  if (type === 'cylinder') {
    return <mesh castShadow receiveShadow><cylinderGeometry args={[0.7, 0.7, 1.4, 32]} />{material}</mesh>
  }
  return <mesh castShadow receiveShadow><boxGeometry args={[1.45, 1.65, 0.55]} />{material}</mesh>
}

export function ProductModel({ product, color, reducedMotion = false }) {
  const { scene } = useGLTF(product.modelPath)
  const groupRef = useRef(null)
  const introProgress = useRef(reducedMotion ? 1 : 0)
  const selectedColor = useMemo(() => new Color(color), [color])

  const model = useMemo(() => {
    const clone = scene.clone(true)
    const colorMaterials = []
    const meshNames = []
    const colorableMeshes = product.colorableMeshes?.length
      ? new Set(product.colorableMeshes)
      : null

    clone.traverse((object) => {
      if (!object.isMesh) return

      const isColorable = !colorableMeshes || colorableMeshes.has(object.name)
      const originalMaterials = Array.isArray(object.material) ? object.material : [object.material]
      const clonedMaterials = originalMaterials.map((material) => {
        const materialClone = material.clone()
        if (isColorable && materialClone.color) {
          colorMaterials.push({
            material: materialClone,
            baseColor: materialClone.color.clone(),
          })
        }
        return materialClone
      })

      object.material = Array.isArray(object.material) ? clonedMaterials : clonedMaterials[0]
      object.castShadow = true
      object.receiveShadow = true
      meshNames.push({
        mesh: object.name || '(unnamed mesh)',
        materials: clonedMaterials.map((material) => material.name || '(unnamed material)'),
      })
    })

    const bounds = new Box3().setFromObject(clone)
    const center = bounds.getCenter(new Vector3())
    const size = bounds.getSize(new Vector3())
    const largestDimension = Math.max(size.x, size.y, size.z, 0.0001)

    return {
      scene: clone,
      center,
      fitScale: 2.15 / largestDimension,
      colorMaterials,
      meshNames,
    }
  }, [product.colorableMeshes, scene])

  useEffect(() => {
    console.log(`[ProductModel] ${product.name} mesh and material names:`, model.meshNames)
  }, [model, product.name])

  useFrame((_, delta) => {
    if (!groupRef.current) return

    introProgress.current = Math.min(1, introProgress.current + delta * 1.8)
    const eased = reducedMotion ? 1 : 1 - (1 - introProgress.current) ** 3
    const baseScale = model.fitScale * product.scale
    groupRef.current.scale.setScalar(baseScale * (0.82 + eased * 0.18))
    groupRef.current.rotation.y = product.rotation[1] + (1 - eased) * 0.2

    const blend = 1 - Math.exp(-delta * 7)
    model.colorMaterials.forEach(({ material, baseColor }) => {
      material.color.lerp(baseColor.clone().multiply(selectedColor), blend)
    })
  })

  return (
    <group
      ref={groupRef}
      position={product.position}
      rotation={product.rotation}
    >
      <group position={[-model.center.x, -model.center.y, -model.center.z]}>
        <primitive object={model.scene} />
      </group>
    </group>
  )
}
