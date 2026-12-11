import * as THREE from 'three';
const RADIUS = 0.5;
export class Hazard {
  constructor(x, z) {
    this.mesh = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 1.2 })
    );
    this.mesh.castShadow = true;
    this.position = new THREE.Vector3(x, RADIUS, z);
    this.mesh.position.copy(this.position);
  }
  update(dt) {
    this.mesh.rotation.y += dt * 4;
    this.mesh.rotation.x += dt * 3;
    this.position.z += Math.sin(this.position.x + performance.now() * 0.001) * dt * 0.5;
    this.mesh.position.copy(this.position);
  }
  respawn() {
    const angle = Math.random() * Math.PI * 2;
    const r = 4 + Math.random() * 6;
    this.position.set(Math.cos(angle) * r, RADIUS, Math.sin(angle) * r);
    this.mesh.position.copy(this.position);
    this.mesh.visible = true;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
