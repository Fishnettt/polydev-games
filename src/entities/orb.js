import * as THREE from 'three';
const RADIUS = 0.4;
export class Orb {
  constructor(x, z) {
    this.mesh = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x15803d, emissiveIntensity: 1.2 })
    );
    this.mesh.castShadow = true;
    this.position = new THREE.Vector3(x, RADIUS, z);
    this.mesh.position.copy(this.position);
    this.phase = Math.random() * Math.PI * 2;
    this.collected = false;
  }
  update(dt) {
    if (this.collected) return;
    this.phase += dt * 3;
    this.mesh.position.y = RADIUS + Math.sin(this.phase) * 0.18;
    this.mesh.rotation.y += dt * 2;
    this.mesh.rotation.z += dt * 1.5;
  }
  respawn() {
    const angle = Math.random() * Math.PI * 2;
    const r = 3 + Math.random() * 6;
    this.position.set(Math.cos(angle) * r, RADIUS, Math.sin(angle) * r);
    this.mesh.position.copy(this.position);
    this.collected = false;
    this.mesh.visible = true;
  }
  collect() {
    this.collected = true;
    this.mesh.visible = false;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
