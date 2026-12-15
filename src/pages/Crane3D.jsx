import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

// Simple parametric overhead crane, built from boxes and cylinders.
// Every selectable mesh carries userData.part so a tap can find it.
export const HEALTH_COLOR = { ok: 0x2bb673, warn: 0xf5a524, bad: 0xe5484d }
const STEEL = 0x55657d

function mat(color) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.25 })
}

function buildCrane(geo, health) {
  const root = new THREE.Group()
  const parts = {} // part -> [meshes]
  const add = (parent, mesh, part) => {
    parent.add(mesh)
    if (part) {
      mesh.userData.part = part
      ;(parts[part] ||= []).push(mesh)
    }
    return mesh
  }
  const box = (w, h, d, color, part, x = 0, y = 0, z = 0, parent = root) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color))
    m.position.set(x, y, z)
    return add(parent, m, part)
  }
  const cyl = (r, len, color, part, x, y, z, axis = 'y', parent = root) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 20), mat(color))
    if (axis === 'x') m.rotation.z = Math.PI / 2
    if (axis === 'z') m.rotation.x = Math.PI / 2
    m.position.set(x, y, z)
    return add(parent, m, part)
  }
  const col = (p) => HEALTH_COLOR[health[p].health]

  const S = geo.span, half = S / 2
  const railY = 12, runLen = 30

  // Building context (not selectable): floor, runway beams and columns.
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(S + 16, runLen + 6), mat(0x1c2b45))
  floor.rotation.x = -Math.PI / 2
  root.add(floor)
  const sides = geo.semiGantry ? [half] : [-half, half]
  for (const x of sides) {
    box(0.6, 0.9, runLen, 0x3a4a63, null, x, railY - 0.45, 0)
    for (let z = -runLen / 2 + 1; z < runLen / 2 - 3; z += 7) box(0.6, railY - 0.9, 0.6, 0x2e3d55, null, x, (railY - 0.9) / 2, z)
  }
  if (geo.semiGantry) box(0.4, 0.2, runLen, 0x3a4a63, null, -half, 0.1, 0) // ground rail

  // Bridge: two box girders spanning the bay.
  const gY = railY + 1.6
  for (const z of [-1.3, 1.3]) box(S, 1.6, 0.7, col('girder'), 'girder', 0, gY, z)

  // End carriages with wheels (4 per side).
  for (const x of [-half, half]) {
    const carY = geo.semiGantry && x < 0 ? 0.9 : railY + 0.5
    box(1.0, 0.9, 6, STEEL, 'wheels', x, carY, 0)
    for (const z of [-2.4, -0.8, 0.8, 2.4]) cyl(0.35, 0.3, col('wheels'), 'wheels', x, carY - 0.45, z, 'x')
  }
  if (geo.semiGantry) {
    // Legs from the bridge down to the ground-level end carriage.
    for (const z of [-2.2, 2.2]) {
      const leg = box(0.7, gY - 1.4, 0.7, col('girder'), 'girder', -half, (gY + 1.4) / 2, z)
      leg.rotation.x = z > 0 ? -0.08 : 0.08
    }
  }

  // Trolley on top of the girders.
  const tX = -S * 0.08, tY = gY + 0.8 + 0.35
  box(3.6, 0.7, 3.8, col('trolley'), 'trolley', tX, tY, 0)
  for (const x of [tX - 1.4, tX + 1.4]) for (const z of [-1.3, 1.3]) cyl(0.25, 0.25, col('trolley'), 'trolley', x, tY - 0.45, z, 'x')

  // Hoist: rope drum + gearbox + motor, brake next to the motor.
  cyl(0.7, 2.6, col('hoist'), 'hoist', tX, tY + 1.05, 0, 'z')
  box(0.9, 1.0, 1.0, col('hoist'), 'hoist', tX + 1.3, tY + 0.85, -1.0)
  cyl(0.38, 1.2, col('hoist'), 'hoist', tX + 1.3, tY + 0.85, 0.3, 'z')
  cyl(0.45, 0.35, col('brake'), 'brake', tX + 1.3, tY + 0.85, 1.1, 'z')
  if (geo.hasAux) cyl(0.45, 1.6, STEEL, 'hoist', tX - 1.2, tY + 0.85, 0, 'z')

  // Rope falls down to the hook block.
  const blockY = 5.2
  const ropeLen = tY + 0.4 - blockY
  for (const z of [-0.4, 0.4]) cyl(0.06, ropeLen, col('rope'), 'rope', tX, blockY + ropeLen / 2, z)
  box(0.8, 0.9, 1.2, STEEL, 'device', tX, blockY, 0)

  // Lifting device.
  const d = col('device')
  if (geo.device === 'magnet' || geo.device === 'beam') {
    box(0.15, 1.4, 0.15, d, 'device', tX, blockY - 1.1, 0)
    box(0.5, 0.5, 7, d, 'device', tX, blockY - 2, 0)
    if (geo.device === 'magnet') for (const z of [-2.8, -0.95, 0.95, 2.8]) cyl(0.5, 0.45, d, 'device', tX, blockY - 2.5, z)
    else for (const z of [-3, 3]) box(0.1, 1.2, 0.1, d, 'device', tX, blockY - 2.8, z)
  } else if (geo.device === 'bucket') {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.7, 1.4, 6, 1, true), mat(d))
    b.material.side = THREE.DoubleSide
    b.position.set(tX, blockY - 1.6, 0)
    add(root, b, 'device')
  } else {
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.22, 12, 28, Math.PI * 1.5), mat(d))
    hook.position.set(tX, blockY - 1.5, 0)
    hook.rotation.z = Math.PI * 0.75
    add(root, hook, 'device')
  }

  // Operator cabin under one girder near the end.
  const cabX = half - 2.2
  box(0.2, 1.2, 0.2, STEEL, 'cabin', cabX, gY - 1.4, 1.3)
  box(2.0, 2.0, 2.0, col('cabin'), 'cabin', cabX, gY - 3, 1.3)
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.8, 1.6), new THREE.MeshStandardMaterial({ color: 0x9fd3ff, transparent: true, opacity: 0.55 }))
  glass.position.set(cabX, gY - 2.7, 1.3)
  add(root, glass, 'cabin')

  return { root, parts, center: new THREE.Vector3(0, railY * 0.55, 0) }
}

export default function Crane3D({ geo, health, selected, onSelect }) {
  const host = useRef(null)
  const api = useRef(null)

  useEffect(() => {
    const el = host.current
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x1a2234, 1.6))
    const sun = new THREE.DirectionalLight(0xffffff, 1.6)
    sun.position.set(15, 30, 20)
    scene.add(sun)

    const { root, parts, center } = buildCrane(geo, health)
    scene.add(root)
    const camera = new THREE.PerspectiveCamera(45, 1, 0.5, 400)
    const dist = geo.span * 1.6 + 12
    camera.position.set(dist * 0.35, dist * 0.62, dist * 0.7)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.copy(center)
    controls.maxPolarAngle = Math.PI * 0.49
    controls.minDistance = 6
    controls.maxDistance = dist * 2
    controls.update()

    const render = () => renderer.render(scene, camera)
    controls.addEventListener('change', render)
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      render()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    // Tap (not drag) selects a part.
    const ray = new THREE.Raycaster()
    let down = null
    const onDown = (e) => { down = [e.clientX, e.clientY] }
    const onUp = (e) => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return
      const r = renderer.domElement.getBoundingClientRect()
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera)
      const hit = ray.intersectObjects(root.children, false).find((x) => x.object.userData.part)
      api.current.onSelect(hit ? hit.object.userData.part : null)
    }
    renderer.domElement.addEventListener('pointerdown', onDown)
    renderer.domElement.addEventListener('pointerup', onUp)

    api.current = { parts, render, onSelect }
    resize()
    return () => {
      ro.disconnect()
      controls.dispose()
      root.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
      renderer.dispose()
      el.removeChild(renderer.domElement)
    }
  }, [geo, health])

  // Highlight the selected part, dim nothing else.
  useEffect(() => {
    if (!api.current) return
    api.current.onSelect = onSelect
    for (const [p, meshes] of Object.entries(api.current.parts)) {
      for (const m of meshes) {
        m.material.emissive?.setHex(p === selected ? 0xffffff : 0x000000)
        if (m.material.emissive) m.material.emissiveIntensity = p === selected ? 0.35 : 0
      }
    }
    api.current.render()
  }, [selected, onSelect, geo, health])

  return <div ref={host} className="twin-canvas" />
}
