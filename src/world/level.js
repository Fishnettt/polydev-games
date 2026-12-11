import * as THREE from 'three';
export function buildLevel() {
  const group = new THREE.Group();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshStandardMaterial({ color: 0x4b5563 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);
  const grid = new THREE.GridHelper(22, 44, 0x9ca3af, 0x6b7280);
  group.add(grid);
  const ambient = new THREE.AmbientLight(0xffffff, 0.5);
  group.add(ambient);
  const dir = new THREE.DirectionalLight(0xffffff, 1);
  dir.position.set(8, 14, 6);
  dir.castShadow = false;
  group.add(dir);
  return group;
}
